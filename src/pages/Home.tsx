import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Shield, Activity, TrendingUp, FileText, ArrowRight } from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Predictive VTE Risk Assessment for Cancer Patients
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Combining CAT assay biomarkers with AI to improve blood clot prevention
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate('/step/1')}
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors inline-flex items-center gap-2"
          >
            Try the Demo
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate('/about')}
            className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Learn More
          </button>
        </div>
      </div>

      <div className="space-y-12">
        {/* Problem Statement */}
        <Card>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">The Challenge</h2>
          <p className="text-gray-600 mb-3">
            VTE (blood clots) affects 900,000 Americans annually, causing 60,000-100,000 deaths.
            Cancer patients face especially high risk.
          </p>
          <p className="text-gray-600">
            Current assessment tools like the Khorana score are population-based and miss individual
            risk factors, leading to under-treatment of high-risk patients and over-treatment of low-risk patients.
          </p>
        </Card>

        {/* Key Features */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <Activity className="w-8 h-8 text-primary-600" />
                <h3 className="text-xl font-semibold text-gray-900">CAT Assay Integration</h3>
              </div>
              <p className="text-gray-600">
                Incorporates thrombogram biomarkers to capture individual coagulation profiles
              </p>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="w-8 h-8 text-green-600" />
                <h3 className="text-xl font-semibold text-gray-900">AI-Enhanced Scoring</h3>
              </div>
              <p className="text-gray-600">
                Patient-specific risk scores (0-100 scale) targeting AUC ≥0.75
              </p>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-8 h-8 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">Explainable AI</h3>
              </div>
              <p className="text-gray-600">
                Transparent factor breakdown showing which risk factors contribute most
              </p>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <FileText className="w-8 h-8 text-purple-600" />
                <h3 className="text-xl font-semibold text-gray-900">Treatment Recommendations</h3>
              </div>
              <p className="text-gray-600">
                Risk-stratified recommendations for prophylactic anticoagulation
              </p>
            </Card>
          </div>
        </div>

        {/* How It Works */}
        <Card>
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-primary-700">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Select Patient</h3>
              <p className="text-sm text-gray-600">Choose from cancer patient panel</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-blue-700">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Review Data</h3>
              <p className="text-sm text-gray-600">EMR + CAT assay results</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-green-700">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Risk Assessment</h3>
              <p className="text-sm text-gray-600">AI-powered risk score</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-purple-700">4</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Treatment Options</h3>
              <p className="text-sm text-gray-600">Personalized recommendations</p>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-gray-700">5</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Summary</h3>
              <p className="text-sm text-gray-600">Export-ready report</p>
            </div>
          </div>
        </Card>

        {/* Final CTA */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-12 text-white text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-xl mb-8 text-primary-50">
            Try the interactive demo with sample patient scenarios
          </p>
          <button
            onClick={() => navigate('/step/1')}
            className="bg-white text-primary-700 px-10 py-4 rounded-lg font-semibold hover:bg-primary-50 transition-colors inline-flex items-center gap-2 text-lg"
          >
            Start Demo
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
