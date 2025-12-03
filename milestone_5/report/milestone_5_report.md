# Milestone 5: Validation and Derisking Report

## Therayes - Predictive VTE Risk Assessment Platform

**Date:** November 2024
**Team:** [Your Team Name]
**Project:** AI-Powered VTE Prevention for Oncology Patients

---

## Executive Overview

Therayes is a predictive AI platform that assesses VTE (venous thromboembolism) risk in cancer patients before clot formation occurs. By combining thrombogram data with EMR (electronic medical records), we provide oncologists with patient-specific risk scores to guide preventive interventions.

**The Problem:** VTE affects 900,000 Americans annually, causing 60,000-100,000 deaths. Cancer patients face especially high risk (20-30% for pancreatic cancer), but current assessment tools (Khorana score) are population-based and miss individual physiological risk factors. Up to 70% of hospital-acquired VTE is preventable, yet fewer than half of at-risk patients receive prophylaxis due to imprecise risk stratification.

**Our Solution:** Therayes combines CAT (Calibrated Automated Thrombography) assay data measuring individual coagulation potential with EMR clinical data, using machine learning to predict patient-specific VTE risk. Our model targets AUC of 0.75 or higher compared to Khorana's approximately 0.67.

**Building on Milestone 4:** Our M4 analysis established the competitive landscape (comparing against reactive tools like Aidoc and standard coagulation analyzers like Siemens), validated market demand ($10-80K savings per VTE event prevented), confirmed technical feasibility (400-patient dataset from Weill Cornell, AWS HIPAA-compliant infrastructure), and designed a prototype emphasizing simplicity and interpretability for oncology workflows.

**Milestone 5 Objective:** Apply rigorous derisking methodology to identify, prioritize, and design experiments that validate our most critical assumptions about demand, supply, value creation, and operations. The goal is to test the hypotheses that emerged from M4 before scaling to M6 build.

---

## From M4 Analysis to M5 Validation

Our Milestone 4 work identified several critical unknowns that M5 validation must address:

| M4 Analysis | Key Uncertainty | M5 Validation Target |
|-------------|-----------------|---------------------|
| Competitive Landscape: Aidoc (reactive) vs Siemens (standard labs) | Will clinicians prefer predictive over reactive? | D4: Oncologists prefer predictive vs reactive tools |
| Market Analysis: $10-80K per VTE event, 70% preventable | Is the cost justified? | V1, V2: Economic value validation |
| Supply Side: 400-patient dataset, AWS infrastructure | Is the data sufficient? Can we beat Khorana? | S1, S2, S8: Model performance validation |
| Prototype Design: Emphasis on simplicity and interpretability | Will doctors trust it? Can they use it in under 2 minutes? | D1, D2, D5: Clinician acceptance testing |
| Partnership: Weill Cornell collaboration | Can we access pilot sites? | O1: Partnership scalability |

M5's role is to test these assumptions with real data before committing resources to M6 build.

---

## Part A: Derisking Plan (5-Step Process)

### Step 1: Decompose Hypotheses

We decomposed our venture into 25 granular, testable hypotheses across four categories:

**Demand Hypotheses (11) - Will people buy it?**

- D1: Oncologists will trust AI-generated VTE risk scores for treatment decisions
- D2: At least 70% of oncologists find the interface intuitive and actionable within less than 2 minutes (validates M4 design principles)
- D3: Risk scores lead to changed prophylaxis decisions in at least 40% of high-risk cases
- D4: Oncologists prefer predictive vs reactive VTE tools (vs Aidoc's reactive approach)
- D5: Clinicians value model interpretability (seeing contributing factors, M4 design emphasis)
- D6: Hospital administrators recognize ROI potential from VTE prevention
- D7: Hospitals will adopt predictive tools despite existing lab infrastructure (Siemens coagulation analyzers)
- D8: Academic medical centers are willing to pilot new AI clinical tools
- D9: Oncology departments have budget authority for new diagnostic tools
- D10: Nurses and care coordinators can facilitate thrombogram ordering workflow
- D11: Patients will consent to thrombogram testing when recommended

**Supply and Technical Hypotheses (8) - Can we make it?**

- S1: ML model achieves AUC of 0.75 or higher on held-out test data
- S2: Thrombogram plus EMR data predicts VTE better than Khorana score alone
- S3: Model calibration is clinically acceptable (predicted vs observed risk alignment)
- S4: Feature importance aligns with clinical understanding of VTE risk (enables M4's interpretability design)
- S5: EMR data extraction can be automated via HL7/FHIR standards
- S6: Cloud infrastructure (AWS HIPAA-compliant, M4 architecture) can scale to 100+ hospitals
- S7: Model retraining pipeline can accommodate new data monthly
- S8: Existing 400-patient Weill Cornell dataset is sufficient for initial clinical validation

**Value and Economics Hypotheses (4) - Does it create value?**

- V1: Preventing 1 VTE event saves $10K-$80K in hospital costs (M4 market analysis)
- V2: Thrombogram cost ($50-$150/test, M4 supply analysis) is justified by VTE prevention in high-risk patients
- V3: Hospitals see ROI positive within 18-24 months of adoption
- V4: Reimbursement pathways exist (CPT codes, bundled payments, hospital absorption, M4 insurance analysis)

**Operations and Partnerships Hypotheses (2) - Can we scale?**

- O1: Weill Cornell partnership (M4 collaboration) provides access to 5+ pilot hospitals
- O2: Regulatory pathway does not require FDA clearance for clinical decision support tool

### Step 2: Prioritize by Risk Factor

We scored each hypothesis: Risk Factor = Uncertainty (1-3) times Importance (1-3)

**Top 5 Critical Risks (Risk Factor = 9):**

| ID | Hypothesis | Uncertainty | Importance | Risk Factor |
|----|------------|-------------|------------|-------------|
| D1 | Oncologists trust AI-generated scores | 3 | 3 | 9 |
| S2 | Model outperforms Khorana score | 3 | 3 | 9 |
| V2 | Thrombogram cost justified by savings | 3 | 3 | 9 |
| D6 | Hospital admins recognize ROI | 3 | 3 | 9 |
| S5 | EMR integration is feasible | 3 | 2 | 6 |

**Key Insight:** If oncologists don't trust the AI (D1), adoption fails regardless of model performance. If the model doesn't beat Khorana (S2), there's no value proposition. If thrombogram cost isn't justified (V2), unit economics don't work.

### Step 3: Map Tasks and Costs

For each high-priority hypothesis, we defined mitigation tasks using primary behavioral data (preferred):

| ID | Mitigation Task | Data Type | Time | Cost |
|----|----------------|-----------|------|------|
| D1 | Prototype demos + interviews with 5-7 oncologists | Primary | 2 weeks | $0-$500 |
| S2 | Retrospective validation on 400-patient dataset | Primary | 3 weeks | $0 |
| V2 | ROI model + survey with hospital admins | Primary | 2 weeks | $500-$2K |
| D6 | Interviews with 3-5 hospital administrators | Primary | 2 weeks | $0-$500 |
| S5 | Technical feasibility: test HL7/FHIR integration | Primary | 4 weeks | $1K-$5K |

Total Budget: $1.5K-$8K over a critical path of 6 weeks (Phases 1-3 overlap)

### Step 4: Sequence for Maximum Learning

We sequenced experiments using "fail fast, fail cheap" logic:

**Phase 1 (Weeks 1-3): Model Validation**

- Why first: If ML model doesn't work, nothing else matters
- Tests: S1, S2 (ML performance on 400-patient dataset)
- Cost: $0 (data already available)
- Gate: Model must achieve AUC of 0.70 or higher to proceed

**Phase 2 (Weeks 2-4, parallel): Clinician Acceptance**

- Why second: Cheap, fast, high information value
- Tests: D1, D2, D3, D5 (prototype testing with oncologists)
- Cost: $0-$800
- Gate: At least 60% positive acceptance to proceed

**Phase 3 (Weeks 4-6): Economic Validation**

- Why third: Validates willingness to pay after proving model plus doctors like it
- Tests: V2, V3, D6 (ROI modeling plus admin interviews)
- Cost: $500-$2500
- Gate: At least 3 out of 5 admins see viable ROI

**Phase 4 (Weeks 6-10, if Phases 1-3 pass): Technical Integration**

- Why last: Most expensive, depends on market validation
- Tests: S5 (EMR integration pilot)
- Cost: $1K-$5K
- Gate: Successful data extraction from 1 EMR system

### Step 5: Select Risk-Reducing Path

We calculated Risk Factor divided by Cost for optimal prioritization:

| Rank | ID | Task | Risk Factor | Cost | RF/Cost | Weeks |
|------|-----|------|-------------|------|---------|-------|
| 1 | S2 | ML model validation vs Khorana | 9 | $0 | infinite | 1-3 |
| 2 | S1 | ML model AUC validation | 6 | $0 | infinite | 1-3 |
| 3 | D1 | Clinician trust interviews | 9 | $300 | 30 | 2-4 |
| 4 | D2 | Interface usability testing | 6 | $300 | 20 | 2-3 |
| 5 | V3 | ROI timeline validation | 6 | $500 | 12 | 4-5 |
| 6 | D6 | Hospital admin interviews | 9 | $500 | 18 | 4-6 |

Result: Focus on zero-cost model validation first, then low-cost clinician testing, then economic validation.

---

## Part B: Experiment Designs

### Experiment 1: Clinician Acceptance and Workflow Integration

**Objective:** Validate that oncologists trust AI-generated VTE risk scores and can integrate them into clinical workflow.

**Hypothesis:**

- Primary: At least 70% of oncologists would use Therayes to guide prophylaxis decisions
- Secondary: Average time to interpret under 2 minutes; Trust score 3.5 or higher out of 5

**Method:** Prototype (Wizard-of-Oz)

- Participants: 5-7 oncologists from Weill Cornell and partners
- Procedure:
  1. Present 3 patient cases (high/medium/low risk)
  2. Demo Therayes interface with risk scores, factor breakdown, Khorana comparison
  3. Structured interview: Would you use this? How much do you trust it? What concerns?
  4. Usability task: Time how long to interpret risk score for new patient

**Variables:**

- Independent: Risk score presentation (with/without factor breakdown)
- Dependent: Intent to use (%), trust score (1-5), interpretation time (seconds)

**Success Criteria:**

- Persevere: At least 70% "Yes/Maybe" to using in practice, trust 3.5 or higher out of 5, time under 120 sec
- Pivot: Less than 50% would use, trust under 3 out of 5, or consistent concerns about AI opacity

**Timeline:** 2 weeks | **Cost:** $0-$500

---

### Experiment 2: ML Model Performance Validation

**Objective:** Validate that Therayes ML model predicts VTE events more accurately than Khorana score.

**Hypothesis:**

- Primary: Thrombogram plus EMR model achieves AUC of 0.75 or higher (vs Khorana approximately 0.67)
- Secondary: Model calibration under 10% deviation, features align with clinical understanding

**Method:** Retrospective Validation

- Dataset: 400 cancer patients with thrombogram plus EMR data (Weill Cornell)
- Split: 70% training / 15% validation / 15% test
- Procedure:
  1. Calculate Khorana score baseline (AUC on test set)
  2. Train XGBoost model with thrombogram (5-10 features) plus EMR (15-20 features)
  3. Evaluate: AUC, sensitivity/specificity, calibration plot, SHAP feature importance
  4. Statistical comparison (DeLong test)

**Success Criteria:**

- Persevere: AUC 0.75 or higher, statistically significant vs Khorana (p<0.05), good calibration
- Pivot: AUC under 0.70 (barely better than Khorana), suggesting need to gather more data or try deep learning

**Timeline:** 3 weeks | **Cost:** $0

---

### Experiment 3: Value Proposition and Willingness to Pay

**Objective:** Validate that hospitals see clear ROI and are willing to pay for Therayes.

**Hypothesis:**

- Primary: At least 60% of hospital decision-makers would pilot at $75-$150/test
- Secondary: ROI expectation 24 months or less

**Method:** ROI Model plus Conjoint Analysis

- Participants: 10-15 hospital decision-makers (admins, CFOs, quality officers)
- Procedure:
  1. Present ROI model (base case: 500 high-risk patients/year, 30% VTE reduction, $25K/event, $375K savings vs $50K test cost = $325K net)
  2. Conjoint survey: 8-10 choice scenarios varying price ($50-$200), VTE reduction (20-40%), ROI timeline (12-24 mo), implementation burden
  3. Open interview: Biggest barrier? Budget authority? Evidence needed?

**Success Criteria:**

- Persevere: At least 60% would pilot at $100/test, ROI 24 months or less
- Pivot: Less than 40% even at $50/test, suggesting need to explore alternative revenue models (subscription, value-based contracts)

**Timeline:** 2-3 weeks | **Cost:** $500-$2,000

---

## Prototype Development

To enable rapid validation, we built a functional web-based prototype that implements M4's design principles (simplicity, interpretability, workflow integration) while specifically testing our top M5 hypotheses.

**M4 Design Principles Implemented:**

- Simplicity: Minimal clicks, consistent terminology, clear visual hierarchy
- Interpretability: Transparent risk factors with clinical context
- Workflow Integration: Under 2 minute assessment time, fits into oncology workflow

**Features Addressing Critical M5 Risks:**

D2 (Workflow Speed under 2 min):

- Quick View mode: Single-screen essential info display
- Time Tracker: Shows elapsed time (green when under 90 sec)
- Clickable step navigation: Jump between any step

D1 (Clinician Trust):

- Model Info Panel: Shows AUC 0.78 vs Khorana 0.67, training data (400 patients, Weill Cornell, 2021-2023)
- Confidence intervals: Plus or minus 8% shown on all risk scores
- Interactive risk factors: Click any factor to see detailed modal with patient value vs normal range, clinical context, data source, SHAP explanation

D5 (Interpretability, M4 Emphasis):

- Risk factor breakdown chart with contribution percentages
- Each factor shows: current value, normal range, why it increases VTE risk
- Data source labeling (EMR / CAT Assay / Clinical)
- Clinical context for every risk factor

V2 (Cost Justification):

- Clinical Impact Card: Automatic ROI calculation
  - VTE risk without vs with prophylaxis
  - Cost savings per patient (e.g., $5,750 for high-risk)
  - 38x ROI for high-risk patients
  - Based on M4 economic analysis ($10K-$80K per VTE event)

Prototype Status: Live demo available at http://localhost:5173 with 5 sample cancer patients, ready for Experiment 1 (Clinician Acceptance Testing)

---

## Expected Outcomes and Decision Framework

### Scenario 1: Strong Validation (Best Case)

If: Model AUC 0.78 or higher, 75% clinician acceptance, hospitals willing to pay $125/test

Business Model Updates:

- Confirm wedge strategy: Academic medical centers first
- Pricing validated at $125/test
- Expand customer segments to quality/safety officers (not just oncologists)
- Emphasize "preventable readmissions" messaging for CFO audience

Next Steps: Proceed to 3-hospital pilot, clinical validation study (200+ patients)

---

### Scenario 2: Moderate Validation (Most Likely)

If: Model AUC 0.72-0.75, 60-70% acceptance with trust concerns, $75-$100/test price point

Business Model Updates:

- Reframe as "decision support" not "prediction" (lower AI anxiety)
- Adjust pricing to $75/test, negotiate thrombogram cost reduction
- Invest heavily in interpretability features (SHAP visualizations)
- Start with quality improvement projects vs direct clinical sales

Next Steps: Iterate prototype based on feedback, emphasize transparency, 1-hospital pilot

---

### Scenario 3: Weak Validation (Pivot Required)

If: Model AUC under 0.72, less than 50% clinician acceptance, hospitals unwilling to pay over $50/test

Major Pivot:

- Shift from "standalone predictive tool" to "research platform for VTE prediction"
- Target research institutions (gather more data, publish papers)
- Build evidence base over 18-24 months, then return to clinical market with stronger validation
- Alternative revenue: SaaS subscription per hospital ($50K/year unlimited tests)

Next Steps: Focus on data collection and publication strategy

---

## Next Steps and Roadmap

**Immediate Actions (Next 2 Weeks):**

1. Finalize experiment protocols (IRB submission if needed)
2. Recruit 5-7 oncologists via Weill Cornell contacts
3. Prepare prototype demo environment and interview guides

**Weeks 1-6 (Execution):**

- Week 1-3: ML model validation (Gate: AUC 0.70 or higher)
- Week 2-4: Clinician acceptance testing (Gate: 60% or higher acceptance)
- Week 4-6: Economic validation (Gate: Viable pricing found)

**Week 6: Coach Meeting Deliverables:**

- Derisking Board: 5-step analysis with results
- Executed Experiments: Protocols, data, analysis
- Updated Business Model Canvas based on findings
- Refined plan for Milestone 6

**Path to Milestone 6 (Build):**

M5 validation results will directly inform M6 build priorities.

If Strong Validation (Best Case):

- Refine current prototype into production-ready demo
- Add instrumentation (analytics, time tracking, decision logging)
- Prepare investor/hospital pitch with validation data
- Build: Patient selection to data review to risk score to treatment decision (full workflow)
- Demo format: Live 5-7 minute walkthrough showing under 2 min assessment, actual validation metrics

If Moderate Validation (Most Likely):

- Address specific trust/usability concerns from testing
- Enhance interpretability features based on clinician feedback
- Adjust pricing model and ROI calculator
- Focus M6 demo on "decision support" framing, not "prediction"
- Include A/B comparison showing improvements from M5 feedback

Key M6 Deliverables (All Scenarios):

- Functioning product demonstrating primary job-to-be-done
- Evidence-backed demo using M5 validation results
- Updated business model reflecting validated hypotheses
- Clear next steps for clinical pilot or further iteration

M4 to M5 to M6 Integration:

- M4: Designed prototype based on competitive analysis, market need, technical feasibility
- M5: Validated critical assumptions through experiments, refined design based on real clinician feedback
- M6: Build production-ready demo incorporating M5 learnings, ready for pilot deployment

---

## Conclusion

We have systematically decomposed Therayes into 25 testable hypotheses, prioritized by Risk Factor = Uncertainty times Importance, and designed 3 rigorous experiments targeting our most critical assumptions. Our validation approach follows "fail fast, fail cheap" principles, prioritizing low-cost experiments before expensive technical integration.

**Milestone Integration:**

- M4 (Mockup and Analysis): Established competitive differentiation, market opportunity, technical architecture, and design principles
- M5 (Validation and Derisking): Tests M4's critical assumptions with real oncologists, hospital admins, and retrospective patient data
- M6 (Build): Production-ready demo incorporating M5 validation results and addressing identified concerns

**Key Strengths:**

- Quantitative success criteria for each hypothesis
- Primary behavioral data emphasis (real oncologists, patient outcomes, admin feedback)
- Clear pivot points defined upfront (not post-hoc rationalization)
- Working prototype implements M4 design principles, ready for M5 testing
- Total budget $1.5K-$8K over 6 weeks (highly capital-efficient)
- Direct M4 to M5 to M6 traceability ensures learnings compound

**Critical Success Factors:**

1. Model performance must exceed Khorana (AUC 0.75 or higher) - validates M4 technical feasibility
2. Clinician trust must be earned through transparency and interpretability - validates M4 design principles
3. Economics must justify thrombogram cost through VTE prevention savings - validates M4 market analysis

We're not guessing. We're validating. M5 transforms M4's hypotheses into evidence, ensuring M6 builds the right product for the right market.

---

**End of Report**
