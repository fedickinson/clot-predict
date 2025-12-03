# Milestone 5 – Validate

## Overview
Apply derisking principles to identify and test key assumptions rigorously, typically by using primary behavioral data and well-designed experiments (such as prototypes or pilots).

## Deliverable
Design and execution of an optimal derisking plan and a series of experiments.

## Test
Rigorous data that validates or invalidates key assumptions to guide further product development.

## Timeline
**Suggested date:** November 13 (Maker Day 3)

---

## Important
**Before running any experiments, your team must review and receive coach approval of your experiment plan.** Approval ensures that experiments are ethical, cost-appropriate, and likely to yield meaningful learning.

---

## Part A — Derisking Plan (Five Steps)

### 1. Decompose (20+ hypotheses)
List granular unknowns across demand, supply/tech, value, operations, partners, unit economics, etc. Break big risks into smaller, testable pieces.

### 2. Prioritize (Risk Factor)
Score each hypothesis for:
- **Uncertainty** (1–3)
- **Importance** (1–3)
- **Risk Factor** = uncertainty × importance

### 3. Map Tasks & Costs
For each high-risk item:
- Define a mitigation task
- Specify whether it uses primary (preferred) or secondary data
- Estimate time and cost

### 4. Sequence
- Note dependencies or constraints
- Plan for maximum information return early
- **Fail fast, fail cheap**

### 5. Select Risk-Reducing Path
- Order tasks by **(Risk Factor ÷ Cost)**
- Minimally adjust for feasibility
- This becomes your week-by-week plan

---

## Part B — Experiments (Design & Execution)

Design and run **at least one full experiment per top 2–3 risks** (at least one experiment must be executed before the coach meeting).

### Experiment Formats

**Prototype:** Focused test of one key uncertainty; simulate the rest (Wizard-of-Oz / concierge / paper / UI mock / off-the-shelf tech)

**Pilot:** Small-scale, full-function trial (e.g., pop-up or limited market launch)

**Equivalent Experiment:** Analogous setting when real pilots/prototypes are infeasible (rare, high-stakes contexts)

### Experiment Specification (for each test)

1. **Hypothesis:** Falsifiable statement (e.g., "≥8% of visitors click Buy at $X")

2. **Method:** What participants see/do; allocation (A/B or multi-arm); duration; sample source

3. **Variables & Instrumentation:** Independent, dependent, controls; measurement approach (events, logs, timestamps, screenshots)

4. **Success Criteria:** Thresholds that define persevere vs pivot (e.g., CTR, sign-up rate, task completion, WTP)

5. **Rigor vs Cost:** Why this experiment offers maximum information per dollar or per day; how you will iterate it

6. **Decision & Next Step:** How results update your Business Model Canvas / Value Creation Analysis and what you will test next

---

## Deliverables for Coach Meeting

### 1. Derisking Board
Five-step analysis with 20+ hypotheses, risk factors, task costs, and the chosen sequence (link or show live)

### 2. Approved Experiment Plan
Coach-signed plan showing your initial set of experiments and rationale

### 3. Executed Experiments
Protocols, primary data (e.g., clicks, sign-ups, orders, tasks), quick analysis, and decisions taken

### 4. In-flight Plan
Next two experiments queued with timelines and gating criteria

### 5. Updated Model
Changes in your Business Model Canvas / Value Creation Analysis resulting from new evidence

---

---

## Therayes M5 Documentation

### Reports in /report/

**Primary Documents:**
- **[milestone_5_report.md](report/milestone_5_report.md)** - Complete validation & derisking report (3-4 pages)
  - 25 hypotheses across demand/supply/value/operations
  - 5-step derisking methodology
  - 3 detailed experiment designs
  - Prototype features mapped to risk factors
  - M4→M5→M6 integration

- **[milestone_integration.md](report/milestone_integration.md)** - How M4→M5→M6 build on each other
  - M4 findings → M5 hypotheses mapping
  - M5 validation → M6 build decisions
  - Success metrics across milestones

- **[prototype_validation_map.md](report/prototype_validation_map.md)** - UI feature validation plan
  - Each feature mapped to M4 design principle, M5 hypothesis, M6 demo element
  - Validation success criteria per feature
  - Build/modify/remove decision framework

**Supporting Documents:**
- **[milestone_5_executive_summary.md](report/milestone_5_executive_summary.md)** - 2-page summary version
- **[milestone_5_validation_report.md](report/milestone_5_validation_report.md)** - Detailed 10-page version (original)

### Key Integration Points

**From M4 (Mockup & Analysis):**
- Competitive landscape: Aidoc (reactive), Siemens (standard labs) → M5 tests predictive preference (D4)
- Market analysis: $10-80K/VTE event → M5 validates economic value (V1, V2)
- Technical feasibility: 400-patient dataset → M5 tests model performance (S1, S2, S8)
- Design principles: Simplicity, interpretability → M5 tests clinician acceptance (D1, D2, D5)
- Weill Cornell partnership → M5 validates pilot access (O1)

**To M6 (Build):**
- M5 validation results directly inform M6 build priorities
- Strong validation → Production demo with evidence
- Moderate validation → Iterative refinement based on feedback
- Weak validation → Pivot or extended research phase

### Prototype Status

**Live Demo:** http://localhost:5173 (run `npm run dev`)

**Features Testing M5 Hypotheses:**
- Quick View/Detailed View toggle (D2: <2 min workflow)
- Time Tracker (D2: measurement)
- Model Info Panel (D1: trust through transparency)
- Interactive risk factor chart (D5: interpretability)
- Factor detail modals (D5: clinical context)
- Confidence intervals (D1: honesty about uncertainty)
- Clinical Impact Card (V2: ROI justification)
- Clickable step navigation (D2: workflow efficiency)
- Khorana comparison (S2: competitive performance)

---

## Notes
*Experiments to be executed Week 1-6. Results will determine M6 build priorities.*
