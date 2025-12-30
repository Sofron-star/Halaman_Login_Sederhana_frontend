  // src/components/LoginForm.tsx
  import { useState } from 'react';
  import { useNavigate } from 'react-router-dom';

  interface LoginFormData {
    username: string;
    password: string;
  }

  export default function LoginForm() {
    const [formData, setFormData] = useState<LoginFormData>({ username: '', password: '' });
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      console.log('LOGIN KEKLIK');

      setError(null);

      try {
        const response = await fetch(
    'http://localhost:5147/api/auth/login',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    }
  );


        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('token', data.token); // Simpan token sederhana
          navigate('/dashboard');
        } else {
          setError('Username atau password salah!');
        }
      } catch (err) {
        setError('Gagal terhubung ke server.');
      }
    };

    return (
      <div className="login-container">
        <form onSubmit={handleSubmit} className="login-form">
          <h2>Login</h2>
          {error && <div className="error">{error}</div>}
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }