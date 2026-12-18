#!/bin/sh
# The check command. Runs in the pre-commit hook and in CI.
set -eu
cd "$(dirname "$0")/.."
fail=0

# ARC size limits for snapshot files ("< N lines").
limit() {
    [ -f "$1" ] || return 0
    n=$(wc -l <"$1" | tr -d ' ')
    if [ "$n" -ge "$2" ]; then
        echo "FAIL $1 has $n lines; the limit is under $2"
        fail=1
    fi
}
limit CLAUDE.md 80
limit docs/STATUS.md 80
for f in docs/team/*/NOTES.md; do limit "$f" 60; done
# An inbox is counted in characters: its items are few, long lines (P-028).
for f in docs/team/*/INBOX.md; do
    [ -f "$f" ] || continue
    n=$(wc -c <"$f" | tr -d ' ')
    if [ "$n" -ge 6000 ]; then
        echo "FAIL $f has $n characters; the limit is under 6000"
        fail=1
    fi
done

# Published ARC versions never change, and each one is recorded.
if ! (cd arc/versions && shasum -a 256 -c --quiet SHA256SUMS); then
    echo "FAIL a published ARC version was changed (arc/versions)"
    fail=1
fi
for f in arc/versions/v*.md; do
    if ! grep -q "  $(basename "$f")\$" arc/versions/SHA256SUMS; then
        echo "FAIL $f is not recorded in arc/versions/SHA256SUMS"
        fail=1
    fi
done

# The current text is always the newest published version.
latest=$(ls arc/versions/v*.md | sort -V | tail -1)
if ! cmp -s arc/ARC.md "$latest"; then
    echo "FAIL arc/ARC.md differs from $latest; publish a new version (docs/PROCESS.md)"
    fail=1
fi

# No emojis. Binary files (the site's images) are skipped; perl stops at the first one otherwise
# and the files after it go unread.
if git ls-files -co --exclude-standard -z | xargs -0 perl -CSD -ne \
    'BEGIN { @ARGV = grep { -T $_ } @ARGV } if (/[\x{1F000}-\x{1FAFF}\x{2600}-\x{27BF}]/) { print "$ARGV:$.: $_"; $bad = 1 } close ARGV if eof; END { exit($bad ? 1 : 0) }'; then
    :
else
    echo "FAIL emojis found (lines above)"
    fail=1
fi

# Scripts: tests, then every data file in evals/ against its schema.
if ! node --test scripts/test/*.test.mjs >/tmp/arc-check-tests.$$ 2>&1; then
    grep -E "^not ok|^# fail" /tmp/arc-check-tests.$$ || cat /tmp/arc-check-tests.$$
    echo "FAIL script tests"
    fail=1
fi
rm -f /tmp/arc-check-tests.$$
node scripts/validate-evals.mjs || fail=1

# Exposure rule files match their schema and the rules of their kind (E5.2).
node scripts/exposure.mjs --check || fail=1

# A log entry says what was not verified (D-024). Entries from before the check are left alone.
node scripts/check-log-entries.mjs || fail=1

# Research with quoted evidence: every quote stands where it is cited (D-023). The sources are
# local copies, not in git, so this runs only on a machine that has them.
if [ -d research/local/horsemen/src ]; then
    for f in $(grep -l '^  > .* | ' research/*.md); do
        # A report on another study names its source copies in its header: Snapshot: `research/local/<study>/src`
        root=$(sed -n 's/.*Snapshot: `\(research\/local\/[^`]*\)`.*/\1/p' "$f" | head -1)
        if [ -n "$root" ] && [ ! -d "$root" ]; then continue; fi
        node scripts/check-quotes.mjs "$f" ${root:+--root "$root"} >/tmp/arc-check-quotes.$$ 2>&1 || {
            grep '^FAIL' /tmp/arc-check-quotes.$$ | head -5
            echo "FAIL quotes in $f"
            fail=1
        }
    done
    rm -f /tmp/arc-check-quotes.$$
fi

# Website: content up to date and free of leaks (D-012, D-014), then the site's own checks.
# The pre-commit hook sets CHECK_SITE=0 and runs the site checks only when site/ is staged.
node scripts/site-content.mjs --check || fail=1
if [ "${CHECK_SITE:-1}" = 1 ]; then
    if [ ! -d site/node_modules ]; then
        echo "FAIL site/node_modules is missing; run: npm --prefix site ci"
        fail=1
    elif ! npm --prefix site run --silent check >/tmp/arc-check-site.$$ 2>&1; then
        tail -30 /tmp/arc-check-site.$$
        echo "FAIL site checks (npm --prefix site run check)"
        fail=1
    fi
    rm -f /tmp/arc-check-site.$$
fi

[ "$fail" -eq 0 ] && echo "check: ok"
exit "$fail"
