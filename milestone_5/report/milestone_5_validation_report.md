# Milestone 5: Validation & Derisking Report
## Therayes - Predictive VTE Risk Assessment Platform

**Date:** November 2024
**Team:** [Your Team Name]
**Project:** Therayes - AI-Powered VTE Prevention for Oncology Patients

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Part A: Derisking Plan (5 Steps)](#part-a-derisking-plan)
   - [Step 1: Decompose Hypotheses](#step-1-decompose-hypotheses)
   - [Step 2: Prioritize by Risk Factor](#step-2-prioritize-by-risk-factor)
   - [Step 3: Map Tasks & Costs](#step-3-map-tasks--costs)
   - [Step 4: Sequence for Maximum Learning](#step-4-sequence-for-maximum-learning)
   - [Step 5: Select Risk-Reducing Path](#step-5-select-risk-reducing-path)
3. [Part B: Experiment Designs](#part-b-experiment-designs)
   - [Experiment 1: Clinician Acceptance & Workflow Integration](#experiment-1-clinician-acceptance--workflow-integration)
   - [Experiment 2: ML Model Performance Validation](#experiment-2-ml-model-performance-validation)
   - [Experiment 3: Value Proposition & Willingness to Pay](#experiment-3-value-proposition--willingness-to-pay)
4. [Proposed Execution Timeline](#proposed-execution-timeline)
5. [Expected Business Model Updates](#expected-business-model-updates)
6. [Next Steps & Roadmap](#next-steps--roadmap)

---

## Executive Summary

**Therayes** is a predictive AI platform that assesses VTE (venous thromboembolism) risk in cancer patients before clot formation occurs. By combining thrombogram data with EMR (electronic medical records), we provide oncologists with patient-specific risk scores to guide preventive interventions.

### Milestone 5 Objective
Apply rigorous derisking methodology to identify, prioritize, and design experiments that validate our most critical assumptions about demand, supply, value creation, and operations.

### Key Findings from Derisking Analysis

**Highest Risk Factors Identified:**
1. **Clinician trust and adoption** - Will oncologists trust and use AI-generated risk scores?
2. **ML model performance** - Does our model outperform existing standards (Khorana score)?
3. **Economic value proposition** - Will hospitals pay for preventive (vs reactive) tools?
4. **EMR integration feasibility** - Can we integrate seamlessly with hospital IT systems?
5. **Thrombogram cost justification** - Is the test cost justified by VTE prevention savings?

### Validation Approach

We have designed **3 primary experiments** targeting the highest-risk assumptions:

1. **Clinician Acceptance Study** - Prototype demos + structured interviews with oncologists
2. **ML Performance Validation** - Retrospective analysis on 400-patient dataset
3. **Value Proposition Survey** - Conjoint analysis with hospital decision-makers

These experiments follow a **"fail fast, fail cheap"** philosophy, prioritized by Risk Factor ÷ Cost ratio.

### Expected Outcomes

Based on proposed validation, we expect to:
- Confirm or pivot on clinician workflow assumptions
- Validate ML model superiority over standard-of-care
- Establish viable pricing and ROI timeline
- Refine our wedge strategy (academic medical centers first)
- Build evidence-based roadmap to Milestone 6 (Build)

---

## Part A: Derisking Plan

Following the 5-step derisking methodology to systematically address uncertainty.

---

### Step 1: Decompose Hypotheses

We decomposed our venture into **25 granular, testable hypotheses** across demand, supply, value, and operations.

#### Demand Hypotheses (11)

| ID | Hypothesis | Category |
|----|------------|----------|
| D1 | Oncologists will trust AI-generated VTE risk scores for treatment decisions | User Acceptance |
| D2 | ≥70% of oncologists find the interface intuitive and actionable within <2 min | Workflow Integration |
| D3 | Risk scores lead to changed prophylaxis decisions in ≥40% of high-risk cases | Behavioral Change |
| D4 | Oncologists prefer predictive vs reactive VTE tools | Product Positioning |
| D5 | Clinicians value model interpretability (seeing contributing factors) | Feature Importance |
| D6 | Hospital administrators recognize ROI potential from VTE prevention | Buying Decision |
| D7 | Hospitals will adopt predictive tools despite existing lab infrastructure | Market Readiness |
| D8 | Academic medical centers are willing to pilot new AI clinical tools | Wedge Strategy |
| D9 | Oncology departments have budget authority for new diagnostic tools | Procurement Process |
| D10 | Nurses/care coordinators can facilitate thrombogram ordering workflow | Operational Buy-in |
| D11 | Patients will consent to thrombogram testing when recommended | Patient Acceptance |

#### Supply/Technical Hypotheses (8)

| ID | Hypothesis | Category |
|----|------------|----------|
| S1 | ML model achieves AUC ≥0.75 on held-out test data | Model Performance |
| S2 | Thrombogram + EMR data predicts VTE better than Khorana score alone | Comparative Advantage |
| S3 | Model calibration is clinically acceptable (predicted vs observed risk alignment) | Model Reliability |
| S4 | Feature importance aligns with clinical understanding of VTE risk | Interpretability |
| S5 | EMR data extraction can be automated via HL7/FHIR standards | Technical Feasibility |
| S6 | Cloud infrastructure (AWS HIPAA-compliant) can scale to 100+ hospitals | Scalability |
| S7 | Model retraining pipeline can accommodate new data monthly | Maintainability |
| S8 | Existing 400-patient dataset is sufficient for initial clinical validation | Data Sufficiency |

#### Value/Economics Hypotheses (4)

| ID | Hypothesis | Category |
|----|------------|----------|
| V1 | Preventing 1 VTE event saves $10K-$80K in hospital costs | Cost Savings |
| V2 | Thrombogram cost ($50-$150/test) is justified by VTE prevention in high-risk patients | Unit Economics |
| V3 | Hospitals see ROI positive within 18-24 months of adoption | Payback Period |
| V4 | Reimbursement pathways exist (CPT codes, bundled payments, or hospital absorption) | Revenue Model |

#### Operations/Partnerships Hypotheses (2)

| ID | Hypothesis | Category |
|----|------------|----------|
| O1 | Weill Cornell partnership provides access to 5+ pilot hospitals | Partnership Value |
| O2 | Regulatory pathway does not require FDA clearance for clinical decision support tool | Regulatory Risk |

---

### Step 2: Prioritize by Risk Factor

We scored each hypothesis on **Uncertainty** (1-3) and **Importance** (1-3), then calculated **Risk Factor = Uncertainty × Importance**.

#### Risk Factor Scoring Matrix

| ID | Hypothesis Summary | Uncertainty | Importance | Risk Factor | Priority |
|----|-------------------|-------------|------------|-------------|----------|
| **D1** | Oncologists trust AI-generated scores | 3 | 3 | **9** | **Critical** |
| **S2** | Model outperforms Khorana score | 3 | 3 | **9** | **Critical** |
| **V2** | Thrombogram cost justified by savings | 3 | 3 | **9** | **Critical** |
| **D6** | Hospital admins recognize ROI | 3 | 3 | **9** | **Critical** |
| **S5** | EMR integration is feasible | 3 | 2 | **6** | **High** |
| **D2** | Interface is intuitive/fast | 2 | 3 | **6** | **High** |
| **D3** | Risk scores change behavior | 3 | 2 | **6** | **High** |
| **V3** | ROI within 18-24 months | 2 | 3 | **6** | **High** |
| **S1** | Model AUC ≥0.75 | 2 | 3 | **6** | **High** |
| **O2** | No FDA clearance required | 2 | 2 | **4** | Medium |
| **D5** | Interpretability valued | 2 | 2 | **4** | Medium |
| **S4** | Features align with clinical understanding | 2 | 2 | **4** | Medium |
| **D8** | Academic centers willing to pilot | 1 | 3 | **3** | Medium |
| **D7** | Hospitals adopt despite existing infrastructure | 2 | 2 | **4** | Medium |
| **V1** | VTE prevention saves $10K-$80K | 1 | 3 | **3** | Medium |
| **S6** | Cloud can scale to 100+ hospitals | 1 | 2 | **2** | Low |
| **S8** | 400-patient dataset sufficient | 1 | 2 | **2** | Low |
| **D11** | Patients consent to testing | 1 | 2 | **2** | Low |

**Top 5 Critical Risks (Risk Factor = 9):**
1. **D1** - Clinician trust and adoption
2. **S2** - ML model superiority over standard-of-care
3. **V2** - Thrombogram cost-benefit justification
4. **D6** - Hospital administrator buy-in
5. **S5** - EMR integration feasibility

---

### Step 3: Map Tasks & Costs

For each high-priority hypothesis, we defined:
- **Mitigation task** - How to test/validate
- **Data type** - Primary (preferred) vs Secondary
- **Time estimate** - Days/weeks to execute
- **Cost estimate** - Direct costs

#### Critical Risk Mitigation Plan

| ID | Mitigation Task | Data Type | Time | Cost | Experiment Format |
|----|----------------|-----------|------|------|-------------------|
| **D1** | Prototype demo + structured interviews with 5-7 oncologists | Primary | 2 weeks | $0-$500 | Prototype |
| **S2** | Retrospective validation on 400-patient dataset; compare AUC to Khorana | Primary | 3 weeks | $0 | Equivalent Experiment |
| **V2** | Survey hospital finance/admins on willingness to pay; model cost-benefit | Primary | 2 weeks | $500-$2K | Prototype/Survey |
| **D6** | Interviews with 3-5 hospital administrators; present ROI model | Primary | 2 weeks | $0-$500 | Prototype |
| **S5** | Technical feasibility assessment; test HL7/FHIR integration with 1 EMR | Primary | 4 weeks | $1K-$5K | Pilot |

#### High Risk Mitigation Plan

| ID | Mitigation Task | Data Type | Time | Cost | Experiment Format |
|----|----------------|-----------|------|------|-------------------|
| **D2** | Usability testing with 5 oncologists; track time-to-interpret | Primary | 1 week | $0-$300 | Prototype |
| **D3** | Simulation: show high/low risk cases, ask if prophylaxis decision changes | Primary | 1 week | $0 | Prototype |
| **V3** | Financial modeling + validation with hospital CFOs | Secondary + Primary | 2 weeks | $0-$500 | Analysis |
| **S1** | ML model training + cross-validation on dataset | Primary | 3 weeks | $0 | Equivalent Experiment |

---

### Step 4: Sequence for Maximum Learning

We sequenced experiments based on:
1. **Dependencies** - What must be validated first?
2. **Information value** - Which assumptions unlock the most learning?
3. **Fail fast, fail cheap** - Test cheapest/quickest critical assumptions first

#### Sequencing Logic

**Phase 1: Model Validation (Week 1-3)**
- **Why first:** If ML model doesn't work, nothing else matters
- **Tests:** S1, S2 (ML performance validation)
- **Cost:** $0 (data already available)
- **Gates:** Model must achieve AUC ≥0.70 to proceed

**Phase 2: Clinician Acceptance (Week 2-4)**
- **Why second:** Cheap, fast, high information value
- **Tests:** D1, D2, D3, D5 (prototype testing with oncologists)
- **Cost:** $0-$800
- **Gates:** ≥60% positive acceptance to proceed

**Phase 3: Value Proposition (Week 4-6)**
- **Why third:** Validates willingness to pay after proving model works + doctors like it
- **Tests:** V2, V3, D6 (economic modeling + admin interviews)
- **Cost:** $500-$2500
- **Gates:** ≥3/5 admins see viable ROI

**Phase 4: Technical Integration (Week 6-10)**
- **Why last:** Most expensive, depends on market validation
- **Tests:** S5 (EMR integration pilot)
- **Cost:** $1K-$5K
- **Gates:** Successful data extraction from 1 EMR system

---

### Step 5: Select Risk-Reducing Path

We calculated **Risk Factor ÷ Cost** for each task to prioritize maximum risk reduction per dollar.

#### Prioritization by Risk Factor ÷ Cost

| Rank | ID | Task | Risk Factor | Cost | RF÷Cost | Week |
|------|-----|------|-------------|------|---------|------|
| 1 | **S2** | ML model validation vs Khorana | 9 | $0 | ∞ | 1-3 |
| 2 | **S1** | ML model AUC validation | 6 | $0 | ∞ | 1-3 |
| 3 | **D1** | Clinician trust interviews | 9 | $300 | 30 | 2-4 |
| 4 | **D2** | Interface usability testing | 6 | $300 | 20 | 2-3 |
| 5 | **D3** | Behavioral change simulation | 6 | $0 | ∞ | 3-4 |
| 6 | **V3** | ROI timeline validation | 6 | $500 | 12 | 4-5 |
| 7 | **D6** | Hospital admin interviews | 9 | $500 | 18 | 4-6 |
| 8 | **V2** | Willingness to pay survey | 9 | $2000 | 4.5 | 5-6 |
| 9 | **S5** | EMR integration pilot | 6 | $3000 | 2 | 7-10 |

#### Week-by-Week Execution Plan

**Weeks 1-3: Model Validation**
- Train and validate ML model on 400-patient dataset
- Compare performance to Khorana score baseline
- Analyze feature importance and calibration
- **Decision:** If AUC <0.70, pivot to alternative modeling approaches

**Weeks 2-4: Clinician Acceptance (parallel with model work)**
- Recruit 5-7 oncologists (via Weill Cornell)
- Conduct prototype demos + structured interviews
- Measure: trust, usability, workflow fit, actionability
- **Decision:** If <60% acceptance, redesign interface or value prop

**Weeks 4-6: Economic Validation**
- Financial modeling: cost per test vs VTE prevention savings
- Interview 3-5 hospital administrators
- Survey on willingness to pay and ROI expectations
- **Decision:** If no viable pricing found, explore alternative revenue models

**Weeks 7-10: Technical Feasibility**
- Pilot EMR integration with 1 hospital system
- Test HL7/FHIR data extraction
- Validate end-to-end workflow
- **Decision:** If integration fails, simplify to manual data entry MVP

---

## Part B: Experiment Designs

Detailed specifications for our **top 3 critical experiments**.

---

### Experiment 1: Clinician Acceptance & Workflow Integration

#### Objective
Validate that oncologists trust AI-generated VTE risk scores and can integrate them into clinical workflow efficiently.

#### Hypothesis
**Primary:** ≥70% of oncologists report they would use Therayes risk scores to guide prophylaxis decisions in high-risk cancer patients.

**Secondary:**
- Average time to interpret risk score and contributing factors is <2 minutes
- ≥60% of oncologists trust the AI risk assessment
- Interpretability (seeing thrombogram + EMR factors) increases trust by ≥20%

#### Method

**Format:** Prototype (Wizard-of-Oz)

**Participants:**
- 5-7 oncologists from Weill Cornell and partner institutions
- Mix of junior attendings and senior faculty
- Recruited via clinical collaborators

**Procedure:**
1. **Context Setting** (5 min) - Brief VTE problem overview, not product pitch
2. **Patient Case Presentation** (10 min) - Show 3 patient cases:
   - High-risk patient (score 8/10)
   - Medium-risk patient (score 5/10)
   - Low-risk patient (score 2/10)
3. **Prototype Demo** (15 min) - Walk through Therayes interface:
   - Risk score display
   - Contributing factors breakdown
   - Comparison to Khorana score
4. **Structured Interview** (20 min) - Ask:
   - Would you use this in practice? (Yes/Maybe/No)
   - How much do you trust this score? (1-5 scale)
   - Does seeing contributing factors increase trust? (Yes/No)
   - What would make you trust it more?
   - How would this fit into your workflow?
   - What concerns do you have?
5. **Usability Task** (5 min) - Time how long it takes to:
   - Interpret risk score for a new patient
   - Identify top 2 risk factors

**Allocation:** Single-arm (no A/B testing)

**Duration:** 2 weeks (recruitment + interviews)

#### Variables & Instrumentation

**Independent Variables:**
- Risk score presentation (with vs without factor breakdown)
- Patient case risk level (high/medium/low)

**Dependent Variables:**
- Intent to use (% Yes, Maybe, No)
- Trust score (1-5 Likert scale)
- Time to interpret risk score (seconds, measured via screen recording)
- Trust delta when factors shown (+/- from baseline)

**Measurement:**
- Survey responses (Qualtrics or Google Forms)
- Screen recordings for time measurement
- Written notes from interviews
- Consent forms

#### Success Criteria

**Persevere Signals:**
- ≥70% say "Yes" or "Maybe" to using in practice
- Average trust score ≥3.5/5
- Average interpretation time <120 seconds
- ≥3/7 oncologists request to use in real practice

**Pivot Signals:**
- <50% would use in practice
- Average trust score <3/5
- Consistent concerns about specific features (e.g., AI opacity)
- Workflow friction identified (takes >3 min to use)

**Decision Points:**
- If trust is low but interpretability helps → emphasize factor breakdown in UI
- If workflow friction → simplify interface, reduce clicks
- If fundamentally don't trust AI → pivot to "decision support" framing, not "recommendation"

#### Rigor vs Cost

**Why This Experiment:**
- **Low cost:** $0-$500 (participant incentives: coffee gift cards)
- **High information value:** Directly tests biggest risk (D1: clinician trust)
- **Fast:** Can complete in 2 weeks
- **Primary behavioral data:** Real oncologists, not desk research

**Iteration Plan:**
- Round 1 (n=5): Initial prototype
- Analyze feedback → iterate UI
- Round 2 (n=5-10): Refined prototype (if budget allows)

---

### Experiment 2: ML Model Performance Validation

#### Objective
Validate that Therayes ML model predicts VTE events more accurately than the current standard-of-care (Khorana score).

#### Hypothesis
**Primary:** Thrombogram + EMR model achieves AUC ≥0.75 on held-out test data, exceeding Khorana score baseline (AUC ~0.65-0.70).

**Secondary:**
- Model calibration shows <10% deviation between predicted and observed risk
- Feature importance aligns with clinical understanding (e.g., D-dimer, platelet count, cancer type)
- Model is robust across cancer types (performance drop <5% in subgroups)

#### Method

**Format:** Equivalent Experiment (Retrospective Validation)

**Dataset:**
- 400 cancer patients with thrombogram + EMR data (Weill Cornell)
- Outcomes: VTE events (DVT/PE) within 6 months
- Split: 70% training / 15% validation / 15% test

**Procedure:**
1. **Data Preprocessing**
   - Clean EMR data (handle missing values, outliers)
   - Extract thrombogram features (lag time, peak thrombin, ETP)
   - Encode categorical variables (cancer type, stage, treatments)
2. **Baseline Model**
   - Calculate Khorana score for each patient
   - Measure AUC, sensitivity, specificity on test set
3. **Therayes Model Training**
   - Train gradient boosting classifier (XGBoost)
   - Features: Thrombogram (5-10 features) + EMR (15-20 features)
   - Hyperparameter tuning via cross-validation
4. **Model Evaluation**
   - AUC-ROC on held-out test set
   - Calibration plot (predicted vs observed risk)
   - Feature importance (SHAP values)
   - Subgroup analysis (by cancer type)
5. **Statistical Comparison**
   - DeLong test: Compare AUCs (Therayes vs Khorana)
   - Bootstrap confidence intervals

**Allocation:** N/A (retrospective)

**Duration:** 3 weeks (data prep + modeling + analysis)

#### Variables & Instrumentation

**Independent Variables:**
- Feature set (Thrombogram + EMR vs Khorana alone)
- Model type (XGBoost vs Random Forest vs Logistic Regression)

**Dependent Variables:**
- AUC (area under ROC curve)
- Sensitivity, Specificity at clinically relevant thresholds
- Calibration slope and intercept
- Feature importance rankings

**Measurement:**
- Scikit-learn / XGBoost for model training
- Matplotlib / Plotly for visualizations
- Statistical tests in Python (scipy, statsmodels)

#### Success Criteria

**Persevere Signals:**
- AUC ≥0.75 on test set
- AUC statistically significantly higher than Khorana (p<0.05)
- Calibration plot shows good fit (slope ~1, intercept ~0)
- Feature importance makes clinical sense

**Pivot Signals:**
- AUC <0.70 (not much better than Khorana)
- Poor calibration (predicted risk way off from observed)
- Feature importance dominated by spurious correlations
- Model doesn't generalize across cancer types

**Decision Points:**
- If AUC marginal (0.70-0.74) → gather more data, try deep learning
- If calibration poor → recalibrate probabilities, adjust features
- If doesn't beat Khorana → pivot to "augment Khorana" positioning
- If thrombogram doesn't help → question core value prop, major pivot

#### Rigor vs Cost

**Why This Experiment:**
- **Zero cost:** Data already available
- **High information value:** Tests core technical assumption (S2)
- **Moderate speed:** 3 weeks (but can be done in parallel with Exp 1)
- **Primary behavioral data:** Real patient outcomes, not simulations

**Iteration Plan:**
- Version 1: XGBoost with basic features
- If AUC <0.75 → try deep learning (LSTM for time-series EMR)
- If still <0.75 → feature engineering (interaction terms, derived features)

---

### Experiment 3: Value Proposition & Willingness to Pay

#### Objective
Validate that hospitals see clear ROI and are willing to pay for Therayes at a sustainable price point.

#### Hypothesis
**Primary:** ≥60% of hospital decision-makers (admins, CFOs, quality officers) would consider piloting Therayes at $75-$150 per test if it reduces VTE events by 30%.

**Secondary:**
- Hospitals expect ROI positive within 18-24 months
- VTE prevention (reducing readmissions, complications) is more valued than diagnostic efficiency
- Academic medical centers are willing to pay more than community hospitals

#### Method

**Format:** Prototype (ROI Model Presentation) + Conjoint Analysis Survey

**Participants:**
- 10-15 hospital decision-makers:
  - Hospital administrators
  - CFOs or finance directors
  - Quality/patient safety officers
  - Oncology department chairs
- Recruited via Weill Cornell network, LinkedIn, healthcare conferences

**Procedure:**

**Part A: ROI Model Presentation (15 min)**
1. Present base case:
   - Hospital with 500 high-risk cancer patients/year
   - Current VTE rate: 10% → 50 events
   - Therayes reduces VTE by 30% → 35 events
   - Cost per VTE event: $25K (avg of literature estimates)
   - Savings: 15 events × $25K = $375K/year
   - Therayes cost: 500 tests × $100 = $50K/year
   - Net savings: $325K/year
2. Show sensitivity analysis (vary VTE reduction, test cost, event cost)
3. Ask: Does this ROI make sense for your institution?

**Part B: Conjoint Analysis Survey (10 min)**
- Present 8-10 choice scenarios with varying attributes:
  - **Price per test:** $50, $100, $150, $200
  - **VTE reduction:** 20%, 30%, 40%
  - **ROI timeline:** 12 months, 18 months, 24 months
  - **Implementation burden:** Low (cloud-based), Medium (EMR integration), High (new lab workflow)
- For each scenario, ask: Would you pilot this? (Yes/No)
- Rank top 3 most important attributes

**Part C: Open-Ended Interview (10 min)**
- What's the biggest barrier to adoption?
- Who has budget authority for this type of tool?
- What evidence would you need to commit to a pilot?

**Allocation:** Single-arm

**Duration:** 2-3 weeks (recruitment + interviews)

#### Variables & Instrumentation

**Independent Variables:**
- Price point ($50-$200)
- VTE reduction rate (20%-40%)
- ROI timeline (12-24 months)
- Implementation complexity (Low/Med/High)

**Dependent Variables:**
- Willingness to pilot (% Yes across scenarios)
- Maximum acceptable price (derived from conjoint)
- Attribute importance rankings
- Stated barriers to adoption

**Measurement:**
- Conjoint analysis software (Sawtooth, Qualtrics, or R)
- Survey responses
- Interview transcripts

#### Success Criteria

**Persevere Signals:**
- ≥60% would pilot at $100/test with 30% VTE reduction
- Price sensitivity threshold is ≥$75/test
- ROI timeline expectation ≤24 months
- Implementation burden is acceptable (cloud-based preferred)

**Pivot Signals:**
- <40% would pilot even at $50/test
- ROI timeline expectation <12 months (too aggressive)
- Implementation complexity is deal-breaker
- Budget authority unclear (no one owns this purchase)

**Decision Points:**
- If price sensitivity high → explore lower-cost thrombogram alternatives or bundled pricing
- If VTE reduction must be >40% → need more aggressive clinical validation
- If implementation burden is barrier → invest in seamless EMR integration
- If budget authority unclear → reframe as quality/safety initiative (different funding source)

#### Rigor vs Cost

**Why This Experiment:**
- **Medium cost:** $500-$2000 (survey software, incentives, potentially travel to conferences)
- **High information value:** Tests critical economic assumptions (V2, V3, D6)
- **Moderate speed:** 2-3 weeks
- **Primary data:** Real decision-makers, not secondary research

**Iteration Plan:**
- Round 1 (n=5): Validate ROI model assumptions
- Refine model based on feedback
- Round 2 (n=10-15): Formal conjoint analysis with larger sample

---

## Proposed Execution Timeline

### Phase 1: Foundation (Weeks 1-3)
**Goal:** Validate core technical assumptions

| Week | Activities | Experiments | Deliverables |
|------|-----------|-------------|--------------|
| 1-2 | ML model training, data preprocessing | Exp 2: Model validation | Trained model, baseline AUC |
| 2-3 | Model evaluation, comparison to Khorana | Exp 2: Statistical testing | AUC ≥0.75, calibration plots, SHAP analysis |

**Gating Criteria:**
- ✅ AUC ≥0.70 → Proceed to clinician testing
- ❌ AUC <0.70 → Pivot to alternative models or gather more data

---

### Phase 2: Market Validation (Weeks 2-4)
**Goal:** Test clinician acceptance and workflow fit

| Week | Activities | Experiments | Deliverables |
|------|-----------|-------------|--------------|
| 2 | Recruit oncologists, prepare prototype | Exp 1: Setup | Participant list, interview guide |
| 3-4 | Conduct prototype demos + interviews | Exp 1: Execution | 5-7 completed interviews |
| 4 | Analyze feedback, iterate UI | Exp 1: Analysis | Acceptance rate, trust scores, usability metrics |

**Gating Criteria:**
- ✅ ≥60% acceptance → Proceed to value validation
- ❌ <60% acceptance → Redesign interface, reframe value prop

---

### Phase 3: Economic Validation (Weeks 4-6)
**Goal:** Validate willingness to pay and ROI expectations

| Week | Activities | Experiments | Deliverables |
|------|-----------|-------------|--------------|
| 4-5 | Build ROI model, design conjoint survey | Exp 3: Setup | ROI spreadsheet, survey design |
| 5-6 | Recruit admins, conduct interviews | Exp 3: Execution | 10-15 completed surveys |
| 6 | Analyze pricing sensitivity, refine model | Exp 3: Analysis | Optimal price point, ROI timeline |

**Gating Criteria:**
- ✅ Viable pricing found ($75-$150/test) → Proceed to pilot planning
- ❌ No viable pricing → Explore alternative revenue models (subscription, value-based contracts)

---

### Phase 4: Technical Feasibility (Weeks 7-10) - Optional
**Goal:** Pilot EMR integration

| Week | Activities | Experiments | Deliverables |
|------|-----------|-------------|--------------|
| 7-8 | Partner with 1 hospital IT team | EMR integration pilot | HL7/FHIR test connection |
| 9-10 | Test data extraction, end-to-end workflow | Integration testing | Successful data pull from EMR |

**Gating Criteria:**
- ✅ Successful integration → Ready for Milestone 6 pilot
- ❌ Integration challenges → Fall back to manual data entry MVP

---

### Timeline Summary

```
Week 1    2    3    4    5    6    7    8    9    10
     |----|----|----|----|----|----|----|----|----|----|
ML   [=====Model Training/Validation=====]
Clin      [===Recruit===][===Interviews===][Analysis]
Econ                     [===Design===][Interviews][Analysis]
Tech                                         [========EMR Pilot========]

Gates:     G1        G2             G3
```

**Key Milestones:**
- **Week 3:** Gate 1 - Model performance validated
- **Week 4:** Gate 2 - Clinician acceptance confirmed
- **Week 6:** Gate 3 - Economic viability established
- **Week 10:** Technical feasibility proven

---

## Expected Business Model Updates

Based on proposed experiments, we anticipate refining our **Business Model Canvas** and **Value Creation Analysis** in the following ways:

### Current Assumptions (from Milestone 4)

**Customer Segments:**
- Oncology departments at academic medical centers
- Primary: Oncologists treating high-risk cancer patients

**Value Propositions:**
- Prevent VTE events before they occur
- Reduce unnecessary anticoagulation (and bleeding risk)
- Lower hospital costs from VTE-related readmissions

**Revenue Model:**
- Per-test pricing: $100-$150 per thrombogram + AI analysis
- Target: 500 tests/hospital/year

**Key Activities:**
- ML model development and validation
- Clinical partnerships (Weill Cornell)
- EMR integration

**Key Resources:**
- 400-patient thrombogram dataset
- ML/data science team
- Weill Cornell clinical collaborators

### Expected Updates from Validation

#### Scenario 1: Strong Validation (Best Case)
**If experiments show:**
- Model AUC ≥0.78
- 75% clinician acceptance
- Hospitals willing to pay $125/test

**Business Model Updates:**
- ✅ **Wedge Strategy Confirmed:** Academic medical centers first
- ✅ **Pricing Validated:** $125/test sustainable
- 🔄 **Customer Segments Expanded:** Add quality/safety officers as co-decision-makers
- 🔄 **Channels:** Direct sales to hospital quality departments, not just oncology
- 🔄 **Value Prop Refinement:** Emphasize "preventable readmissions" for CFO audience

#### Scenario 2: Moderate Validation (Most Likely)
**If experiments show:**
- Model AUC 0.72-0.75
- 60-70% clinician acceptance with concerns about trust
- Hospitals willing to pay $75-$100/test (lower than hoped)

**Business Model Updates:**
- 🔄 **Value Prop Pivot:** Emphasize "decision support" not "prediction" (lower AI anxiety)
- 🔄 **Pricing Adjustment:** $75/test → need to reduce thrombogram cost or increase volume
- 🔄 **Feature Priorities:** Invest heavily in interpretability (SHAP visualizations in UI)
- 🔄 **Wedge Strategy:** Start with quality improvement projects (not clinical sales)
- ⚠️ **Cost Structure:** Need to negotiate better thrombogram pricing or find alternative assays

#### Scenario 3: Weak Validation (Pivot Required)
**If experiments show:**
- Model AUC <0.72 (barely better than Khorana)
- <50% clinician acceptance (trust issues)
- Hospitals unwilling to pay >$50/test

**Business Model Pivots:**
- 🔄 **Major Pivot:** Shift from "standalone predictive tool" to "thrombogram interpretation aid"
- 🔄 **Alternative Revenue Model:** SaaS subscription per hospital ($50K/year unlimited tests)
- 🔄 **Customer Segment Shift:** Target research institutions first (gather more data, publish papers)
- 🔄 **Value Prop Reframe:** "Research platform for VTE prediction" → build evidence base → return to clinical market in 2 years

### Key Metrics to Update

| Metric | M4 Assumption | Expected M5 Update |
|--------|---------------|-------------------|
| Customer Acquisition Cost | $10K/hospital | Validate via pilot economics |
| Lifetime Value per Hospital | $60K/year (500 tests) | Refine based on actual willingness to pay |
| Conversion Rate (pitch → pilot) | 20% | Measure from admin interviews |
| Model Performance (AUC) | 0.75-0.80 (estimated) | Validate with real data |
| Clinician Trust Score | Unknown | Measure: target ≥3.5/5 |

### Refined Wedge Strategy

**Initial Wedge (Validated):**
1. **Weill Cornell** - Pilot site, clinical validation study
2. **2-3 Partner Academic Centers** - Early adopters via Weill Cornell network
3. **Publish Clinical Results** - Evidence generation for broader market
4. **Expand to Community Oncology** - Once evidence is strong

**Expansion Path:**
- Year 1: 3-5 academic medical centers
- Year 2: 10-20 hospitals (mix academic + community)
- Year 3: National scale (100+ hospitals)

---

## Next Steps & Roadmap

### Immediate Actions (Next 2 Weeks)

1. **Finalize Experiment Protocols**
   - IRB submission for clinician interviews (if required)
   - Recruit 5-7 oncologists via Weill Cornell contacts
   - Prepare prototype demo environment

2. **Begin ML Model Validation**
   - Clean and preprocess 400-patient dataset
   - Train baseline models (Khorana, XGBoost)
   - Set up evaluation pipeline

3. **Coach Meeting Preparation**
   - Present this derisking plan
   - Get approval for experiment designs
   - Discuss resource needs (access to clinicians, data)

### Experiment Queue (Weeks 1-6)

**In-Flight Experiments:**

1. **Experiment 2: ML Model Validation** (Weeks 1-3)
   - **Success Criteria:** AUC ≥0.75
   - **Gating:** If pass → proceed to clinician testing; If fail → iterate model
   - **Resources Needed:** Data science time, compute (AWS)

2. **Experiment 1: Clinician Acceptance** (Weeks 2-4)
   - **Success Criteria:** ≥60% acceptance, trust ≥3.5/5
   - **Gating:** If pass → proceed to value validation; If fail → redesign UI
   - **Resources Needed:** Oncologist time (5-7 participants), prototype

3. **Experiment 3: Value Proposition** (Weeks 4-6)
   - **Success Criteria:** Viable pricing ($75-$150/test), ROI ≤24 months
   - **Gating:** If pass → ready for pilot; If fail → explore alt revenue models
   - **Resources Needed:** Hospital admin time (10-15 participants), survey tool

### Path to Milestone 6 (Build)

**Milestone 6 Goal:** Working product, 5-7 min demo, live walkthrough

**Preparation Based on M5 Learnings:**

1. **Core Product Priorities (if validation strong):**
   - Polish UI based on clinician feedback from Exp 1
   - Implement interpretability features (SHAP factor breakdown)
   - Build EMR integration (if Phase 4 pilot successful)
   - Add instrumentation for key events (activation, completion, retention)

2. **Demo Plan Structure:**
   - **Context (1 min):** VTE problem, preventive approach, learnings from M5
   - **Live Walkthrough (4 min):**
     - Patient selection
     - Risk score generation
     - Factor breakdown (why this patient is high risk)
     - Comparison to Khorana score
   - **Metrics & Next Steps (2 min):**
     - Show validation results (AUC, clinician acceptance)
     - Announce pilot with Weill Cornell
     - Roadmap to 5-hospital expansion

3. **Risk Mitigation:**
   - If Exp 1 shows low trust → emphasize interpretability in build
   - If Exp 3 shows price sensitivity → explore cost reduction strategies
   - If Exp 2 shows weak model → gather more data before M6 demo

### Long-Term Roadmap (6-12 Months)

**Q1 (Months 1-3):**
- Complete all M5 experiments
- Build M6 demo-worthy product
- Pilot with Weill Cornell (10-20 patients)

**Q2 (Months 4-6):**
- Analyze pilot data (real clinical usage)
- Iterate product based on pilot learnings
- Expand to 2-3 additional hospitals

**Q3 (Months 7-9):**
- Clinical validation study (200+ patients)
- Prepare publication for peer-reviewed journal
- Fundraising (if pursuing venture path)

**Q4 (Months 10-12):**
- 10-hospital deployment
- Refine operations and unit economics
- Plan for national scale

---

## Appendix: Derisking Board Summary

### Top 5 Critical Risks

| Rank | Hypothesis | Risk Factor | Experiment | Status |
|------|-----------|-------------|-----------|---------|
| 1 | Oncologists trust AI scores (D1) | 9 | Exp 1: Clinician Acceptance | 🟡 Planned |
| 2 | Model outperforms Khorana (S2) | 9 | Exp 2: ML Validation | 🟡 Planned |
| 3 | Thrombogram cost justified (V2) | 9 | Exp 3: Value Proposition | 🟡 Planned |
| 4 | Hospital admins see ROI (D6) | 9 | Exp 3: Value Proposition | 🟡 Planned |
| 5 | EMR integration feasible (S5) | 6 | Phase 4: EMR Pilot | 🔵 Future |

### Decision Framework

```
IF Model AUC ≥0.75 AND Clinician Acceptance ≥60% AND Viable Pricing Found
  → PERSEVERE: Build M6 product, pilot with Weill Cornell

ELSE IF Model AUC 0.70-0.75 AND Acceptance ≥50%
  → ITERATE: Improve model, emphasize interpretability, adjust pricing

ELSE IF Model AUC <0.70 OR Acceptance <40%
  → PIVOT: Research platform → gather more data → return to clinical market later
```

---

## Conclusion

We have systematically decomposed Therayes into **25 testable hypotheses**, prioritized by **Risk Factor**, and designed **3 rigorous experiments** targeting our most critical assumptions. Our validation approach follows **"fail fast, fail cheap"** principles, prioritizing low-cost experiments (ML validation, clinician interviews) before expensive technical integration.

**Key Takeaways:**

1. **Model performance is critical** - If ML doesn't outperform Khorana, entire value prop collapses
2. **Clinician trust is make-or-break** - Even a great model won't be used if doctors don't trust it
3. **Economics must work** - Thrombogram cost + AI fee must be justified by VTE prevention savings
4. **Wedge strategy is sound** - Academic medical centers are willing to pilot AI tools if evidence is strong

**Next Steps:**
- Obtain coach approval for experiment plans
- Execute Experiments 1-3 over 6 weeks
- Update Business Model Canvas based on learnings
- Build Milestone 6 product informed by validation data

We are committed to **evidence-driven decision making** and will pivot based on experimental results, not assumptions.

---

**End of Milestone 5 Validation Report**
