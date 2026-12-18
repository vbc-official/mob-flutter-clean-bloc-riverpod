---
name: mob-flutter-clean-bloc-riverpod
description: >-
  Use when: Designing a multi-team Flutter codebase with strict separation between UI and domain logic. Structures scalable Flutter applications using Clean Architecture layers, immutable state models, and predictable Riverpod or BLoC state management. Produces: Clean Architecture folder structure with domain/data/presentation separation. | Kích hoạt khi cần: Clean Architecture trong Flutter với Riverpod hoặc BLoC - Tổ chức ứng dụng Flutter dễ mở rộng theo các tầng Clean Architecture, mô hình trạng thái bất biến và quản lý state dự đoán được với Riverpod hoặc BLoC..
---

# Flutter Clean Architecture with Riverpod or BLoC State Management (Clean Architecture trong Flutter với Riverpod hoặc BLoC)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Mobile, Desktop & Extensions | **Repository:** `vbc-official/mob-flutter-clean-bloc-riverpod`
> **VI Summary:** Tổ chức ứng dụng Flutter dễ mở rộng theo các tầng Clean Architecture, mô hình trạng thái bất biến và quản lý state dự đoán được với Riverpod hoặc BLoC.

## 1. When to Use / Khi nào kích hoạt
- Designing a multi-team Flutter codebase with strict separation between UI and domain logic.
- Standardizing state management on Riverpod AsyncNotifier or flutter_bloc.
- Refactoring tight widget-to-HTTP coupling into testable repository and use-case layers.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Enforce the dependency rule: presentation depends on domain, and data implements domain interfaces.
- Model all screen states as sealed unions (loading, data, error) using Freezed or Dart 3 sealed classes.
- Keep Widgets pure and declarative without side effects inside build() methods.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **State Management Choice** | Riverpod 2.x (code-gen) or flutter_bloc with Equatable/Freezed. |
| **Domain Entities & APIs** | Core business models, REST/GraphQL endpoints, and local storage needs. |
| **Routing Strategy** | GoRouter or AutoRoute declarative configuration with auth redirects. |
| **Testing Targets** | Required unit, bloc/provider, and golden widget test coverage thresholds. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Scaffold Layered Feature Folders
  - Create features/<name>/data, domain, and presentation directories with explicit interfaces.
  - Configure dart_code_metrics or custom lints to block data-layer imports inside presentation widgets.

### Step 2: Model Immutable Entities and Failures
  - Define Dart 3 sealed Failure types and Freezed state classes for exhaustive pattern matching.
  - Separate remote DTOs from domain entities using explicit mapper functions.

### Step 3: Implement Repositories and Providers or BLoCs
  - Implement repository interfaces that coordinate remote API clients and local cache sources.
  - Expose AsyncNotifier providers or Bloc/Cubit classes that emit deterministic state transitions.

### Step 4: Wire Declarative GoRouter Navigation
  - Configure GoRouter with ShellRoute for persistent bottom navigation and refreshListenable for auth.
  - Pass only primitive IDs in route paths and resolve full objects inside feature providers.

### Step 5: Write Unit, State, and Widget Tests
  - Test repository error mapping and BLoC/Notifier transitions with mocktail and bloc_test.
  - Verify key user flows with widget tests and rebuild-count assertions.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Never pass BuildContext into BLoC events, Riverpod notifiers, or repository methods.
- Every async state must handle loading, empty, error, and populated states explicitly via switch expressions.
- Keep build() methods under 80 lines by extracting const leaf widgets rather than helper methods.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Triggering network calls inside build() or initState() without lifecycle guards.
- [!] Mutating list or map fields in place inside state classes, preventing Equatable/Riverpod change detection.
- [!] Leaking StreamSubscriptions or TextEditingControllers by omitting dispose() cleanup.

### Verification Checklist
- [ ] Clean Architecture folder structure with domain/data/presentation separation.
- [ ] Sealed state models and repository abstractions with DTO mappers.
- [ ] Declarative GoRouter setup with typed route parameters and auth redirect.
- [ ] Passing flutter analyze and unit/widget test suite.
