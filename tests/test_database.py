"""
This file contains consistency checks for the benchmark database (i.e., validating database.json).
"""
import json
import os
from pathlib import Path

from jsonschema import Draft202012Validator

STATIC = os.path.join(Path(__file__).resolve().parents[1], "docs", "static")


def _load(name: str) -> dict:
    with open(os.path.join(STATIC, name), "r", encoding="utf-8") as f_in:
        return json.loads(f_in.read())


def test_database_matches_schema() -> None:
    """The database must follow the JSON schema."""
    validator = Draft202012Validator(_load("database.schema.json"))
    errors = [f"{e.json_path}: {e.message}"
              for e in validator.iter_errors(_load("database.json"))]

    assert not errors, "\n".join(errors)


def test_only_listed_tags_are_used() -> None:
    """Every tag of a resource must be listed in the top-level tags."""
    database = _load("database.json")
    allowed = {tag for group in database["tags"].values() for tag in group}
    unknown = {key: sorted(set(entry["tags"]) - allowed)
               for key, entry in database["resources"].items()
               if set(entry["tags"]) - allowed}

    assert not unknown, f"Unlisted tags: {unknown}"
