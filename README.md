# The Wild Oasis

**Work in progress:** This project is still under development.

A React application for managing cabins and guest bookings at The Wild Oasis.
It uses Supabase for authentication, data, and image storage.

## Preview

![The Wild Oasis login page](public/login-preview.png)

## What it does

- View, filter, and sort bookings; inspect booking details, check guests in and
  out, and delete bookings. Check-in includes payment confirmation and an
  optional breakfast charge.
- Create, edit, duplicate, delete, filter, and sort cabins.
- Create user accounts and update the current user's name, password, and avatar.
- Update booking settings, including stay length, guest limits, and breakfast
  price.

The dashboard currently contains placeholder content rather than analytics.
Most pages require a signed-in user.

## Getting started

### Prerequisites

- Node.js 22 or later and npm. The locked Supabase client requires Node.js 22.
- Access to a compatible Supabase project and a user account that can sign in.

### Install and run

```bash
git clone https://github.com/lbento27/the-wild-oasis.git
cd the-wild-oasis
npm ci
npm run dev
```

Vite opens the app in a browser and prints the local URL in the terminal. Sign in
with an account available in the configured Supabase project; the prefilled
login values in the form are not guaranteed to work.

### Supabase setup

The Supabase URL and public client key are currently configured directly in
[`src/services/supabase.js`](src/services/supabase.js), not through environment
variables. Running the app as checked in connects to that configured project
and may read or modify its data. To use your own project, replace those values
with your project's URL and public client key; do not put a service-role key in
browser code.

The app expects `bookings`, `cabins`, `guests`, and `settings` tables, with
relationships between bookings, cabins, and guests. It also expects a single
settings row with `id` 1 and the `cabin-images` and `avatars` storage buckets.
Configure Supabase Auth and appropriate database and storage access policies
for the operations the app performs. The repository does not include database
migrations or a complete schema/setup script, so a new Supabase project is not
ready to use without recreating the expected schema, relationships, and policies
from the application code.

The **Users** page is protected, so the first sign-in account must already exist
in Supabase Auth. Further accounts can be created from the app; email
verification depends on the project's Auth settings.

> **Warning:** The sidebar's sample-data buttons modify the connected database.
> **Upload ALL** deletes existing bookings, guests, and cabins before inserting
> sample data. **Upload bookings ONLY** deletes existing bookings before
> inserting sample bookings. Use these controls only with a disposable database.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist`. |
| `npm run preview` | Preview a production build locally. |
| `npm run lint` | Run ESLint on JavaScript and JSX files. |

## Project structure

- `src/pages` and `src/App.jsx` define pages and routes.
- `src/features` contains booking, cabin, authentication, and settings UI.
- `src/services` contains Supabase data and authentication operations.
- `src/ui`, `src/styles`, and `src/hooks` contain shared interface code.
- `src/data` contains sample data and the uploader.

The interface uses React Router, TanStack Query, styled-components, and React
Hook Form, with Vite as the development and build tool.
