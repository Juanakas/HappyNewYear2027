import { useState } from 'react';
import allowedEmailsData from './allowedEmails.json';
import happyNewYearGif from '../assets/happy_new_year_2027.gif';

const EmailInput = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // 'allowed' | 'denied' | null

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    const allowedSet = new Set(
      (allowedEmailsData.emails || []).map((item) => item.trim().toLowerCase())
    );

    setStatus(allowedSet.has(normalizedEmail) ? 'allowed' : 'denied');
  };

  return (
    <section className="email-section">
      <form className="email-form" onSubmit={handleSubmit}>
        <label htmlFor="lmsgi-email" className="sr-only">
          Email address
        </label>
        <input
          id="lmsgi-email"
          type="email"
          className="email-input"
          placeholder="Enter your LMSGI email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== null) setStatus(null);
          }}
          required
        />
        <button type="submit" className="email-submit-btn">
          Check
        </button>
      </form>

      {status === 'allowed' && (
        <div className="greeting-container">
          <img
            src={happyNewYearGif}
            alt="Happy New Year 2027"
            className="greeting-gif"
          />
        </div>
      )}

      {status === 'denied' && (
        <h3 className="email-error-message">
          Sorry, you are not a LMSGI student or tutor.
        </h3>
      )}
    </section>
  );
};

export default EmailInput;