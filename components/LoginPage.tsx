import React, { useState } from 'react';
import { Icon } from './Icon';

interface LoginPageProps {
  onLoginSuccess: (email: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const getUsers = () => {
    const users = localStorage.getItem('lesson_pro_users');
    return users ? JSON.parse(users) : [];
  };

  const handleSocialLogin = (provider: 'google' | 'facebook') => {
    // In a real app, this would trigger the OAuth flow.
    // For this demo, we'll simulate a successful login.
    const dummyEmail = `user.via.${provider}@example.com`;
    const dummyName = `Social User`;
    const users = getUsers();
    const userExists = users.find((user: any) => user.email === dummyEmail);

    // If user doesn't exist, create one (simulates first-time social login)
    if (!userExists) {
      const newUser = { name: dummyName, email: dummyEmail, password: `social_login_${Date.now()}`, generationCount: 0 }; // Dummy password
      localStorage.setItem('lesson_pro_users', JSON.stringify([...users, newUser]));
    }
    
    onLoginSuccess(dummyEmail);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isSignUp) {
      // Handle Sign Up
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters long.");
        return;
      }
      const users = getUsers();
      const userExists = users.find((user: any) => user.email === email);
      if (userExists) {
        setError("An account with this email already exists.");
        return;
      }
      // In a real app, hash the password before storing
      const newUser = { name, email, password, generationCount: 0 };
      localStorage.setItem('lesson_pro_users', JSON.stringify([...users, newUser]));
      onLoginSuccess(email);
    } else {
      // Handle Sign In
      const users = getUsers();
      const user = users.find((user: any) => user.email === email);
      if (!user || user.password !== password) {
        setError("Invalid email or password.");
        return;
      }
      onLoginSuccess(email);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-100 flex flex-col">
      <main className="flex-grow flex flex-col justify-center items-center p-4">
        <div className="max-w-md w-full mx-auto">
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-4 shadow-lg">
              <Icon name="logo" className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 text-center tracking-tight">CBC Lesson Pro</h1>
          </div>

          <div className="bg-white/70 backdrop-blur-xl p-8 rounded-xl shadow-2xl border border-slate-200">
            <div className="mb-6 border-b border-slate-200">
                <nav className="-mb-px flex space-x-6">
                    <button onClick={() => { setIsSignUp(false); setError(''); }} className={`whitespace-nowrap pb-4 px-1 border-b-2 font-semibold text-sm transition-colors ${!isSignUp ? 'border-green-500 text-green-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                        Sign In
                    </button>
                    <button onClick={() => { setIsSignUp(true); setError(''); }} className={`whitespace-nowrap pb-4 px-1 border-b-2 font-semibold text-sm transition-colors ${isSignUp ? 'border-green-500 text-green-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                        Sign Up
                    </button>
                </nav>
            </div>

            <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handleSocialLogin('google')}
                  className="w-full flex justify-center items-center px-4 py-2.5 border border-slate-300 text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all transform hover:scale-102"
                >
                  <Icon name="google" className="h-5 w-5 mr-3" />
                  <span>{isSignUp ? 'Sign up with Google' : 'Sign In with Google'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialLogin('facebook')}
                  className="w-full flex justify-center items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-lg text-white bg-[#1877F2] hover:bg-[#166FE5] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1877F2] transition-all transform hover:scale-102"
                >
                  <Icon name="facebook" className="h-5 w-5 mr-3" />
                  <span>{isSignUp ? 'Sign up with Facebook' : 'Sign In with Facebook'}</span>
                </button>
            </div>

            <div className="my-6 flex items-center">
              <div className="flex-grow border-t border-slate-200" />
              <span className="flex-shrink mx-4 text-slate-400 text-xs uppercase">Or</span>
              <div className="flex-grow border-t border-slate-200" />
            </div>


            <form onSubmit={handleSubmit} className="space-y-6">
              {isSignUp && (
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                      <Icon name="user" className="h-5 w-5 text-slate-400" />
                    </span>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 sm:text-sm transition"
                      placeholder="e.g. Jane Doe"
                    />
                  </div>
                </div>
              )}
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Icon name="user" className="h-5 w-5 text-slate-400" />
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 sm:text-sm transition"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Icon name="lock" className="h-5 w-5 text-slate-400" />
                  </span>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 sm:text-sm transition"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              
              {isSignUp && (
                <div>
                  <label htmlFor="confirm-password" className="block text-sm font-medium text-slate-700 mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                      <Icon name="lock" className="h-5 w-5 text-slate-400" />
                    </span>
                    <input
                      id="confirm-password"
                      name="confirm-password"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 sm:text-sm transition"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              )}
              
              {error && (
                  <div className="rounded-md bg-red-50 p-4 border border-red-200">
                      <div className="flex">
                          <div className="flex-shrink-0">
                              <Icon name="error" className="h-5 w-5 text-red-400" />
                          </div>
                          <div className="ml-3">
                              <h3 className="text-sm font-medium text-red-800">{error}</h3>
                          </div>
                      </div>
                  </div>
              )}

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all transform hover:scale-105"
                >
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </button>
              </div>
            </form>
            <p className="mt-6 text-xs text-slate-500 text-center">
              <strong>Disclaimer:</strong> For demonstration purposes, user data is stored in your browser's local storage and is not transmitted to a server. Social logins are simulated.
            </p>
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-slate-500 text-sm w-full">
         <p>Developed by Banda Augustine | &copy; {new Date().getFullYear()} SchoolPagesZM</p>
      </footer>
    </div>
  );
};
