import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from './logo';
import { FooterLinks } from './pages/Legal/PublicPages.jsx';

const button = {
  width: '100%',
  padding: '12px',
  fontSize: '16px',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer'
};

function AuthPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px 0',
      background: 'linear-gradient(135deg, #eab676, #f5d3a2)',
    }}>
      <div style={{
        width: '90%',
        maxWidth: '400px',
        padding: '32px',
        borderRadius: '15px',
        backgroundColor: 'white',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <Logo />
        </div>

        <h1 style={{ marginBottom: '12px', color: '#333' }}>Welcome to Socialio</h1>
        <p style={{ color: '#555', lineHeight: 1.6, marginBottom: '24px' }}>
          Share photos, videos and thoughts, post stories, go live, and chat or call
          the people you care about.
        </p>

        <button onClick={() => navigate('/login')} style={{ ...button, marginBottom: '15px', backgroundColor: '#eab676' }}>
          Login
        </button>
        <button onClick={() => navigate('/registeruser')} style={{ ...button, backgroundColor: '#333' }}>
          New User
        </button>

        <FooterLinks />
      </div>
    </div>
  );
}

export default AuthPage;