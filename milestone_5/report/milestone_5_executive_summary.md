# Milestone 5: Validation & Derisking - Executive Summary
## Therayes - Predictive VTE Risk Assessment Platform

**Date:** November 2024
**Project:** AI-Powered VTE Prevention for Oncology Patients

---

## The Challenge

VTE (blood clots) affects 900,000 Americans annually, causing 60,000-100,000 deaths. Cancer patients face especially high risk, but current assessment tools (Khorana score) are population-based and miss individual risk factors. We built **Therayes** - a predictive AI that combines thrombogram blood tests with EMR data to provide patient-specific VTE risk scores.

**Critical Question:** Will oncologists trust and use this AI tool in real clinical practice?

---

## Our Derisking Approach

We identified **25 testable hypotheses** across four categories and prioritized them by **Risk Factor = Uncertainty × Importance**.

### Top 5 Critical Risks

| Risk | Hypothesis | Why It Matters |
|------|------------|----------------|
| **9** | Oncologists will trust AI-generated risk scores | Without trust, adoption fails |
| **9** | ML model outperforms Khorana (AUC ≥0.75) | Core value proposition |
| **9** | Thrombogram cost justified by VTE prevention savings | Economic viability |
| **9** | Hospital administrators see ROI potential | Buying decision |
| **6** | Interface is usable within <2 minutes | Workflow integration |

---

## Validation Plan: 3 Key Experiments

### Experiment 1: Clinician Acceptance
**Hypothesis:** ≥70% of oncologists would use Therayes in practice
**Method:** Prototype demos + interviews with 5-7 oncologists
**Success Criteria:**
- ≥70% positive intent to use
- Trust score ≥3.5/5
- Time to interpret <2 minutes

**Cost:** $0-$500 | **Timeline:** 2 weeks

---

### Experiment 2: ML Model Performance
**Hypothesis:** Model achieves AUC ≥0.75 (vs Khorana ~0.67)
**Method:** Retrospective validation on 400-patient Weill Cornell dataset
**Success Criteria:**
- AUC ≥0.75 on held-out test data
- Good calibration (predicted vs observed risk)
- Feature importance clinically sensible

**Cost:** $0 (data available) | **Timeline:** 3 weeks

---

### Experiment 3: Economic Value Proposition
**Hypothesis:** ≥60% of hospital decision-makers see viable ROI
**Method:** ROI model + conjoint analysis survey with 10-15 hospital admins
**Success Criteria:**
- Willing to pilot at $75-$150/test
- ROI expectation ≤24 months

**Cost:** $500-$2,000 | **Timeline:** 2 weeks

---

## Execution Strategy: Fail Fast, Fail Cheap

We prioritized experiments by **Risk Factor ÷ Cost** to maximize learning per dollar:

**Phase 1 (Weeks 1-3):** Validate ML model
- Gate: If AUC <0.70 → pivot to alternative approaches

**Phase 2 (Weeks 2-4, parallel):** Test clinician acceptance
- Gate: If <60% acceptance → redesign interface/value prop

**Phase 3 (Weeks 4-6):** Validate economic model
- Gate: If no viable pricing → explore alternative revenue models

**Total Budget:** $500-$2,500 | **Total Time:** 6 weeks

---

## What We Built: Functional Prototype

To test our hypotheses, we developed a working prototype with features directly addressing our top risks:

### Addressing D2 (Workflow Speed <2 min)
✅ **Quick View mode** - Essential info only, single screen
✅ **Time Tracker** - Shows elapsed time (green when <90 sec)
✅ **Clickable navigation** - Jump between steps instantly

### Addressing D1 (Clinician Trust)
✅ **Model Info Panel** - Shows AUC 0.78 vs Khorana 0.67, training data (400 patients, Weill Cornell)
✅ **Confidence intervals** - ±8% shown on risk scores
✅ **Interactive risk factors** - Click any factor to see detailed explanation, patient value vs normal range, clinical context

### Addressing V2 (Cost Justification)
✅ **Clinical Impact Card** - Automatic ROI calculation showing:
- VTE risk reduction (e.g., 35% → 12% with prophylaxis)
- Cost savings ($25K VTE event vs $150 test = $5,750 savings for high-risk patient)
- 38x ROI for high-risk patients

---

## Expected Outcomes

**Best Case (Strong Validation):**
- Model AUC ≥0.78
- 75% clinician acceptance
- Hospitals willing to pay $125/test
- **Decision:** Proceed to multi-hospital pilot

**Most Likely (Moderate Validation):**
- Model AUC 0.72-0.75
- 60-70% acceptance with trust concerns
- Hospitals willing to pay $75-$100/test
- **Decision:** Emphasize "decision support" framing, invest in interpretability

**Pivot Required:**
- Model AUC <0.72 or <50% clinician acceptance
- **Decision:** Shift to research platform, gather more data, return to clinical market in 18-24 months

---

## Business Model Impact

Based on validation results, we will update our Business Model Canvas:

**If Strong Validation:**
- ✅ Confirm wedge: Academic medical centers first
- ✅ Pricing validated at $125/test
- → Expand customer segments to include quality/safety officers
- → Emphasize "preventable readmissions" for CFO audience

**If Moderate Validation:**
- 🔄 Reframe as "decision support" not "prediction" (lower AI anxiety)
- 🔄 Adjust pricing to $75/test, negotiate thrombogram cost reduction
- 🔄 Start with quality improvement projects vs direct clinical sales

---

## Next Steps (Path to Milestone 6: Build)

1. **Immediate (Week 1):** Finalize experiment protocols, recruit 5-7 oncologists via Weill Cornell
2. **Weeks 1-3:** Execute ML model validation
3. **Weeks 2-4:** Run clinician acceptance testing with prototype
4. **Week 6:** Coach meeting with results and refined plan
5. **Milestone 6:** Build demo-ready product based on validation learnings

**Success Metric for M6:** Live 5-7 minute demo showing:
- Functional VTE risk assessment for real patient
- <2 minute workflow (Quick View mode)
- Model validation data (AUC, trust scores from testing)
- ROI calculation for hospital administrators

---

## Key Takeaways

✅ **Systematic derisking:** 25 hypotheses, quantitative success criteria, clear pivot points
✅ **Fail fast, fail cheap:** $500-$2,500 budget, 6-week timeline, prioritized by Risk Factor ÷ Cost
✅ **Evidence-driven:** All experiments use primary behavioral data (real oncologists, patient outcomes, hospital admin feedback)
✅ **Prototype ready:** Working demo specifically designed to test top hypotheses (D1, D2, D5, V2)
✅ **Clear decision framework:** Persevere vs pivot criteria defined upfront

**We're not guessing - we're validating.**

---

**End of Executive Summary**
