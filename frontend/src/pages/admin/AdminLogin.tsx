import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock } from 'lucide-react';
import { Logo } from '../../components/marketing/Navbar';
import { contentApi } from '../../services/content';
import { useAuthStore } from '../../store/auth';
import { apiErrorMessage } from '../../lib/api';
import { useSeo } from '../../hooks/useSeo';

export function AdminLogin() {
  useSeo({
    title: 'Admin Login',
    description: 'Private login for the Voxa content dashboard.',
    path: '/admin/login',
    robots: 'noindex,nofollow',
  });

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

  const inputClass = 'field-input';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4">
      <Link to="/" className="absolute left-6 top-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-navy">
        <ArrowLeft size={15} /> Back to site
      </Link>

      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        <form onSubmit={submit} className="overflow-hidden rounded-xl border border-line bg-paper">
          <div className="border-b border-line bg-deep px-7 py-6">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-paper">Admin login</h1>
            <p className="mt-1 text-sm text-paper/70">Sign in to manage the CMS</p>
          </div>

          <div className="space-y-4 px-7 py-6">
            <label className="block">
              <span className="mb-1.5 block font-mono text-xs font-medium text-muted">Email</span>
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
              <span className="mb-1.5 block font-mono text-xs font-medium text-muted">Password</span>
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

            {error && <p className="text-sm font-medium text-danger">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-deep disabled:opacity-50"
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : <Lock size={15} />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>

            <p className="border-t border-line pt-4 text-center font-mono text-[11px] text-muted">
              Demo credentials: <span className="text-navy">admin@voxa.ai</span> / <span className="text-navy">Admin@123</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
