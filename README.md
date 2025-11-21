# AU Mortgage Risk Assessment Pro

[![GitHub](https://img.shields.io/badge/GitHub-ZhanlinCui-blue)](https://github.com/ZhanlinCui/au-mortgage-riskassess-pro)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-blue)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple)](https://vitejs.dev/)

> A professional-grade, ML-powered platform designed for Australian financial institutions to assess mortgage loan risk with unprecedented accuracy and speed.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

The Advanced Mortgage Risk Scorecard System is a comprehensive platform that delivers real-time mortgage loan risk assessment with ML-powered analytics. Built specifically for the Australian market, it provides:

- **Real-time Risk Assessment** - Instant PD/LGD/EAD calculations using Random Forest models
- **AI-Powered Reports** - Automated strategic insights and portfolio management recommendations
- **Economic Scenario Modeling** - Dynamic risk assessment across multiple economic tiers (GREEN/AMBER/RED)
- **Portfolio Dashboard** - Centralized monitoring and management interface

**Target Market:** Australian Banks, Credit Unions, Non-Bank Lenders, Mortgage Brokers

## ✨ Features

### 🔢 Advanced Risk Calculator
- Multi-dimensional risk analysis (PD, LGD, EAD)
- Risk Score conversion (300-850 scale)
- Risk Grade classification (A-F grading system)
- Economic tier integration (GREEN/AMBER/RED)
- Comprehensive input parameters for complete assessment
- Demo data pre-loading for instant demonstrations

### 🤖 AI-Powered Risk Reports
- Automated report generation using Zhipu AI (GLM-4-Plus)
- Executive summary with portfolio health overview
- Risk analysis with trend evaluation
- Strategic recommendations and action plans
- Multiple export formats (Markdown, TXT, PDF)

### 📊 Real-time Dashboard
- Portfolio overview metrics
- Application management and tracking
- Risk distribution analytics
- AI report integration
- Trend analysis visualizations

### 📈 Market Intelligence
- Real-time economic data integration
- Australian property market trends
- RBA economic indicators
- Regional market conditions monitoring

## 🛠 Tech Stack

### Frontend
- **Framework:** React 18.3+ with TypeScript
- **Styling:** Tailwind CSS with custom design system
- **UI Components:** Shadcn/ui component library
- **State Management:** TanStack Query for server state
- **Routing:** React Router v6
- **Build Tool:** Vite 5.4

### Backend
- **Platform:** Supabase (PostgreSQL + Edge Functions)
- **Database:** PostgreSQL with Row Level Security
- **Authentication:** Built-in auth system
- **API Layer:** Supabase Edge Functions (Deno runtime)
- **Storage:** Secure file storage

### AI Integration
- **Primary AI:** Zhipu AI (GLM-4-Plus model)
- **Use Cases:** Risk report generation, strategic recommendations, portfolio analysis

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm (or use [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Supabase account and project setup

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ZhanlinCui/au-mortgage-riskassess-pro.git
   cd au-mortgage-riskassess-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
au-mortgage-riskassess-pro/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # Shadcn/ui components
│   │   ├── Dashboard.tsx   # Dashboard component
│   │   ├── RiskCalculator.tsx  # Risk calculator
│   │   ├── AIRiskReport.tsx    # AI report generator
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── DashboardPage.tsx
│   │   ├── RiskCalculatorPage.tsx
│   │   └── Index.tsx
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   ├── integrations/       # External service integrations
│   │   └── supabase/      # Supabase client and types
│   └── assets/            # Static assets
├── supabase/
│   ├── functions/         # Edge Functions
│   │   ├── calculate-risk/
│   │   └── generate-risk-report/
│   └── migrations/        # Database migrations
├── public/                # Public assets
└── package.json          # Dependencies and scripts
```

## 📚 API Documentation

### Calculate Risk API

**Endpoint:** `/functions/v1/calculate-risk`  
**Method:** POST

**Request:**
```json
{
  "applicationId": "string (optional)",
  "economicTier": "GREEN | AMBER | RED",
  "features": {
    "LOAN": "number",
    "MORTDUE": "number",
    "VALUE": "number",
    "REASON": "HomeImp | DebtCon",
    "JOB": "string",
    "YOJ": "number",
    "DEROG": "number",
    "DELINQ": "number",
    "CLAGE": "number",
    "NINQ": "number",
    "CLNO": "number",
    "DEBTINC": "number",
    "AGE": "number",
    "MARITAL_STATUS": "string",
    "EMPLOYMENT_STATUS": "string",
    "MONTHLY_INCOME": "number"
  }
}
```

**Response:**
```json
{
  "pd_probability": "number (0-1)",
  "lgd_estimate": "number (0-1)",
  "ead_projection": "number",
  "risk_score": "number (300-850)",
  "risk_grade": "string (A-F)",
  "confidence_score": "number (0-1)",
  "decision": "APPROVE | REFER | DECLINE",
  "model_explanation": "string",
  "economic_tier": "string",
  "timestamp": "ISO 8601 datetime"
}
```

### Generate Risk Report API

**Endpoint:** `/functions/v1/generate-risk-report`  
**Method:** POST

**Request:**
```json
{}
```

**Response:**
```json
{
  "report": "string (markdown formatted report)",
  "metadata": {
    "generatedAt": "ISO 8601 datetime",
    "portfolioStats": {
      "totalApplications": "number",
      "approvalRate": "string",
      "averagePD": "string",
      "averageRiskScore": "number",
      "decisionsBreakdown": {
        "approved": "number",
        "referred": "number",
        "declined": "number"
      }
    }
  }
}
```

For detailed API documentation, see [PRODUCT_DOCUMENTATION.md](./PRODUCT_DOCUMENTATION.md).

## 🚢 Deployment

### Deploy to Vercel/Netlify

1. Push your code to GitHub
2. Connect your repository to Vercel/Netlify
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy!

### Deploy Supabase Functions

```bash
supabase functions deploy calculate-risk
supabase functions deploy generate-risk-report
```

## 📖 Documentation

- [Product Documentation](./PRODUCT_DOCUMENTATION.md) - Comprehensive product documentation
- [Product Documentation (中文)](./PRODUCT_DOCUMENTATION_CN.md) - 中文产品文档

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Links

- **GitHub Repository:** [https://github.com/ZhanlinCui/au-mortgage-riskassess-pro](https://github.com/ZhanlinCui/au-mortgage-riskassess-pro)
- **GitHub Settings:** [https://github.com/ZhanlinCui/au-mortgage-riskassess-pro/settings](https://github.com/ZhanlinCui/au-mortgage-riskassess-pro/settings)

## 📧 Contact

For questions, support, or inquiries, please open an issue on GitHub.

---

**Built with ❤️ for the Australian financial services industry**
