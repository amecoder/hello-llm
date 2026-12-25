"""Rewrite chapters from their originals in natural Korean, using chapter 1 as the voice sample.

usage: natural.py write <base dir> <out dir> <folder/chapter.md>...
       natural.py fix   <base dir> <out dir> <folder/chapter.md> <notes.txt>
`write` skips chapters that already exist in the out dir. `fix` changes single sentences only.
"""
from __future__ import annotations

import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from check import check, restore_fences, split_notes
from rewrite import RULES, LimitReached, assemble, codex, facts, json_list

ROOT = Path(__file__).resolve().parents[3]
EDITOR = """너는 이제 꼼꼼한 한국어 교열 기자다. [새 글]을 처음부터 끝까지 소리 내어 읽듯 살펴라.
한국 사람이 실제로 쓰지 않는 표현, 토막 난 문장, 앞뒤가 안 이어지는 곳, 필요 없는 낱말 풀이, 억지 비유, 오타를 모두 찾아 고쳐라."""
PATCH = """고칠 문장만 아래 모양의 JSON 배열로 내보낸다. "앞"은 [새 글]에 있는 글자를 그대로 옮기되 그 글에서 한 번만 나오도록 충분히 길게 쓴다. "뒤"는 바꿀 글이다.
각주 표시, 링크 주소, 「낫표」, `백틱` 글자는 "뒤"에도 그대로 남긴다. 고칠 것이 없으면 []를 낸다.
<<<BEGIN>>>
[{"앞": "...", "뒤": "..."}]
<<<END>>>"""


def voice() -> str:
    """The unfolded half of chapter 1 is the approved sample."""
    text = split_notes((ROOT / "guide/00-common/01-what-is-llm.md").read_text())[0]
    a, b = text.index("## 어떻게 답을 만드나요?"), text.index("### 내 질문은 이렇게 읽힙니다")
    c, d = text.index("## 못하는 것, 그리고 주의할 점"), text.index("## 영상으로 더 보기")
    return text[a:b] + text[c:d]


HEAD = RULES + "\n## 말투의 본보기 (이미 통과한 1장의 일부. 말투만 따르고 내용은 가져오지 마라)\n" + voice()


def patch(old: str, new: str, ask: str, tmp: Path) -> str:
    """Ask for sentence-level edits and apply those that match exactly once and keep the checks green."""
    raw = codex(f"{HEAD}\n\n{ask}\n\n{PATCH}\n\n[원문]\n{old.strip()}\n\n[새 글]\n{new.strip()}\n", tmp)
    for item in json_list(raw):
        before, after = item.get("앞", ""), item.get("뒤", "")
        if before and new.count(before) == 1:
            trial = new.replace(before, after)
            if len(check(old, trial)) <= len(check(old, new)):
                new = trial
    return new


def settle(old: str, new: str, tmp: Path, log: list) -> str:
    for _ in range(4):
        form = check(old, new)
        fact = facts(old, new) if not form else []
        log.append({"form": form, "fact": fact})
        if not form and not fact:
            break
        new = patch(old, new, "네가 쓴 [새 글]에 아래 문제가 있다. 그 부분만 자연스러운 문장으로 고쳐라.\n" + json.dumps(form + fact, ensure_ascii=False, indent=1), tmp)
    return new


def write(base: Path, out: Path, rel: str) -> str:
    target = out / rel
    if target.exists():
        return f"{rel}: skip"
    target.parent.mkdir(parents=True, exist_ok=True)
    tmp = target.with_suffix(".codex.txt")
    old, notes = split_notes((base / rel).read_text())
    log: list = []
    new = restore_fences(old, codex(f"{HEAD}\n\n[원문]\n{old.strip()}\n", tmp))
    new = settle(old, new, tmp, log)
    new = patch(old, new, EDITOR, tmp)
    new = settle(old, new, tmp, log)
    target.with_suffix(".log.json").write_text(json.dumps(log, ensure_ascii=False, indent=1))
    target.write_text(assemble(new, notes))
    return f"{rel}: rounds={len(log)} form={len(log[-1]['form'])} fact={len(log[-1]['fact'])} len={len(new)/len(old):.2f}"


def fix(base: Path, out: Path, rel: str, notes_file: str) -> str:
    target = out / rel
    tmp = target.with_suffix(".codex.txt")
    old, notes = split_notes((base / rel).read_text())
    new = split_notes(target.read_text())[0]
    ask = "편집자가 끝까지 읽고 아래 문장이 어색하다고 했다. 이 문장만 고쳐라.\n" + Path(notes_file).read_text()
    log: list = []
    fixed = settle(old, patch(old, new, ask, tmp), tmp, log)
    target.write_text(assemble(fixed, notes))
    return f"{rel}: form={len(log[-1]['form'])} fact={len(log[-1]['fact'])}"


def main() -> None:
    mode, base, out, rest = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]).resolve(), sys.argv[4:]
    if mode == "fix":
        print(fix(base, out, rest[0], rest[1]))
        return

    def safe(rel: str) -> str:
        try:
            return write(base, out, rel)
        except LimitReached as e:
            return f"{rel}: LIMIT {e}"
        except Exception as e:  # keep the other chapters going; the failure is printed
            return f"{rel}: FAIL {type(e).__name__} {str(e)[:300]}"

    with ThreadPoolExecutor(3) as pool:
        for line in pool.map(safe, rest):
            print(line, flush=True)


if __name__ == "__main__":
    main()
