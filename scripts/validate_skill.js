#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
