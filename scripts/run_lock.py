#!/usr/bin/env python3
"""同時に2つの実行が動かないようにするロック（runs/.lock）。

使い方:
  python3 scripts/run_lock.py acquire <起動方式A|B|C>  — 取れたら終了コード0。ほかの実行中なら1
  python3 scripts/run_lock.py release                  — 外す
ロックは3時間で古いとみなし、取り直す（前の実行が途中で落ちた場合）。runs/.lock は commit しない。
"""
import os, socket, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOCK = ROOT / "runs" / ".lock"
JST = timezone(timedelta(hours=9))
STALE = timedelta(hours=3)


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    now = datetime.now(JST)
    if cmd == "acquire":
        LOCK.parent.mkdir(exist_ok=True)
        if LOCK.exists():
            try:
                started = datetime.fromisoformat(LOCK.read_text(encoding="utf-8").split()[0])
            except Exception:
                started = now - STALE - timedelta(seconds=1)
            if now - started < STALE:
                print(f"ほかの実行が動いている: {LOCK.read_text(encoding='utf-8').strip()}")
                sys.exit(1)
            print(f"古いロックを取り直す: {LOCK.read_text(encoding='utf-8').strip()}")
        mode = sys.argv[2] if len(sys.argv) > 2 else "?"
        LOCK.write_text(f"{now.isoformat(timespec='seconds')} mode={mode} host={socket.gethostname()} pid={os.getppid()}\n",
                        encoding="utf-8")
        print(f"ロックを取った: {LOCK.read_text(encoding='utf-8').strip()}")
    elif cmd == "release":
        if LOCK.exists():
            LOCK.unlink()
        print("ロックを外した")
    else:
        print(__doc__)
        sys.exit(2)


if __name__ == "__main__":
    main()
