# Karya — project & issue tracker

A Jira-style work tracker for teams: projects, boards, sprints, epics, issues, comments and reports. It is a separate project from Cargo Munim.

## Open it
| Where | How | Accounts |
|---|---|---|
| claude.ai artifact | open the shared link | everyone signs in with their Claude account; the page owner becomes admin, others ask to join or are added by an admin |
| Desktop / laptop | double-click `index.html` | first screen creates the workspace and the admin account (email + password); others create an account and wait for approval. "Explore with sample data" loads a demo (`admin@demo.local` / `demo123`) |

## Features
- **Your work** – assigned to me, worked on, recently viewed, starred projects, notifications (assignments, @mentions, comments, status changes).
- **Projects** – Scrum or Kanban, project key (e.g. `WEB-12`), lead, star, progress; create / edit / delete.
- **Board** – drag cards between columns, swimlanes by assignee or epic, quick filters (people, only mine, recently updated), sprint progress, complete sprint.
- **Backlog** – sprints and backlog, move issues between sprints, inline "type and press Enter" creation, epic filter, start / complete sprint (unfinished work moves on).
- **Timeline** – epics as bars from start to due date, progress, today line.
- **List** – sortable, searchable issue table.
- **Reports** – sprint burndown, velocity, created vs resolved, workload.
- **Project settings** – rename, change lead / type, add / rename / reorder / delete board columns and set their category.
- **Issues** – Epic, Story, Task, Bug, Sub-task; editable summary and description, status, assignee, priority, epic, sprint, story points, labels, due / start dates, flag, sub-tasks, linked issues (blocks / is blocked by / relates / duplicates), web links, time tracking with work log, comments with @mentions, full history, watch, clone, copy link, delete.
- **Filters** – search language such as `project:WEB assignee:me status:open`, quick filters, saved filters, CSV export.
- **Dashboards** – open / in progress / overdue / resolved, created vs resolved, status donut, open issues by project, workload, activity stream.
- **People** – roles (Admin, Member, Viewer), join requests, add people, edit, remove (their open issues become unassigned).
- Keyboard: `C` create, `/` search, `G` then `B` board, `?` shortcuts, `Esc` close. Deep links like `#issue-WEB-5`. Light and dark theme. Works on phones.

## Notes
- Desktop passwords are hashed but stored in this browser — fine for a shared office PC, not server-grade security.
- In the shared online version, roles are enforced by the app; anyone the page is shared with can technically change data.

## Development
Edit `src/karya.html`, then run `./build.sh` to regenerate `index.html`.
