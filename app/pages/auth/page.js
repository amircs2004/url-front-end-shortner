"use client";

import React, { useState } from 'react';
import { shortenUrl, getUrlAnalytics, register, login, logout, base_url } from '../../lib/api';

export default function Home() {
  // Auth contexts
  const [user, setUser] = useState(null);
  const [isLoggingIn, setIsLoggingIn] = useState(true);
  
  // Clean initialization aligning directly with Mongoose Schema requirements
  const [authForm, setAuthForm] = useState({ username: '', email: '', password: '' });
  
  // App workflows
  const [longUrl, setLongUrl] = useState('');
  const [shortenedResult, setShortenedResult] = useState(null);
  const [analyticsId, setAnalyticsId] = useState('');
  const [analyticsData, setAnalyticsData] = useState(null);
  
  // Feedback states
  const [toast, setToast] = useState({ message: '', isError: false });

  const showToast = (msg, isError = false) => {
    setToast({ message: msg, isError });
    setTimeout(() => setToast({ message: '', isError: false }), 4000);
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isLoggingIn) {
        // Login payload uses email and password
        const data = await login({ email: authForm.email, password: authForm.password });
        setUser(data.user);
        showToast("Logged in securely.");
      } else {
        // Registration payload passes whole clean object { username, email, password }
        await register(authForm);
        setIsLoggingIn(true);
        setAuthForm({ username: '', email: '', password: '' }); // Clear data for fresh sign in
        showToast("Account created successfully! Please sign in.");
      }
    } catch (err) {
      showToast(err.message, true);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setShortenedResult(null);
      setAnalyticsData(null);
      setAuthForm({ username: '', email: '', password: '' });
      showToast("Signed out cleanly.");
    } catch (err) {
      showToast(err.message, true);
    }
  };

  const handleShorten = async (e) => {
    e.preventDefault();
    if (!longUrl) return;
    try {
      const data = await shortenUrl(longUrl, user?.id || null);
      setShortenedResult(data);
      setLongUrl('');
      showToast("Link shortened cleanly.");
    } catch (err) {
      showToast(err.message, true);
    }
  };

  const handleAnalytics = async (e) => {
    e.preventDefault();
    if (!analyticsId) return;
    try {
      const data = await getUrlAnalytics(analyticsId);
      setAnalyticsData(data);
      showToast("Metrics parsed.");
    } catch (err) {
      showToast("Could not extract analytics for this ID.", true);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-600 antialiased selection:bg-emerald-50 selection:text-emerald-800">
      
      {/* 🍃 Clean Minimal Header */}
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="font-medium text-slate-900 tracking-tight text-base">pico.link</span>
          </div>
          
          {user && (
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-400">User: <strong className="font-medium text-slate-700">{user.username}</strong></span>
              <button 
                onClick={handleLogout}
                className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-slate-300 shadow-sm transition"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* 🔮 Calming Main Stage */}
      <main className="max-w-2xl mx-auto px-6 py-16 space-y-12">
        
        {!user ? (
          /* Secure Auth Wall Card */
          <section className="bg-white border border-slate-200/50 rounded-2xl p-8 shadow-sm max-w-sm mx-auto transition-all">
            <div className="mb-6">
              <h2 className="text-lg font-medium text-slate-990">{isLoggingIn ? "Welcome back" : "Create Account"}</h2>
              <p className="text-xs text-slate-400 mt-1">Authenticate to create and track short URLs safely.</p>
            </div>
            
            <form onSubmit={handleAuth} className="space-y-4">
              {!isLoggingIn && (
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Username</label>
                  <input 
                    type="text" required
                    value={authForm.username}
                    onChange={e => setAuthForm({...authForm, username: e.target.value})}
                    className="w-full px-3 py-2 text-slate-800 rounded-xl border border-slate-200/70 bg-slate-50/50 text-xs focus:outline-none focus:border-slate-400 focus:bg-white transition"
                    placeholder="e.g. amir_dev"
                  />
                </div>
              )}
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">Email Address</label>
                <input 
                  type="email" required
                  value={authForm.email}
                  onChange={e => setAuthForm({...authForm, email: e.target.value})}
                  className="w-full px-3 py-2 text-slate-800 rounded-xl border border-slate-200/70 bg-slate-50/50 text-xs focus:outline-none focus:border-slate-400 focus:bg-white transition"
                  placeholder="name@domain.com"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">Password</label>
                <input 
                  type="password" required
                  value={authForm.password}
                  onChange={e => setAuthForm({...authForm, password: e.target.value})}
                  className="w-full px-3 py-2 text-slate-800 rounded-xl border border-slate-200/70 bg-slate-50/50 text-xs focus:outline-none focus:border-slate-400 focus:bg-white transition"
                  placeholder="••••••••"
                />
              </div>

              <button type="submit" className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-medium transition mt-2">
                {isLoggingIn ? "Sign In" : "Register Space"}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
              <button 
                onClick={() => {
                  setIsLoggingIn(!isLoggingIn);
                  // Clears previous entry keys entirely to keep from breaking Mongoose validations
                  setAuthForm({ username: '', email: '', password: '' });
                }} 
                className="text-xs text-emerald-600 hover:text-emerald-700 font-medium transition"
              >
                {isLoggingIn ? "Need an account? Sign Up" : "Have an account? Sign In"}
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* ✂️ Section 1: Core URL Link Trimmer */}
            <section className="bg-white border border-slate-200/50 rounded-2xl p-8 shadow-sm space-y-6 transition-all">
              <div>
                <h2 className="text-base font-medium text-slate-900">Simplify Long Destinations</h2>
                <p className="text-xs text-slate-400 mt-0.5">Transform chaotic web routing references into minimal structural paths.</p>
              </div>

              <form onSubmit={handleShorten} className="flex gap-2">
                <input 
                  type="url" required
                  value={longUrl}
                  onChange={e => setLongUrl(e.target.value)}
                  placeholder="Paste destination link string here..."
                  className="flex-1 px-4 py-2 text-slate-800 rounded-xl border border-slate-200/70 bg-slate-50/50 text-xs focus:outline-none focus:border-emerald-400 focus:bg-white transition"
                />
                <button type="submit" className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-medium transition shadow-sm shadow-emerald-50">
                  Trim Destination
                </button>
              </form>

              {/* Seamless Result Visualizer */}
              {shortenedResult && (
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-between transition-all">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Trimmed Route</span>
                    <p className="text-xs font-medium text-emerald-600 underline">
                      {shortenedResult.shortUrl || `${base_url}/${shortenedResult.shortCode}`}
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(shortenedResult.shortUrl || `${base_url}/${shortenedResult.shortCode}`);
                      showToast("Copied safely!");
                    }}
                    className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-medium transition"
                  >
                    Copy
                  </button>
                </div>
              )}
            </section>

            {/* 📊 Section 2: URL Metrics Tracking Module */}
            <section className="bg-white border border-slate-200/50 rounded-2xl p-8 shadow-sm space-y-6 transition-all">
              <div>
                <h2 className="text-base font-medium text-slate-900">Audience Performance</h2>
                <p className="text-xs text-slate-400 mt-0.5">Supply a singular unique URL hash identity to fetch traffic distribution telemetry.</p>
              </div>

              <form onSubmit={handleAnalytics} className="flex gap-2">
                <input 
                  type="text" required
                  value={analyticsId}
                  onChange={e => setAnalyticsId(e.target.value)}
                  placeholder="Enter link path ID... (e.g. a8b0c2)"
                  className="flex-1 px-4 py-2 text-slate-800 rounded-xl border border-slate-200/70 bg-slate-50/50 text-xs focus:outline-none focus:border-slate-400 focus:bg-white transition"
                />
                <button type="submit" className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-medium transition">
                  Track Link
                </button>
              </form>

              {analyticsData && (
                <div className="grid grid-cols-2 gap-4 transition-all">
                  <div className="p-4 rounded-xl bg-slate-50/50 border border-slate-100">
                    <span className="text-[10px] uppercase font-medium text-slate-400 block mb-0.5">Total Conversions</span>
                    <span className="text-xl font-semibold text-slate-800">{analyticsData.clicks || 0}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50/50 border border-slate-100 overflow-hidden">
                    <span className="text-[10px] uppercase font-medium text-slate-400 block mb-0.5">Linked Context</span>
                    <span className="text-xs font-medium text-slate-600 block truncate" title={analyticsData.longUrl}>
                      {analyticsData.longUrl || "Empty payload"}
                    </span>
                  </div>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* 🔔 Clean, Immersive Micro-Toasts */}
      {toast.message && (
        <div className={`fixed bottom-6 right-6 px-4 py-2.5 rounded-xl text-xs font-medium shadow-sm border transition-all ${
          toast.isError 
            ? "bg-rose-50 border-rose-100 text-rose-700" 
            : "bg-slate-900 border-slate-800 text-white"
        }`}>
          {toast.isError ? "⚠️ " : "✓ "} {toast.message}
        </div>
      )}
    </div>
  );
}