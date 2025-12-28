import { useState } from 'react';

const ResendVerification = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleResend = async () => {
    try {
      const res = await fetch('/api/resend-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }), // Send the email to the API
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('Verification email resent successfully. Please check your inbox.');
      } else {
        setMessage(data.message || 'Error resending verification link.');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email address"
        className="px-4 py-2 border rounded-md"
      />
      <button
        onClick={handleResend}
        className="px-6 py-3 bg-[#8021a3] text-white rounded-md shadow-sm hover:bg-[#64187b]"
      >
        Resend Verification Link
      </button>
      {message && <p className="text-red-600 mt-4">{message}</p>}
    </div>
  );
};

export default ResendVerification;
