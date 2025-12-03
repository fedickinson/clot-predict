export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  cancerType: string;
  stage: string;
  khoranaScore: number;
  riskScore: number;  // Pre-calculated (0-100)
  riskLevel: 'low' | 'moderate' | 'high';
  catAssay: CATAssayData;
  emrData: EMRData;
  riskFactors: RiskFactor[];
}

export interface CATAssayData {
  lagTime: number;
  peakThrombin: number;
  timeToPeak: number;
  etp: number;  // Endogenous Thrombin Potential
  thrombogram: ThrombogramPoint[];  // For chart
}

export interface ThrombogramPoint {
  time: number;    // minutes
  thrombin: number; // nM
}

export interface EMRData {
  bmi: number;
  plateletCount: number;
  hemoglobin: number;
  dDimer: number;
  recentChemo: boolean;
  mobility: 'normal' | 'reduced' | 'bedridden';
}

export interface RiskFactor {
  name: string;
  contribution: number;  // percentage contribution to risk
  description: string;
  value?: string;  // Patient's actual value
  normalRange?: string;  // Normal reference range
  dataSource?: 'EMR' | 'CAT Assay' | 'Clinical';  // Where data comes from
  clinicalContext?: string;  // Why this increases VTE risk
}

export interface TreatmentRecommendation {
  riskLevel: 'low' | 'moderate' | 'high';
  primary: string;
  alternatives: string[];
  monitoring: string[];
  contraindications: string[];
}
