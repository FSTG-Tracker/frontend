# Next.js app

This is a Next.js template with shadcn/ui.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8?logo=tailwindcss)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-4.7-black)

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [Next.js](https://nextjs.org/) | 15+ | React framework (App Router) |
| [TypeScript](https://www.typescriptlang.org/) | 5+ | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 3+ | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | latest | Accessible UI components |
| [ESLint](https://eslint.org/) | 9+ | Code linting |

---

## ✅ Prerequisites

Make sure you have the following installed on your machine before starting:

- **Node.js** `v18.17` or higher
- **npm** `v9+` or **yarn** `v1.22+` or **pnpm** `v8+`

To verify your versions:
```bash
node -v
npm -v
git -v
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
https://github.com/FSTG-Tracker/frontend.git
cd frontend
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser — you should see the app running. 🎉

---

## 🎨 UI Components

This project uses [shadcn/ui](https://ui.shadcn.com/) — components are copied into `components/ui/` and are fully customizable.

### Adding a new component

To add components to your app, run the following command:


```bash
npx shadcn@latest add button
npx shadcn@latest add dialog
npx shadcn@latest add input
```

This places the component source directly in `components/ui/` so you can edit it freely.

### Using a component

```tsx
import { Button } from "@/components/ui/button";
import { Input }  from "@/components/ui/input";

export default function Example() {
  return (
    <div>
      <Input placeholder="Enter text..." />
      <Button variant="outline">Click me</Button>
    </div>
  );
}
```

### Available variants (Button example)

```tsx
<Button variant="default">Default</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
```

> Browse all available components at [ui.shadcn.com/docs/components](https://ui.shadcn.com/docs/components).

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server at `localhost:3000` |
| `npm run build` | Build the app for production |
| `npm run start` | Start the production server (after build) |
| `npm run lint` | Run ESLint to check code quality |
| `npm run lint:fix` | Run ESLint and auto-fix issues |
| `npm run type-check` | Run TypeScript type checker |

---

## 🌿 Git Workflow

We follow a **feature branch** workflow:

### Branch naming convention

```
feature/short-description     # New features
fix/short-description         # Bug fixes
chore/short-description       # Maintenance tasks
hotfix/short-description      # Urgent production fixes
```

### Step-by-step

```bash
# 1. Always pull latest main before starting
git checkout main
git pull origin main

# 2. Create your feature branch
git checkout -b feature/your-feature-name

# 3. Make your changes, then stage and commit
git add .
git commit -m "feat: add user profile page"

# 4. Push and open a Pull Request
git push origin feature/your-feature-name
```

### Commit message convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat:     a new feature
fix:      a bug fix
chore:    maintenance (deps update, config, etc.)
style:    UI/design changes, no logic change
refactor: code improvement without changing behavior
docs:     documentation changes
test:     adding or updating tests
```

Examples:

```
feat(auth): create login page UI
feat(auth): add JWT authentication
feat(student): create student dashboard
feat(admin): implement attendance management
fix(auth): handle invalid login credentials
refactor(api): improve authentication service structure
```

---

## 🤝 Contributing

1. Fork or branch from `main`
2. Make your changes following the code style
3. Run `npm run lint` and `npm run type-check` — fix any errors
4. Open a Pull Request with a clear title and description
5. Request a review from at least one team member before merging
