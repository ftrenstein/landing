import React, { useState, useEffect } from 'react';
import './App.css';

// Starfield Background Component
function Starfield() {
  return (
    <div className="starfield">
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>
    </div>
  );
}

// Countdown Timer Component
function Countdown() {
  const targetDate = new Date('2025-11-17T10:00:00').getTime();
  
  const calculateTimeLeft = React.useCallback(() => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
      expired: false
    };
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  if (timeLeft.expired) {
    return (
      <div className="countdown expired">
        <h2>🎉 Beta Test Closed!</h2>
        <p>Thank you for your interest in HackTheGap</p>
      </div>
    );
  }

  return (
    <div className="countdown">
      <div className="countdown-label">⏰ Exclusive Beta Test Closes In:</div>
      <div className="countdown-timer">
        <div className="time-block">
          <span className="time-value">{timeLeft.days}</span>
          <span className="time-label">days</span>
        </div>
        <div className="time-separator">:</div>
        <div className="time-block">
          <span className="time-value">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="time-label">hours</span>
        </div>
        <div className="time-separator">:</div>
        <div className="time-block">
          <span className="time-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="time-label">minutes</span>
        </div>
        <div className="time-separator">:</div>
        <div className="time-block">
          <span className="time-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="time-label">seconds</span>
        </div>
      </div>
    </div>
  );
}

// Email Signup Component
function EmailSignup({ onSubmit, submitted }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Please enter your email');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email');
      return;
    }

    onSubmit(email);
    setEmail('');
    setError('');
  };

  if (submitted) {
    return (
      <div className="signup-success">
        <div className="success-icon">✅</div>
        <h3>You're on the list!</h3>
        <p>We'll send you an invitation via email</p>
      </div>
    );
  }

  return (
    <form className="email-signup" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="email-input"
        />
        <button type="submit" className="submit-btn">
          Get Access 🚀
        </button>
      </div>
      {error && <div className="error-message">{error}</div>}
      <p className="signup-note">
        🎁 Free lifetime access for the first 100 users
      </p>
    </form>
  );
}

// Main App Component
function App() {
  const [submitted, setSubmitted] = useState(false);
  const [signupCount, setSignupCount] = useState(73);

  useEffect(() => {
    const hasSubmitted = localStorage.getItem('hackthegap_submitted');
    if (hasSubmitted) {
      setSubmitted(true);
    }

    const savedCount = localStorage.getItem('hackthegap_signup_count');
    if (savedCount) {
      setSignupCount(parseInt(savedCount));
    }
  }, []);

  const handleEmailSubmit = (email) => {
    const emails = JSON.parse(localStorage.getItem('hackthegap_emails') || '[]');
    emails.push({
      email,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('hackthegap_emails', JSON.stringify(emails));
    localStorage.setItem('hackthegap_submitted', 'true');
    
    const newCount = signupCount + 1;
    setSignupCount(newCount);
    localStorage.setItem('hackthegap_signup_count', newCount.toString());
    
    setSubmitted(true);
  };

  const scrollToSignup = () => {
    const ctaSection = document.querySelector('.cta');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      <Starfield />
      
      {/* Header Navigation */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <h2>HackTheGap</h2>
            </div>
            <button className="get-started-btn" onClick={scrollToSignup}>
              Get Started
            </button>
          </div>
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="hero">
        <div className="cosmic-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="badge">🚀 Exclusive Beta Access</div>
            <h1 className="hero-title">
              Transform Hours of YouTube<br />
              into <span className="gradient-text">Real Knowledge</span>
            </h1>
            <p className="hero-subtitle">
              Free AI-powered app that automatically converts 
              educational videos into structured knowledge and flashcards
            </p>
            
            <Countdown />
            
            <EmailSignup onSubmit={handleEmailSubmit} submitted={submitted} />
            
            <div className="social-proof">
              <div className="avatars">
                <div className="avatar">👨‍💻</div>
                <div className="avatar">👩‍🎓</div>
                <div className="avatar">👨‍🔬</div>
                <div className="avatar">👩‍💼</div>
              </div>
              <p><strong>{signupCount}</strong> people already registered</p>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="phone-mockup">
              <div className="phone-glow"></div>
              <div className="phone-screen">
                <div className="app-preview">
                  <div className="preview-header">
                    <div className="preview-bar"></div>
                    <div className="preview-bar short"></div>
                  </div>
                  <div className="preview-video"></div>
                  <div className="preview-cards">
                    <div className="preview-card"></div>
                    <div className="preview-card"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="problem">
        <div className="container">
          <h2 className="section-title">Sound Familiar?</h2>
          <div className="problem-grid">
            <div className="problem-card">
              <div className="problem-icon">😴</div>
              <h3>Passive Watching</h3>
              <p>You watch hours of educational content, but remember nothing after a week</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">📚</div>
              <h3>No Structure</h3>
              <p>Knowledge is scattered, no system for reviewing and reinforcing material</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">⏰</div>
              <h3>Time Wasted</h3>
              <p>Spending time watching but not getting real learning results</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="solution">
        <div className="nebula-bg"></div>
        <div className="container">
          <h2 className="section-title">
            HackTheGap transforms watching into <span className="gradient-text">active learning</span>
          </h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Analyzes Videos</h3>
              <p>Artificial intelligence automatically extracts key concepts from any YouTube video</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎴</div>
              <h3>Creates Flashcards</h3>
              <p>Automatically generates memory cards with spaced repetition system</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Tracks Progress</h3>
              <p>Shows your progress and knowledge gaps, helping you learn more effectively</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Watch YouTube</h3>
                <p>Choose any educational video on YouTube</p>
              </div>
            </div>
            
            <div className="step-arrow">→</div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>AI Analyzes</h3>
                <p>Our AI extracts key concepts and creates notes</p>
              </div>
            </div>
            
            <div className="step-arrow">→</div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Learn Effectively</h3>
                <p>Review material with flashcards and track your progress</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="aurora-bg"></div>
        <div className="container">
          <div className="cta-content">
            <h2>Don't Miss Out!</h2>
            <p className="cta-subtitle">
              Only the <strong>first 100 users</strong> get free lifetime access
            </p>
            
            <div className="urgency-badges">
              <div className="urgency-badge">
                <span className="badge-icon">🔥</span>
                <span>{100 - signupCount} spots left</span>
              </div>
              <div className="urgency-badge">
                <span className="badge-icon">⚡</span>
                <span>Registration closes in {Math.floor((new Date('2025-11-17T10:00:00') - new Date()) / (1000 * 60 * 60 * 24))} days</span>
              </div>
            </div>
            
            {!submitted && (
              <EmailSignup onSubmit={handleEmailSubmit} submitted={submitted} />
            )}
            
            {submitted && (
              <div className="cta-success">
                <h3>✅ You're on the list!</h3>
                <p>We'll send you an invitation via email before launch</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>Hack The Gap</h3>
              <p>Transforming watching into learning</p>
            </div>
            
            <div className="footer-links">
              <a href="mailto:contact@hackthegap.com">contact@hackthegap.com</a>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2024 HackTheGap. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
