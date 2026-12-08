# Danksradar

**Everything that moves, on your radar.**

The website and admin platform for **Danksradar Limited**, a subsidiary of Dankslite Limited, with its head office at House No. A0-155-3621, New Baakoyeden, Obuasi, Ghana.

## About the site

Danksradar provides vehicle tracking and fleet intelligence for businesses and vehicle owners across West Africa, from private car owners to large commercial and industrial fleets. It combines GPS tracking, AI video safety, sensors and data analytics, using technology from **Jimi IoT**, **Targa Telematics**, **Teltonika** and **Lytx**, and installs and supports every device through its team in Ghana.

On the website, visitors can:

- **Explore 10 solutions:** fleet tracking, vehicle security, AI video safety, driver performance, managed monitoring, fuel and maintenance, asset and cargo monitoring, warehouse safety, specialised solutions, and integration
- **See who we serve and how we work:** 14 industries, client results, and the six-step approach from assessment to support
- **Compare management platforms:** Tracksolid (Jimi IoT), Targa Telematics and Lytx DriveCam
- **Browse products:** search and filter devices by partner and category, with a page and photo for each device
- **Meet the partners:** what each partner has achieved and the devices it offers
- **Get in touch:** request a demo, ask for a quote, send a message or chat on WhatsApp

In the admin panel, staff can:

- add, edit, publish or hide products, partners and platforms, with photos, without touching code
- see every demo request, quote request and message, and mark each one *new*, *contacted*, *won* or *lost*
- update the phone number, email, address and WhatsApp number shown across the site

## Projects

```
danksradar/
├── frontend/   the public website (Next.js + Tailwind CSS), port 3001
└── backend/    admin panel, MySQL database and API (Strapi 5), port 1337
```

## How it works

```
Visitor ──> frontend ──(forms: POST /api/forms/...)──────> backend ──> MySQL
                     <──(content: GET /api/products...)──        └──> email (Resend)
Staff ──> backend /admin
```

- The **frontend** shows the website. It loads products, partners, platforms and contact details from the backend and refreshes them every minute. If the backend can't be reached, it shows built-in content, so the site never goes blank.
- The **backend** stores everything in MySQL, serves content to the website, receives the forms, and emails the sales team and the visitor.
- **Staff** work in the admin panel at `/admin`.

## Run the project

You need **Node.js 22+**, **MySQL 8** (or MariaDB 10.6+) and **Git**.

### 1. Get the code

```bash
git clone https://github.com/maabu025/Danksradar.git
cd Danksradar
```

### 2. Create the database (once)

In MySQL Workbench or the MySQL command line, signed in as `root`:

```sql
CREATE DATABASE danksradar CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'danksradar'@'localhost' IDENTIFIED BY 'choose-a-password';
GRANT ALL ON danksradar.* TO 'danksradar'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Start the backend (terminal 1)

```bash
cd backend
npm install
copy .env.example .env      # Mac/Linux: cp .env.example .env
```

Open `backend/.env` and set `DATABASE_PORT` and `DATABASE_PASSWORD` to match your MySQL. Then:

```bash
npm run develop
```

Open **http://localhost:1337/admin** and sign in (or create the first admin account on a new database).

### 4. Load the starter content (terminal 2, only on a new database)

```bash
cd backend
npm run seed
```

### 5. Start the website (terminal 3)

```bash
cd frontend
npm install
copy .env.example .env      # Mac/Linux: cp .env.example .env
npm run dev
```

Open **http://localhost:3001**.

### The two must agree on addresses

- frontend `NEXT_PUBLIC_API_URL` = the backend's address (default `http://localhost:1337`)
- backend `FRONTEND_URL` = the frontend's address (default `http://localhost:3001`), otherwise the browser blocks the forms

## Settings (.env)

Each project reads its settings from a `.env` file made from its `.env.example`. **Never commit `.env` files**; Git ignores them.

**backend/.env**

| Variable | What it is |
| --- | --- |
| `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD` | MySQL connection |
| `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `ENCRYPTION_KEY` | Secret keys (on the server, use long random values: `openssl rand -base64 32`) |
| `PUBLIC_URL` | The backend's address |
| `FRONTEND_URL` | The website address(es) allowed to call the API, comma-separated |
| `RESEND_API_KEY`, `EMAIL_FROM`, `SALES_EMAIL` | Email sending (empty key: emails are printed in the terminal) |
| `TURNSTILE_SECRET_KEY` | Cloudflare spam check (empty: switched off) |

**frontend/.env**

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The website's address |
| `NEXT_PUBLIC_API_URL` | The backend's address |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare spam check site key (empty: hidden) |

## Useful commands

| Where | Command | What it does |
| --- | --- | --- |
| `frontend/` | `npm run dev` | Runs the website with live reload |
| `frontend/` | `npm run build` then `npm run start` | Production build and server |
| `backend/` | `npm run develop` | Runs the admin panel and API with live reload |
| `backend/` | `npm run build` then `npm run start` | Production build and server |
| `backend/` | `npm run seed` | Loads the starter content into an empty database |

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Strapi 5 · MySQL 8 · Resend · Cloudflare Turnstile

---

**Danksradar** · a subsidiary of Dankslite · Obuasi, Ghana
