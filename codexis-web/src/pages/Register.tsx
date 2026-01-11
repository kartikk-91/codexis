'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Mail, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const Register = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ [key: string]: string | undefined }>({});
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError((prev) => ({ ...prev, [e.target.name]: undefined, general: undefined }));
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.firstName) newErrors.firstName = 'First name is required.';
    if (!form.lastName) newErrors.lastName = 'Last name is required.';
    if (!form.username) newErrors.username = 'Username is required.';
    if (!form.email) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Invalid email format.';
    if (!form.password) newErrors.password = 'Password is required.';
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      const res = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      login(data.accessToken);
      navigate('/dashboard');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unknown error occurred';
      setError((prev) => ({ ...prev, general: message }));
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = (password: string) => {
    let score = 0;
    if (password.length > 5) score++;
    if (password.length > 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 2) return { label: 'Weak', color: 'bg-red-500', emoji: '🔴', width: 'w-1/3' };
    if (score <= 4) return { label: 'Medium', color: 'bg-yellow-500', emoji: '🟠', width: 'w-2/3' };
    return { label: 'Strong', color: 'bg-green-500', emoji: '🟢', width: 'w-full' };
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-900 via-gray-900 to-black px-4 text-white">
      <Card className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 shadow-lg rounded-2xl">
        <CardHeader className="flex flex-col items-center gap-4">
          <img src="/codexis.png" alt="Codexis Logo" className="h-16 w-auto" />
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="md:flex md:gap-4">
            <div className="w-full space-y-2">
              <Label htmlFor="firstName" className="text-white">
                First Name
              </Label>
              <Input
                id="firstName"
                name="firstName"
                placeholder="Jane"
                value={form.firstName}
                onChange={handleChange}
                className={`bg-black/30 border-white/10 text-white placeholder-white/50 ${error.firstName ? 'border-red-500' : ''}`}
              />
              {error.firstName && <p className="text-sm text-red-400">{error.firstName}</p>}
            </div>
            <div className="w-full space-y-2 mt-4 md:mt-0">
              <Label htmlFor="lastName" className="text-white">
                Last Name
              </Label>
              <Input
                id="lastName"
                name="lastName"
                placeholder="Austen"
                value={form.lastName}
                onChange={handleChange}
                className={`bg-black/30 border-white/10 text-white placeholder-white/50 ${error.lastName ? 'border-red-500' : ''}`}
              />
              {error.lastName && <p className="text-sm text-red-400">{error.lastName}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="username" className="text-white">
              Username
            </Label>
            <Input
              id="username"
              name="username"
              placeholder="jane.codes"
              value={form.username}
              onChange={handleChange}
              className={`bg-black/30 border-white/10 text-white placeholder-white/50 ${error.username ? 'border-red-500' : ''}`}
            />
            {error.username && <p className="text-sm text-red-400">{error.username}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="jane@codexis.dev"
              value={form.email}
              onChange={handleChange}
              className={`bg-black/30 border-white/10 text-white placeholder-white/50 ${error.email ? 'border-red-500' : ''}`}
            />
            {error.email && <p className="text-sm text-red-400">{error.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-white">
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="********"
              value={form.password}
              onChange={handleChange}
              className={`bg-black/30 border-white/10 text-white placeholder-white/50 ${error.password ? 'border-red-500' : ''}`}
            />
            {form.password && (
              <div className="mt-1 space-y-1">
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden transition-all duration-300">
                  <div
                    className={`h-full rounded-full ${getPasswordStrength(form.password).color} ${getPasswordStrength(form.password).width} transition-all duration-500`}
                  />
                </div>
                <div className="text-sm text-white/80 flex items-center gap-1">
                  {getPasswordStrength(form.password).emoji}
                  {getPasswordStrength(form.password).label}
                </div>
              </div>
            )}
            {error.password && <p className="text-sm text-red-400">{error.password}</p>}
          </div>

          {error.general && <div className="text-sm text-center text-red-500">{error.general}</div>}

          <button
            onClick={handleRegister}
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full h-10 px-4 rounded-md border border-white/20 text-white bg-black hover:bg-white/10 transition-colors duration-200 disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
            <span className="text-sm font-medium">Create Account</span>
          </button>

          <div className="grid grid-cols-2 gap-3 pt-2">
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
              <img src="/github.png" alt="GitHub" className="h-4 w-4" />
              <span className="text-sm font-medium">GitHub</span>
            </button>
          </div>
          <div className="pt-4 text-center text-sm text-white/70">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-cyan-400 hover:underline cursor-pointer"
            >
              Sign in
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
