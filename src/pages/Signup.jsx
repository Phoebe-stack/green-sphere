import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, Sparkles, Leaf, CheckCircle2 } from 'lucide-react';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    console.log('Signing up with:', formData);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden font-sans text-slate-100 select-none py-10">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-white/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md p-8 m-4 rounded-3xl bg-white/[0.05] backdrop-blur-2xl border border-white/15 shadow-2xl shadow-purple-950/60 transition-all duration-300 hover:shadow-purple-900/50">

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500/20 via-indigo-500/20 to-teal-400/20 border border-white/20 mb-3 shadow-inner group">
            <Leaf className="h-7 w-7 text-emerald-400 group-hover:rotate-12 transition-transform duration-300" />
          </div>
          
          <h1 className="text-3xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-purple-200 flex items-center justify-center gap-2">
            Green-Sphere
          </h1>
          <p className="text-xs text-slate-400 font-medium mt-1.5 flex items-center justify-center gap-1">
            <span>Join our peaceful community today</span>
            <Sparkles className="h-3.5 w-3.5 text-purple-300 inline" />
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold tracking-wider text-purple-200/80 uppercase mb-1.5">
              Full Name
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-purple-300/60 group-focus-within:text-purple-300 transition-colors">
                <User className="h-4 w-4" />
              </div>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Alex Morgan"
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900/50 border border-white/10 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400/40 focus:border-purple-300/40 transition-all duration-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold tracking-wider text-purple-200/80 uppercase mb-1.5">
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-purple-300/60 group-focus-within:text-purple-300 transition-colors">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="hello@greensphere.com"
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900/50 border border-white/10 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400/40 focus:border-purple-300/40 transition-all duration-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold tracking-wider text-purple-200/80 uppercase mb-1.5">
              Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-purple-300/60 group-focus-within:text-purple-300 transition-colors">
                <Lock className="h-4 w-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full pl-11 pr-11 py-3 rounded-2xl bg-slate-900/50 border border-white/10 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400/40 focus:border-purple-300/40 transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-purple-200 transition-colors"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold tracking-wider text-purple-200/80 uppercase mb-1.5">
              Confirm Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-purple-300/60 group-focus-within:text-purple-300 transition-colors">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full pl-11 pr-11 py-3 rounded-2xl bg-slate-900/50 border border-white/10 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400/40 focus:border-purple-300/40 transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-purple-200 transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-3 py-3.5 px-4 bg-gradient-to-r from-purple-500 via-indigo-500 to-teal-500 hover:from-purple-400 hover:via-indigo-400 hover:to-teal-400 text-white font-semibold text-sm rounded-2xl shadow-lg shadow-purple-950/50 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-purple-300/50 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span>Create Account</span>
            <Sparkles className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-300 font-semibold hover:text-purple-200 hover:underline transition-all">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}