# Auth & Roles Implementation Plan

Teaching project: Express + MongoDB/Mongoose backend, static HTML frontend.
Goal: add authentication (register/login with hashed passwords), JWT, auth middleware, and role-based authorization (`admin`, `cashier`).

---

## Current State (before starting)

- `backend/model/User.js` already has `role` with enum `["admin", "cashier"]` and default `"cashier"`.
- Passwords are stored as **plain text** (including from `seed.js`).
- No `register` or `login` endpoints.
- No JWT, no auth middleware, no role checks.
- `PUT /api/users/:id` currently lets any caller update `password` or `role` — security hole to fix.
- `backend/.env` is git-ignored; `JWT_SECRET` will go there.

Key concept to review first:
- **Authentication** = who are you? (login, token)
- **Authorization** = what are you allowed to do? (roles, 403)

---

## Phase 1 — Install and configure

- [ ] Install `bcryptjs` and `jsonwebtoken` in `backend/`.
- [ ] Add to `backend/.env`:
  - `JWT_SECRET=<long random string>`
  - `JWT_EXPIRES_IN=1d`
- [ ] Confirm `.env` is still ignored by git and the server still starts with `npm run dev`.

**Checkpoint:** server runs, `process.env.JWT_SECRET` is loaded.

---

## Phase 2 — Register with hashed passwords

- [ ] Add `registerUser` controller:
  - Validate `username`, `email`, `password`.
  - Reject duplicate email.
  - Hash password with `bcrypt.hash` (salt rounds ~10).
  - Save user (role defaults to `cashier`).
- [ ] Add public route `POST /api/users/register` (or `/api/auth/register`).

**Checkpoint:** new user in DB shows a `$2b$...` hash, never plain text.

---

## Phase 3 — Login and issue JWT

- [ ] Add `loginUser` controller:
  - Find user by email.
  - `bcrypt.compare` password; return 401 on mismatch.
  - Sign token with payload `{ id, role }` using `JWT_SECRET`.
  - Return token (and optionally basic user info).
- [ ] Add public route `POST /api/users/login`.

**Checkpoint (Postman):** valid login returns a token; wrong password returns 401.

---

## Phase 4 — Auth middleware

- [ ] Create `backend/middleware/authMiddleware.js`:
  - Read `Authorization: Bearer <token>`.
  - Verify token with `JWT_SECRET`.
  - Attach decoded payload to `req.user`.
  - Call `next()`; return 401 for missing/invalid/expired token.
- [ ] Add a temporary protected test route to verify.

**Checkpoint:** protected route returns 200 with token, 401 without it.

---

## Phase 5 — Role middleware

- [ ] Create `backend/middleware/roleMiddleware.js`:
  - Factory pattern: `authorize("admin")` returns middleware.
  - Check `req.user.role` against allowed roles.
  - Return 403 when denied.
- [ ] Chain after auth middleware: `auth, authorize("admin")`.

**Checkpoint:** cashier token gets 403 on an admin-only route; admin token gets 200.

---

## Phase 6 — Apply to existing routes

- [ ] Public: `POST /register`, `POST /login`.
- [ ] Logged-in only: `GET /api/users/:id` (ideally self, or admin).
- [ ] Admin only: `GET /api/users`, role changes, deletes.
- [ ] Fix `updateUser`: strip `role` and `password` from the body unless the caller is an admin.

**Checkpoint:** every route has an explicit access level.

---

## Phase 7 — Seed and test

- [ ] Update `seed.js` to hash the admin password before saving.
- [ ] Re-seed the database.
- [ ] Postman checklist:
  - [ ] Register new cashier.
  - [ ] Login as cashier.
  - [ ] Call protected route with token → 200.
  - [ ] Call protected route without token → 401.
  - [ ] Call admin-only route as cashier → 403.
  - [ ] Login as admin and call admin-only route → 200.

---

## Phase 8 — Frontend integration

- [ ] Store token after login.
  - Recommended for teaching: `localStorage` + `Authorization: Bearer <token>`.
  - Note for production: httpOnly cookies are safer against XSS.
- [ ] Add `Authorization` header to authenticated `fetch` calls.
- [ ] Handle 401 (send back to login) and 403 (show "not allowed") in the UI.
- [ ] Hide admin-only UI for cashiers (UI only — server must still enforce).

---

## Decisions To Confirm Before Coding

1. **Token transport:** Bearer header + `localStorage` (recommended, simpler demo) or httpOnly cookie?
2. **Route layout:** keep auth under `/api/users`, or create separate `/api/auth` for register/login?

---

## Suggested Order To Implement

Phase 1 → Phase 2 → Phase 3 (auth works) → Phase 4 → Phase 5 (middleware works) → Phase 6 (protect routes) → Phase 7 (test) → Phase 8 (frontend).
