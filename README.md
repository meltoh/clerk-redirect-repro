# Clerk Sign-In / Sign-Up Redirect Repro

This is a **minimal reproduction** created to demonstrate a **sign-in redirect loop / session persistence issue** when using Clerk with a **Vite + React** setup.

---

## Stack
- **React 19 + TypeScript**
- **Vite 5**
- **@clerk/clerk-react 5.53.4**
- **react-router-dom 7**
- Using Clerk’s **prebuilt UI components** (`<SignIn />`, `<SignUp />`)
- **Pure frontend setup** — no backend integration

---

## Project Structure
restate-repo/
├── src/
│ ├── main.tsx # Entry point: wraps app with <ClerkProvider> + <BrowserRouter>
│ ├── App.tsx # Routes, protected routes, <RequireAuth />
│ └── auth.tsx # <SignInPage /> and <SignUpPage />
├── .env.local # Contains your Clerk publishable key
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts


---

## ⚙️ Setup Instructions

### Clone or unzip this repo
git clone <repo-url> clerk-repro
cd clerk-repro/restate-repo

## install dependencies
pnpm install

VITE_CLERK_PUBLISHABLE_KEY=pk_test_cHJvdWQtdGFkcG9sZS0zNS5jbGVyay5hY2NvdW50cy5kZXYk

## run the project
pnpm dev

## Open in browser
visit -> http://localhost:5173

You should see:

A Home Page with links to Sign In / Sign Up

A Sign-In Page with Clerk prebuilt UI

A Sign-Up Page with Clerk prebuilt UI

A Dashboard page protected by Clerk authentication

## Known Issue/Behavior to reproduce

Problem:
After a successful sign-in/sign-up, the user is redirected back to the sign-in page instead of being routed to /dashboard.

## Steps to Reproduce

Run pnpm dev

Navigate to /sign-in/sign-up

Sign-in/Sign-up with email or Google

Observe:

Clerk handshake occurs

Session cookie appears in browser devtools

User is redirected back to /sign-in instead of /dashboard

## Expected Behavior
After signing in or signing up, the user should be redirected to /dashboard and remain authenticated.

## Actual Behavior
User is redirected back to /sign-in.
Session cookies are set, but useAuth() still reports:

isLoaded: true
isSignedIn: false

## for Clerk Support
Please test:

Sign-in/Sign-up flow → /sign-in/sign-up

Verify cookies in Application tab

Check that useAuth() reports isSignedIn: false despite session cookies

Observe redirect loop back to /sign-in

This behavior reproduces the issue seen in a larger production project using Clerk.