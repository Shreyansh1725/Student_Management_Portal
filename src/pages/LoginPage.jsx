import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, Mail, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './LoginPage.css';

const LoginPage = () => {
  const [role, setRole] = useState('admin');
  // 'login' or 'register' — only relevant when role === 'admin'
  const [adminMode, setAdminMode] = useState('login');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginUser, registerAdmin, loginStudent } = useAppContext();

  const passwordRules = [
    { label: 'Min 8 characters',    test: (p) => p.length >= 8 },
    { label: '1 uppercase letter',  test: (p) => /[A-Z]/.test(p) },
    { label: '1 number',            test: (p) => /[0-9]/.test(p) },
    { label: '1 special character', test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
  ];
  const isPasswordValid = (p) => passwordRules.every(r => r.test(p));

  // Reset form fields when switching tabs/modes
  const switchRole = (r) => { setRole(r); setError(''); setEmail(''); setPassword(''); setName(''); setAdminMode('login'); };
  const switchAdminMode = (m) => { setAdminMode(m); setError(''); setEmail(''); setPassword(''); setName(''); };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (role === 'admin') {
      if (adminMode === 'register') {
        if (!isPasswordValid(password)) {
          setError('Password does not meet the required rules.');
          setLoading(false);
          return;
        }
        const result = await registerAdmin(name, email, password);
        setLoading(false);
        if (result.success) navigate('/admin/dashboard');
        else setError(result.message);
      } else {
        const result = await loginUser(email, password);
        setLoading(false);
        if (result.success) navigate('/admin/dashboard');
        else setError(result.message);
      }
    } else {
      const result = await loginStudent(email, password);
      setLoading(false);
      if (result.success) navigate('/student/dashboard');
      else setError(result.message);
    }
  };

  const isAdminFormValid = adminMode === 'register'
    ? (name.trim() && email.trim() && isPasswordValid(password))
    : (email.trim() && password.trim());

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-left">
          <div className="brand-header">
            <GraduationCap size={44} className="brand-logo" />
            <h1>SMS Pro</h1>
          </div>
          <h2>Welcome Back</h2>
          <p>Please enter your details to access your account.</p>

          {/* Role Selector */}
          <div className="role-selector">
            <button className={`role-btn ${role === 'admin' ? 'active' : ''}`} onClick={() => switchRole('admin')} type="button">
              Admin
            </button>
            <button className={`role-btn ${role === 'student' ? 'active' : ''}`} onClick={() => switchRole('student')} type="button">
              Student
            </button>
          </div>

          {/* Admin Login / Register Toggle */}
          {role === 'admin' && (
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <button
                type="button"
                onClick={() => switchAdminMode('login')}
                style={{
                  flex: 1, padding: '8px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                  backgroundColor: adminMode === 'login' ? '#1e293b' : '#f1f5f9',
                  color: adminMode === 'login' ? '#fff' : '#475569',
                  fontWeight: '600', fontSize: '14px', transition: 'all 0.2s'
                }}
              >Sign In</button>
              <button
                type="button"
                onClick={() => switchAdminMode('register')}
                style={{
                  flex: 1, padding: '8px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                  backgroundColor: adminMode === 'register' ? '#1e293b' : '#f1f5f9',
                  color: adminMode === 'register' ? '#fff' : '#475569',
                  fontWeight: '600', fontSize: '14px', transition: 'all 0.2s'
                }}
              >Register</button>
            </div>
          )}

          <form onSubmit={handleLogin} className="login-form">
            {/* Name — only on admin register */}
            {role === 'admin' && adminMode === 'register' && (
              <div className="input-group">
                <label>Full Name</label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="input-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  required
                />
              </div>
              {/* Live password rule badges */}
              {(role === 'admin') && password && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                  {passwordRules.map((rule) => (
                    <span key={rule.label} style={{
                      fontSize: '12px', padding: '2px 8px', borderRadius: '999px',
                      backgroundColor: rule.test(password) ? '#dcfce7' : '#fee2e2',
                      color: rule.test(password) ? '#16a34a' : '#dc2626',
                    }}>
                      {rule.test(password) ? '✓' : '✗'} {rule.label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {error && (
              <div style={{ color: '#dc2626', background: '#fee2e2', borderRadius: '6px', padding: '10px 14px', marginBottom: '12px', fontSize: '14px' }}>
                {error}
              </div>
            )}

            {role !== 'admin' && (
              <div className="form-options">
                <label className="remember-me"><input type="checkbox" /> Remember me</label>
                <a href="#" className="forgot-password">Forgot password?</a>
              </div>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading || (role === 'admin' ? !isAdminFormValid : false)}
            >
              {loading
                ? (adminMode === 'register' ? 'Registering...' : 'Signing in...')
                : (role === 'admin' && adminMode === 'register' ? 'Create Admin Account' : 'Sign In')}
            </button>
          </form>
        </div>

        <div className="login-right">
          <div className="glass-panel">
            <h2>Manage Your Institution efficiently.</h2>
            <p>Access attendance, grades, announcements, and more from our premium dashboard.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
