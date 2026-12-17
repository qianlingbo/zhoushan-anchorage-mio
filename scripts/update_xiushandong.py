"""Refresh the five-day Xiushan East forecast as one verified batch."""

import csv
import json
import math
import re
from datetime import datetime, timedelta
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.parse import quote
from urllib.request import urlopen
from zoneinfo import ZoneInfo


OUTPUT = Path(__file__).resolve().parents[1] / "xiushandong" / "forecast.json"
SOURCE = "http://61.243.114.254:5000/tide_server/download/csv"
HEADER = ["日期"] + [f"{i // 2:02}:{i % 2 * 30:02}" for i in range(48)]


def download(day, station):
    name = quote(f"秀山东锚地{station}锚位")
    with urlopen(f"{SOURCE}/{day}/{name}", timeout=30) as response:
        text = response.read().decode("utf-8-sig")
    rows = [[cell.strip() for cell in row] for row in csv.reader(text.splitlines(), strict=True)]
    if len(rows) != 11 or rows[0] != HEADER:
        raise ValueError(f"{station} 预报表头或行数错误")

    # Only the end of day five can be blank. Both quantities must end together.
    last_count = 48 - rows[-1].count("")
    for i, row in enumerate(rows[1:]):
        quantity = "流速(m/s)" if i % 2 else "流向(°)"
        label = f"{day + timedelta(days=i // 2)} {quantity}"
        if len(row) != len(HEADER) or row[0] != label:
            raise ValueError(f"{station} 预报行不匹配，预期 {label}")
        count = 48 if i < 8 else last_count
        if count < 1 or any(row[1 + count:]):
            raise ValueError(f"{station} {label} 缺测范围错误")
        for value in row[1:1 + count]:
            if not re.fullmatch(r"[0-9]+(?:\.[0-9]+)?", value):
                raise ValueError(f"{station} {label} 存在缺测或无效数值")
            number = float(value)
            if not math.isfinite(number) or (i % 2 == 0 and number > 360):
                raise ValueError(f"{station} {label} 数值超出范围")
    return "\n".join(",".join(row) for row in rows), last_count


def replace_file(path, content):
    file = NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent, delete=False)
    temporary = Path(file.name)
    try:
        with file:
            file.write(content)
        temporary.chmod(0o644)
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def main():
    day = datetime.now(ZoneInfo("Asia/Shanghai")).date()
    raw, counts = zip(*(download(day, station) for station in ("4号", "12号", "X12")))
    if len(set(counts)) != 1:
        raise ValueError("三站预报结束时间不一致")
    payload = json.dumps({"date": str(day), "raw": raw}, ensure_ascii=False)
    page = OUTPUT.with_name("index.html")
    html, matches = re.subn(
        r"^const initial = .*;$", lambda _: f"const initial = {payload};",
        page.read_text(encoding="utf-8"), flags=re.MULTILINE,
    )
    if matches != 1:
        raise ValueError("找不到唯一的内置预报")
    replace_file(page, html)
    replace_file(OUTPUT, payload + "\n")


if __name__ == "__main__":
    main()
