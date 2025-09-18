import React from 'react';
import { Icon } from './Icon';

interface UserProfile {
  name: string;
  email: string;
}

interface UserProfilePageProps {
  user: UserProfile;
}

export const UserProfilePage: React.FC<UserProfilePageProps> = ({ user }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-slate-200 animate-fade-in">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
          User Profile
        </h1>
        
        <div className="mt-8 text-left bg-slate-50 p-6 rounded-lg border border-slate-200">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-500">Name</label>
              <p className="text-lg font-semibold text-slate-800">{user.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-500">Email</label>
              <p className="text-lg font-semibold text-slate-800">{user.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-500">Account Type</label>
              <p className="text-lg font-semibold text-slate-800">
                <span className="bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full text-sm">Free Account</span>
              </p>
            </div>
             <div>
              <label className="text-sm font-medium text-slate-500">Status</label>
              <p className="text-lg font-semibold text-slate-800">
                 <span className="bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full text-sm">Expired</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 p-6 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
           <div className="flex justify-center items-center mb-4">
            <Icon name="star" className="w-8 h-8 text-yellow-300" />
           </div>
          <h2 className="text-2xl font-bold mb-2">Upgrade to premium</h2>
          <p className="mb-6 opacity-90">Get unlimited lesson generations and access to all features.</p>
          <button
            onClick={() => alert("The upgrade feature is coming soon!")}
            className="w-full sm:w-auto inline-block px-8 py-3 text-base font-semibold text-green-600 bg-white rounded-lg shadow-md hover:bg-slate-100 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-green-600 focus:ring-white"
          >
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
};
