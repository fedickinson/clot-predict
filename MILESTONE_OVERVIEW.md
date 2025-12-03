# Therayes: Milestone Integration Overview

## Project Summary

**Therayes** is a predictive AI platform that assesses VTE (venous thromboembolism) risk in cancer patients before clot formation occurs, combining CAT (Calibrated Automated Thrombography) assay data with EMR data to provide patient-specific risk scores.

**Target:** Beat Khorana score (AUC ~0.67) with AUC ≥0.75 using ML on thrombogram + EMR data.

---

## Milestone Flow: M4 → M5 → M6

```
┌─────────────────────┐      ┌─────────────────────┐      ┌─────────────────────┐
│   MILESTONE 4       │      │   MILESTONE 5       │      │   MILESTONE 6       │
│   Mockup & Analysis │  →   │   Validate & Derisk │  →   │   Build & Demo      │
└─────────────────────┘      └─────────────────────┘      └─────────────────────┘

 What we learned           What we're testing          What we'll build
 • Competitive landscape   • 25 hypotheses             • Production demo
 • Market opportunity      • 3 experiments             • Evidence-based pitch
 • Technical feasibility   • Prototype validation      • Pilot-ready product
 • Design principles       • Primary behavioral data   • Refined based on M5
```

---

## Milestone 4: Mockup & Analysis (COMPLETED)

### Location
`/milestone_4/report/`

### Key Outputs

**1. Competitive Analysis** ([point_of_comparison.md](milestone_4/report/point_of_comparison.md))
- **Aidoc:** Reactive imaging AI (detects clots after formation)
- **Siemens:** Standard coagulation analyzers (lab testing)
- **Therayes differentiation:** Predictive, patient-specific, preventive

**2. Market Analysis** ([why_buy.md](milestone_4/report/why_buy.md))
- 900K VTE cases/year, 60-100K deaths
- $10-80K per VTE event cost
- 70% of hospital-acquired VTE preventable
- Current tools (Khorana) miss individual risk factors

**3. Supply Side Analysis** ([can_we_make_it.md](milestone_4/report/can_we_make_it.md))
- 400-patient dataset (Weill Cornell)
- AWS HIPAA-compliant infrastructure
- $50-150/thrombogram test
- ML feasibility (gradient boosting, SHAP interpretability)

**4. Prototype Design** ([prototype.md](milestone_4/report/prototype.md))
- **Simplicity:** Minimal clicks, <2 min workflow
- **Interpretability:** Show risk factors with clinical context
- **Workflow integration:** Fits into oncology practice

### Critical Unknowns Identified
1. Will oncologists trust AI predictions?
2. Can we beat Khorana's AUC (~0.67)?
3. Is $50-150/test economically justified?
4. Will hospitals adopt despite existing infrastructure?
5. Can we access pilot sites?

---

## Milestone 5: Validation & Derisking (IN PROGRESS)

### Location
`/milestone_5/report/`

### Key Documents

**1. Main Report** ([milestone_5_report.md](milestone_5/report/milestone_5_report.md))
- 25 hypotheses (11 demand, 8 supply, 4 value, 2 operations)
- Top 5 critical risks (Risk Factor = Uncertainty × Importance)
- 3 detailed experiments (Clinician Acceptance, ML Performance, Economic Value)
- Prototype features mapped to risk factors
- Decision framework (strong/moderate/weak validation scenarios)

**2. Integration Map** ([milestone_integration.md](milestone_5/report/milestone_integration.md))
- M4 findings → M5 hypotheses (explicit mapping)
- M5 validation → M6 build decisions (conditional logic)
- Success metrics across all milestones

**3. Prototype Validation Map** ([prototype_validation_map.md](milestone_5/report/prototype_validation_map.md))
- Each UI feature → M4 principle + M5 hypothesis + M6 demo element
- Validation criteria per feature
- Build/modify/remove decision framework

### Three Core Experiments

**Experiment 1: Clinician Acceptance**
- **Hypothesis:** ≥70% of oncologists would use Therayes in practice
- **Method:** Prototype demos + interviews (5-7 oncologists)
- **Timeline:** 2 weeks | **Cost:** $0-$500
- **Tests:** D1 (trust), D2 (workflow), D5 (interpretability)

**Experiment 2: ML Model Performance**
- **Hypothesis:** Model achieves AUC ≥0.75 (vs Khorana ~0.67)
- **Method:** Retrospective validation on 400-patient dataset
- **Timeline:** 3 weeks | **Cost:** $0
- **Tests:** S1, S2 (model performance), S8 (data sufficiency)

**Experiment 3: Economic Value Proposition**
- **Hypothesis:** ≥60% of hospital admins see viable ROI
- **Method:** ROI model + survey (10-15 hospital decision-makers)
- **Timeline:** 2 weeks | **Cost:** $500-$2,000
- **Tests:** V2 (cost justification), V3 (ROI timeline)

### Prototype Implementation

**Live Demo:** http://localhost:5173 (run `npm run dev` in project root)

**Features Testing M5 Hypotheses:**

| Feature | M4 Principle | M5 Hypothesis | Validation Method |
|---------|-------------|---------------|-------------------|
| Quick View Toggle | Simplicity | D2: <2 min workflow | Time tracking, user preference |
| Time Tracker | Workflow integration | D2: <120 sec median | Automatic measurement |
| Model Info Panel | Transparency | D1: Trust ≥3.5/5 | Trust score survey |
| Interactive Risk Chart | Interpretability | D5: Value seeing factors | Click tracking, interviews |
| Factor Detail Modals | Clinical context | D5: Helpful context | Modal open rate, feedback |
| Confidence Intervals | Honesty | D1: CI increases trust | A/B test, trust comparison |
| Clinical Impact Card | Economic value | V2: Cost justified | Admin willingness to pilot |
| Clickable Navigation | Workflow flexibility | D2: Efficient workflow | Navigation pattern tracking |
| Khorana Comparison | Competitive edge | S2: AUC ≥0.75 | Retrospective validation |

---

## Milestone 6: Build & Demo (UPCOMING)

### Location
`/milestone_6/`

### Conditional Build Plan

**If Strong Validation** (AUC ≥0.78, 75% acceptance, $125/test):
- Production-ready demo with M5 validation data
- Full workflow: Patient selection → Data review → Risk score → Treatment decision
- Live 5-7 min demo showing <2 min assessment
- Instrumentation: Analytics, decision logging
- Evidence presentation: AUC metrics, clinician trust scores, ROI calculations
- **Pitch:** "Validated with 75% clinician acceptance, 16% better than Khorana"

**If Moderate Validation** (AUC 0.72-0.75, 60-70% acceptance, $75-100/test):
- Refined demo addressing M5 feedback
- Enhanced interpretability features
- "Decision support" framing (not "prediction")
- A/B comparison showing M5 improvements
- **Pitch:** "Clinical decision support backed by 400-patient validation"

**If Weak Validation** (AUC <0.72, <50% acceptance):
- Pivot to research platform
- Focus on data collection and publication
- Return to clinical market in 18-24 months with stronger evidence
- **Pivot:** "VTE prediction research platform for academic medical centers"

### M6 Deliverables (All Scenarios)

1. **Functioning Product Demo**
   - Primary job-to-be-done fully implemented
   - Evidence from M5 integrated into UI
   - 5-7 minute walkthrough ready

2. **Evidence Presentation**
   - M5 validation results (AUC, trust scores, ROI)
   - Updated Business Model Canvas
   - Clear competitive positioning vs Aidoc, Siemens, Khorana

3. **Pilot Preparation**
   - Hospital partnership plan (Weill Cornell + 2-5 sites)
   - Implementation timeline
   - Success metrics and measurement plan

---

## Integration Summary

### M4 → M5 Connections

| M4 Analysis | M5 Hypothesis | Validation Method |
|-------------|---------------|-------------------|
| Competitive landscape (Aidoc, Siemens) | D4: Prefer predictive | Demo both approaches, survey |
| Market analysis ($10-80K/event) | V1, V2: Economic value | ROI model, admin interviews |
| 400-patient dataset | S1, S2, S8: Model performance | Retrospective validation |
| Design principles (simplicity, interpretability) | D1, D2, D5: Clinician acceptance | Prototype testing |
| Weill Cornell partnership | O1: Pilot access | Partnership scalability test |

### M5 → M6 Connections

| M5 Result | M6 Build Decision |
|-----------|-------------------|
| AUC ≥0.78 | Prominently display "16% better than Khorana" |
| AUC 0.72-0.75 | De-emphasize AUC, focus on complementary insights |
| AUC <0.72 | Pivot or extended validation |
| 75% clinician acceptance | Production demo, hospital pilot |
| 60-70% acceptance | Iterate based on specific feedback |
| <50% acceptance | Major pivot to research platform |
| ROI viable at $125/test | Confirm pricing model |
| ROI only at $75/test | Adjust pricing, negotiate thrombogram cost |
| No viable ROI | Alternative revenue models (subscription) |

---

## Success Metrics Across Milestones

| Metric | M4 Target | M5 Validation | M6 Demo |
|--------|-----------|---------------|---------|
| **Model AUC** | ≥0.75 (hypothesis) | Test on 400 patients | Show actual AUC vs Khorana |
| **Clinician acceptance** | ≥70% (hypothesis) | Test with 5-7 oncologists | Show testimonials, trust scores |
| **Assessment time** | <2 min (design) | Measure with time tracker | <90 sec optimized workflow |
| **Cost per test** | $50-150 (estimate) | Survey optimal price | ROI calculator at validated price |
| **Hospital ROI** | 18-24 mo (hypothesis) | Admin interviews | Show validated ROI timeline |

---

## Current Status

✅ **M4:** Complete - All analysis documents in `/milestone_4/report/`
🔄 **M5:** Ready for execution - Experiments designed, prototype built, awaiting validation
⏳ **M6:** Pending M5 results - Build plan conditional on validation outcomes

---

## Quick Links

**Reports:**
- [M5 Main Report](milestone_5/report/milestone_5_report.md) (3-4 pages, recommended)
- [M5 Executive Summary](milestone_5/report/milestone_5_executive_summary.md) (2 pages)
- [M5 Detailed Report](milestone_5/report/milestone_5_validation_report.md) (10 pages)
- [Milestone Integration Map](milestone_5/report/milestone_integration.md)
- [Prototype Validation Map](milestone_5/report/prototype_validation_map.md)

**M4 Analysis:**
- [Competitive Landscape](milestone_4/report/point_of_comparison.md)
- [Market Opportunity](milestone_4/report/why_buy.md)
- [Technical Feasibility](milestone_4/report/can_we_make_it.md)
- [Prototype Design](milestone_4/report/prototype.md)

**Prototype:**
- Run: `npm run dev`
- View: http://localhost:5173

---

**Last Updated:** November 2024

**End of Milestone Overview**
