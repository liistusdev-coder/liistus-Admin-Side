import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAdminLogin } from '../../Queries/authQueries';
import { isAdminSession, useAuthStore } from '../../stores/authStore';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/admin';
  const isAdmin = useAuthStore(isAdminSession);
  const login = useAdminLogin();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (isAdmin) return <Navigate to={from} replace />;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    login.mutate(
      { email: email.trim(), password },
      { onSuccess: () => navigate(from, { replace: true }) }
    );
  };

  const errorMessage = login.error
    ? login.error.statusCode === 401
      ? 'Incorrect email or password'
      : Array.isArray(login.error.message)
      ? login.error.message.join(', ')
      : login.error.message
    : null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#020D12] px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-[440px] rounded-[24px] bg-white px-6 py-8 shadow-[0_24px_64px_rgba(16,24,40,0.18)] sm:px-8"
      >
        <span className="text-xl font-light italic text-[#101828]">Liistus</span>
        <h1 className="mt-6 text-[28px] font-medium leading-[36px] text-[#101828]">
          Admin sign in
        </h1>
        <p className="mt-2 text-sm text-[#667085]">
          Sign in with an administrator account to manage the platform.
        </p>

        <label className="mt-8 block text-sm font-medium text-[#344054]" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 h-12 w-full rounded-[12px] border border-[#D0D5DD] px-4 text-sm text-[#101828] outline-none focus:border-[#BDB4FE]"
        />

        <label className="mt-5 block text-sm font-medium text-[#344054]" htmlFor="password">
          Password
        </label>
        <div className="relative mt-2">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 w-full rounded-[12px] border border-[#D0D5DD] px-4 pr-16 text-sm text-[#101828] outline-none focus:border-[#BDB4FE]"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#4F46E5]"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        {errorMessage && (
          <p role="alert" className="mt-4 rounded-[12px] bg-[#FEF3F2] px-4 py-3 text-sm text-[#D92D20]">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={login.isPending}
          className="mt-8 h-12 w-full rounded-[12px] bg-[#4F46E5] text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {login.isPending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
};
