#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="077"
SKILL_SLUG="mob-flutter-clean-bloc-riverpod"
REPO_URL="https://github.com/vbc-official/mob-flutter-clean-bloc-riverpod.git"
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
  printf '  - %s: %s\n' "State Management Choice" "Riverpod 2.x (code-gen) or flutter_bloc with Equatable/Freezed."
  printf '  - %s: %s\n' "Domain Entities & APIs" "Core business models, REST/GraphQL endpoints, and local storage needs."
  printf '  - %s: %s\n' "Routing Strategy" "GoRouter or AutoRoute declarative configuration with auth redirects."
  printf '  - %s: %s\n' "Testing Targets" "Required unit, bloc/provider, and golden widget test coverage thresholds."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Clean Architecture folder structure with domain/data/presentation separation."
  printf '%s\n' "2. [ ] Sealed state models and repository abstractions with DTO mappers."
  printf '%s\n' "3. [ ] Declarative GoRouter setup with typed route parameters and auth redirect."
  printf '%s\n' "4. [ ] Passing flutter analyze and unit/widget test suite."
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
