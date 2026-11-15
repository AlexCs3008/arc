# Code standards

1. Keep it simple; don't overcomplicate.
2. Comments only when necessary.
3. Be concise: short README, no emojis.
4. Avoid overly defensive code; handle exceptions only when necessary.
5. Shell scripts are POSIX `sh`. Scripts that read or write data are Node modules (`.mjs`) with
   no dependencies, tested with `node --test` (D-008). Both run on macOS and Linux (CI is Linux).
6. Website code is TypeScript in strict mode; never `any`. (Applies once `site/` exists.)
7. The website reads the repo only through the generated content files, never directly, so the
   publishing allowlist is the one place that decides what is public.
8. Data files in `evals/` have a written schema, and a file that does not match it fails the check.
9. Docs are written in plain words and full sentences; a reader who was not in the session must
   be able to follow them.
