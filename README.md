# InsightFlow

Analytics dashboard for revenue, orders, and customers.

## Run the app

**With Docker (recommended)**

```bash
cd insightflow
cp .env.example .env
docker compose up --build
```

Wait until all services start. Open http://localhost:5173

If Docker reports a port is already in use, edit `.env` and change `HOST_SERVER_PORT` or `HOST_CLIENT_PORT`, then run `docker compose up --build` again.

The API runs on port 3002 by default in Docker (to avoid conflicts with other local services on 3001). The app UI is at http://localhost:5173

**Without Docker**

You need Node.js 22+ and MongoDB running locally.

```bash
# Terminal 1 — backend
cd insightflow/server
cp ../.env.example .env
npm install
npm run dev

# Terminal 2 — frontend
cd insightflow/client
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:5173

**Demo account**

- Email: `demo@insightflow.com`
- Password: `Demo123!`

## User guide

**Log in**

Use the demo account above, or click Register to create your own.

The app starts with no orders. You add your own data.

**Dashboard**

Revenue and orders are calculated from the orders you create. Charts update as you add, edit, or delete orders.

Use the buttons at the top right (7 days, 30 days, 90 days) to change the date range.

The Customers card has + and − buttons to adjust your customer count manually.

**Orders**

Go to Orders in the sidebar.

- Click **Create order** to add a new order (customer, status, line items)
- Search by order number or customer name
- Filter by status and date range
- Sort by status, amount, or date (click the column header)
- Use the edit or delete icons on a row, or open an order and use Edit / Delete

Deleting an order updates the dashboard charts.

**Dark mode**

Click the sun/moon icon in the top bar to switch between light and dark mode.

**Log out**

Click Log out at the bottom of the sidebar.
