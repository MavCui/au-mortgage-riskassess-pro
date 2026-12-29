<p align="center">
  <img src="./assets/readme-cover.webp" alt="AU Mortgage Risk: a house built from playing cards" width="100%">
</p>

# AU Mortgage Risk Assessment

**A mortgage risk workbench prototype: loan details in, an explainable credit decision out.**

[![React](https://img.shields.io/badge/React-18-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Edge_Functions-3FCF8E?style=flat-square&logo=supabase&logoColor=white)](supabase/)
[![License: Noncommercial](https://img.shields.io/badge/License-Noncommercial-orange?style=flat-square)](LICENSE)

Enter an application and choose an economic scenario. The scorecard estimates default probability, loss and exposure, then recommends approve, refer or decline. An optional AI report summarizes the portfolio.

> **Prototype.** The weights in the scorecard are set by hand, not trained or validated on Australian loans. Do not use it for real lending decisions.

## How a Decision Is Made

```mermaid
flowchart LR
    F[Application] --> S[Weighted scorecard]
    S --> PD[Default probability]
    F --> LGD[Loss given default]
    F --> EAD[Exposure]
    PD --> G[Score and grade A to F]
    E[Economic scenario] --> T[Decision thresholds]
    PD --> T
    T --> D[Approve, refer or decline]
    PD & LGD & EAD --> EL[Expected loss]
```

**Eight risk drivers.** Loan-to-value ratio, debt-to-income ratio, derogatory records, delinquencies, recent inquiries, credit history, time in job and job type.

**Thresholds move with the scenario.** These are the default-probability cutoffs:

| Scenario | Approve below | Refer below | Otherwise |
|---|---:|---:|---|
| Green | 10% | 18% | Decline |
| Amber | 11% | 20% | Decline |
| Red | 13% | 22% | Decline |

**Missing data lowers confidence.** Each result carries a completeness score, so a thin application is visible as one.

All scoring logic is in one file: [`calculate-risk/index.ts`](supabase/functions/calculate-risk/index.ts).

## Quick Start

You need Node.js 18+ and a Supabase project.

```bash
git clone https://github.com/MavCui/au-mortgage-riskassess-pro.git
cd au-mortgage-riskassess-pro
npm install
```

Set your own project in `.env`:

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

Deploy the functions and start the app:

```bash
supabase functions deploy calculate-risk
supabase functions deploy generate-risk-report
npm run dev
```

The AI report uses Zhipu GLM and needs its own key in the Supabase function settings.

## Repository Map

| Path | Contents |
|---|---|
| [`supabase/functions/`](supabase/functions/) | Risk scoring and report generation |
| [`supabase/migrations/`](supabase/migrations/) | Database schema |
| [`src/components/`](src/components/) | Calculator, dashboard and report screens |
| [`public/data/`](public/data/) | Cleaned HMEQ home-equity sample dataset |

More detail: [product documentation](PRODUCT_DOCUMENTATION.md) · [中文产品文档](PRODUCT_DOCUMENTATION_CN.md)

## License

Source-available under [PolyForm Noncommercial 1.0.0](LICENSE). Personal, research and educational use is allowed; **commercial use is not**.
