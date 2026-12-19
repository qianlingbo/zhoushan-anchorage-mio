import copy
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import update_data as update


class UpdateTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.fixture = json.loads((Path(__file__).resolve().parents[1] / "data/latest.json").read_text())

    def setUp(self):
        self.results = copy.deepcopy(self.fixture["anchors"])

    def run_update(self, existing):
        with tempfile.TemporaryDirectory() as d, patch.object(update, "DATA_DIR", Path(d)), patch.object(
            update, "fetch_anchor", side_effect=self.results.__getitem__
        ), patch("sys.argv", ["update_data.py", "--require-all"]):
            update.write_manifest(existing)
            return self._run_and_read(Path(d), existing)

    def _run_and_read(self, directory, existing):
        update.main()
        fresh = json.loads((directory / "latest.json").read_text())
        js = (directory / "data.js").read_text()
        self.assertEqual(fresh, json.loads(js.split("=", 1)[1].strip().removesuffix(";")))
        return fresh

    def test_same_verified_batch_clears_fallback(self):
        existing = dict(self.fixture, sourceUnavailable=True)
        fresh = self.run_update(existing)
        self.assertFalse(fresh["sourceUnavailable"])
        self.assertEqual(fresh["publishCode"], existing["publishCode"])
        self.assertEqual(fresh["anchors"], existing["anchors"])

    def test_same_healthy_batch_does_not_rewrite(self):
        existing = dict(self.fixture, sourceUnavailable=False)
        self.assertEqual(self.run_update(existing), existing)

    def test_rejects_old_issuance(self):
        with self.assertRaisesRegex(ValueError, "早于"):
            update.validate_complete_batch(self.results, {"publishCode": "2099123123"})

    def test_rejects_mixed_issuances(self):
        station = self.results[update.ANCHORS[0]]
        station.update(Time="2025123123", PreciseForecastTime="2025年12月31日23时")
        with self.assertRaisesRegex(ValueError, "不一致"):
            update.validate_complete_batch(self.results, None)

    def test_partial_duplicate_and_bad_ratings(self):
        for mode in ("partial", "duplicate", "rating", "missing"):
            with self.subTest(mode=mode):
                results = copy.deepcopy(self.results)
                station = results[update.ANCHORS[0]]
                rows = station["PreciseForecast"]
                if mode == "partial":
                    rows.pop()
                elif mode == "duplicate":
                    rows[0]["Time"] = rows[1]["Time"]
                elif mode == "rating":
                    rows[0]["Riskrating"] = "5 4 4 4"
                else:
                    del results[update.ANCHORS[0]]
                with self.assertRaises(ValueError):
                    update.validate_complete_batch(results, None)


if __name__ == "__main__":
    unittest.main()
