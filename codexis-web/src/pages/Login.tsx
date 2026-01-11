'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Mail, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ email?: string; password?: string; general?: string }>({});
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError((prev) => ({ ...prev, [e.target.name]: undefined, general: undefined }));
  };

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!form.email) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Invalid email format.';
    if (!form.password) newErrors.password = 'Password is required.';
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      const res = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      login(data.accessToken);
      navigate('/dashboard');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unknown error occurred';
      setError((prev) => ({ ...prev, general: message }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-900 via-gray-900 to-black px-4 text-white">
      <Card className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 shadow-lg rounded-2xl">
        <CardHeader className="flex flex-col items-center gap-4">
          <img src="/codexis.png" alt="Codexis Logo" className="h-16 w-auto" />
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className={`bg-black/30 border-white/10 text-white placeholder-white/50 ${error.email ? 'border-red-500' : ''}`}
            />
            {error.email && <p className="text-sm text-red-400">{error.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-white">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="********"
              value={form.password}
              onChange={handleChange}
              className={`bg-black/30 border-white/10 text-white placeholder-white/50 ${error.password ? 'border-red-500' : ''}`}
            />
            {error.password && <p className="text-sm text-red-400">{error.password}</p>}
          </div>

          {error.general && (
            <div className="text-sm text-center text-red-500">{error.general}</div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full h-10 px-4 rounded-md border border-white/20 text-white bg-black hover:bg-white/10 transition-colors duration-200 disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
            <span className="text-sm font-medium">Sign in with Email</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => alert('TODO: Add Google OAuth')}
              className="flex items-center justify-center gap-2 w-full h-10 px-4 rounded-md border border-white/20 text-white bg-black/30 hover:bg-white/10 transition-colors duration-200"
            >
              <img src="/google.png" alt="Google" className="h-4 w-4" />
              <span className="text-sm font-medium">Google</span>
            </button>

            <button
              onClick={() => alert('TODO: Add GitHub OAuth')}
              className="flex items-center justify-center gap-2 w-full h-10 px-4 rounded-md border border-white/20 text-white bg-black/30 hover:bg-white/10 transition-colors duration-200"
            >
              <img src="/github.png" alt="Github" className="h-4 w-4" />
              <span className="text-sm font-medium">GitHub</span>
            </button>
          </div>

          <div className="pt-2 text-center">
            <button
              onClick={() => {
                setForm({ email: 'codexis@demo.com', password: 'demopassword' });
              }}
              className="text-sm text-white/70 hover:text-white transition-colors duration-200"
            >
              🎯 Use demo login
            </button>
          </div>

          <div className="pt-4 text-center text-sm text-white/70">
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/register')}
              className="text-cyan-400 hover:underline cursor-pointer"
            >
              Sign up
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
