# Samaj Kalyan Samiti (समाज कल्याण समिति)
### Official NGO Web Portal, Donation Management System & Admin CMS

> **समता • सेवा • विकास (Equality • Service • Development)**  
> **Official Paytm UPI VPA:** `samaajkalyaansamiti@ptaxis`  
> **Registration No:** `SKS/REG/1998/UP-4821` | **NITI Aayog Darpan UID:** `UP/2021/0284918`  
> **Statutory 80G Approval No:** `CIT(E)/80G/2021-22/A/10492` | **12A Order:** `CIT(E)/12A/2021-22/A/09214`  

---

## 🌟 Overview

A production-grade, highly responsive web application built with **Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and MongoDB/Mongoose**.

Inspired by top humanitarian organizations (such as [CRY](https://www.cry.org/)), this platform combines **emotional grassroots storytelling**, an **instant multi-step Paytm UPI donation flow**, **automated 80G tax receipt generation**, and a **centralized Admin Secretariat Dashboard**.

---

## 🚀 Key Features

### 1. Public Web Portal
- **Animated Hero Section & Carousels**: Framer Motion slider showcasing key initiatives (Gaushala Cow Protection, Child Education, Healthcare & Mobile Camps, Daily Langar).
- **Fast Donation Box (CRY-inspired)**: Embedded on the hero section for instant one-time or monthly contributions.
- **Ground Impact Ticker**: Live counters displaying 48,500+ lives touched, 125+ villages reached, 3,500+ cows sheltered, and 15,200+ children educated.
- **Grassroots Initiatives (CMS)**: Interactive cards with live progress bars (% funded), goal targets, and donor count.
- **Stories of Hope Carousel**: Touching beneficiaries' narratives with before/after impact photos.
- **Transparency & 80G Tax Exemption**: Clear statutory badges, 92% direct program spend ratio, and audited annual reports.
- **Ground Zero Photo Gallery**: Filterable photo showcase across Cow Seva, Education, Healthcare, and Events.
- **Secretariat Contact & Volunteer Portal**: Separate tabs for general inquiries and volunteer (Sevak) registrations.

### 2. Streamlined Donation Experience & 80G Tax Exemption
- **Preset & Custom Amounts**: ₹500, ₹1,100, ₹2,100, ₹5,100, ₹11,000, or custom with concrete impact descriptions.
- **Official Paytm UPI Integration**:
  - Displays the organization's verified Paytm UPI QR code (`public/images/paytm-qr.jpg`).
  - One-click copy for official UPI ID: `samaajkalyaansamiti@ptaxis`.
  - Direct mobile UPI intent links (`upi://pay?...`).
  - Direct Bank Transfer (NEFT/RTGS) details for Axis Bank account.
- **Transaction Verification Flow**: Donors provide their UTR / Transaction Reference ID and PAN for immediate digital reconciliation.
- **Certified 80G Tax Receipt**:
  - Unique receipt numbers (`SKS-YYYY-XXXX`).
  - Automatic number-to-words currency conversion (e.g., *Rupees Five Thousand One Hundred Only*).
  - Official Ashoka Lion emblem & NGO watermark.
  - Formatted for instant printing or PDF export.

### 3. Secretariat Admin Dashboard (`/admin`)
- **Role-Based Access Control (RBAC)**:
  - **Super Admin** (Chief Trustee): Full system access, settings, and user administration.
  - **Finance Manager**: UTR reconciliation, approval/rejection, CSV ledger export.
  - **Content Coordinator**: Initiative targets, CMS, and photo gallery.
- **Real-time Analytics**:
  - Total verified funds, pending reconciliation amount, donor count.
  - Cause breakdown progress bars.
- **Donation Ledgers & Actions**:
  - Filter by Status (`VERIFIED`, `PENDING`, `REJECTED`) and Cause.
  - Search by Donor name, Receipt number, UTR, or Mobile.
  - One-click Approve / Reject with audit notes.
  - **Export to CSV**: Download full accounting ledger in one click.
  - **Record Offline Donation**: Record Cash, Cheque, or Demand Draft contributions.
- **Payment & Bank Settings**:
  - Update UPI ID, toggle active Paytm QR, configure bank account details.
- **Inquiry & Volunteer Manager**:
  - Review submitted inquiries and volunteer applications.

---

## 🔐 Demo Credentials

Quick sign-in buttons are built right into `/admin/login` for rapid testing:

| Role | Email | Password |
|---|---|---|
| **Super Admin (Chief Trustee)** | `admin@samajkalyan.org` | `Admin@SKS2024#Secure` |
| **Finance Manager** | `finance@samajkalyan.org` | `Finance@SKS2024#` |
| **Content Coordinator** | `content@samajkalyan.org` | `Content@SKS2024#` |

*(Alternative short password for testing: `admin123`)*

---

## 🛠️ Project Structure

```text
samaj-kalyan-samiti/
├── public/
│   └── images/
│       ├── logo.jpg               # Official Ashoka Lion & tricolor emblem
│       └── paytm-qr.jpg           # Official Paytm UPI QR code
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── campaigns/page.tsx # CMS for Initiatives & Targets
│   │   │   ├── donations/page.tsx # Donation ledgers, UTR verify & CSV export
│   │   │   ├── gallery/page.tsx   # Ground zero photo manager
│   │   │   ├── inquiries/page.tsx # Contact & volunteer reviewer
│   │   │   ├── login/page.tsx     # Admin authentication with pre-fill demo buttons
│   │   │   ├── qr-settings/page.tsx# Paytm QR & Banking configuration
│   │   │   ├── layout.tsx         # Responsive sidebar & top navigation
│   │   │   └── page.tsx           # Secretariat analytics overview
│   │   ├── api/
│   │   │   ├── auth/              # login, logout, session me
│   │   │   ├── causes/            # GET causes, POST cause
│   │   │   ├── donations/         # GET/POST donations, PATCH status verify
│   │   │   ├── inquiries/         # Contact & volunteer submissions
│   │   │   ├── settings/          # QR & banking settings
│   │   │   └── stats/             # Dashboard metrics
│   │   ├── receipt/[id]/page.tsx  # Certified 80G Tax Exemption Receipt (Print/PDF)
│   │   ├── globals.css            # Custom scrollbars, print styles, animations
│   │   ├── layout.tsx             # Root layout with SEO metadata
│   │   └── page.tsx               # Main public portal
│   ├── components/
│   │   ├── donation/
│   │   │   ├── DonationBox.tsx    # Fast hero donation widget
│   │   │   └── DonationModal.tsx  # Multi-step Paytm UPI donation & receipt modal
│   │   ├── home/
│   │   │   ├── CausesSection.tsx  # Initiatives card grid & funding progress
│   │   │   ├── ContactSection.tsx # Secretariat contact info & forms
│   │   │   ├── GallerySection.tsx # Filterable photo gallery
│   │   │   ├── HeroSlider.tsx     # Animated Framer Motion hero slider
│   │   │   ├── ImpactStats.tsx    # Ground impact live counters
│   │   │   ├── StoryCarousel.tsx  # Real transformation narratives carousel
│   │   │   └── TransparencySection.tsx # 80G, 12A, Darpan UID certifications
│   │   └── layout/
│   │       ├── Footer.tsx         # Statutory disclosures & quick bank details
│   │       └── Navbar.tsx         # Sticky navbar with bilingual branding
│   ├── lib/
│   │   ├── auth.ts                # JWT token signing & verification
│   │   ├── mockStore.ts           # In-memory store fallback for instant dev
│   │   ├── mongodb.ts             # Production Mongoose connection pooling
│   │   └── numberToWords.ts       # Indian currency format number-to-words
│   ├── models/                    # Mongoose Schemas (Donation, Cause, Inquiry, etc.)
│   └── types/                     # TypeScript definitions
├── .env.local                     # Environment variables
├── package.json
└── tailwind.config.ts
```

---

## ⚡ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 3. Production Build & Start
```bash
npm run build
npm run start
```
The application is pre-compiled and running at **`http://localhost:3000`**.
