import { FormEvent, useState } from 'react';
import { Moon } from 'lucide-react';

type LoginViewProps = {
  onLogin: (username: string, password: string) => boolean;
};

export function LoginView({ onLogin }: LoginViewProps) {
  const [error, setError] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    if (!onLogin(String(form.get('username')), String(form.get('password')))) {
      setError('Invalid credentials');
    }
  }

  return (
    <main className="login-screen">
      <section className="login-panel">
        <div className="brand large">
          <span className="brand-mark"><Moon size={22} /></span>
          <div>
            <strong>EventOS</strong>
            <small>Dark operations console</small>
          </div>
        </div>
        <form onSubmit={submit}>
          <label>
            Username
            <input name="username" placeholder="admin" autoComplete="username" />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="admin123" autoComplete="current-password" />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-button" type="submit">Sign in</button>
        </form>
      </section>
    </main>
  );
}
