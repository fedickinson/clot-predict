# Prototype Feature Mapping: M4 Design → M5 Validation → M6 Demo

## Purpose

This document maps each UI feature to:
1. **M4 Design Principle** it implements
2. **M5 Hypothesis** it tests
3. **M6 Demo Element** it becomes

---

## Feature 1: Quick View / Detailed View Toggle

### M4 Design Principle
**Simplicity & Workflow Integration**
- Minimize cognitive load
- Reduce clicks to essential information
- Support rapid decision-making

### M5 Hypothesis Tested
**D2:** ≥70% of oncologists find the interface intuitive and actionable within <2 min

### M5 Testing Method
- Time tracker measures actual usage time
- Interview: "Which view would you use most often?"
- Success: ≥70% prefer Quick View for routine cases

### M6 Demo Impact
**If validated:**
- Default to Quick View mode
- Showcase <90 sec assessment in live demo
- Emphasize workflow efficiency in pitch

**If not validated:**
- Remove Quick View, focus on improving Detailed View clarity
- Investigate why clinicians need more information

---

## Feature 2: Time Tracker

### M4 Design Principle
**Workflow Integration**
- <2 minute assessment time
- Fits into busy oncology workflow
- Provides immediate feedback

### M5 Hypothesis Tested
**D2:** Assessment time <2 minutes (120 seconds)

### M5 Testing Method
- Automatic time tracking for all user sessions
- Analyze: average time, median time, time by risk level
- Success: Median time ≤120 sec, 80th percentile ≤150 sec

### M6 Demo Impact
**If validated:**
- Prominently display "90-second assessment" in marketing
- Show time tracker in live demo hitting <2 min
- Key differentiator vs manual Khorana calculation

**If not validated:**
- Identify bottlenecks (data entry? interpretation? navigation?)
- Streamline specific steps
- Consider pre-populated EMR integration

---

## Feature 3: Model Info Panel

### M4 Design Principle
**Interpretability & Trust**
- Transparent about model training
- Shows performance vs standard of care (Khorana)
- Provides clinical validation context

### M5 Hypothesis Tested
**D1:** Oncologists will trust AI-generated VTE risk scores

### M5 Testing Method
- Interview question: "On a scale of 1-5, how much do you trust this risk score?"
- Ask: "What information would increase your trust?"
- Success: Average trust score ≥3.5/5

### M6 Demo Impact
**If validated:**
- Keep Model Info Panel prominent
- Add peer-reviewed publication links if available
- Include clinician testimonials

**If not validated:**
- Expand panel with more validation details
- Add uncertainty quantification
- Consider external audit/certification messaging

---

## Feature 4: Interactive Risk Factor Chart (Clickable Bars)

### M4 Design Principle
**Interpretability**
- Show contributing factors with percentages
- Explain why each factor increases VTE risk
- Support clinical decision-making

### M5 Hypothesis Tested
**D5:** Clinicians value model interpretability (seeing contributing factors)

### M5 Testing Method
- Track: How many users click on risk factors?
- Interview: "How useful is the factor breakdown?"
- Ask: "Would you use this tool without seeing risk factors?"
- Success: ≥80% click at least one factor, ≥70% rate as "very useful"

### M6 Demo Impact
**If validated:**
- Make factor breakdown central to demo narrative
- Highlight SHAP explanations as key differentiator
- Emphasize "not a black box"

**If not validated:**
- Simplify factor display (too complex?)
- Add summary instead of detailed breakdown
- Focus on risk score alone

---

## Feature 5: Factor Detail Modals

### M4 Design Principle
**Interpretability**
- Patient value vs normal range
- Clinical context explaining VTE mechanism
- Data source transparency (EMR / CAT Assay / Clinical)

### M5 Hypothesis Tested
**D5:** Clinicians value understanding WHY a patient is high-risk

### M5 Testing Method
- Track modal open rate per user
- Interview: "Was the clinical context helpful?"
- Ask: "Did this change how you'd treat the patient?"
- Success: ≥60% open at least 2 modals, ≥70% find context helpful

### M6 Demo Impact
**If validated:**
- Demo specific patient case clicking through factors
- Emphasize clinical reasoning transparency
- Show how it teaches junior clinicians

**If not validated:**
- Too much detail? Simplify modal content
- Integrate context inline instead of modal
- Focus on top 3 factors only

---

## Feature 6: Confidence Intervals on Risk Scores

### M4 Design Principle
**Trust through Transparency**
- Acknowledge model uncertainty
- Provide realistic expectations
- Support informed clinical judgment

### M5 Hypothesis Tested
**D1:** Showing uncertainty increases (not decreases) trust

### M5 Testing Method
- A/B test: with vs without confidence intervals
- Interview: "Does seeing ±8% make you more or less confident?"
- Hypothesis: Showing CI increases trust by demonstrating honesty
- Success: No decrease in trust score, ≥50% say CI is helpful

### M6 Demo Impact
**If validated:**
- Keep confidence intervals
- Explain: "We're honest about uncertainty"
- Position as responsible AI practice

**If not validated:**
- Remove CI from main display
- Move to advanced settings or Model Info Panel
- Don't emphasize in demo

---

## Feature 7: Clinical Impact Card (ROI Calculator)

### M4 Design Principle
**Economic Value Communication**
- Show cost savings per patient
- Justify thrombogram test cost
- Support administrator buy-in

### M5 Hypothesis Tested
**V2:** Thrombogram cost ($50-$150/test) justified by VTE prevention savings

### M5 Testing Method
- Show ROI card to hospital administrators
- Interview: "Is this calculation convincing?"
- Survey: "Would you pilot at $125/test given this ROI?"
- Success: ≥60% would pilot, ≥70% find calculation credible

### M6 Demo Impact
**If validated:**
- Make ROI calculator a key demo element
- Customize for specific hospital cost structures
- Lead with economics in CFO/admin presentations

**If not validated:**
- Adjust cost assumptions (test cheaper thrombogram?)
- Emphasize non-financial benefits (quality, safety)
- Alternative revenue models (subscription vs per-test)

---

## Feature 8: Clickable Step Navigation

### M4 Design Principle
**Workflow Flexibility**
- Allow non-linear navigation
- Support different user workflows
- Enable quick review/revision

### M5 Hypothesis Tested
**D2:** Interface supports efficient workflow

### M5 Testing Method
- Track: Do users jump between steps or go linearly?
- Interview: "Did you feel in control of the workflow?"
- Success: ≥50% use non-linear navigation, no complaints about navigation

### M6 Demo Impact
**If validated:**
- Keep clickable navigation
- Demo jumping back to review data
- Show flexibility during live demo

**If not validated:**
- Linear workflow may be preferred
- Simplify to Next/Previous only
- Reduce UI complexity

---

## Feature 9: Khorana Score Comparison

### M4 Design Principle
**Competitive Differentiation**
- Show improvement vs standard of care
- Validate clinical superiority
- Support adoption argument

### M5 Hypothesis Tested
**S2:** Thrombogram + EMR model outperforms Khorana score alone

### M5 Testing Method
- Retrospective validation: Compare AUC on same patient cohort
- Show side-by-side risk predictions for test cases
- Success: Model AUC ≥0.75, Khorana ~0.67, statistically significant

### M6 Demo Impact
**If validated:**
- Prominently display AUC comparison (0.78 vs 0.67)
- Show specific patient where Therayes caught risk, Khorana missed
- Lead with "16% better prediction" messaging

**If not validated:**
- De-emphasize Khorana comparison
- Focus on complementary vs replacement positioning
- Highlight novel physiological insights from thrombogram

---

## Feature 10: Patient-Specific Data Display

### M4 Design Principle
**Personalization vs Population-Based**
- Show individual patient values
- Compare to normal ranges
- Highlight physiological risk factors

### M5 Hypothesis Tested
**D4:** Oncologists prefer predictive, patient-specific tools over population scores

### M5 Testing Method
- Demo both approaches, ask preference
- Interview: "How is this better/worse than Khorana?"
- Success: ≥75% prefer patient-specific approach

### M6 Demo Impact
**If validated:**
- Emphasize "personalized medicine" angle
- Show actual patient variability in thrombogram data
- Contrast with one-size-fits-all Khorana

**If not validated:**
- Investigate concerns (complexity? unfamiliarity?)
- Add population benchmark overlays
- Hybrid approach (both population + individual)

---

## Summary: Validation-Driven Development

### The Process

```
M4: Design Feature          M5: Test Hypothesis          M6: Build/Remove
(Based on principles)  →    (With real users)       →    (Evidence-based decision)
```

### Example Flow: Time Tracker

1. **M4:** Design principle says <2 min workflow is critical for adoption
2. **M5:** Test with 7 oncologists, measure actual time (median 105 sec)
3. **M6:** Validated! Optimize to <90 sec, make "90-second assessment" key marketing claim

### Example Flow: Confidence Intervals

1. **M4:** Design principle says transparency builds trust
2. **M5:** A/B test shows 60% find CI helpful, 25% confused, 15% don't notice
3. **M6:** Moderate validation. Make CI optional (default on), explain in onboarding

---

## Feature Priority Matrix

### Must Have (High Impact, High Validation Confidence)
- Quick View mode (workflow speed)
- Model Info Panel (trust)
- Risk factor breakdown (interpretability)
- Clinical Impact Card (economic value)

### Should Have (High Impact, Medium Validation Confidence)
- Interactive factor modals (interpretability depth)
- Time tracker (workflow measurement)
- Khorana comparison (competitive positioning)

### Could Have (Medium Impact, Needs Validation)
- Confidence intervals (transparency vs complexity tradeoff)
- Clickable navigation (workflow flexibility)
- Patient-specific data displays (personalization value)

**All features will be validated in M5. M6 build priorities depend on M5 results.**

---

## Validation Success Scorecard

Track which features pass M5 validation:

| Feature | M5 Hypothesis | Pass Threshold | Result | M6 Decision |
|---------|---------------|----------------|--------|-------------|
| Quick View Toggle | D2: <2 min | ≥70% use Quick View | TBD | TBD |
| Time Tracker | D2: <120 sec median | Median ≤120 sec | TBD | TBD |
| Model Info Panel | D1: Trust ≥3.5 | Trust ≥3.5/5 | TBD | TBD |
| Risk Factor Chart | D5: Value interpretability | ≥80% click factors | TBD | TBD |
| Factor Modals | D5: Clinical context | ≥70% find helpful | TBD | TBD |
| Confidence Intervals | D1: Trust w/ uncertainty | No trust decrease | TBD | TBD |
| ROI Calculator | V2: Cost justified | ≥60% would pilot | TBD | TBD |
| Clickable Steps | D2: Efficient workflow | ≥50% use jumping | TBD | TBD |
| Khorana Comparison | S2: Outperform | AUC ≥0.75 | TBD | TBD |
| Patient Data Display | D4: Prefer personalized | ≥75% prefer | TBD | TBD |

**After M5 validation:** Fill in "Result" column, make "M6 Decision" (keep/modify/remove)

---

**End of Prototype Validation Map**
