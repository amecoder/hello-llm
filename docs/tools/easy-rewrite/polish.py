"""Second pass for chapters that miss the bar: two fresh Sonnet reads, then Codex fixes only those places.

usage: polish.py <work dir> <chapter.md>...   (originals come from the work dir of rewrite.py)
"""
from __future__ import annotations

import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from check import check, restore_fences, split_notes
from rewrite import RULES, LimitReached, assemble, codex, facts, stuck


def polish(work: Path, path: Path) -> str:
    key = f"{path.parent.name}__{path.stem}"
    old, notes = split_notes((work / f"{key}.orig.md").read_text())
    before = split_notes(path.read_text())[0]
    new, hard = before, stuck(before) + stuck(before)
    form: list[str] = []
    fact: list[dict] = []
    for turn in range(4):
        todo = json.dumps(hard if turn == 0 else form + fact, ensure_ascii=False, indent=1)
        why = "5학년 독자가 막힌 곳" if turn == 0 else "잘못 바뀐 곳"
        ask = (
            f"{RULES}\n\n네가 쓴 [새 글]의 문제만 고치고 나머지 문장은 그대로 둔 채 장 전체를 다시 내보내라. "
            f"막힌 곳은 낯선 낱말을 쉬운 말로 바꾸거나, 그 자리에서 풀거나, 문장을 나눠라. 원문에 없는 사실은 더하지 마라. 지적이 틀렸으면 두어도 된다.\n"
            f"[{why}]\n{todo}\n\n[원문]\n{old.strip()}\n\n[새 글]\n{new.strip()}\n"
        )
        new = restore_fences(old, codex(ask, work / f"{key}.polish.txt"))
        form = check(old, new)
        fact = facts(old, new) if not form else []
        if not form and not fact:
            break
    if not form:
        path.write_text(assemble(new, notes))
    (work / f"{key}.polish.json").write_text(json.dumps({"stuck": hard, "form": form, "fact": fact}, ensure_ascii=False, indent=1))
    return f"{key}: turns={turn + 1} stuck={len(hard)} form={len(form)} fact={len(fact)}"


def main() -> None:
    work = Path(sys.argv[1]).resolve()

    def safe(p: str) -> str:
        try:
            return polish(work, Path(p).resolve())
        except LimitReached as e:
            return f"{p}: LIMIT {e}"
        except Exception as e:  # keep the other chapters going; the failure is printed
            return f"{p}: FAIL {type(e).__name__} {str(e)[:300]}"

    with ThreadPoolExecutor(3) as pool:
        for line in pool.map(safe, sys.argv[2:]):
            print(line, flush=True)


if __name__ == "__main__":
    main()
