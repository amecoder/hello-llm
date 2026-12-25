"""Compare a rewritten chapter with its original: everything that must stay identical."""
from __future__ import annotations

import re
import sys
from collections import Counter
from pathlib import Path

FENCE = re.compile(r"^( *)(`{3,}|~{3,})[^\n]*\n.*?^\1\2[ \t]*$", re.M | re.S)
NOTE_DEF = re.compile(r"^\[\^[^\]]+\]:.*(?:\n(?:[ \t]+\S.*|[ \t]*(?=\n[ \t]+\S)))*", re.M)


def split_notes(text: str) -> tuple[str, list[str]]:
    """Drop footnote definitions (the rewriter never touches them)."""
    notes = NOTE_DEF.findall(text)
    return NOTE_DEF.sub("", text), notes


def fences(text: str) -> list[str]:
    return [m.group(0) for m in FENCE.finditer(text)]


def restore_fences(old: str, new: str) -> str:
    """Put the original code boxes back when the count matches."""
    originals = fences(old)
    if len(originals) != len(fences(new)):
        return new
    it = iter(originals)
    return FENCE.sub(lambda _: next(it), new)


def missing(name: str, old: list[str], new: list[str], extra_ok: bool = False) -> list[str]:
    a, b = Counter(old), Counter(new)
    out = [f"{name} 빠짐: {k} (원문 {n}번, 새 글 {b[k]}번)" for k, n in a.items() if b[k] < n]
    if not extra_ok:
        out += [f"{name} 늘어남: {k} (원문 {a[k]}번, 새 글 {n}번)" for k, n in b.items() if a[k] < n]
    return out


def sequence(name: str, old: list[str], new: list[str]) -> list[str]:
    if old == new:
        return []
    diff = missing(name, old, new)
    return diff or [f"{name} 순서가 다름"]


def check(old: str, new: str) -> list[str]:
    old, new = split_notes(old)[0], split_notes(new)[0]
    errors = sequence("코드 상자", fences(old), fences(new))
    p, q = FENCE.sub("", old), FENCE.sub("", new)
    for name, pattern in {
        "제목": r"^#{1,6} .+$",
        "태그": r"<[A-Z][A-Za-z]+\b[^>]*/?>",
        "그림": r"!\[[^\]]*\]\([^)]*\)",
        "접는 칸": r"^:{3,}.*$",
        "점검표": r"^- ☐ .*$",
    }.items():
        errors += sequence(name, re.findall(pattern, p, re.M), re.findall(pattern, q, re.M))
    errors += missing("각주 표시", re.findall(r"\[\^[^\]]+\]", p), re.findall(r"\[\^[^\]]+\]", q))
    link = r"(?<!!)\[[^\]]*\]\(([^)]*)\)"
    errors += missing("링크 주소", re.findall(link, p), re.findall(link, q))
    # a name must still appear, but how many times is up to the writer
    for name, pattern in {"백틱": r"`[^`\n]+`", "낫표": r"「[^」\n]+」"}.items():
        errors += missing(name, sorted(set(re.findall(pattern, p))), sorted(set(re.findall(pattern, q))), True)
    strip = lambda t: re.sub(r"\]\([^)]*\)|\[\^[^\]]+\]", "", t)
    number = r"\d[\d,.]*\d|\d"
    errors += missing("숫자", sorted(set(re.findall(number, strip(p)))), sorted(set(re.findall(number, strip(q)))), True)
    if p.strip().splitlines()[2] != q.strip().splitlines()[2]:
        errors.append("세 번째 줄(읽기 표시)이 다름")
    if p.strip().splitlines()[-1] != q.strip().splitlines()[-1]:
        errors.append(f"마지막 줄이 다름. 원문: {p.strip().splitlines()[-1]}")
    ratio = len(q) / max(len(p), 1)
    if not 0.7 <= ratio <= 1.5:
        errors.append(f"길이가 원문의 {ratio:.2f}배")
    return errors


if __name__ == "__main__":
    problems = check(Path(sys.argv[1]).read_text(), Path(sys.argv[2]).read_text())
    print("\n".join(problems) or "OK")
    sys.exit(bool(problems))
