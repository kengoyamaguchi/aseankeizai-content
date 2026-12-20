#!/usr/bin/env python3
"""Claude Code の PreToolUse フック。`git push` の前に、push する記事を validate.py に、日本企業ニュースを validate_japan_news.py に通す。

.claude/settings.json の hooks から呼ばれる。標準入力にツール呼び出しの JSON が来る。
- Bash の命令に `git push` が無ければ何もしない（終了コード0）。
- push するコミットに入っている articles/*.json を validate.py で検査し、NG があれば終了コード2で止める
  （Claude Code は push を実行せず、理由を Claude に返す）。
- 鍵・.env などが push に入っていても止める。

検査するのは「push する側」のフォルダ。`git -C <フォルダ> push` や `cd <フォルダ> && git push` ならそのフォルダ、
どちらも無ければ命令を実行するフォルダ（cwd）を見る。サイト用の worktree など別のフォルダから push するときに、
このフォルダ（記事制作用）の未 push の記事で止めないため。
検査する記事は、push する範囲で変わり、かつ origin/main と中身が違うものだけ（main を取り込んだだけの記事は検査済み）。
"""
import json, os, re, shlex, subprocess, sys
from pathlib import Path

HOOK_ROOT = Path(__file__).resolve().parents[2]
SECRET = re.compile(r"(^|/)(\.env(\..*)?|id_rsa.*|id_ed25519.*|.*\.pem|.*\.key|credentials\.json)$")
ARTICLE = re.compile(r"articles/\d{4}-\d{2}-\d{2}/[^/]+\.json")
JAPAN_NEWS = re.compile(r"japan-news/\d{4}-\d{2}-\d{2}/[^/]+\.json")


def git(root, *args):
    return subprocess.run(["git", "-C", str(root), *args], capture_output=True, text=True)


def push_dir(cmd, cwd):
    """push を実行するフォルダを命令から読む。読めなければ cwd。"""
    base = Path(cwd) if cwd else HOOK_ROOT
    for seg in re.split(r"&&|;|\|\|", cmd):
        try:
            words = shlex.split(seg)
        except ValueError:
            words = seg.split()
        if words[:1] == ["cd"] and len(words) > 1:
            base = (base / os.path.expanduser(words[1])).resolve()
        if "git" in words and "push" in words:
            i = words.index("git")
            if i + 2 < len(words) and words[i + 1] == "-C":
                return (base / os.path.expanduser(words[i + 2])).resolve()
            return base
    return base


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        return 0
    cmd = (data.get("tool_input") or {}).get("command", "")
    if not re.search(r"\bgit\b[^;&|]*\bpush\b", cmd):
        return 0

    top = git(push_dir(cmd, data.get("cwd")), "rev-parse", "--show-toplevel")
    # git のフォルダでなければ、従来どおりこのフォルダを検査する
    root = Path(top.stdout.strip()) if top.returncode == 0 else HOOK_ROOT

    base = "@{u}" if git(root, "rev-parse", "--abbrev-ref", "@{u}").returncode == 0 else "origin/main"
    pushed = set(git(root, "diff", "--name-only", "--diff-filter=AM", f"{base}..HEAD").stdout.split())
    bad_files = sorted(f for f in pushed if SECRET.search(f))
    if bad_files:
        print("push を止めた：鍵・.env のようなファイルが入っている: " + ", ".join(bad_files), file=sys.stderr)
        return 2

    differs = set(git(root, "diff", "--name-only", "--diff-filter=AM", "origin/main", "HEAD").stdout.split())
    jn = sorted(f for f in pushed & differs if JAPAN_NEWS.fullmatch(f) and (root / f).exists())
    if jn:
        v = root / "scripts" / "validate_japan_news.py"
        if v.exists():
            r = subprocess.run([sys.executable, str(v), *jn], capture_output=True, text=True, cwd=str(root))
            if r.returncode != 0:
                ng = [l for l in r.stdout.splitlines() if not l.endswith(": OK")]
                print(f"push を止めた：validate_japan_news.py が NG の件がある（{root}）。直すか、直せない件を削除してから push する。\n"
                      + "\n".join(ng[:30]), file=sys.stderr)
                return 2
    arts = sorted(f for f in pushed & differs if ARTICLE.fullmatch(f) and (root / f).exists())
    if not arts:
        return 0
    validate = root / "scripts" / "validate.py"
    if not validate.exists():
        validate = HOOK_ROOT / "scripts" / "validate.py"
    r = subprocess.run([sys.executable, str(validate), *arts], capture_output=True, text=True, cwd=str(root))
    if r.returncode != 0:
        ng = [l for l in r.stdout.splitlines() if not re.search(r": OK(（警告|$)", l)]
        print(f"push を止めた：validate.py が NG の記事がある（{root}）。直すか、直せない記事を削除してから push する。\n"
              + "\n".join(ng[:30]), file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
