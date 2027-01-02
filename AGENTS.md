# AGENTS.md

## Project

WaterBenchmarkHub is a platform for accessing and sharing Water Distribution Network (WDN) benchmarks and data sets. It consists of a Python package (`water-benchmark-hub`, Python 3.10 -- 3.15) and a website. A benchmark is a *verified* data set or resource together with evaluation functions, so that different methods can be compared under the same criteria.

`DEVELOPERS.md` is the authoritative developers' guide. Read it before changing code.

## Layout

| Path | Content |
|---|---|
| `src/water_benchmark_hub/` | Python package, one sub-package per benchmark family |
| `example.py` | Example showing how to load a benchmark using the Python package |
| `tests/` | pytest tests |
| `docs/` | Website, including the benchmark pages |
| `docs/static/database.json` | Benchmark database (JSON), see below |
| `readthedocs/` | Package documentation (Read the Docs) |
| `md_template.md` | Template for Markdown pages of new entries |
| `add_benchmark_cli.py` | Interactive helper for adding benchmark resources |

## Setup and tests

```bash
pip install -r REQUIREMENTS.txt
pip install -r REQUIREMENTS-DEV.txt
pip install -e .
python -m pytest tests/
```

[Nox](https://nox.thea.codes) is used to test across Python versions (run `nox` if `noxfile.py` is present).

Pull requests may not be checked by CI, so run the tests locally and report the actual result.

## Adding or changing a benchmark

1. Implement a subclass of `BenchmarkResource` in the matching sub-package -- see `src/water_benchmark_hub/benchmark_resource.py` for the Python code and documentation of the `BenchmarkResource` class.
2. Call `register("<ID>", <Class>)` right after the class definitions -- see `src/water_benchmark_hub/benchmarks.py` for the Python code and documentation of the `register()` function. Follow the naming of existing IDs (e.g. `Network-Hanoi`).
3. Import the class in the sub-package's `__init__.py`, and make sure the sub-package itself is imported by the package. Otherwise `register()` never runs and `load()` raises `ValueError`.
4. Add the entry to `docs/static/database.json` and create the website page (see `md_template.md` and `add_benchmark_cli.py`).
5. Add tests, including one that checks `load("<ID>")` works in a fresh interpreter.
6. Update the documentation and check that the new page renders and appears in the benchmark overview.

## Benchmark database

`docs/static/database.json` is a very important file of this project. This file can be used to manually search for benchmarks without using the webpage interface. Treat changes to it like changes to a public interface.

It has two top-level keys:

- `tags`: the allowed tags, grouped into `tasks_types`, `networks`, and `other`.
- `resources`: one object per entry. The keys are lowercase (e.g. `network-pamapur`, `clstateestimate`), while IDs passed to `register()` may use capitals (e.g. `ClStateEstimate`). Keep both consistent apart from case.

| Field | Content |
|---|---|
| `name` | Display name |
| `desc` | Short description |
| `year` | Publication year as a number, or a string for a range (`"1969 - 2026"`) |
| `tags` | List of values from the top-level `tags` groups, may be empty |
| `keywords` | List of free-text search terms |
| `permalink` | Page path, `benchmarks/<Name>.html` |
| `doi` | DOI without URL prefix (if available) |
| `license` | License name, or `null` |
| `download_url` | Direct download (if available) |
| `backup_download_urls` | List of mirrors (optional) |
| `external_url` | Project or reference page (optional) |

Example:

```json
"ai4waterclorinationchallenge": {
    "name": "AI for Water Chlorination Challenge",
    "desc": "1st AI for Drinking Water Chlorination Challenge @ IJCAI-2025",
    "year": 2025,
    "tags": ["quality", "competition", "event detection"],
    "keywords": ["CY-DBP"],
    "doi": "10.1061/JWRMD5.WRENG-7562",
    "download_url": "https://github.com/WaterFutures/AI-for-Drinking-Water-Chlorination-Challenge-IJCAI-25/archive/refs/heads/main.zip",
    "external_url": "https://github.com/WaterFutures/AI-for-Drinking-Water-Chlorination-Challenge-IJCAI-25",
    "license": "MIT",
    "permalink": "benchmarks/AI4WaterChlorinationChallenge.html"
}
```

Rules:

- Use only existing tags. Ask before adding a new one.
- Never guess a `doi`, `license`, or URL.
- Raw download URLs into this repository point to `main`, so new files are only reachable there after they have been merged into `main`.
- Do not rename or remove keys or fields without explicit approval, and check all code that reads them.
- Make targeted edits. Do not reformat or re-sort the whole file.
- The structure is defined in `docs/static/database.schema.json`. Update the schema together with any approved structural change.
- After editing, validate the file:

```bash
python -m pytest tests/test_database.py
```

## Correctness rules

A wrong benchmark silently invalidates research results, so:

- Never invent meta data, references, licenses, URLs, or reference results. Ask if something is missing.
- Check that train, validation, and test splits are disjoint and cover what they are meant to cover.
- Do not change the data, splits, metrics, or ID of a published benchmark without explicit approval. It breaks reproducibility. If a fix requires it, state this clearly in the pull request.
- Preserve units, time resolution, and scenario order of the original source.

## Design and code conventions

- Make objects immutable whenever possible, to avoid unintended side effects.
- Never trust user input. Check all passed arguments carefully.
- Code must run with Python 3.10 to 3.15 on Linux, Windows, and macOS. Use `os.path` or `pathlib` for paths.
- Follow Pylint and Flake8. Any violation needs a good justification.
- Write NumPy-style docstrings and use type hints.
- Use `lower_case_with_underscores` for variables and methods, and `CapitalizedWords` for classes.
- Every implemented feature needs tests (pytest, in `tests/`).
- Do not commit large data files. Download them on demand, using the existing helpers (`robust_download`, `get_temp_folder` from `epyt_flow.utils`).
- Tests should not depend on network access. Use small generated files and skip the download.
- Ask before adding a new dependency.

## Building the documentation

```bash
pip install -r docs/requirements.txt
pip install .
make html
make latexpdf   # PDF version, needs a LaTeX installation
```

## Pull requests

- Target the `dev` branch, not `main`.
- Keep each pull request to one topic and add no unrelated reformatting.
- Fill in the pull request checklist honestly. Only tick what was actually done.