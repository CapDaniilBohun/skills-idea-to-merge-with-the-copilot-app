# Copilot instructions

Project context Copilot should apply to every session in this repository.

## Stack

- Framework: Astro (static output).
- Language: TypeScript.
- Styling: plain CSS in the base layout.

## Conventions

- Keep components small and focused.
- Prefer semantic HTML and accessible markup.
- Do not close, or add closing keywords for, the exercise walkthrough issue (issue #1) in any pull request. The exercise's GitHub Actions workflows manage that issue. When you open a pull request for app work, link only the specific app work-item issue you are implementing.

## Persistence and hydration rules

- The application is built with Astro and TypeScript.
- Persist bookmarks in browser `localStorage`.
- Run browser-only code behind a client-side boundary using Astro's `client:load` directive or an inline `<script>`.
- Never access `localStorage` during server-side rendering (SSR).
