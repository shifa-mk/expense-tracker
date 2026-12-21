# Expense Tracker

A full-stack **MERN** web application for tracking personal expenses, filtering by category and month, and monitoring monthly spending against a user-defined budget.

**GitHub Repository:** https://github.com/shifa-mk/expense-tracker  


---

## Features & Functionality

- **Authentication & Authorization**
  - User registration with duplicate-email validation.
  - Login with JWT stored in an `httpOnly` cookie.
  - Logout endpoint that clears the auth cookie.
  - Protected routes — users can only view, update, or delete their own expenses.
- **Expense Management (CRUD)**
  - Add, edit, and delete expenses (`amount`, `category`, `date`, `note`).
  - Client-side and server-side validation (e.g., rejects negative amounts).
  - Filter expenses by **category** and **month** (`YYYY-MM`).
  - Clear loading, empty, and error states.
- **Monthly Summary & Budget**
  - View total spending for a selected month.
  - Category-wise spending breakdown displayed as simple CSS bars.
  - Set/update a monthly budget (`PUT /user/budget`) with an over-budget warning.
- **Automated Backend Testing**
  - Jest + Supertest integration tests running against an isolated database so real data is never modified.

---

## Technologies Used

- **Frontend:** React.js, Vite, React Router, plain CSS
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
│       │   └── README.md             # Test setup notes
│       ├── app.js                    # Express app setup (middleware & routes)
│       ├── package.json
│       └── .env.example              # Environment variable template
├── frontend/
│   └── client/
│       ├── src/
│       │   ├── api/                  # API helper configured with credentials
│       │   ├── auth/                 # Auth state & protected route helpers
│       │   ├── components/           # Reusable UI components (ExpenseForm, Navbar)
│       │   ├── pages/                # Login, Register, Dashboard, Expenses
│       │   ├── App.jsx               # Route definitions
│       │   ├── index.css             # Styling
│       │   └── main.jsx
│       └── package.json
├── screenshots/                      # Application screenshots
├── DEV_LOG.md                        # Detailed Code0 development log
Setup & Installation
1. Clone the repository
Bash
git clone [https://github.com/shifa-mk/expense-tracker.git](https://github.com/shifa-mk/expense-tracker.git)
cd expense-tracker
2. Backend Setup
Bash
cd backend/server
npm install
Copy .env.example to .env inside backend/server/ and fill in your values:

Code snippet
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
PORT=5000
3. Frontend Setup
Open a new terminal from the project root:

Bash
cd frontend/client
npm install
Running the Application
Run both servers in separate terminals:

Backend:

Bash
cd backend/server
npm run dev
Frontend:

Bash
cd frontend/client
npm run dev
Open the local URL printed in the terminal (typically http://localhost:5173).

Running Backend Tests
From backend/server:

Bash
npm test
Latest result: 7 passed, 7 total (tests/expense-api.test.js)

registers a user and rejects a duplicate email

logs in with the right password, sets a token cookie, and rejects a wrong password

creates an expense for a logged-in user

rejects an expense with a negative amount

rejects expense requests without a login cookie

prevents a second user from updating or deleting the first user expense

returns the selected month total and category breakdown

Screenshots
Login & Register
<img width="805" height="633" alt="image" src="https://github.com/user-attachments/assets/73bff17b-00a4-48ca-ab3e-943ca7075424" />

Dashboard (Monthly Summary & Budget)
<img width="1269" height="805" alt="image" src="https://github.com/user-attachments/assets/68cd2053-d2fd-4dd3-bcbd-5b6217742bcd" />

Expenses List & Filters
<img width="1259" height="579" alt="image" src="https://github.com/user-attachments/assets/0434976f-9a2f-4814-85ac-efc9f58099d2" />

AI Development Experience (Code0)
I used the Code0 VS Code Extension throughout development to assist with scaffolding, UI implementation, testing, and debugging, while independently verifying every change by running the app, inspecting DevTools, and executing automated tests. A full log is also available in DEV_LOG.md.

5 Specific Tasks Using Code0
Routing & Authentication Flow (frontend/client)

How Code0 helped: Assisted in setting up React Router routes (/login, /register, /dashboard, /expenses), managing logged-in user state, redirecting logged-out users to /login, and building a navbar with a logout button calling GET /user/logout.

Independent verification: Registered and logged in, inspected the httpOnly cookie in browser DevTools, confirmed protected redirects, and tested logout.

Outcome: Working client-side auth and navigation flow.

Expenses List & Filters (frontend/client/src/pages)

How Code0 helped: Helped build the Expenses table (date, category, amount, note) with edit/delete buttons, category and month query filters (?category= and ?month=YYYY-MM), and loading/empty/error states.

Independent verification: Tested adding, editing, deleting, and filtering records while checking outgoing query parameters in the Network tab.

Outcome: Responsive CRUD table with working filters and state feedback.

Reusable Expense Form (frontend/client/src/components)

How Code0 helped: Assisted in creating a single ExpenseForm component for both add and edit workflows with client-side validation and API error display.

Independent verification: Submitted valid and invalid values (including negative amounts) and verified that error messages rendered and the list refreshed after saving.

Outcome: Maintainable reusable form component for create and update operations.

Dashboard Summary & Budget (frontend/client/src/pages)

How Code0 helped: Helped wire up GET /expense/summary?month=YYYY-MM, plain CSS category breakdown bars, a month picker, and the budget form (PUT /user/budget).

Independent verification: Checked displayed totals and category bars against stored expenses and verified the over-budget warning triggers when spending exceeds the budget.

Outcome: Clean monthly spending overview with no external chart library required.

Backend Integration Tests (backend/server/tests/expense-api.test.js)

How Code0 helped: Assisted in writing Jest and Supertest integration tests covering registration, login cookies, authorization checks, validation, and monthly summary calculations using an isolated test database.

Independent verification: Ran npm test in backend/server, reviewed the test assertions and isolation logic, and confirmed 7/7 tests passed.

Outcome: Automated verification of core API behavior and security boundaries.

Known Limitations
Cross-domain cookies: sameSite: strict cookies work on localhost/same-site setups but require adjustment if the frontend and backend are deployed on separate domains.

Session persistence on refresh: Refreshing the page clears React auth state unless a /me endpoint is called on initial load.

Test coverage: Automated tests currently cover core backend API flows; frontend unit and E2E tests are not included.

Scale & pagination: Expense listing does not yet include pagination for very large datasets.


### Quick tip for pasting screenshots
1. **Option A (local folder):** Put your images in `C:\dev\expense-tracker\screenshots\` named `auth.png`, `dashboard.png`, and `expenses.png`, then run:
   ```powershell
   git add README.md screenshots/
   git commit -m "Add README and screenshots"
   git push
Option B (even faster): Once README.md is pushed to GitHub, click the pencil (Edit) icon on README.md on GitHub and drag-and-drop your screenshots directly into the editor under the ## Screenshots headings. GitHub will automatically upload them and insert the image links.
└── README.md
