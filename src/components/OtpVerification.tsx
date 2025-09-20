import React, { useState, useRef, useEffect } from 'react';
import login1 from '../assets/login1.png';
import { useNavigate } from 'react-router-dom';




interface OtpVerificationProps {
  onVerify: (otp: string) => boolean;
  onResend: () => void;
  email: string; // To display which email the OTP was sent to
}

const OtpVerification: React.FC<OtpVerificationProps> = ({ onVerify, onResend, email }) => {
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0]?.focus();
    }
  }, []);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = 'https://placehold.co/600x800/FDB913/FFFFFF?text=Security';
  };
  
  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Move to next input if current field is filled
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Move to previous input on backspace if current field is empty
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const paste = e.clipboardData.getData('text');
    if (paste.length === 6 && !isNaN(Number(paste))) {
      setOtp(paste.split(''));
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const finalOtp = otp.join('');
    if (finalOtp.length !== 6) {
      setError('Please enter the complete 6-digit code.');
      return;
    }
    
    const success = onVerify(finalOtp);
    if (!success) {
      setError('Invalid OTP. Please try again.');
    }
    else{
      navigate('/dashboard')
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      {/* Verification Card */}
      <div className="w-full max-w-7xl bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Image Section */}
           {/* Image Section */}
        <div className="hidden md:block">
          <img 
            src={login1}
            alt="Inspirational community" 
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
        </div>

        {/* Form Section */}
        <div className="p-8 flex flex-col justify-center items-center">
          {/* Header */}
          <div className="inline-flex items-center justify-center w-80 h-20  mb-4 ">
            <img src="./src/assets/Awwa2-logo.png" alt="AWWA Deep" className="w-80 h-20" />
          </div>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">OTP Verification</h1>
            <p className="text-gray-500 mt-2">Enter the 6-digit code sent to <span className="font-medium text-gray-700">{email}</span></p>
          </div>

          {/* OTP Form */}
          <form onSubmit={handleSubmit}>
            {/* OTP Input Fields */}
            <div className="flex justify-center gap-2 md:gap-3 mb-6" onPaste={handlePaste}>
              {otp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength={1}
                  value={data}
                  ref={(el) => (inputRefs.current[index] = el)}
                  onChange={(e) => handleChange(index, e)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 md:w-14 md:h-14 text-center text-xl md:text-2xl font-semibold bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition duration-300"
                />
              ))}
            </div>

            {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-3 px-4 rounded-lg hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-yellow-400/50 transform transition-transform duration-300 hover:scale-105">
              Verify Code
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-600">
              Didn't receive the code? <button onClick={onResend} className="font-medium text-orange-600 hover:underline">Resend</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  ); 
};

export default OtpVerification;