# BBVC TSD React Starter Kit 🚀

A modern, production-ready React starter kit built with React Router v7, TypeScript, and a comprehensive set of tools for building scalable web applications.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Main Libraries](#main-libraries)
- [Development](#development)
 - [Commit Message Rules](#commit-message-rules)
- [Testing](#testing)
- [Building & Deployment](#building--deployment)

## ✨ Features

- ⚡️ **React Router v7** - Modern routing with React Router
- 🎨 **Ant Design** - Enterprise-grade UI components
- 🌍 **i18next** - Internationalization support
- 📝 **TypeScript** - Type-safe development
- 🎯 **React Hook Form** - Performant form management
- 🔄 **TanStack Query** - Powerful async state management
- 🧪 **Vitest** - Fast unit testing with coverage
- 🔍 **Biome** - Fast linter and formatter
- 🎭 **Zustand** - Lightweight state management
- 🔐 **Remix Auth** - Authentication handling
- 🐳 **Docker** - Containerization support
- 🪝 **Lefthook** - Git hooks management

## 🛠 Tech Stack

### Core
- **React 19** - Latest React with modern features
- **TypeScript 5.9** - Static type checking
- **Vite 7** - Next-generation frontend tooling
- **React Router 7** - Client and server-side routing

### UI & Styling
- **Ant Design 5** - Component library
- **Tailwind CSS 4** - Utility-first CSS framework
- **Emotion** - CSS-in-JS

### State Management
- **TanStack Query** - Server state management
- **Zustand** - Client state management
- **React Hook Form** - Form state management

### Development Tools
- **Biome** - Linting and formatting
- **Vitest** - Unit testing
- **Testing Library** - Component testing
- **Lefthook** - Git hooks
- **React Compiler** - Automatic optimization

### Utilities
- **Axios** - HTTP client
- **Day.js** - Date manipulation
- **Zod** - Schema validation
- **ArkType** - Runtime type validation
- **es-toolkit** - Modern utility library

## 📁 Project Structure

```
BBVC-TSD-FE-React-Starter-Kit/
├── app/                          # Application source code
│   ├── features/                 # Feature-based modules
│   │   ├── auth/                 # Authentication feature
│   │   │   ├── components/       # Feature-specific components
│   │   │   ├── pages/            # Feature pages
│   │   │   └── services/         # API services
│   │   ├── post/                 # Post management feature
│   │   ├── feed/                 # Feed feature
│   │   ├── locale/               # Localization feature
│   │   └── ui/                   # Reusable UI components
│   ├── shared/                   # Shared resources
│   │   ├── components/           # Shared components
│   │   ├── configs/              # Configuration files
│   │   ├── contexts/             # React contexts
│   │   ├── hooks/                # Custom hooks
│   │   ├── layouts/              # Layout components
│   │   ├── providers/            # App providers
│   │   ├── resources/            # Static resources (CSS, fonts)
│   │   └── utils/                # Utility functions
│   ├── lib/                      # Third-party library configs
│   ├── types/                    # TypeScript type definitions
│   │   ├── enums/                # Enum types
│   │   ├── interfaces/           # Interface definitions
│   │   └── schemas/              # Validation schemas
│   ├── entry.client.tsx          # Client entry point
│   ├── entry.server.tsx          # Server entry point
│   ├── root.tsx                  # Root component
│   └── routes.ts                 # Route definitions
├── public/                       # Static assets
│   └── locales/                  # Translation files
├── build/                        # Production build output
├── coverage/                     # Test coverage reports
├── git_hook/                     # Git hook scripts
├── biome.json                    # Biome configuration
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── react-router.config.ts       # React Router configuration
├── vitest.setup.ts              # Vitest setup
├── lefthook.yml                 # Git hooks configuration
├── Dockerfile                   # Docker configuration
└── package.json                 # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **pnpm** >= 8.x (recommended) or npm/yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BBVC-TSD-FE-React-Starter-Kit
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```

   The app will be available at `http://localhost:5173`

## 📜 Available Scripts

### Development
```bash
# Start development server (macOS/Linux)
pnpm dev

# Start development server (Windows)
pnpm win-dev

# Type checking
pnpm typecheck

# Generate i18n TypeScript types
pnpm gen:i18n-ts
```

### Code Quality
```bash
# Check code with Biome
pnpm check

# Fix code issues automatically
pnpm check:fix
```

### Testing
```bash
# Run tests once
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with UI
pnpm test:ui

# Generate coverage report
pnpm test:coverage
```

### Build & Deployment
```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## 📦 Main Libraries

### React Router v7
Modern full-stack React framework with:
- File-based routing
- Server-side rendering (SSR)
- Code splitting
- Data loading

**Example:**
```typescript
// app/routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("features/home/pages/home.tsx"),
  route("about", "features/about/pages/about.tsx"),
  route("auth/login", "features/auth/pages/login.tsx"),
] satisfies RouteConfig;
```

### Ant Design
Enterprise UI component library:
```typescript
import { Button, Form, Input } from 'antd';

function LoginForm() {
  return (
    <Form>
      <Form.Item name="username">
        <Input placeholder="Username" />
      </Form.Item>
      <Button type="primary" htmlType="submit">
        Login
      </Button>
    </Form>
  );
}
```

### TanStack Query
Powerful data fetching and caching:
```typescript
import { useQuery } from '@tanstack/react-query';

function Posts() {
  const { data, isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  if (isLoading) return <div>Loading...</div>;
  return <div>{data.map(post => <Post key={post.id} {...post} />)}</div>;
}
```

### React Hook Form
Efficient form management:
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

function MyForm() {
  const { register, handleSubmit } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      <button type="submit">Submit</button>
    </form>
  );
}
```

### i18next
Internationalization:
```typescript
import { useTranslation } from 'react-i18next';

function Welcome() {
  const { t } = useTranslation();
  return <h1>{t('welcome.title')}</h1>;
}
```

## 🔧 Development

### Adding a New Feature

1. Create feature directory:
   ```bash
   mkdir -p app/features/my-feature/{pages,components,services}
   ```

2. Add components, pages, and services
3. Register routes in `app/routes.ts`
4. Add translations to `public/locales/`

### Code Style

This project uses **Biome** for linting and formatting:
- Automatically runs on commit via Lefthook
- Configuration in `biome.json`
- Run manually: `pnpm check:fix`

### Git Hooks

Lefthook manages git hooks:
- **Pre-commit**: Runs linting on staged files
- **Commit-msg**: Validates commit message format
- Configuration: `lefthook.yml`

## ✍️ Commit Message Rules

Commit messages are validated by a `commit-msg` hook via Lefthook using the rule defined in [git_hook/commit_msg.js](git_hook/commit_msg.js).

### Format

- With ticket(s): `(PROJ-123[,PROJ-456,...]):[TYPE]: Message`
- Without ticket: `[TYPE]: Message`

Where `TYPE` is one of:

`FIX`, `FEAT`, `WIP`, `NONE`, `CHORE`, `CHANGE`, `UPDATE`, `REFACTOR`, `DOC`, `ADD`, `TEST`, `STYLE`.

Requirements:
- Include the colon separators exactly as shown.
- Add a space after the second colon before the message text.
- Message must contain at least one non-empty character.

### Examples

```text
1. [FIX]: Some text
2. (PROJ-123,PROJ-432,PROJ-1344):[FIX]: Some text
3. (PROJ-123):[FIX]: Some text
```

### Regex (for reference)

```regex
^\s?(?:\((PROJ-\d+(?:,PROJ-\d+)*)\):)?\[(FIX|FEAT|WIP|NONE|CHORE|CHANGE|UPDATE|REFACTOR|DOC|ADD|TEST|STYLE)]:\s.+
```

## 🧪 Testing

### Writing Tests

```typescript
// app/shared/utils/date-format.test.ts
import { describe, it, expect } from 'vitest';
import { formatDate } from './date-format';

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2024-01-01');
    expect(formatDate(date)).toBe('01/01/2024');
  });
});
```

### Running Tests

```bash
# Run all tests
pnpm test

# Watch mode for development
pnpm test:watch

# Coverage report
pnpm test:coverage
```

Coverage reports are generated in the `coverage/` directory.

## 🏗 Building & Deployment

### Production Build

```bash
pnpm build
```

Creates optimized build in `build/` directory with:
- `build/client/` - Client-side assets
- `build/server/` - Server bundle

### Running Production Build

```bash
pnpm start
```

### Docker Deployment

```bash
# Build Docker image
docker build -t bbvc-tsd-react-app .

# Run container
docker run -p 3000:3000 bbvc-tsd-react-app
```

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_URL=https://api.example.com
VITE_API_TIMEOUT=30000

# Feature Flags
VITE_ENABLE_DEVTOOLS=true

# Authentication
VITE_AUTH_DOMAIN=auth.example.com
```

## 📝 License

[Your License Here]

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support, email [your-email] or open an issue in the repository.
