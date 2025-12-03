Iterate supply side key points:
1. Data Availability
Access to thrombogram / coagulation assay data from ~400 cancer patients, plus associated EMR data (labs, vitals, comorbidities, demographics). No competitor has access to anything as good as this as far as we know.
2. Machine Learning Feasibility
ML algorithms (gradient boosting, random forests, deep learning) are well-suited for structured clinical and lab data. Time-series models can dynamically update risk predictions during hospitalization or treatment. Can use things such as SHAPE or feature withholding to make interpretable.
3. Clinical Support
Weill Cornell collaboration ensures clinical validation, feasibility assessment, and guidance on actionable thresholds.
4. Software and Data Infrastructure
Cloud deployment on AWS using HIPAA-compliant services such as Amazon EC2, RDS, S3, and Lambda for scalable compute, storage, and serverless processing.
End-to-end encrypted pipelines with TLS/HTTPS, AES-256 at rest, and secure API communication.
Scale of the dataset means we can train the model locally which means data is more secure and less compute costs. Prediction uses minimal computation and can be done on a macbook.
5. Production and Startup Costs
Thrombogram instrumentation: ST Genesia/CAT Assays cost ~$50k+ and need trained lab personnel in addition to  ~$50–$150 per test.
AI software & dashboard: Prototyping, EMR integration, and clinician interface ~$10k.
Regulatory & validation: FDA submission and pilot studies ~$100k–$250k.
Cloud infrastructure: Minimal for storage, dashboards, backups (~$200–$500/month).
6. Insurance & Billing Considerations
Reimbursement pathways: Predictive AI could be billed as a clinical decision support tool or as part of lab/procedure codes once validated.
Hospital coverage: Hospitals may absorb the cost initially if it demonstrably reduces VTE incidence and downstream complications, lowering overall patient care costs.
Insurance incentives: Payers may support use of predictive VTE tools because preventing clots reduces expensive hospital readmissions, ICU stays, and long-term care.
Documentation integration: AI-generated risk reports can be linked to EMRs to support billing and justify thromboprophylaxis decisions.
Potential CPT/HCPCS codes: Over time, dedicated procedural or AI support codes could be developed for predictive VTE risk assessment.
7. Challenges
Data standardization: Different hospitals may have slightly different thrombogram assays or EMR formats, so some alignment is needed for smooth model use.
Access to specialized equipment: ST Genesia/CAT analyzers are specialized tools, so initial adoption will focus on centers that already have them.
Regulatory approval: Predictive AI requires appropriate clinical validation and regulatory steps, which is standard for any new medical technology.
Integration with hospital workflows: Connecting the AI system to EMRs and dashboards takes planning, but existing IT frameworks make it feasible.
Clinical trust and adoption: Physicians may need demonstrations and pilot data to become comfortable with AI-guided VTE risk predictions.
Scalability & funding: Partnerships with hospitals, labs, or investors will help cover initial costs and expand the system gradually.


