import patientsData from '../data/patients.json';
import recommendationsData from '../data/recommendations.json';
import type { Patient, TreatmentRecommendation } from '../types';

export const getPatients = (): Patient[] => patientsData as Patient[];

export const getPatientById = (id: string): Patient | undefined => {
  return getPatients().find(p => p.id === id);
};

export const getRecommendation = (
  riskLevel: 'low' | 'moderate' | 'high'
): TreatmentRecommendation => {
  return recommendationsData[riskLevel] as TreatmentRecommendation;
};
