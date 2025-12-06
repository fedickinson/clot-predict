import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Shield, GraduationCap, TrendingUp, ArrowRight } from 'lucide-react';

export const About = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <Shield className="w-8 h-8 text-primary-700" />
        <h1 className="text-4xl font-bold text-gray-900">About ClotPredict</h1>
      </div>
      <p className="text-lg text-gray-600 mb-8">
        A predictive VTE risk assessment tool designed to combine AI with clinical research for personalized cancer care
      </p>

      <div className="space-y-8">
        {/* Section 1: Validation & Evidence */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-green-600" />
            <h2 className="text-2xl font-bold text-gray-900">Validation Approach</h2>
          </div>

          {/* Key metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Performance Goal</p>
              <p className="text-3xl font-bold text-green-700">AUC ≥0.75</p>
              <p className="text-xs text-gray-500">Target vs Khorana 0.67</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Acceptance Goal</p>
              <p className="text-3xl font-bold text-blue-700">≥70%</p>
              <p className="text-xs text-gray-500">Clinician intent to use</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Dataset Access</p>
              <p className="text-3xl font-bold text-purple-700">400</p>
              <p className="text-xs text-gray-500">Patient records</p>
            </div>
          </div>

          {/* Three validation experiments */}
          <h3 className="font-semibold text-gray-900 mb-3">Planned Validation Strategy</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-semibold text-gray-900">1. Machine Learning Performance</h4>
              <p className="text-gray-600 text-sm">
                Plan to validate using a 400-patient dataset from Weill Cornell Medicine, targeting
                AUC ≥0.75 to demonstrate improvement over existing Khorana score (AUC ~0.67).
              </p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-gray-900">2. Clinician Acceptance Testing</h4>
              <p className="text-gray-600 text-sm">
                Prototype demos and structured interviews with oncologists to assess usability.
                Success criteria: ≥70% positive intent to use, trust score ≥3.5/5, workflow time &lt;2 minutes.
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="font-semibold text-gray-900">3. Economic Value Proposition</h4>
              <p className="text-gray-600 text-sm">
                ROI modeling to evaluate pricing feasibility ($75-$150/test) based on potential
                VTE prevention cost savings ($10K-$80K per event avoided).
              </p>
            </div>
          </div>

          <div className="mt-6 bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Evidence-Based Approach:</span> Our validation plan
              addresses 25 hypotheses across demand, supply, value, and operations to ensure
              ClotPredict meets real clinical needs and workflow requirements.
            </p>
          </div>
        </Card>

        {/* Section 2: Cornell Partnership */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-6 h-6 text-red-600" />
            <h2 className="text-2xl font-bold text-gray-900">Cornell Partnership</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Weill Cornell Medicine</h3>
              <p className="text-gray-600 text-sm mb-4">
                We're working with Weill Cornell Medicine to access a retrospective dataset of 400 cancer patients
                for model development, leveraging data from one of the nation's leading academic medical centers.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                  <span>Access to real-world patient data including thrombogram results, EMR data, and VTE outcomes</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                  <span>Diverse oncology patient population to support model development</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                  <span>HIPAA-compliant data handling protocols</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Cornell Tech Product Studio</h3>
              <p className="text-gray-600 text-sm mb-4">
                ClotPredict is being developed as part of Cornell Tech Product Studio 2025 by Team 22,
                a program that combines clinical research with product innovation.
              </p>
              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-sm font-semibold text-gray-900 mb-2">Research-Backed Approach</p>
                <p className="text-sm text-gray-600">
                  Our goal is to bridge the gap between academic medical research and practical clinical
                  tools, designing ClotPredict to meet both scientific rigor and real-world usability needs.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Section 3: Competitive Advantage */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-bold text-gray-900">Our Approach</h2>
          </div>

          <p className="text-gray-600 mb-6">
            ClotPredict is designed as a predictive, patient-specific VTE risk assessment tool that aims to combine
            thrombogram blood tests with EMR data through machine learning.
          </p>

          <div className="space-y-4">
            {/* vs Khorana */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">vs Khorana Score</h3>
                <Badge text="Traditional" variant="moderate" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 font-medium mb-1">Khorana Approach</p>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Population-based risk categories</li>
                    <li>• Limited to 5-6 clinical factors</li>
                    <li>• AUC ~0.67 (moderate accuracy)</li>
                    <li>• Does not include individual coagulation data</li>
                  </ul>
                </div>
                <div>
                  <p className="text-primary-600 font-medium mb-1">ClotPredict Design</p>
                  <ul className="text-gray-900 space-y-1">
                    <li>• Patient-specific risk scores</li>
                    <li>• Thrombogram + EMR + ML features</li>
                    <li>• Targeting AUC ≥0.75</li>
                    <li>• Incorporates individual coagulation biology</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* vs Aidoc */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">vs Aidoc (Reactive AI)</h3>
                <Badge text="Imaging AI" variant="high" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 font-medium mb-1">Aidoc Approach</p>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Detects clots on CT scans after formation</li>
                    <li>• Reactive alerts to radiologists</li>
                    <li>• Improves diagnostic workflow speed</li>
                    <li>• Focuses on detection, not prevention</li>
                  </ul>
                </div>
                <div>
                  <p className="text-primary-600 font-medium mb-1">ClotPredict Design</p>
                  <ul className="text-gray-900 space-y-1">
                    <li>• Aims to predict VTE risk before events occur</li>
                    <li>• Designed to enable preventive interventions</li>
                    <li>• Focuses on upstream risk assessment</li>
                    <li>• Targets prevention over detection</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* vs Siemens */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">vs Siemens (Lab Equipment)</h3>
                <Badge text="Diagnostics" variant="low" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 font-medium mb-1">Siemens Approach</p>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Standard coagulation testing (PT, aPTT)</li>
                    <li>• Static lab results for diagnosis</li>
                    <li>• No predictive analytics</li>
                    <li>• Limited clinical decision support</li>
                  </ul>
                </div>
                <div>
                  <p className="text-primary-600 font-medium mb-1">ClotPredict Design</p>
                  <ul className="text-gray-900 space-y-1">
                    <li>• Thrombogram + EMR data integration</li>
                    <li>• ML-powered personalized insights</li>
                    <li>• Actionable prevention recommendations</li>
                    <li>• Workflow-integrated decision support</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-primary-50 rounded-lg p-4">
            <p className="text-sm font-semibold text-gray-900 mb-2">Predictive Philosophy</p>
            <p className="text-sm text-gray-700">
              While other solutions focus on detection and diagnosis after clots form, ClotPredict is designed
              to enable prevention through predictive risk assessment. This upstream approach aims to
              reduce VTE incidence and improve patient outcomes.
            </p>
          </div>
        </Card>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-3">Try the Prototype</h2>
          <p className="text-lg mb-6 text-primary-50">
            Experience our risk assessment workflow concept with sample patient scenarios
          </p>
          <button
            onClick={() => navigate('/step/1')}
            className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors inline-flex items-center gap-2"
          >
            Explore Demo
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
