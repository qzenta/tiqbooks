# Tiqbooks - Corporate Website

A premier accounting firm website built with Next.js 15+, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Stack**: Next.js 15+ with App Router, TypeScript, Tailwind CSS
- **SEO Optimized**: Metadata API, JSON-LD Schema for AccountingService
- **Performance**: Optimized fonts, images, and Lighthouse-ready
- **Responsive Design**: Mobile-first approach with clean, corporate aesthetic
- **Animations**: Subtle entrance animations using Framer Motion
- **Ghana-Focused**: Localized content, GHS currency, and Ghana-specific services

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tiqbooks-web
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional, for future Supabase integration):
```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/
│   ├── contact/          # Contact page with form and Google Map
│   ├── portal/           # Client portal (coming soon)
│   ├── resources/        # Resources/Blog page
│   ├── services/         # Detailed services page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── Navbar.tsx        # Responsive navigation
│   ├── Hero.tsx          # Homepage hero section
│   ├── TechStack.tsx     # Software logos section
│   ├── ServiceGrid.tsx   # Services grid
│   └── CTA.tsx           # Call-to-action section
└── lib/
    └── supabase.ts       # Supabase client (for future use)
```

## 🎨 Pages

- **Home (/)**: Hero, tech stack, services grid, and CTA
- **Services (/services)**: Detailed service descriptions
- **Resources (/resources)**: Placeholder for Ghana tax updates (SEO)
- **Contact (/contact)**: Contact form and Google Map (Accra)
- **Portal (/portal)**: Client login (coming soon)

## 🔧 Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Backend**: Supabase (configured, portal locked)

## 📝 Services Offered

1. **Bookkeeping**: QuickBooks and Sage proficiency
2. **Financial Reporting**: IFRS compliant statements (Draftworx)
3. **Company Secretarial**: RGD filings, Business Registration, Annual Returns
4. **Tax & Compliance**: GRA filing (VAT, CIT, PIT), Tax Clearance Certificates
5. **Payroll Management**: SSNIT Tier 1 & 2, PAYE, Payslips
6. **Advisory**: Cashflow management, MTN MoMo integration consulting

## 🌍 Localization

- Currency: Ghanaian Cedi (GHS/¢)
- Location: Ghana (Accra)
- Standards: ICAG (Institute of Chartered Accountants Ghana)
- Language: Ghanaian English conventions

## 🚀 Deployment

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## 📄 License

ISC

## 👥 Contact

- Website: www.tiqbooks.com
- Email: info@tiqbooks.com
- Location: Accra, Ghana
