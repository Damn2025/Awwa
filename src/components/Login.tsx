import React, { useState } from 'react';
import { User, Lock, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import login1 from '../assets/login1.png'; // Assuming the image is in src/assets

interface LoginProps {
  // Adjusted to reflect the new form fields. You might want to update the parent component's onLogin handler.
  onLogin: (email: string, password: string, userType: string) => boolean;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(email, password, userType)
    setError('');

    if (!email || !password || !userType) {
      setError('Please fill in all fields.');
      return;
    }

    setIsLoading(true);
    const success = onLogin(email, password, userType);
    
    if (!success) {
      setError('Invalid credentials. Please try again.');
    } else {
      navigate('/otp', { state: { email:email } }); // Navigate to OTP verification on successful login
    }
    // If login is successful, the parent component should handle navigation.
    setIsLoading(false);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.onerror = null; // prevent looping
    e.currentTarget.src = 'https://placehold.co/600x800/FDB913/FFFFFF?text=Community';
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      {/* Login Card */}
      <div className="w-full max-w-7xl bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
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
        <div className="p-8 flex flex-col justify-center">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-80 h-20  mb-4 ">
              <img src="./src/assets/Awwa2-logo.png" alt="AWWA Deep" className="w-80 h-20" />
            </div>
            {/* <h1 className="text-3xl font-bold text-gray-800">AWWA Deep</h1> */}
            <p className="text-gray-500 mt-2">Please sign in to continue</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition duration-300"
                  placeholder="you@example.com" 
                  required 
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="password" 
                  id="password" 
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition duration-300"
                  placeholder="••••••••" 
                  required 
                />
              </div>
            </div>

            {/* User Type Dropdown */}
            <div>
              <label htmlFor="userType" className="block text-sm font-medium text-gray-700 mb-2">User Type</label>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  id="userType"
                  value={userType}
                  onChange={(e) => setUserType(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition duration-300"
                  required
                >
                  <option value="" disabled>Select your role</option>
                  <option value="L1">L1- Bn Cdr</option>
                   <option value="L1">L1-Bn First Lady </option>
                   <option value="L1">L1-Bn Nodal Officer</option>
                  <option value="L2">L2- Coy Cdr</option>
                      <option value="L2">L2- Coy First Lady </option>
                      <option value="L2">L2- Coy Nodal Officer</option>
                  <option value="L3">L3-Families (User)</option>
                </select>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-3 px-4 rounded-lg hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-yellow-400/50 transform transition-transform duration-300 hover:scale-105 disabled:opacity-50 disabled:scale-100"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
          
      
        </div>
      </div>
    </div>
  );
};

export default Login;