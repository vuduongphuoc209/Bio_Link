# Bio Link

Personal portfolio built with Next.js 16, React, TypeScript, and SCSS Modules. The application uses the Pages Router.

## Development

```bash
npm install
npm run dev
```

The development server runs at [http://localhost:4000](http://localhost:4000).

Run the production build and lint checks with:

```bash
npm run build
npm run lint
```

## Profile content

Profile details and skill groups live in `src/data/profile.ts`; project links and technology stacks live in `src/data/projects.ts`. Update these files when verified information changes. English and Vietnamese interface copy is in `src/contexts/i18n.tsx`.

The contact form validates its fields and opens a prefilled email in the visitor's email application. It does not send or store messages on a server.

## Admin and persistence

There is currently no database, authentication provider, or protected admin API in this repository. An admin dashboard is therefore not exposed: a client-only editor would not securely persist changes or protect profile data.

For a self-hosted, no-paid-service admin implementation, use PostgreSQL with Prisma migrations and a server-verified Auth.js session. Store admin credentials in the database with Argon2id password hashes, provision the first administrator through a private one-time CLI command, and authorize every CRUD API on the server. Keep database credentials and auth secrets in deployment environment variables; never send them to the browser. Add rate limiting and audit logging before exposing the login publicly.

The database host and admin-account provisioning method need to be chosen before implementing the protected dashboard and CRUD APIs.
