# Tassadaq | تَصَدَّق

**Tassadaq** is an Arabic-first charitable platform concept designed to make giving and requesting assistance easier. It brings donors, people in need, and charitable organizations together through a simple, accessible interface.

The platform is built around three main journeys: **donate**, **request help**, and **register an organization that can contribute its services**.

<p align="center">
  <img src="public/logo.png" alt="Tassadaq logo" width="120" />
</p>

## Overview

Tassadaq aims to support charitable initiatives by providing dedicated spaces for:

- **Donors:** choose a donation amount, select a cause, and proceed through a donation flow.
- **People in need:** submit an assistance request, select a relevant category, and provide supporting documents.
- **Organizations:** register their organization, describe the services they can offer, and share contact information.
- **Administrators:** access a dashboard concept for reviewing platform activity and managing donations, requests, and participating organizations.

The interface is in Arabic and uses a right-to-left (RTL) layout.

## Main Features

### 1. Home page

- Three entry points for donors, people requesting assistance, and charitable organizations.
- Dedicated visual panels and responsive layouts.
- Arabic Quranic verses introducing the charitable purpose of the platform.

### 2. Donation flow

- Select or enter a donation amount.
- Choose a cause, such as:
  - Widows and orphans
  - Ramadan food baskets
  - Eid al-Adha
  - Eid clothing
  - Education
  - Healthcare
  - Elderly people
  - Marriage expenses
- Choose a displayed payment method: CIB, Edahabia, or BaridiMob.

### 3. Assistance request

- Submit a phone number and assistance category.
- Upload an identity document and supporting proof.
- Follow a multi-step request form.

### 4. Organization registration

- Register an organization name and phone number.
- Select an organization type, such as a clinic, pharmacy, restaurant, tutoring service, or elderly care home.
- Describe the services the organization can provide.

### 5. Admin dashboard

- Dashboard interface with summary cards and charts.
- Dedicated areas for donation, assistance-request, and organization management.
- Visual summaries of donation activity and request categories.

> **Current implementation note:** This repository currently contains the frontend interface and prototype flows. Form submissions and payment confirmation are simulated in the browser; they are not connected to a production backend, database, or payment gateway. The dashboard charts currently use sample data. Do not use real payment-card details or sensitive personal documents with this prototype.

## Screenshots

### Homepage
<p align="center">
  <img src="docs/screenshots/homepage.png" width="90%" alt="Tassadaq Homepage"/>
</p>

### Donation Platform
<p align="center">
  <img src="docs/screenshots/donation.png" width="90%" alt="Donation Page"/>
</p>

### Assistance Request
<p align="center">
  <img src="docs/screenshots/request.png" width="90%" alt="Assistance Request Page"/>
</p>


## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) 16 | React framework and application routing |
| [React](https://react.dev/) 19 | User interface |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS](https://tailwindcss.com/) 4 | Styling and responsive layouts |
| [Framer Motion](https://www.framer.com/motion/) | UI animations and transitions |
| [Phosphor Icons](https://phosphoricons.com/) | Interface icons |
| [Lucide](https://lucide.dev/) | Interface icons |
| [Recharts](https://recharts.org/) | Dashboard charts |

## Project Structure

```text
tassadaq/
├── app/
│   ├── (site)/
│   │   ├── donate/           # Donation flow
│   │   ├── request/          # Assistance request form
│   │   ├── organization/     # Organization registration
│   │   ├── login-admin/      # Admin login page
│   │   ├── page.tsx          # Public home page
│   │   └── layout.tsx        # Arabic RTL site layout
│   ├── (admin)/
│   │   └── admin/            # Admin dashboard and management pages
│   ├── components/           # Shared UI components
│   └── globals.css           # Global styles
├── public/
│   ├── logo.png
│   ├── doner-bg.png
│   ├── need-bg.png
│   └── org-bg.png
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (a version compatible with Next.js 16)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/MaherNedjmou/tassadaq.git
   cd tassadaq
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Design

Tassadaq uses an Arabic-first, RTL interface with a visual identity built around three distinct journeys:

- **Green:** donation and giving.
- **Gold:** requesting assistance.
- **Blue:** organization participation.

The interface uses the Tajawal and Reem Kufi Arabic typefaces to support a clear and culturally appropriate reading experience.

## Project Status

Tassadaq is currently a frontend prototype. Backend integration, persistent data storage, real request processing, authentication/authorization, and verified payment processing are not included in the current implementation.

## Author

**Maher Nedjem Eddine Saad Azzem**

- GitHub: [@MaherNedjmou](https://github.com/MaherNedjmou)
- Portfolio: [maher-nedjmou.vercel.app](https://maher-nedjmou.vercel.app/)
