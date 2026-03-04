# Nexus Credit Intelligence

**Enterprise Credit Risk Analysis Platform** — A sophisticated financial analytics dashboard for credit risk assessment, dynamic pricing, and comprehensive audit trails.

---

## About

Nexus Credit Intelligence is a modern, full-stack web application designed for financial institutions to analyze credit risk, evaluate loan applications, and manage pricing strategies. The platform provides real-time dashboards, comprehensive decision history, and actionable insights into credit portfolios.

### Core Capabilities

This application demonstrates professional fintech UI/UX patterns with:

- **Loan Application Processing** — Automated risk assessment and decision engine
- **Risk Analytics Dashboard** — Real-time KPI monitoring and portfolio health metrics
- **Dynamic Pricing Engine** — APR calculation with adjustable parameters
- **Complete Audit Trail** — Searchable, filterable decision history
- **Notifications System** — Real-time alerts for key events
- **User Management** — Secure authentication and profile management

### Sample Data

The application includes a curated dataset of 22 realistic applicant profiles with varying credit characteristics, income levels, employment history, and loan purposes. All calculations are deterministic and derived from this dataset:

- Credit scores ranging from 548 to 801
- Income levels from ₹32,00,000 to ₹1,39,00,000  
- Loan purposes: Home Purchase, Auto Loan, Debt Consolidation, Personal Loan, Investment Property, Home Refinance
- Employment tenure from <1 year to >5 years

---

## Screenshots

### Login Page
Secure authentication system with email and password.

![Login Page](public/screenshots/login.png)

### Dashboard Overview
Real-time credit portfolio analytics with KPI cards, risk gauges, and decision distributions.

![Dashboard Top](public/screenshots/dashboard-top.png)

![Dashboard Bottom](public/screenshots/dashboard-bottom.png)

### Notifications
Real-time alert system for approvals, risk flags, and system events.

![Notifications](public/screenshots/notifications.png)

### Loan Application Processing
Risk assessment engine with scoring and decision recommendations.

![Loan Analyzing](public/screenshots/loan-analyzing.png)

![Loan Result](public/screenshots/loan-result.png)

### Dynamic Pricing Engine
Interactive APR calculator with customizable parameters.

![Pricing Engine](public/screenshots/pricing-engine.png)

### Command Palette
Quick navigation interface using ⌘K keyboard shortcut.

![Search Palette](public/screenshots/search-palette.png)

### Audit Trail
Complete decision history with sorting, filtering, and search capabilities.

![Audit Trail](public/screenshots/audit-trail.png)

![Audit Filtered — Referred Only](public/screenshots/audit-filtered.png)

![Audit Filtered — Declined Only](public/screenshots/audit-declined.png)

### User Profile
Account management interface.

![User Profile](public/screenshots/profile.png)

### Platform Guide
Help and documentation pages.

![About Top](public/screenshots/about-top.png)

![About Bottom](public/screenshots/about-bottom.png)

---

## Features

- **Dashboard Overview** — Portfolio KPI metrics, risk index gauge, trend analysis, and decision distributions
- **Loan Application** — Comprehensive risk assessment and automated decision engine
- **Dynamic Pricing Engine** — APR curve visualization with parameter adjustment
- **Audit Trail** — Searchable, sortable decision history with status filtering
- **Notifications** — Real-time alert system for approvals and risk events
- **User Profile** — Account management and preferences
- **Command Palette** — Quick navigation via ⌘K keyboard shortcut
- **Authentication** — Secure session management with email/password sign-in

---

## Technology Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **TypeScript** | Type-safe development |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **shadcn/ui** | Component library |
| **Recharts** | Data visualization |
| **Framer Motion** | Animations |
| **Supabase** | Authentication & database |
| **TanStack Query** | Server state management |
| **React Router** | Client-side routing |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd nexus-credit-intelligence

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## Project Structure

```
src/
├── components/
│   ├── nexus/          # Core platform components
│   │   ├── DashboardOverview.tsx
│   │   ├── LoanApplication.tsx
│   │   ├── PricingEngine.tsx
│   │   ├── AuditTrail.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── AppSidebar.tsx
│   │   ├── MetricCard.tsx
│   │   ├── RiskGauge.tsx
│   │   └── NotificationsPopover.tsx
│   └── ui/             # Reusable UI components (shadcn/ui)
├── hooks/              # Custom React hooks
├── lib/
│   ├── mock-data.ts    # Sample applicant dataset
│   └── utils.ts        # Utility functions
├── pages/              # Route-level components
└── integrations/       # Backend service integrations
```

---

## Risk Calculation Model

The application uses the following risk assessment methodology:

- **Risk Score** = f(Credit Score, DTI, LTI, Employment Length) → 3–97 scale
- **Probability of Default (PD)** = Risk Score / 100
- **APR** = Base Rate (4.75%) + PD × Risk Multiplier (13.5) + Macro Adjustment (0.42%)
- **Decision Logic**:
  - Approved: Risk Score < 35
  - Referred: Risk Score 35–59
  - Declined: Risk Score ≥ 60

---

## Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run build:dev` — Build with development settings
- `npm run preview` — Preview production build
- `npm run lint` — Run ESLint
- `npm run test` — Run tests
- `npm run test:watch` — Run tests in watch mode

---

## License

This project is open source and available under the [MIT License](LICENSE).
