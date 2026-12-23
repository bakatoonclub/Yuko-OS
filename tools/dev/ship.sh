#!/bin/bash
# ตรวจ lint+id → commit → push → PR → squash merge → รีเซ็ต branch
# TRAILER="บรรทัดท้าย commit" PRFOOT="บรรทัดท้าย PR" bash tools/dev/ship.sh "หัวข้อ" "รายละเอียด"
cd "$(git rev-parse --show-toplevel)" || exit 1; L=$(mktemp); B=$(git branch --show-current); [ "$B" = main ] && { echo "ห้ามอยู่บน main"; exit 1; }
python3 tools/lint.py index.html > $L; tail -2 $L
grep -q "UNDEFINED_CALLS: \[\]" $L && grep -q "NODE_CHECK: OK" $L && python3 tools/check_ids.py | grep -q "ID_COLLISIONS: \[\]" || { echo LINT_FAIL; exit 1; }
git add -A index.html version.json sw.js assets icons world tools docs firestore.rules CLAUDE.md AGENTS.md .claude && git commit -q -m "$1

$TRAILER" && git push -q -u origin $B && n=$(gh api repos/bakatoonclub/yuko-os/pulls -f title="$1" -f head=$B -f base=main -f body="$2

$PRFOOT" -q .number) && sleep 5 && { gh api -X PUT repos/bakatoonclub/yuko-os/pulls/$n/merge -f merge_method=squash -q .merged || { sleep 8; gh api -X PUT repos/bakatoonclub/yuko-os/pulls/$n/merge -f merge_method=squash -q .merged; }; } && echo PR=$n && git fetch -q origin main && git reset -q --hard origin/main && git push -q --force-with-lease origin $B; git log --oneline -1
