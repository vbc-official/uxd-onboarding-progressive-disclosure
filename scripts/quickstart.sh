#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="288"
SKILL_SLUG="uxd-onboarding-progressive-disclosure"
REPO_URL="https://github.com/vbc-official/uxd-onboarding-progressive-disclosure.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Activation Goal" "The core action that defines user activation (e.g., first project created, first integration connected)."
  printf '  - %s: %s\n' "Feature & Setting Complexity" "Full list of inputs/controls categorized by Basic (majority) vs. Advanced (power user)."
  printf '  - %s: %s\n' "User Segments" "Skill levels or roles (novice self-serve vs. admin/developer) needing tailored entry paths."
  printf '  - %s: %s\n' "Persistence Rules" "Whether onboarding checklists can be dismissed, resumed, or hidden per workspace."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] First-value activation map showing deferred vs. immediate onboarding steps."
  printf '%s\n' "2. [ ] Control classification table (Primary surface vs. Disclosed tier + smart defaults)."
  printf '%s\n' "3. [ ] Interactive onboarding checklist & sample-data specification with dismiss/resume states."
  printf '%s\n' "4. [ ] Accessibility check confirming keyboard-accessible accordions (aria-expanded) and visible validation on collapsed sections."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
