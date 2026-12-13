#!/usr/bin/env python3
"""Claude Code の PreToolUse フック。`git push` の前に、push する記事を validate.py に通す。

.claude/settings.json の hooks から呼ばれる。標準入力にツール呼び出しの JSON が来る。
- Bash の命令に `git push` が無ければ何もしない（終了コード0）。
- push するコミットに入っている articles/*.json を validate.py で検査し、NG があれば終了コード2で止める
  （Claude Code は push を実行せず、理由を Claude に返す）。
- 鍵・.env などが push に入っていても止める。
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SECRET = re.compile(r"(^|/)(\.env(\..*)?|id_rsa.*|id_ed25519.*|.*\.pem|.*\.key|credentials\.json)$")


def git(*args):
    return subprocess.run(["git", "-C", str(ROOT), *args], capture_output=True, text=True)


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        return 0
    cmd = (data.get("tool_input") or {}).get("command", "")
    if not re.search(r"\bgit\b[^;&|]*\bpush\b", cmd):
        return 0
    base = "@{u}" if git("rev-parse", "--abbrev-ref", "@{u}").returncode == 0 else "origin/main"
    files = git("diff", "--name-only", "--diff-filter=AM", f"{base}..HEAD").stdout.split()
    bad_files = [f for f in files if SECRET.search(f)]
    if bad_files:
        print("push を止めた：鍵・.env のようなファイルが入っている: " + ", ".join(bad_files), file=sys.stderr)
        return 2
    arts = [f for f in files if re.fullmatch(r"articles/\d{4}-\d{2}-\d{2}/[^/]+\.json", f) and (ROOT / f).exists()]
    if not arts:
        return 0
    r = subprocess.run([sys.executable, str(ROOT / "scripts" / "validate.py"), *arts],
                       capture_output=True, text=True, cwd=str(ROOT))
    if r.returncode != 0:
        ng = [l for l in r.stdout.splitlines() if not re.search(r": OK(（警告|$)", l)]
        print("push を止めた：validate.py が NG の記事がある。直すか、直せない記事を削除してから push する。\n"
              + "\n".join(ng[:30]), file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
