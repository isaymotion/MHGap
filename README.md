# dev-tools (not published)

Tools and the handoff notes for the MH Gap Study app. Read `HANDOFF.md` first.

- `tools/qa.py`: Playwright run through every screen at phone, tablet and desktop sizes. Serve the app folder on port 8765 first (or set `APP_URL`). Screenshots go to `QA_DIR` (default `./qa`).
- `tools/extract_recs_raw.py`, `tools/build_recs.py`: rebuild the recommendations JSON from the guideline text in `SRC_DIR` (default `./src`).
- `tools/build_glossary.py`: rebuild `data/glossary.js` (`APP_DIR` = app folder).

The source PDFs and their extracted text are not kept here. Re-attach the PDFs and run `pdftotext -layout`.
