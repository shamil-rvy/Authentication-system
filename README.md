# Authentication App

## What is this for?

This is a small React practice project for learning how login and registration work. It has a login page, a register page, and a dashboard that only signed-in users can open. React Context keeps track of the signed-in user, and JSON Server saves account details in a local file.

## Live preview

The interface is deployed on Vercel. Login and registration use the local JSON Server, so those features work when the app is run on your computer with `npm start`.

## Start the project

1. Install [Node.js](https://nodejs.org/) if needed.
2. Open this folder in VS Code.
3. Run `npm install` once in the terminal.
4. Run `npm start` to start the website and JSON Server together.
5. Open the local Vite address, usually `http://localhost:5173`.

Sample account: `john@example.com` / `password123`.

## What's included?

- `src/pages` — login, register, and dashboard screens.
- `src/contexts` — shared sign-in state.
- `src/services` — Axios calls to JSON Server.
- `src/components` — reusable messages and protected routes.
- `src/utils` — form validation.
- `db.json` — sample account data.
- `routes.json` — custom `/api/*` routes that point to JSON Server's user routes.

The username check runs while typing. The dashboard can simulate email verification, and the forgot-password form changes the password in the local demo database. There is only one collection, so there are no collection relationships to configure.

## A note about this demo

This is for learning on your own computer. JSON Server stores passwords as plain text, so do not enter real passwords or private information.
