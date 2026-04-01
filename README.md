# SWAFE Audit Tool

Professional security audit and compliance management platform for modern businesses.

![Status](https://img.shields.io/badge/status-production-green)
![License](https://img.shields.io/badge/license-MIT-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)

## Features

- 🔒 **Security Audits** - Comprehensive security assessments with detailed findings
- 📊 **Finding Management** - Track and remediate security findings from discovery to resolution
- 📈 **Analytics & Reports** - Real-time dashboards and compliance reports
- 🛡️ **Compliance Ready** - Built-in frameworks for SOC 2, GDPR, HIPAA, and ISO 27001
- 🌓 **Dark Mode** - Full dark mode support for comfortable viewing
- 📱 **Responsive** - Mobile-first design that works on all devices

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Testing:** Vitest
- **Fonts:** Poppins (headings), Open Sans (body)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/JE4NVRG/swafe-audit-tool.git
cd swafe-audit-tool
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Run ESLint

## Project Structure

```
swafe-audit-tool/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Home page
│   │   ├── audits/       # Audits management
│   │   ├── findings/     # Findings management
│   │   ├── reports/      # Reports and analytics
│   │   └── layout.tsx    # Root layout
│   ├── components/       # Reusable React components
│   │   ├── Badge.tsx     # Status/priority badges
│   │   ├── Button.tsx    # Button variants
│   │   ├── Card.tsx      # Card components
│   │   ├── Header.tsx    # Navigation header
│   │   └── ThemeProvider.tsx  # Dark mode context
│   ├── lib/              # Utilities and data
│   │   ├── utils.ts      # Helper functions
│   │   └── seed-data.ts  # Sample data
│   └── types/            # TypeScript types
│       └── index.ts      # Type definitions
├── __tests__/            # Test files
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript config
└── package.json
```

## Design System

### Colors

Based on UI/UX Pro Max skill - SaaS B2B Professional theme:

- **Primary:** Navy Blue (#0F172A - #0369A1)
- **Secondary:** Slate Grey (#334155 - #F1F5F9)
- **Success:** Green (#22C55E)
- **Warning:** Yellow/Orange (#F59E0B)
- **Error:** Red (#EF4444)

### Typography

- **Headings:** Poppins (Google Fonts)
- **Body:** Open Sans (Google Fonts)
- **Scale:** 12, 14, 16, 18, 24, 32, 48px

### Components

All components follow the design system guidelines:

- Consistent spacing (4px base unit)
- Rounded corners (8-16px)
- Subtle shadows for depth
- Hover and focus states
- Dark mode support

## Testing

Run the test suite:

```bash
npm test
```

The project includes:

- Unit tests for utility functions
- Integration tests for data operations
- Component tests for UI elements

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically on push

### Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

## License

MIT License - see [LICENSE](LICENSE) for details.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

For support, email support@swafe.com or open an issue in the repository.
