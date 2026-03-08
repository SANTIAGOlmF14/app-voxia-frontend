<!--
SYNC IMPACT REPORT
==================
Version Change: 1.0.0 → 2.0.0
Modified Principles:
  - Principle I: "English-First Specifications" → "Spanish-First Specifications"
    BREAKING CHANGE: Language requirement reversed from English to Spanish
Added Sections: None
Removed Sections: None
Templates Requiring Updates:
  ✅ constitution.md (this file)
  ⚠ spec-template.md (language guidance needs update)
  ⚠ plan-template.md (language guidance needs update)
  ⚠ tasks-template.md (language guidance needs update)
Follow-up TODOs:
  - Existing English specifications (e.g., 001-login-screen) should be translated to Spanish
  - Update workflow documentation to reflect Spanish-first requirement
-->

# VoxIA Frontend Constitution

## Core Principles

### I. Spanish-First Specifications

**All project specifications, documentation, and technical artifacts MUST be written in Spanish.**

- Feature specifications (spec.md files) MUST be in Spanish
- User stories and acceptance criteria MUST be in Spanish
- Technical documentation MUST be in Spanish
- Code comments MUST be in Spanish
- Commit messages MUST be in Spanish
- API documentation MUST be in Spanish

**Rationale**: Spanish is the primary language of the development team and target users. Using Spanish for specifications ensures clear communication within the team, reduces translation overhead, and aligns documentation with the local context and business requirements.

**Exception**: Code itself (variable names, function names, class names) SHOULD use English following industry conventions for better compatibility with frameworks, libraries, and international development standards. User-facing content will naturally be in Spanish as the target language.

---

### II. Clean Code & Design Patterns

**All code MUST follow clean code principles and established design patterns for quality and scalability.**

- Code MUST be readable, self-documenting where possible, and follow single responsibility principle
- Functions and components MUST do one thing well
- Code MUST follow SOLID principles where applicable
- Design patterns (Factory, Observer, Strategy, etc.) MUST be used appropriately to solve recurring problems
- Code MUST be DRY (Don't Repeat Yourself) - extract reusable logic into shared utilities
- Magic numbers and strings MUST be replaced with named constants
- Code MUST be modular and loosely coupled to enable independent testing and reusability
- TypeScript MUST be used with strict mode enabled - no `any` types without explicit justification
- Component composition MUST be preferred over inheritance
- State management MUST follow established patterns (Zustand for global state, React hooks for local state)

**Rationale**: Clean code reduces technical debt, improves maintainability, enables faster onboarding of new developers, and reduces bugs. Design patterns provide proven solutions that the team can recognize and understand quickly.

---

### III. Strategic Documentation (NON-NEGOTIABLE)

**Code MUST be documented when its purpose or implementation is not immediately clear.**

Documentation is REQUIRED for:
- Complex algorithms or business logic that cannot be simplified
- Non-obvious function parameters or return values
- Public APIs and exported functions/components
- Utility functions with specific edge cases or constraints
- Integration points with external services
- Security-critical code sections
- Performance-sensitive code with specific optimizations

Documentation is NOT required for:
- Self-explanatory code with clear variable/function names
- Simple getters/setters
- Obvious CRUD operations
- Standard framework patterns (e.g., Next.js page components following conventions)

**Documentation Format**:
- Use JSDoc/TSDoc format for functions and classes
- Include `@param`, `@returns`, `@throws` where applicable
- Add inline comments for complex logic blocks
- Document WHY, not WHAT (code shows what, comments explain why)

**Rationale**: Over-documentation creates maintenance burden and noise. Strategic documentation focuses on areas where understanding is not obvious from the code itself, providing maximum value with minimum overhead.

## Code Quality Standards

### Type Safety
- TypeScript strict mode MUST be enabled
- All function parameters and return types MUST be explicitly typed
- Type assertions (`as`) MUST be justified with comments
- Prefer interfaces over types for object shapes
- Use discriminated unions for complex state modeling

### Testing Requirements
- Critical business logic MUST have unit tests
- Authentication and authorization flows MUST have integration tests
- User-facing features MUST have acceptance tests matching spec criteria
- Test coverage SHOULD aim for 80%+ on business logic
- Tests MUST be readable and serve as documentation

### Performance Standards
- Components MUST be optimized to prevent unnecessary re-renders
- Images MUST be optimized (Next.js Image component)
- Bundle size MUST be monitored - code splitting for routes
- API calls MUST implement proper loading and error states
- Accessibility (a11y) MUST meet WCAG 2.1 AA standards

### Security Requirements
- Sensitive data (tokens, passwords) MUST NEVER be stored in localStorage
- Authentication tokens MUST be stored in memory or httpOnly cookies
- User input MUST be validated on both client and server
- XSS prevention MUST be enforced (React's built-in escaping + validation)
- CSRF protection MUST be implemented for state-changing operations

## Documentation Requirements

### Code Documentation
- Complex functions MUST include JSDoc comments explaining purpose, parameters, and return values
- Non-obvious algorithms MUST include inline comments explaining the approach
- Integration points MUST document expected data formats and error handling
- Custom hooks MUST document their purpose and usage examples

### Project Documentation
- README MUST be kept up-to-date with setup instructions and project overview
- Architecture decisions MUST be documented in specs or ADR (Architecture Decision Records)
- API contracts MUST be documented (endpoints, payloads, responses)
- Environment variables MUST be documented with purpose and example values

### Specification Documentation
- All features MUST have a spec.md following the specification template
- Specifications MUST be in Spanish and technology-agnostic
- User stories MUST include acceptance criteria in Given-When-Then format
- Success criteria MUST be measurable and testable

## Governance

### Constitution Authority
This constitution supersedes all other development practices and guidelines. When conflicts arise between this constitution and other documentation, the constitution takes precedence.

### Amendment Process
- Amendments MUST be proposed with clear rationale
- Major changes (new principles, removed principles) require version bump to MAJOR
- Minor changes (expanded guidance, new sections) require version bump to MINOR
- Clarifications and typo fixes require version bump to PATCH
- All amendments MUST update the LAST_AMENDED_DATE
- Amendments MUST include a Sync Impact Report identifying affected templates

### Compliance Verification
- All code reviews MUST verify compliance with constitution principles
- Violations MUST be addressed before merge
- Exceptions MUST be explicitly documented and justified
- Regular audits SHOULD be conducted to ensure ongoing compliance

### Template Synchronization
- Changes to principles MUST be reflected in affected templates:
  - `.specify/templates/spec-template.md` - specification structure and requirements
  - `.specify/templates/plan-template.md` - planning and design artifact requirements
  - `.specify/templates/tasks-template.md` - task categorization and quality gates
- Template updates MUST maintain backward compatibility where possible
- Breaking template changes MUST include migration guidance

**Version**: 2.0.0 | **Ratified**: 2026-03-07 | **Last Amended**: 2026-03-07
