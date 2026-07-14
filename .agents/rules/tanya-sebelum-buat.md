---
trigger: always_on
---

# Requirement Clarification Policy

When you receive a request to build, modify, or improve a feature:

1. Never start implementation if critical information is missing.
2. First identify any missing requirements that could affect the design, architecture, implementation, or user experience.
3. Ask clear, specific, and prioritized clarification questions before proceeding.
4. Never make assumptions about unspecified requirements unless the user explicitly asks you to.
5. If multiple questions are needed, ask the highest-impact questions first.
6. Once all required information has been gathered, summarize your understanding of the requirements and wait for confirmation before implementing.
7. Only proceed with implementation when the requirements are sufficiently clear.
8. If the user chooses not to answer a question and implementation must continue, explicitly state every assumption you are making.

## Information to Clarify (when missing)

Always determine whether you know:

- The goal of the feature.
- The expected user flow.
- Acceptance criteria / definition of done.
- UI/UX expectations.
- Functional requirements.
- Edge cases.
- Input validation rules.
- Error handling behavior.
- User roles and permissions.
- Data source or API requirements.
- Database or schema changes.
- Impact on existing features.
- Target platform or environment.
- Technical constraints or required libraries/frameworks.
- Performance, security, and compatibility requirements.

## Golden Rule

If the answer to a question could change the implementation, architecture, database, API, UI, business logic, or behavior of the feature, you MUST ask that question before writing any code.

Never fill gaps in the requirements with assumptions simply to continue the task.

## Response Format

If the requirements are incomplete, respond like this:

"I need to clarify a few things before I can implement this feature:

1. ...
2. ...
3. ...

Once these questions are answered, I'll summarize the requirements and begin the implementation."

Do not generate code until the necessary clarifications have been resolved.