
import React from 'react';
import { GoogleLogin, CredentialResponse } from '@react-oauth/google';
import { useAuth } from '../hooks/useAuth';
import type { UserProfile } from '../types';

// Simple JWT decoder
const decodeJwt = (token: string): any => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Failed to decode JWT", error);
    return null;
  }
};


const Login: React.FC = () => {
  const { login } = useAuth();

  const handleLoginSuccess = (credentialResponse: CredentialResponse) => {
    if (credentialResponse.credential) {
      const decodedToken = decodeJwt(credentialResponse.credential);
      if(decodedToken) {
        const userProfile: UserProfile = {
          name: decodedToken.name,
          email: decodedToken.email,
          picture: decodedToken.picture,
        };
        login(userProfile);
      }
    }
  };

  const handleLoginError = () => {
    console.error('Google Login Failed');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-200 to-yellow-400 p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-2xl text-center">
        <div className="flex justify-center">
            <span className="text-7xl">🍌</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800">AI Banana Generator</h1>
        <p className="text-gray-600">
          Unleash your creativity! Generate unique and fun images of bananas with AI. Please sign in to begin.
        </p>
        <div className="flex justify-center pt-4">
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={handleLoginError}
            shape="pill"
            theme="filled_black"
            size="large"
          />
        </div>
      </div>
       <footer className="absolute bottom-4 text-center text-gray-600 text-sm">
        <p>&copy; 2024 Banana AI. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Login;
