# Expense Tracker (MERN)

<!-- TODO: one or two lines on the problem this solves, in your own words. -->

## Features
<!-- TODO: list what you actually built. -->

## Tech Stack
MongoDB, Express.js, React.js, Node.js, JWT (httpOnly cookie), bcryptjs

## Architecture
```
server/   controllers, models, routes, middlewares, utils, tests
client/   React app (pages, components, API helpers)
```

## Setup
<!-- TODO: fill in after you test the steps on a clean clone. -->
1. `cd server && npm install`, then copy `.env.example` to `.env` and fill in the values
2. `npm run dev`
3. `cd client && npm install && npm run dev`

## API
| Method | Route | Description |
|---|---|---|
| POST | /api/v1/user/register | Create account |
| POST | /api/v1/user/login | Log in |
| GET | /api/v1/user/logout | Log out |
| PUT | /api/v1/user/budget | Set monthly budget |
| GET/POST | /api/v1/expense | List (filter by category, month) / add |
| PUT/DELETE | /api/v1/expense/:id | Update / delete |
| GET | /api/v1/expense/summary?month=YYYY-MM | Monthly totals |

## Screenshots
<!-- TODO -->

## How I used Code0
<!-- TODO: 3 to 5 specific tasks, taken from DEV_LOG.md. -->

## Known limitations
<!-- TODO: be honest. -->
