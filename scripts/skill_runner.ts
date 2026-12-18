import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
