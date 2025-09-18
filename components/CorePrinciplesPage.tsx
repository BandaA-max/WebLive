import React from 'react';
import { Icon } from './Icon';
import { generalCompetences, nationalConcerns, applicationTips } from '../data/cbcPrinciples';

interface CorePrinciplesPageProps {
  onBack: () => void;
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-green-500 pb-2 mb-4">
        {children}
    </h2>
);

const CorePrinciplesPage: React.FC<CorePrinciplesPageProps> = ({ onBack }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 mb-6 text-sm font-medium text-green-600 hover:text-green-800 transition-colors"
      >
        <Icon name="back" className="w-5 h-5" />
        <span>Back to Lesson Generator</span>
      </button>

      <article className="space-y-8 text-slate-700 leading-relaxed">
        <header className="text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Zambia's Vision for a Brighter Future: Inside the 2023 Education Curriculum
          </h1>
        </header>

        <blockquote className="border-l-4 border-green-500 pl-4 py-2 bg-slate-50 italic text-slate-600">
          <p>"Education is indeed a great equaliser. It can make a boy from a village become President of Zambia, it can make a daughter of a maid become Chief Executive Officer of a Multi-National Company and it can make an orphan become a medical doctor."</p>
          <footer className="mt-2 text-right font-semibold text-slate-700">— Hakainde Hichilema, President of the Republic of Zambia</footer>
        </blockquote>

        <section>
          <SectionTitle>General Competences</SectionTitle>
          <p className="mb-4 text-slate-600">{generalCompetences.description}</p>
          <ol className="list-decimal list-inside space-y-3 pl-4">
            {generalCompetences.items.map((item, index) => (
                <li key={index}><strong>{item.title}:</strong> {item.description}</li>
            ))}
          </ol>
        </section>

        <section>
          <SectionTitle>National Concerns (Crosscutting Issues)</SectionTitle>
          <p className="mb-4 text-slate-600">{nationalConcerns.description}</p>
           <ol className="list-decimal list-inside space-y-3 pl-4">
            {nationalConcerns.items.map((item, index) => (
                <li key={index}><strong>{item.title}:</strong> {item.description}</li>
            ))}
          </ol>
        </section>

        <section>
          <SectionTitle>CBC Application</SectionTitle>
          <p className="mb-4 text-slate-600">{applicationTips.description}</p>
          <ul className="list-disc list-outside space-y-3 pl-5">
             {applicationTips.items.map((item, index) => (
                <li key={index}><strong>{item.title}:</strong> {item.description}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
};

export default CorePrinciplesPage;
