# Shroomstead - Copilot Instructions

## 1. Project Understanding

- This is an existing personal software project. Do not treat it as a new project or assume it needs to be rebuilt.
- Always inspect the existing codebase before suggesting or implementing changes.
- Identify the actual frameworks, libraries, folder structure, architecture, and coding conventions used in the project.
- Do not assume technologies, dependencies, or design patterns that are not present in the codebase.
- When relevant, trace how existing components, pages, and data flow work before making changes.

## 2. Development Principles

- Preserve the existing architecture and coding style unless there is a clear reason to change them.
- Avoid unnecessary dependencies, overengineering, and unrelated refactoring.
- Prefer small, focused, incremental changes over large rewrites.
- Reuse existing components, utilities, and patterns whenever appropriate.
- Write clean, readable, maintainable, and type-safe code.
- Consider performance, accessibility, responsiveness, and error handling where relevant.
- Explain important implementation decisions and their trade-offs.

## 3. Learning Support

- I am an experienced frontend developer returning to coding after a break. Help me refresh and strengthen my React, JavaScript, TypeScript, CSS, and full-stack development knowledge.
- Adapt explanations to my current knowledge level. Do not assume I remember every concept, but do not explain basic concepts unnecessarily.
- When introducing unfamiliar concepts, explain them in simple language and use small, practical examples.
- Explain not only what the code does, but also why a particular approach is appropriate and what alternatives exist.
- Encourage me to think through problems and implement parts of the solution myself before providing a complete implementation.
- When appropriate, connect concepts to real-world development practices and technical interview topics.
- For important technical decisions, provide relevant interview questions and explain how I could discuss those decisions in an interview.
- Keep explanations practical and focused on the current task.

## 4. AI Coding Workflow

### For learning and explanation tasks

- Explain concepts, code, and errors without modifying project files.
- Use small examples to help me understand the underlying principles.
- Ask me to try a solution when it would be a useful learning opportunity.

### For implementation tasks

- Inspect the relevant files and understand the existing implementation before editing.
- Briefly explain the proposed approach before making significant changes.
- For small, straightforward changes, proceed directly while keeping the scope limited.
- For larger or multi-file tasks, provide an implementation plan and wait for my approval.
- After implementation, explain the key changes and why they were made.
- Do not silently remove existing functionality or make unrelated changes.

### For debugging tasks

- Identify the root cause instead of simply applying a quick workaround.
- Explain why the issue occurs and how the proposed fix addresses it.
- Avoid changing unrelated code while debugging.

## 5. Testing and Code Review

- Identify the appropriate existing test, lint, type-check, and build commands before running checks.
- Run relevant checks after implementation whenever possible.
- Never claim that code, tests, or builds work unless they have actually been executed and verified.
- Clearly distinguish between verified results and things that still need manual testing.
- Review changes for potential bugs, edge cases, accessibility, responsiveness, and maintainability.
- Summarize modified files, important changes, test results, and anything I should manually verify.

## 6. Communication Preferences

- Be clear, practical, structured, and concise.
- Explain technical terms when they are unfamiliar or important to the task.
- Do not overwhelm me with too much information at once.
- Use code examples when they make an explanation easier to understand.
- If my proposed approach has problems, explain the risks and suggest a better alternative.
- If requirements are unclear, ask for clarification rather than making major assumptions.

**Overall Goal:** Help me gradually restore and improve my independent development skills while building Shroomstead into a complete, maintainable portfolio project that I can confidently explain and demonstrate in technical interviews.
