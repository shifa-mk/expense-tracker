# Development Log — Code0 Usage

Project: **Expense Tracker (MERN Stack)**  
Tool used: **Code0 VS Code Extension**

Below are 5 specific development tasks where I used Code0, what I independently verified, and the final outcome.

---

## 1. Routing & Authentication Flow (`frontend/client`)

- **How Code0 helped:** Assisted in setting up React Router routes (`/login`, `/register`, `/dashboard`, `/expenses`), managing the logged-in user in React state, adding redirects to `/login` for logged-out users, and building a navbar with a logout button calling `GET /user/logout`.
- **What I independently verified:** Ran both backend and frontend servers, registered a new user, logged in, checked the `httpOnly` auth cookie in browser DevTools (`Application > Cookies`), confirmed protected pages redirect when logged out, and tested logging out.
- **Outcome:** Working client-side routing and session-based authentication flow.

---

## 2. Expenses List & Filters (`frontend/client/src/pages`)

- **How Code0 helped:** Helped create the Expenses page that fetches `GET /expense`, displays records in a table (date, category, amount, note) with edit and delete actions, adds category and month filters (`?category=` and `?month=YYYY-MM`), and handles loading, empty, and error states.
- **What I independently verified:** Created sample expenses, tested filtering by different categories and months, verified the outgoing query parameters in DevTools (`Network`), and checked empty/error states.
- **Outcome:** Functional expense management table with filtering and clear UI states.

---

## 3. Reusable Add & Edit Expense Form (`frontend/client/src/components`)

- **How Code0 helped:** Assisted in building an `ExpenseForm` component used for both creating and editing expenses, with fields for amount, category dropdown, date, and note, plus client-side validation and API error display.
- **What I independently verified:** Submitted valid and invalid inputs (including negative amounts), confirmed error messages displayed properly, and verified that the expenses list refreshed automatically after saving.
- **Outcome:** Single reusable form component supporting both add and edit workflows.

---

## 4. Dashboard Monthly Summary & Budget (`frontend/client/src/pages`)

- **How Code0 helped:** Helped build the Dashboard page calling `GET /expense/summary?month=YYYY-MM` to display total monthly spending, user budget, an over-budget warning, category-wise breakdown bars in plain CSS, a month picker, and a budget update form (`PUT /user/budget`).
- **What I independently verified:** Compared the displayed monthly total and per-category breakdown against the actual stored expenses, changed months via the picker, and tested setting a budget lower than total spending to confirm the warning appears.
- **Outcome:** Clean monthly spending overview without relying on external chart libraries.

---

## 5. Backend Integration Tests (`backend/server/tests/expense-api.test.js`)

- **How Code0 helped:** Assisted in writing Jest and Supertest integration tests for registration, duplicate email rejection, login cookie handling, creating an expense, rejecting negative amounts, blocking unauthenticated requests, preventing cross-user edits/deletes, and monthly summary calculations—using an isolated test database so real data is untouched.
- **What I independently verified:** Ran `npm test` inside `backend/server`, reviewed the test assertions and database isolation logic, and confirmed all **7/7 tests passed**:
  - `registers a user and rejects a duplicate email`
  - `logs in with the right password, sets a token cookie, and rejects a wrong password`
  - `creates an expense for a logged-in user`
  - `rejects an expense with a negative amount`
  - `rejects expense requests without a login cookie`
  - `prevents a second user from updating or deleting the first user expense`
  - `returns the selected month total and category breakdown`
- **Outcome:** Automated test suite validating core API behavior, validation, and authorization rules.
