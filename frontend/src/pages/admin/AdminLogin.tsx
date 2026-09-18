import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock } from 'lucide-react';
import { Logo } from '../../components/marketing/Navbar';
import { contentApi } from '../../services/content';
import { useAuthStore } from '../../store/auth';
import { apiErrorMessage } from '../../lib/api';

export function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, user } = await contentApi.login(form);
      setAuth(token, user);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(apiErrorMessage(err, 'Login failed'));
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30';

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(45% 45% at 50% 20%, rgba(139,92,246,0.18), transparent 70%)' }}
      />
      <Link to="/" className="absolute left-6 top-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white">
        <ArrowLeft size={15} /> Back to site
      </Link>

      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center">
          <Logo />
          <h1 className="mt-6 font-display text-2xl font-bold text-white">Admin login</h1>
          <p className="mt-1 text-sm text-zinc-500">Sign in to manage the CMS</p>
        </div>

        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-zinc-300">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="admin@voxa.ai"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-zinc-300">Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              className={inputClass}
            />
          </label>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50"
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Lock size={15} />}
            {loading ? 'Signing in…' : 'Sign in'}
          </button>

          <p className="pt-1 text-center text-xs text-zinc-500">
            Demo credentials: <span className="text-zinc-300">admin@voxa.ai</span> / <span className="text-zinc-300">Admin@123</span>
          </p>
        </form>
      </div>
    </div>
  );
}