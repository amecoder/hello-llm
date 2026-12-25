"""Read chapters as a 5th grader (Haiku, not the writer) and count the places where the reader gets stuck.

usage: judge.py <out.json> <runs> <chapter.md>...
"""
from __future__ import annotations

import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from check import split_notes
from rewrite import claude, json_list

PROMPT = """너는 초등학교 5학년이다. AI 채팅은 몇 번 써 봤고 프로그래밍은 모른다. 아래 글을 처음부터 끝까지 읽어라.
읽다가 "무슨 말인지 모르겠다" 싶어 멈춘 곳만 적는다. 모르는 말이 나와도 바로 그 자리나 다음 문장에서 쉽게 풀어 주면 막힌 것이 아니다.
글에 나오는 다른 장 링크, 버튼 이름, 코드 상자 안의 글자, 접는 칸(::: details) 안의 내용은 세지 않는다. 내용이 더 있으면 좋겠다는 제안도 적지 않는다.
같은 까닭으로 여러 번 막히면 처음 한 번만 적는다. 막힌 곳이 없으면 []를 낸다. JSON 배열만 출력한다.
[{"문장": "막힌 문장 앞부분 30자", "까닭": "모르는 말|문장이 복잡함|앞뒤가 안 이어짐|예가 없어 상상이 안 됨", "설명": "한 문장"}]

[글]
"""


def visible(text: str) -> str:
    text = re.sub(r"^::: details.*?^:::\s*$", "(접는 칸)", split_notes(text)[0], flags=re.M | re.S)
    return re.sub(r"\[\^[^\]]+\]", "", text)


def read(job: tuple[str, int]) -> tuple[str, list[dict] | None]:
    path, _ = job
    for _ in range(3):
        try:
            return path, json_list(claude(PROMPT + visible(Path(path).read_text()), "haiku"))
        except (ValueError, RuntimeError, json.JSONDecodeError):
            continue
    return path, None


def main() -> None:
    out, runs, files = Path(sys.argv[1]), int(sys.argv[2]), sys.argv[3:]
    result: dict[str, list] = {f: [] for f in files}
    with ThreadPoolExecutor(6) as pool:
        for path, items in pool.map(read, [(f, r) for f in files for r in range(runs)]):
            result[path].append(items)
    out.write_text(json.dumps(result, ensure_ascii=False, indent=1))
    folders: dict[str, float] = {}
    for path, reads in result.items():
        ok = [len(r) for r in reads if r is not None]
        mean = sum(ok) / len(ok) if ok else float("nan")
        folder = Path(path).parent.name
        folders[folder] = folders.get(folder, 0) + mean
        print(f"{path} {ok} {mean:.1f}" + (f" 실패 {len(reads)-len(ok)}" if len(ok) < len(reads) else ""))
    for folder, total in folders.items():
        print(f"== {folder}: {total:.1f}")


if __name__ == "__main__":
    main()
