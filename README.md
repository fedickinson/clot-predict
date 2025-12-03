# ClotPredict - Clinical Decision Support Demo

**Clinical VTE Risk Assessment powered by CAT Assay Technology**

Cornell Tech Product Studio 2025 - Team 22
Demo Date: December 5, 2025

---

## 📋 Overview

ClotPredict is a clinical decision support tool that helps oncologists predict blood clot (VTE) risk in cancer patients using CAT (Calibrated Automated Thrombography) assay data combined with electronic medical records. The tool provides personalized risk scores and actionable treatment recommendations.

### Key Innovation
Traditional Khorana scoring often misses high-risk patients. ClotPredict integrates CAT assay biomarkers (thrombin generation) with clinical data to provide more accurate, personalized VTE risk predictions.

---

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
npm run preview
```

---

## 🎯 Demo Flow (3-4 minutes)

### Recommended Demo Script

**Step 1: Patient Selection** (~30 seconds)
- "Here we see our patient panel with 5 cancer patients at varying VTE risk levels"
- Select **Sarah M.** (high-risk pancreatic cancer patient)
- Click Next

**Step 2: Data Review** (~45 seconds)
- "The system automatically integrates data from two sources:"
  - **Left:** Electronic medical record (demographics, labs, chemotherapy status)
  - **Right:** CAT assay results showing elevated peak thrombin (385 nM) and ETP (2840 nM·min)
- "Notice the thrombogram showing abnormal thrombin generation curve"
- Click Next

**Step 3: Risk Assessment** (~60 seconds) - **THE MONEY SHOT**
- "Our AI model calculates a risk score of **78/100 - HIGH RISK**"
- **Key differentiator:** "Compare this to the traditional Khorana score:"
  - Khorana: 4/6 (Intermediate Risk)
  - ClotPredict: 78/100 (High Risk)
- "Our CAT-enhanced model identifies elevated risk that Khorana misses"
- Show factor breakdown:
  - Elevated Peak Thrombin: 35% contribution
  - Pancreatic Cancer: 25%
  - Elevated Platelet Count: 20%
- Click "View Treatment Options"

**Step 4: Treatment Recommendations** (~30 seconds)
- "Based on HIGH RISK, we recommend prophylactic anticoagulation"
- Primary: LMWH (enoxaparin 40mg daily)
- Alternatives: DOACs (apixaban, rivaroxaban)
- Monitoring plan and contraindications clearly displayed
- Click "View Summary"

**Step 5: Summary** (~20 seconds)
- Export-ready assessment report
- Risk score, recommended treatment, key factors
- Print functionality for clinical documentation
- "New Assessment" to start over

---

## 📊 Sample Patients

### High Risk Patients (Demos CAT value-add)
| Patient | Age | Cancer Type | Khorana | ClotPredict | Why It Matters |
|---------|-----|-------------|---------|-------------|----------------|
| **Sarah M.** | 58 | Pancreatic Adenocarcinoma (III) | 4/6 (Intermediate) | 78/100 (High) | Elevated CAT assay reveals hidden risk |
| **James R.** | 67 | NSCLC Lung Cancer (IV) | 3/6 (Intermediate) | 82/100 (High) | Very elevated thrombin generation |

### Moderate Risk Patients
| Patient | Age | Cancer Type | Khorana | ClotPredict |
|---------|-----|-------------|---------|-------------|
| **Emily K.** | 52 | Breast Cancer (II) | 2/6 | 48/100 (Moderate) |
| **Michael T.** | 61 | Colorectal Cancer (III) | 2/6 | 52/100 (Moderate) |

### Low Risk Patients
| Patient | Age | Cancer Type | Khorana | ClotPredict |
|---------|-----|-------------|---------|-------------|
| **Robert L.** | 70 | Prostate Adenocarcinoma (I) | 0/6 | 22/100 (Low) |

---

## ✨ Key Features

### 1. CAT Assay Integration
- **Thrombogram Visualization:** Interactive line chart showing thrombin generation over time
- **Key Metrics:** Lag time, peak thrombin, time to peak, ETP
- **Reference Ranges:** Clearly marked normal vs. abnormal values

### 2. AI-Enhanced Risk Scoring
- **0-100 Scale:** Intuitive, continuous risk score
- **Visual Risk Gauge:** Color-coded circular gauge (green/amber/red)
- **Risk Stratification:** Low / Moderate / High categories

### 3. Explainable AI
- **Factor Breakdown Chart:** Horizontal bar chart showing contribution of each risk factor
- **Percentage Contributions:** Transparent scoring (e.g., "Peak Thrombin: 35%")
- **Clinical Context:** Each factor explained in plain language

### 4. Khorana Score Comparison
- **Side-by-side:** Traditional vs. CAT-enhanced scoring
- **Highlight Discrepancies:** Shows when CAT assay reveals hidden risk
- **Evidence-based:** Demonstrates clinical value proposition

### 5. Risk-Stratified Treatment Recommendations
- **High Risk:** Prophylactic anticoagulation (LMWH/DOACs)
- **Moderate Risk:** Enhanced surveillance, patient education
- **Low Risk:** Routine monitoring
- **Contraindications:** Safety checks clearly displayed

---

## 🛠 Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite (fast HMR, optimized builds)
- **Styling:** Tailwind CSS (utility-first, responsive)
- **Charts:** Recharts (thrombogram, risk gauge, factor breakdown)
- **Routing:** React Router v6 (multi-step wizard)
- **State:** React Context API (simple, effective)

---

## 📁 Project Structure

```
src/
├── components/
│   ├── common/              # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── StepIndicator.tsx
│   │   ├── NavigationButtons.tsx
│   │   ├── ThrombogramChart.tsx
│   │   ├── RiskGauge.tsx
│   │   └── FactorBreakdownChart.tsx
│   ├── patient-selection/   # Step 1 components
│   ├── data-review/         # Step 2 components
│   ├── risk-assessment/     # Step 3 components
│   ├── treatment/           # Step 4 components
│   └── summary/             # Step 5 components
├── context/                 # React Context (wizard state)
├── data/                    # JSON data files
│   ├── patients.json        # 5 sample patients
│   └── recommendations.json # Treatment guidelines
├── pages/                   # 5 wizard step pages
├── types/                   # TypeScript interfaces
├── utils/                   # Helper functions
├── App.tsx                  # Main app with routing
└── main.tsx                 # Entry point
```

---

## 🎨 Design Decisions

### Why Desktop-Only?
- **Demo Context:** Presented on laptop during Maker Day
- **Time Optimization:** Saved 4-6 hours by skipping mobile responsive
- **Future Enhancement:** Responsive design for production version

### Why Pre-calculated Risk Scores?
- **Demo Simplicity:** Faster implementation, controlled narrative
- **Future Enhancement:** Real-time ML model inference for production

### Why No PDF Export?
- **Scope Management:** Nice-to-have feature, not critical for demo
- **Workaround:** Print functionality (Cmd+P) available
- **Future Enhancement:** Structured PDF reports for clinical workflows

---

## 🔬 Clinical Context

### What is CAT (Calibrated Automated Thrombography)?
CAT measures thrombin generation in patient plasma samples. Key metrics:
- **Lag Time:** Time to initial thrombin formation
- **Peak Thrombin:** Maximum thrombin concentration
- **Time to Peak:** How quickly peak is reached
- **ETP (Endogenous Thrombin Potential):** Total thrombin generated (area under curve)

### Why CAT for VTE Prediction?
- **Hypercoagulability Biomarker:** Elevated thrombin = higher clot risk
- **Personalized:** Captures individual coagulation profile
- **Sensitive:** Detects abnormalities missed by standard labs
- **Evidence:** Growing research supporting CAT in cancer-associated thrombosis

### Khorana Score Limitations
Traditional Khorana score uses only:
- Cancer type (2 points for very high-risk)
- Platelet count (1 point if >350k)
- Hemoglobin (1 point if <10 or using ESA)
- WBC count (1 point if >11k)
- BMI (1 point if ≥35)

**Problem:** Misses ~40% of VTE events in cancer patients
**Solution:** Add CAT assay biomarkers for improved accuracy

---

## 🚧 Future Enhancements (Post-Demo)

### Clinical Integration
- [ ] Real EMR integration (FHIR API)
- [ ] Live CAT assay lab integration (HL7)
- [ ] Longitudinal risk tracking (trend analysis)

### ML & Analytics
- [ ] Real-time ML inference (replace pre-calculated scores)
- [ ] Model retraining pipeline
- [ ] Outcome tracking (validate predictions)

### Production Features
- [ ] User authentication & role-based access
- [ ] Audit logging for compliance
- [ ] Multi-language support
- [ ] Mobile responsive design
- [ ] Structured PDF export

### Clinical Workflow
- [ ] Patient search & filtering
- [ ] Save/load assessments
- [ ] Electronic prescription integration
- [ ] Care team collaboration tools

---

## 🐛 Known Issues / Limitations

### Demo Constraints
- **Desktop-only:** Not optimized for mobile/tablet
- **Static Data:** No backend, all data client-side
- **Pre-calculated:** Risk scores stored in JSON, not computed live
- **No Validation:** No error handling for edge cases

### Simplifications
- **No Authentication:** Anyone can access
- **No Persistence:** Refresh loses state
- **Single User:** No multi-user support
- **Mock Data:** 5 synthetic patients only

---

## 📚 References & Evidence

### Clinical Trials
- **CASSINI Trial** (Khorana et al., NEJM 2019): Rivaroxaban prophylaxis in ambulatory cancer
- **AVERT Trial** (Carrier et al., NEJM 2019): Apixaban for VTE prevention

### CAT Research
- Ay et al., Blood 2017: Thrombin generation and VTE in cancer patients
- Hron et al., JTH 2006: ETP predicts recurrent VTE

### Guidelines
- ASCO VTE Guidelines (2023): Risk assessment and prophylaxis recommendations
- NCCN Guidelines: Cancer-associated thrombosis management

---

## 👥 Team

Cornell Tech Product Studio 2025 - Team 22

**Contact:** [Your email/contact info]

---

## 📝 License

This is a prototype for educational/demo purposes.
Not approved for clinical use.

---

## 🎉 Demo Tips

### Before Demo
1. ✅ Test all 5 patients work correctly
2. ✅ Clear browser cache
3. ✅ Close unnecessary tabs (performance)
4. ✅ Full screen browser for better presentation
5. ✅ Backup: Screenshot key screens in case of tech failure

### During Demo
- **Pace yourself:** 3-4 minutes total
- **Focus on Step 3:** The value proposition is in the risk assessment
- **Emphasize CAT:** Highlight how thrombin biomarkers improve predictions
- **Show comparison:** Khorana vs. ClotPredict side-by-side
- **Be confident:** This is a working prototype, not vaporware!

### Common Questions
**Q: Is this FDA-approved?**
A: No, this is a prototype for demonstrating the concept. Clinical validation would be required.

**Q: How accurate are the predictions?**
A: The model is based on published research showing CAT assays improve VTE prediction. Specific accuracy metrics would require clinical trials.

**Q: Can this integrate with existing EMRs?**
A: Yes, via FHIR APIs. This demo uses static data but production would pull live EMR data.

**Q: What about bleeding risk?**
A: Great question. Future versions would incorporate bleeding risk models to balance VTE prevention vs. bleeding complications.

---

**Good luck with the demo! 🚀**
