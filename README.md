<p align="center">
  <img src="./assets/readme-cover.webp" alt="AU Mortgage Risk: a house built from playing cards" width="100%">
</p>

# AU Mortgage Risk Assessment

**A credit decision should survive the question "why?"**

This workbench takes a home-loan application and returns approve, refer or decline, together with every number behind the answer: default probability, loss, exposure, score, grade, and how much of the form was actually filled in.

<p align="center">
  <img src="./assets/figure-decision-schedule.svg" alt="Decision schedule. Approve and refer cutoffs are 10 and 18 percent default probability in the Green scenario, 11 and 20 in Amber, 13 and 22 in Red. Loan-to-value can add up to 0.35 to the score, debt-to-income 0.25, and the other six drivers 0.12 to 0.15. Grades run from A, under 5 percent, to F, 50 percent and up." width="100%">
</p>

> **Prototype.** These weights are set by hand. They were not trained or validated on Australian loans. Do not use this for real lending.

## Reading the schedule

**A. The lines move with the economy.** The same applicant can be a referral in one scenario and an approval in another. The scenario is an explicit input, so a changed decision can be traced to it.

**B. Two kinds of driver.** Navy drivers have a ceiling: a poor loan-to-value ratio can only cost so much. Red ones count per event, and three derogatory records cost three times as much as one.

**C. One probability, three readings.** Default probability sets the grade, the credit score and the decision. Loss given default starts at 45% and moves with the loan-to-value ratio. Multiplied together with exposure, they give expected loss.

**Missing data has a price.** Confidence starts at 100 and drops for each gap, to a floor of 40. A thin application looks thin.

The full scorecard is one file you can read in five minutes: [`calculate-risk/index.ts`](supabase/functions/calculate-risk/index.ts).

## Quick start

You need Node.js 18+ and a Supabase project.

```bash
git clone https://github.com/MavCui/au-mortgage-riskassess-pro.git
cd au-mortgage-riskassess-pro
npm install
```

Point `.env` at your own project:

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

Deploy both functions, then start the app:

```bash
supabase functions deploy calculate-risk
supabase functions deploy generate-risk-report
npm run dev
```

The optional portfolio report is written by Zhipu GLM and needs its own key in the Supabase function settings.

## Look further

| Path | Contents |
|---|---|
| [`supabase/functions/`](supabase/functions/) | Scorecard and report generation |
| [`supabase/migrations/`](supabase/migrations/) | Database schema |
| [`src/components/`](src/components/) | Calculator, dashboard and report screens |
| [`public/data/`](public/data/) | Cleaned HMEQ home-equity sample data |

Product documentation: [English](PRODUCT_DOCUMENTATION.md) · [中文](PRODUCT_DOCUMENTATION_CN.md)

Built with React 18, TypeScript and Supabase Edge Functions.

## Licence

Source-available under [PolyForm Noncommercial 1.0.0](LICENSE). Personal, research and educational use is allowed. **Commercial use is not.**
