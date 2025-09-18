import React from 'react';
import { Icon } from './Icon';

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

const FeatureCard: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200/80">
    <div className="flex items-center space-x-4">
      <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
        <Icon name={icon} className="w-6 h-6 text-green-600" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      </div>
    </div>
    <p className="mt-4 text-slate-600 text-sm">{children}</p>
  </div>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToLogin }) => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
               <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center shadow-inner-custom">
                 <Icon name="logo" className="w-6 h-6 text-white"/>
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">SchoolPagesZM</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="font-medium text-slate-700 hover:text-green-600 transition-colors">Home</a>
              <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToLogin(); }} className="font-medium text-slate-700 hover:text-green-600 transition-colors">Login</a>
              <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToLogin(); }} className="px-4 py-2 text-sm font-semibold bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">Register</a>
            </nav>
            <div className="md:hidden">
                <button onClick={onNavigateToLogin} className="px-4 py-2 text-sm font-semibold bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                    Login
                </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="text-center bg-white py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
              CBC Lesson Pro V2.5
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
              Automates the 5E CBC Lesson Progressions (Engage, Explore, Explain, Elaborate, Evaluate). Integrating ZECF principles to deliver customizable, compliant Lesson Plans for Teachers in Zambia.
            </p>
            <div className="mt-8">
              <button
                onClick={onNavigateToLogin}
                className="inline-block px-8 py-4 text-lg font-semibold text-white bg-green-600 rounded-lg shadow-md hover:bg-green-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                Get Started
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard icon="generate" title="AI-Powered Lesson Generation">
                Powered by Gemini AI to create comprehensive, compliant lesson plans aligned with ZECF principles.
              </FeatureCard>
              <FeatureCard icon="academic-cap" title="12 Competences & 18 Cross-Cutting Issues">
                Comprehensive coverage of all required competences and cross-cutting issues in the Zambian curriculum.
              </FeatureCard>
              <FeatureCard icon="document-text" title="Government Policy Documents">
                Zambia education curriculum framework, National Education Policy, and the Eighth National Development Plan.
              </FeatureCard>
            </div>
          </div>
        </section>

        {/* Digital Transformation Section */}
        <section className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl font-extrabold text-slate-900">The Need for Digital Transformation in Zambia's Education</h2>
                    <p className="mt-4 text-lg text-slate-600">
                        Zambia's CBC demands dynamic lesson planning, CPD, and CBC Lesson study integration. Digital transformation is necessary to enhance quality and accessibility.
                    </p>
                </div>
            </div>
        </section>
        
        {/* Vision & Goals Section */}
        <section className="bg-slate-50 py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="bg-green-600 text-white p-8 rounded-lg text-center">
                        <Icon name="target" className="w-12 h-12 mx-auto mb-4"/>
                        <h3 className="text-2xl font-bold">Vision 2030</h3>
                        <p className="mt-2 opacity-90">Supporting Zambia's Vision 2030 for Inclusive Education for All.</p>
                    </div>
                    <div className="bg-blue-600 text-white p-8 rounded-lg text-center">
                        <Icon name="globe" className="w-12 h-12 mx-auto mb-4"/>
                        <h3 className="text-2xl font-bold">SDG 4</h3>
                        <p className="mt-2 opacity-90">Contributing to Sustainable Development Goal 4: Quality Education for Human Development.</p>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <footer className="text-center py-5 bg-slate-800 text-slate-400 text-sm">
        <p>Developed by Banda Augustine - MSC CS, BaED ICT, DipEd Sci.</p>
        <p>&copy; {new Date().getFullYear()} SchoolPagesZM. All rights reserved.</p>
      </footer>
    </div>
  );
};
