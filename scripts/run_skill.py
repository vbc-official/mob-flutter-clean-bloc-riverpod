#!/usr/bin/env python3
"""Python runner and input validator for mob-flutter-clean-bloc-riverpod."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "077",
  "slug": "mob-flutter-clean-bloc-riverpod",
  "title": "Flutter Clean Architecture with Riverpod or BLoC State Management",
  "description": "Structures scalable Flutter applications using Clean Architecture layers, immutable state models, and predictable Riverpod or BLoC state management.",
  "category": "Mobile, Desktop & Extensions",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "State Management Choice",
      "detail": "Riverpod 2.x (code-gen) or flutter_bloc with Equatable/Freezed."
    },
    {
      "field": "Domain Entities & APIs",
      "detail": "Core business models, REST/GraphQL endpoints, and local storage needs."
    },
    {
      "field": "Routing Strategy",
      "detail": "GoRouter or AutoRoute declarative configuration with auth redirects."
    },
    {
      "field": "Testing Targets",
      "detail": "Required unit, bloc/provider, and golden widget test coverage thresholds."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Scaffold Layered Feature Folders",
      "actions": [
        "Create features/<name>/data, domain, and presentation directories with explicit interfaces.",
        "Configure dart_code_metrics or custom lints to block data-layer imports inside presentation widgets."
      ]
    },
    {
      "stepTitle": "Model Immutable Entities and Failures",
      "actions": [
        "Define Dart 3 sealed Failure types and Freezed state classes for exhaustive pattern matching.",
        "Separate remote DTOs from domain entities using explicit mapper functions."
      ]
    },
    {
      "stepTitle": "Implement Repositories and Providers or BLoCs",
      "actions": [
        "Implement repository interfaces that coordinate remote API clients and local cache sources.",
        "Expose AsyncNotifier providers or Bloc/Cubit classes that emit deterministic state transitions."
      ]
    },
    {
      "stepTitle": "Wire Declarative GoRouter Navigation",
      "actions": [
        "Configure GoRouter with ShellRoute for persistent bottom navigation and refreshListenable for auth.",
        "Pass only primitive IDs in route paths and resolve full objects inside feature providers."
      ]
    },
    {
      "stepTitle": "Write Unit, State, and Widget Tests",
      "actions": [
        "Test repository error mapping and BLoC/Notifier transitions with mocktail and bloc_test.",
        "Verify key user flows with widget tests and rebuild-count assertions."
      ]
    }
  ],
  "rules": [
    "Never pass BuildContext into BLoC events, Riverpod notifiers, or repository methods.",
    "Every async state must handle loading, empty, error, and populated states explicitly via switch expressions.",
    "Keep build() methods under 80 lines by extracting const leaf widgets rather than helper methods."
  ],
  "pitfalls": [
    "Triggering network calls inside build() or initState() without lifecycle guards.",
    "Mutating list or map fields in place inside state classes, preventing Equatable/Riverpod change detection.",
    "Leaking StreamSubscriptions or TextEditingControllers by omitting dispose() cleanup."
  ],
  "checklist": [
    "Clean Architecture folder structure with domain/data/presentation separation.",
    "Sealed state models and repository abstractions with DTO mappers.",
    "Declarative GoRouter setup with typed route parameters and auth redirect.",
    "Passing flutter analyze and unit/widget test suite."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
