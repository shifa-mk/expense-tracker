Here is a complete `README.md` tailored to your Expense Tracker MERN app and Frigga Cloud's submission checklist. Copy it into `C:\dev\expense-tracker\README.md`, and adjust any placeholders (like screenshot filenames or exact `.env` variable names) if yours differ.

```markdown
# Expense Tracker

A full-stack **MERN** web application for tracking personal expenses, filtering by category and month, and monitoring monthly spending against a user-defined budget.

---

## Features

- **Authentication & Authorization**
  - User registration and login with duplicate-email protection.
  - Session management using JWT stored in an `httpOnly` cookie.
  - Logout endpoint that clears the auth cookie.
  - Protected expense routes — users can only view, update, or delete their own expenses.
- **Expense Management**
  - Add, edit, and delete expenses (`amount`, `category`, `date`, `note`).
  - Client-side and server-side validation (e.g., rejects negative amounts).
  - Filter expenses by **category** and **month** (`YYYY-MM`).
  - Clear loading, empty, and error states.
- **Monthly Summary & Budget**
  - View total spending for a selected month.
  - Category-wise spending breakdown.
  - Set a monthly budget and see an over-budget warning when spending exceeds it.
- **Automated Backend Testing**
  - Jest + Supertest integration tests using an isolated database so real data is never modified.

---

## Technologies Used

- **Frontend:** React.js, Vite, React Router, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (`httpOnly` cookie)
- **Testing:** Jest, Supertest
- **AI Development Tool:** [Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0)

---

## Application Architecture

```text
expense-tracker/
├── backend/
│   └── server/
│       ├── tests/
│       │   ├── expense-api.test.js   # Integration tests (auth + expense API)
│       │   └── README.md             # Notes on running backend tests
│       ├── app.js                    # Express app setup (middleware & routes)
│       ├── package.json
│       └── .env.example              # Environment variable template
├── frontend/
│   └── client/
│       ├── src/
│       │   ├── api/                  # API helper configured with credentials
│       │   ├── auth/                 # Auth state / protected route helpers
│       │   ├── components/           # Reusable UI components (forms, navbar)
│       │   ├── pages/                # Login, Register, Dashboard, Expenses
│       │   ├── App.jsx               # Route definitions
│       │   ├── index.css             # Styling
│       │   └── main.jsx
│       └── package.json
├── screenshots/                      # Application screenshots
├── DEV_LOG.md                        # Code0 development log
└── README.md

```

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone [https://github.com/shifa-mk/expense-tracker.git](https://github.com/shifa-mk/expense-tracker.git)
cd expense-tracker

```

### 2. Backend Setup

```bash
cd backend/server
npm install

```

Create a `.env` file in `backend/server/` based on `.env.example` and add your MongoDB connection string, JWT secret, and port:

```env
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
PORT=5000

```

### 3. Frontend Setup

Open a new terminal from the project root:

```bash
cd frontend/client
npm install

```

---

## Running the Application

Start both servers in separate terminals.

**Backend:**

```bash
cd backend/server
npm run dev

```

**Frontend:**

```bash
cd frontend/client
npm run dev

```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

---

## Running Backend Tests

From `backend/server`:

```bash
npm test

```

Latest test run: **7 passed, 7 total** (`tests/expense-api.test.js`)

* Registers a user and rejects a duplicate email
* Logs in with the right password, sets a token cookie, and rejects a wrong password
* Creates an expense for a logged-in user
* Rejects an expense with a negative amount
* Rejects expense requests without a login cookie
* Prevents a second user from updating or deleting the first user's expense
* Returns the selected month total and category breakdown

---

## Screenshots

> Add your screenshots to the `screenshots/` folder and update the filenames below if needed.

* **Login & Register:** `screenshots/auth.png`
* **Dashboard (Summary & Budget):** `screenshots/dashboard.png`
* **Expenses List & Form:** `screenshots/expenses.png`

---

## AI Development Experience (Code0)

I used the **Code0 VS Code Extension** throughout development to speed up scaffolding, testing, and debugging while independently reviewing and verifying every change.

1. **Routing & Authentication Flow (`frontend/client`)**
* *How Code0 helped:* Assisted in setting up React Router routes (`/login`, `/register`, `/dashboard`, `/expenses`), protected route redirects, and the navbar logout flow calling `GET /user/logout`.
* *What I independently verified:* Registered a new user, logged in, inspected the `httpOnly` cookie in browser DevTools, confirmed redirects when logged out, and verified logout.
* *Outcome:* Working client-side auth flow and navigation.


2. **Expenses Page & Filters (`frontend/client/src/pages`)**
* *How Code0 helped:* Helped build the expenses table with edit/delete actions, category and month query filters (`?category=` and `?month=YYYY-MM`), and loading/empty/error states.
* *What I independently verified:* Added, edited, and deleted records and checked the network requests to ensure query parameters matched backend expectations.
* *Outcome:* Clean CRUD workflow with responsive state handling.


3. **Expense Form & Validation (`frontend/client/src/components`)**
* *How Code0 helped:* Assisted with a reusable `ExpenseForm` component for both adding and editing expenses with client-side validation and error display.
* *What I independently verified:* Tested invalid inputs (such as negative amounts) and confirmed API error messages render properly and the list refreshes after saving.
* *Outcome:* Single reusable form for create and update operations.


4. **Dashboard Summary & Budget (`frontend/client/src/pages`)**
* *How Code0 helped:* Helped wire up `GET /expense/summary?month=YYYY-MM`, category breakdown bars in plain CSS, and the budget update form (`PUT /user/budget`).
* *What I independently verified:* Compared displayed totals and category breakdowns against stored expenses and confirmed the over-budget warning triggers correctly.
* *Outcome:* Functional monthly overview without external chart libraries.


5. **Backend Integration Tests (`backend/server/tests/expense-api.test.js`)**
* *How Code0 helped:* Assisted in writing Jest and Supertest integration tests covering registration, login cookies, authorization boundaries, validation, and monthly summaries.
* *What I independently verified:* Executed `npm test` in `backend/server`, confirmed all **7/7 tests pass**, and reviewed the test assertions and database isolation setup.
* *Outcome:* Automated verification of core API workflows and security checks.



---

## Known Limitations

* **Cross-domain cookies:** `sameSite: strict` cookies work reliably on localhost/same-site setups but require adjustment if the frontend and backend are deployed on different domains.
* **Session persistence on refresh:** Without a `/me` endpoint called on initial app load, refreshing the browser resets client-side auth state.
* **Test coverage:** Automated tests currently cover core backend auth, validation, authorization, and summary endpoints; frontend unit/E2E tests are not included.
* **Error/edge handling:** Additional edge cases (e.g., pagination for large expense lists) are out of scope for this version.

```

Once you save `README.md` (and add your screenshots + `DEV_LOG.md`), commit and push:
```powershell
git add README.md
git commit -m "Add README"
git push

```
