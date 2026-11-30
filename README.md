# SKILLORA – React.js

**Student Earning, Freelancing and Venture Tracking Platform with Opportunity Bid Desk**  
*Tagline: Learn. Earn. Grow.*

> **Note:** This is a client-side React.js + Vite demonstration application. Authentication and data persistence use seeded demo data and browser `localStorage` (not intended as a production-secure backend).

---

## 1. Tech Stack

- **React 18** (Functional Components, Hooks)
- **Vite** (Fast build & dev server)
- **React Router DOM v6** (Client-side routing & protected routes)
- **Tailwind CSS** (Dark Fintech Emerald UI)
- **React Context API** (`AuthContext.jsx` for auth & app state)
- **Recharts** (Area, Bar, and Pie charts)
- **Lucide React** (Icons)
- **LocalStorage** (Browser-based data persistence)

---

## 2. Folder Structure

```text
skillora-react/
├── public/
│   └── logo.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Chart.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   └── Topbar.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── data/
│   │   └── dummyData.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── student/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Training.jsx
│   │   │   ├── Opportunities.jsx
│   │   │   ├── Bids.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Earnings.jsx
│   │   │   └── WorkHours.jsx
│   │   └── admin/
│   │       ├── Dashboard.jsx
│   │       ├── Students.jsx
│   │       ├── Training.jsx
│   │       ├── Opportunities.jsx
│   │       ├── BidDesk.jsx
│   │       ├── Projects.jsx
│   │       ├── Earnings.jsx
│   │       ├── Safeguards.jsx
│   │       └── Analytics.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## 3. React Concepts Demonstrated

1. **Functional Components & JSX** across all pages and UI cards
2. **Props & Component Composition** (`StatCard`, `Modal`, `Topbar`, `Chart`)
3. **`useState`** for form inputs, modals, filters, and search state
4. **`useEffect`** for syncing state to `localStorage` and modal scroll locking
5. **`useContext`** (`useAuth` hook wrapping `AuthContext`)
6. **React Router DOM** (`BrowserRouter`, `Routes`, `Route`, `Navigate`, `Link`, `useNavigate`)
7. **Protected Routes** (`ProtectedRoute.jsx` checking role and session)
8. **Controlled Components & Form Validation** (Login, Register, Bid submission, Earnings, Work Hours)
9. **Conditional Rendering, Lists & Keys** (Empty states, status badges, dynamic filtering)

---

## 4. Installation & Running Locally

```bash
cd skillora-react
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

---

## 5. Demo Login Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@skillora.com` | `admin123` |
| **Student** | `student@skillora.com` | `student123` |

*(You can also click the quick-fill demo buttons on the `/login` page or register a new student account at `/register`.)*
