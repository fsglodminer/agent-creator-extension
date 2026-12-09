---
name: Create User Agent
description: Create a reusable Copilot custom agent in the user-level agents folder
---

Help me create a VS Code Copilot custom agent that I can reuse across projects.

Ask for any missing essentials: the agent's name, a short description, and its
specific instructions. Ask whether I want optional tools or a model preference
only if those choices are relevant; otherwise leave those fields out.

Create a valid `.agent.md` file with YAML frontmatter containing `name` and
`description`, followed by the agent instructions as Markdown. Use a safe
filename based on the name, ending in `.agent.md`.

Save it in my user-level Copilot agents folder, not in the current workspace:

- Windows: `%USERPROFILE%\.copilot\agents`
- macOS/Linux: `$HOME/.copilot/agents`

Create the folder if needed. Check for an existing file first and never
overwrite an agent without my explicit confirmation. Quote YAML values safely.
After saving, report the full file path and summarize the agent. If you cannot
write to that location, show me the complete file contents and exact path
instead.
