"""Rewrite Korean chapters with Codex (profile `write`), then verify facts with another model.

usage: rewrite.py <work dir> <chapter.md>...
Work dir keeps originals, drafts and leftover problems, so a rerun skips finished chapters.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from check import check, restore_fences, split_notes

HERE = Path(__file__).parent
RULES = (HERE / "rules.md").read_text()
FACT_PROMPT = """아래 [원문]을 초등학생도 읽게 [새 글]로 쉽게 풀어 썼다. 쉬운 말로 바꾼 것, 순서를 바꾼 것, 생활 속 예를 더한 것은 문제가 아니다.
다음만 찾아라: (1) 원문에 있던 사실·조건·예외·주의가 새 글에서 사라짐 (2) 뜻이 달라졌거나 더 단정적으로 바뀜 (3) 원문에 없는 서비스 기능·수치·사실이 생김 (4) 비유가 틀린 사실을 믿게 만듦.
사소한 말투 차이는 적지 마라. 확실한 것만 적는다. JSON 배열만 출력한다. 문제가 없으면 [].
[{"종류": "사라짐|달라짐|생김|비유", "원문": "해당 문장", "새글": "해당 문장", "고칠점": "한 문장"}]
"""


class LimitReached(RuntimeError):
    pass


def codex(prompt: str, out: Path) -> str:
    out.unlink(missing_ok=True)
    run = subprocess.run(
        ["codex", "exec", "--profile", "write", "--skip-git-repo-check", "--ephemeral", "-o", str(out), "-"],
        input=prompt, text=True, capture_output=True, timeout=1500, cwd=out.parent,
    )
    text = out.read_text() if out.exists() else ""
    if not text:
        tail = (run.stdout + run.stderr)[-600:]
        if re.search(r"usage limit|rate limit|try again at", tail, re.I):
            raise LimitReached(tail)
        raise RuntimeError(tail)
    m = re.search(r"<<<BEGIN>>>\n(.*?)\n?<<<END>>>", text, re.S)
    if not m:
        raise RuntimeError("no BEGIN/END markers: " + text[:200])
    return m.group(1)


def claude(prompt: str, model: str) -> str:
    run = subprocess.run(
        ["claude", "-p", "--model", model, "--setting-sources", "project", "--tools", "", "--output-format", "json"],
        input=prompt, text=True, capture_output=True, timeout=900, cwd="/tmp",
    )
    data = json.loads(run.stdout)
    if data.get("is_error"):
        raise RuntimeError(str(data.get("result"))[:300])
    return data["result"]


def json_list(text: str) -> list[dict]:
    m = re.search(r"\[.*\]", text, re.S)
    if not m:
        raise ValueError("no JSON list: " + text[:200])
    return json.loads(m.group(0))


def facts(old: str, new: str) -> list[dict]:
    for _ in range(3):
        try:
            return json_list(claude(f"{FACT_PROMPT}\n[원문]\n{old}\n\n[새 글]\n{new}", "sonnet"))
        except (ValueError, json.JSONDecodeError):
            continue
    raise RuntimeError("fact check gave no JSON")


def stuck(new: str) -> list[dict]:
    """Where a 5th grader stops. Sonnet reads here; Haiku scores later, so the score is not what we tune on."""
    from judge import PROMPT, visible

    for _ in range(3):
        try:
            return json_list(claude(PROMPT + visible(new), "sonnet"))
        except (ValueError, json.JSONDecodeError):
            continue
    return []


def assemble(body: str, notes: list[str]) -> str:
    return body.strip() + "\n" + ("\n" + "\n".join(n.rstrip() for n in notes) + "\n" if notes else "")


def process(work: Path, path: Path) -> str:
    key = f"{path.parent.name}__{path.stem}"
    done, orig = work / f"{key}.done.json", work / f"{key}.orig.md"
    if done.exists():
        return f"{key}: skip"
    if not orig.exists():
        orig.write_text(path.read_text())
    old, notes = split_notes(orig.read_text())
    out = work / f"{key}.codex.txt"
    extra = work / "extra-rules.md"
    head = RULES + (extra.read_text() if extra.exists() else "")
    new = restore_fences(old, codex(f"{head}\n\n[원문]\n{old.strip()}\n", out))
    log: list[dict] = []
    read_once = False
    for turn in range(5):
        form = check(old, new)
        fact = facts(old, new) if not form else []
        hard = stuck(new) if not form and not read_once else []
        read_once = read_once or not form
        log.append({"turn": turn, "form": form, "fact": fact, "stuck": hard})
        if not form and not fact and not hard:
            break
        if turn == 4:
            break
        todo = "\n".join(f"- {e}" for e in form) + "\n" + json.dumps(fact, ensure_ascii=False, indent=1)
        if hard:
            todo += "\n[5학년 독자가 막힌 곳] 그 자리에서 짧게 풀어 주거나 예를 하나 들어라. 원문에 없는 사실은 더하지 마라.\n" + json.dumps(hard, ensure_ascii=False, indent=1)
        ask = f"{head}\n\n네가 쓴 [새 글]에 아래 문제가 있다. 문제만 고치고 나머지 문장은 그대로 둔 채 장 전체를 다시 내보내라. 지적이 틀렸으면 그 부분은 두어도 된다.\n[문제]\n{todo}\n\n[원문]\n{old.strip()}\n\n[새 글]\n{new}\n"
        new = restore_fences(old, codex(ask, out))
    path_new = work / f"{key}.new.md"
    path_new.write_text(assemble(new, notes))
    last = log[-1]
    done.write_text(json.dumps(log, ensure_ascii=False, indent=1))
    if not last["form"]:
        path.write_text(path_new.read_text())
    return f"{key}: turns={len(log)} form={len(last['form'])} fact={len(last['fact'])} len={len(new)/len(old):.2f}"


def main() -> None:
    work = Path(sys.argv[1]).resolve()
    work.mkdir(parents=True, exist_ok=True)

    def safe(p: str) -> str:
        try:
            return process(work, Path(p).resolve())
        except LimitReached as e:
            return f"{p}: LIMIT {e}"
        except Exception as e:  # keep the other chapters going; the failure is printed
            return f"{p}: FAIL {type(e).__name__} {str(e)[:300]}"

    with ThreadPoolExecutor(3) as pool:
        for line in pool.map(safe, sys.argv[2:]):
            print(line, flush=True)


if __name__ == "__main__":
    main()
