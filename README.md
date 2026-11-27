# Task Management App

A web app for managing projects, epics, tasks, team members, and task statistics. It is the **front end** only — the data comes from a Supabase API. Users can sign up, log in, create projects, invite members, and work with tasks in a board or list view.

---

## What the app can do

- Sign up, log in, reset password, and stay logged in with token refresh
- Create, edit, and browse projects
- Create and manage epics inside a project
- Add and update tasks, with statuses such as To Do, In Progress, Done
- View tasks as a **board** (drag and drop) or as a **list**
- Invite and manage project members
- See statistics and charts for tasks
- Works on desktop and mobile

---

## Pages

| Page | What it does |
| --- | --- |
| `/` | Sends you to the projects page (or to reset password when needed). |
| `/login` | Log in to your account. |
| `/signup` | Create a new account. |
| `/forgot-password` | Ask for a password reset link. |
| `/reset-password` | Set a new password. |
| `/project` | List all your projects. |
| `/project/add` | Create a new project. |
| `/project/{id}/edit` | Edit project details. |
| `/project/{id}/epics` | List epics in a project. |
| `/project/{id}/epics/new` | Create a new epic. |
| `/project/{id}/tasks` | View tasks (board or list). |
| `/project/{id}/tasks/new` | Add a new task. |
| `/project/{id}/members` | Invite and manage team members. |
| `/my-statistics` | See task statistics and charts. |
| `/invite?token=...` | Accept a project invitation link. |

Pages inside `/project` need you to be logged in. If you are not logged in, the app sends you to `/login`.

---

## Technologies

- **Next.js 16** (App Router) and **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Redux Toolkit** (app state)
- **TanStack Query** (API data)
- **React Hook Form** and **Zod** (forms and validation)
- **dnd-kit** (drag and drop)
- **date-fns** and **react-select**
- **react-hot-toast** (notifications)
- **Supabase** (backend API)
- **pnpm** (package manager)

---

## Project structure

```text
.
├── app/                 # Pages and layouts (Next.js App Router)
│   ├── (auth)/          # Login, signup, forgot/reset password pages
│   ├── (dashboard)/     # Projects, epics, tasks, members, statistics pages
│   ├── invite/          # Accept invitation page
│   └── store/           # Redux store and slices
├── components/          # UI components grouped by feature
│   ├── tasks/           # Task board, list, cards
│   ├── epicsList/       # Epics list
│   ├── projectMembers/  # Members and invitations
│   ├── statistics/      # Charts and stats
│   ├── login/ ...       # Auth forms and other feature components
│   └── shared/          # Reusable components (header, sidebar, etc.)
├── hooks/               # Hooks for forms, projects, tasks, statistics
├── customHooks/         # Small reusable hooks
├── lib/                 # API client, constants, helpers
├── schema/              # Zod validation schemas
├── server-actions/      # Server functions calling the backend API
├── types/               # Shared TypeScript types
├── public/              # Images and icons
└── proxy.ts             # Login checks and token refresh
```

---

## How to run it

You need **Node.js 20.9 or newer** and **pnpm**.

```bash
# 1. Install pnpm if you don't have it
npm install -g pnpm

# 2. Install the packages
pnpm install

# 3. Create your environment file (.env.local) with the values below

# 4. Start the app
pnpm dev
```

Open **http://localhost:3000** in your browser.

Other commands:

```bash
pnpm build   # build for production
pnpm start   # run the production build
pnpm lint    # check the code
```

### Environment variables

Create a file named `.env.local` in the project root and add your backend values:

```text
BASE_URL=https://your-supabase-project.supabase.co
API_KEY=your-supabase-api-key
NEXT_PUBLIC_BASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
```

`BASE_URL` and `API_KEY` are required for all API calls. The app will not load projects or allow login without them.

---

## Links

- **Repository:** [github.com/heshaam-alsayed/Task_Management_App](https://github.com/heshaam-alsayed/Task_Management_App)
