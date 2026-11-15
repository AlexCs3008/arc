# 2026-11-15 · Propose reviewer v0.2

- **Founder:** "propose reviewer v0.2".
- **Done:** two proposals, the first through the process: P-001 (the reviewer is told the
  end-of-session writes, the shared files and what the agent owns; new scope rubric; an `OWNS`
  block in the digest) and P-002 ("asked and done" counted request by request). Each has the
  exact old and new text and pass marks measured on a re-run of the same ten sessions. Nothing
  in `arc/reviewer/` was changed.
- **Verified:** `scripts/check.sh` passes. The old text quoted in both proposals was compared
  with `arc/reviewer/PROMPT.md` by a command (both blocks found).
- **Not verified:** that the changes fix the scores; that is what the re-run measures. The
  founder's marks on the v0.1 reviews are still open.
- **Next:** the founder approves or rejects; then publish v0.2 and re-run.
