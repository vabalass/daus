# Keystatic Cloud for editor login

The site owner (an architect, not a developer) edits content through Keystatic. We use Keystatic Cloud for sign-in (email login, free up to 3 users) instead of Keystatic's GitHub mode, because GitHub mode would require him to have and manage a GitHub account. Content and images still live in this GitHub repo; Keystatic Cloud only handles authentication, so leaving it later means switching the storage mode in config and moving editors to GitHub accounts, not migrating content.

## Considered Options

- **GitHub mode**: no extra service, but every editor needs a GitHub account with repo access.
- **Local mode**: the developer edits on the owner's behalf; defeats the goal of self-managed content.
- **Keystatic Cloud image hosting**: declined; images stay in the repo and are optimised by Astro, to keep one fewer outside dependency.
