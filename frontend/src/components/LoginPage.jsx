
// src/components/LoginPage.jsx
// import { useState } from "react";
// import API from "../services/api";
// import { Link } from 'react-router-dom';

// const LoginPage = ({ onLogin }) => {
//   const [isLogin, setIsLogin] = useState(true); // true = Login, false = Register
//   const [loading, setLoading] = useState(false);
//   const [passwordError, setPasswordError] = useState("");

//   // Password validation function
//   const validatePassword = (password) => {
//     if (password.length < 8) {
//       return "Password must be at least 8 characters long.";
//     }
//     if (!/[a-z]/.test(password)) {
//       return "Password must contain at least one lowercase letter.";
//     }
//     if (!/[A-Z]/.test(password)) {
//       return "Password must contain at least one uppercase letter.";
//     }
//     if (!/[0-9]/.test(password)) {
//       return "Password must contain at least one number.";
//     }
//     if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
//       return "Password must contain at least one special character.";
//     }
//     return "";
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData(e.target);
//     const data = {
//       email: formData.get("email"),
//       password: formData.get("password"),
//     };

//     // Only include name in register mode
//     if (!isLogin) {
//       data.name = formData.get("name");
//       const error = validatePassword(data.password);
//       if (error) {
//         setPasswordError(error);
//         return; // Prevent submission
//       }
//     }

//     setPasswordError(""); // Clear error
//     setLoading(true);

//     try {
//       const endpoint = isLogin ? "/auth/login" : "/auth/register";
//       const res = await API.post(endpoint, data);
//       localStorage.setItem("token", res.data.token);
//       onLogin(); // Notify App that login succeeded
//     } catch (err) {
//       const message =
//         err.response?.data?.error ||
//         (isLogin ? "Login failed" : "Registration failed");
//       alert(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Left Side - Login Form */}
//       <div className="w-1/2 flex flex-col justify-center p-12 bg-white border-r border-gray-200">
//         <div className="max-w-md mx-auto w-full text-center">
//           {/* Header */}
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Welcome to MyBank
//           </h1>
//           <p className="text-gray-600 text-sm mb-8">
//             {isLogin
//               ? "Sign in to your account."
//               : "Create an account to get started."}
//           </p>

//           {/* Tabs */}
//           <div className="flex rounded-xl bg-gray-100 overflow-hidden mb-6 shadow-sm">
//             <button
//               onClick={() => {
//                 setIsLogin(true);
//                 setPasswordError("");
//               }}
//               className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 text-center ${
//                 isLogin
//                   ? "bg-white text-gray-900 shadow-sm"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               Login
//             </button>
//             <button
//               onClick={() => {
//                 setIsLogin(false);
//                 setPasswordError("");
//               }}
//               className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 text-center ${
//                 !isLogin
//                   ? "bg-white text-gray-900 shadow-sm"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               Register
//             </button>
//           </div>

//           {/* Form */}
//           <form onSubmit={handleSubmit} className="space-y-5 text-left">
//             {/* Full Name (Only in Register Mode) */}
//             {!isLogin && (
//               <div className="space-y-1">
//                 <label
//                   htmlFor="name"
//                   className="block text-sm font-medium text-gray-700"
//                 >
//                   Full Name
//                 </label>
//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   placeholder="John Doe"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                   required={!isLogin}
//                 />
//               </div>
//             )}

//             {/* Email Field */}
//             <div className="space-y-1">
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Email
//               </label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="m@example.com"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                 required
//               />
//             </div>

//             {/* Password Field */}
//             <div className="space-y-1">
//               <div className="flex items-center justify-between">
//                 <label
//                   htmlFor="password"
//                   className="block text-sm font-medium text-gray-700"
//                 >
//                   Password
//                 </label>
//                 {isLogin && (
//                   <Link
//                     to="/forgot-password"
//                     className="text-xs text-blue-600 hover:underline"
//                   >
//                     Forgot password?
//                   </Link>
//                 )}
//               </div>
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 placeholder="••••••••"
//                 className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
//                   passwordError ? "border-red-500" : "border-gray-300"
//                 }`}
//                 required
//               />
//               {/* Password Requirements (only in register mode) */}
//               {!isLogin && (
//                 <p className="text-xs text-gray-500 mt-1">
//                   Must be 8+ chars with uppercase, lowercase, number & symbol
//                 </p>
//               )}
//               {/* Error Message */}
//               {passwordError && (
//                 <p className="text-red-500 text-xs mt-1">{passwordError}</p>
//               )}
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-70"
//             >
//               {loading ? "Loading..." : isLogin ? "Sign in" : "Create Account"}
//             </button>
//           </form>

//           {/* Footer Link */}
//           <p className="text-sm text-gray-600 mt-6">
//             {isLogin ? "Don't have an account? " : "Already have an account? "}
//             <button
//               type="button"
//               onClick={() => {
//                 setIsLogin(!isLogin);
//                 setPasswordError("");
//               }}
//               className="text-blue-600 hover:underline font-medium"
//             >
//               {isLogin ? "Sign up" : "Login"}
//             </button>
//           </p>
//         </div>
//       </div>

//       {/* Right Side - Image with Overlay */}
//       <div className="w-1/2 h-screen relative overflow-hidden">
//         <img
//           src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=80"
//           alt="Secure Banking"
//           className="w-full h-full object-cover"
//           loading="lazy"
//         />
//         {/* Gradient Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/80"></div>
//         {/* Text Overlay */}
//         <div className="absolute bottom-0 left-0 right-0 p-8 text-white text-center">
//           <h2 className="text-3xl md:text-4xl font-bold mb-2">
//             Secure Banking
//           </h2>
//           <p className="text-base opacity-90 max-w-md mx-auto leading-relaxed">
//             MyBank is the easiest way to securely manage your finances. Sign up
//             today to get started.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


// import { useState } from 'react';
// import API from '../services/api';
// import { Link } from 'react-router-dom';

// const LoginPage = ({ onLogin }) => {
//   const [isLogin, setIsLogin] = useState(true); // true = Login, false = Register
//   const [loading, setLoading] = useState(false);
//   const [passwordError, setPasswordError] = useState('');

//   const validatePassword = (password) => {
//     if (password.length < 8) return 'Password must be at least 8 characters.';
//     if (!/[a-z]/.test(password)) return 'Password must contain a lowercase letter.';
//     if (!/[A-Z]/.test(password)) return 'Password must contain an uppercase letter.';
//     if (!/[0-9]/.test(password)) return 'Password must contain a number.';
//     if (!/[!@#$%^&*]/.test(password)) return 'Password must contain a special character.';
//     return '';
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData(e.target);
//     const data = {
//       email: formData.get('email'),
//       password: formData.get('password'),
//     };

//     if (!isLogin) {
//       data.name = formData.get('name');
//       const error = validatePassword(data.password);
//       if (error) {
//         setPasswordError(error);
//         return;
//       }
//     }

//     setPasswordError('');
//     setLoading(true);

//     try {
//       const endpoint = isLogin ? '/auth/login' : '/auth/register';
//       const res = await API.post(endpoint, data);
//       localStorage.setItem('token', res.data.token);
//       onLogin();
//     } catch (err) {
//       const message = err.response?.data?.error || (isLogin ? 'Login failed' : 'Registration failed');
//       alert(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Left Side - Form */}
//       <div className="w-1/2 flex flex-col justify-center p-12 bg-white border-r border-gray-200">
//         <div className="max-w-md mx-auto w-full text-center">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to MyBank</h1>
//           <p className="text-gray-600 text-sm mb-8">
//             {isLogin ? 'Sign in to your account.' : 'Create an account to get started.'}
//           </p>

//           {/* Tabs */}
//           <div className="flex rounded-xl bg-gray-100 overflow-hidden mb-6 shadow-sm">
//             <button
//               onClick={() => {
//                 setIsLogin(true);
//                 setPasswordError('');
//               }}
//               className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 text-center ${
//                 isLogin ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
//               }`}
//             >
//               Login
//             </button>
//             <button
//               onClick={() => {
//                 setIsLogin(false);
//                 setPasswordError('');
//               }}
//               className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 text-center ${
//                 !isLogin ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
//               }`}
//             >
//               Register
//             </button>
//           </div>

//           {/* Form */}
//           <form onSubmit={handleSubmit} className="space-y-5 text-left">
//             {!isLogin && (
//               <div className="space-y-1">
//                 <label htmlFor="name" className="block text-sm font-medium text-gray-700">
//                   Full Name
//                 </label>
//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   placeholder="John Doe"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//               </div>
//             )}

//             <div className="space-y-1">
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//                 Email
//               </label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="m@example.com"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>

//             <div className="space-y-1">
//               <div className="flex items-center justify-between">
//                 <label htmlFor="password" className="block text-sm font-medium text-gray-700">
//                   Password
//                 </label>
//                 {isLogin && (
//                   <Link to="/forgot-password" className="text-xs text-blue-600 hover:underline">
//                     Forgot password?
//                   </Link>
//                 )}
//               </div>
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 placeholder="••••••••"
//                 className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
//                   passwordError ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 required
//               />
//               {!isLogin && (
//                 <p className="text-xs text-gray-500 mt-1">
//                   Must be 8+ chars with uppercase, lowercase, number & symbol
//                 </p>
//               )}
//               {passwordError && (
//                 <p className="text-red-500 text-xs mt-1">{passwordError}</p>
//               )}
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition disabled:opacity-70"
//             >
//               {loading ? 'Loading...' : isLogin ? 'Sign in' : 'Create Account'}
//             </button>
//           </form>

//           <p className="text-sm text-gray-600 mt-6">
//             {isLogin ? "Don't have an account? " : 'Already have an account? '}
//             <button
//               type="button"
//               onClick={() => {
//                 setIsLogin(!isLogin);
//                 setPasswordError('');
//               }}
//               className="text-blue-600 hover:underline font-medium"
//             >
//               {isLogin ? 'Sign up' : 'Login'}
//             </button>
//           </p>
//         </div>
//       </div>

//       {/* Right Side - Image */}
//       <div className="w-1/2 h-screen relative overflow-hidden">
//         <img
//           src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=80"
//           alt="Secure Banking"
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/80"></div>
//         <div className="absolute bottom-0 left-0 right-0 p-8 text-white text-center">
//           <h2 className="text-3xl md:text-4xl font-bold mb-2">Secure Banking</h2>
//           <p className="text-base opacity-90 max-w-md mx-auto leading-relaxed">
//             MyBank is the easiest way to securely manage your finances. Sign up today to get started.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;
// frontend/src/components/LoginPage.jsx
import { useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

const LoginPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true); // true = Login, false = Register
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const validatePassword = (password) => {
    if (password.length < 8) return 'Password must be at least 8 characters.';
    if (!/[a-z]/.test(password)) return 'Password must contain a lowercase letter.';
    if (!/[A-Z]/.test(password)) return 'Password must contain an uppercase letter.';
    if (!/[0-9]/.test(password)) return 'Password must contain a number.';
    if (!/[!@#$%^&*]/.test(password)) return 'Password must contain a special character.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      email: formData.get('email'),
      password: formData.get('password'),
    };

    if (!isLogin) {
      data.name = formData.get('name');
      const error = validatePassword(data.password);
      if (error) {
        setPasswordError(error);
        return;
      }
    }

    setPasswordError('');
    setLoading(true);

    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const res = await API.post(endpoint, data);
      localStorage.setItem('token', res.data.token);
      onLogin();
    } catch (err) {
      const message = err.response?.data?.error || (isLogin ? 'Login failed' : 'Registration failed');
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-12 bg-white">
        <div className="max-w-md mx-auto w-full text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Welcome to MyBank</h1>
          <p className="text-gray-600 text-sm mb-6 md:mb-8">
            {isLogin ? 'Sign in to your account.' : 'Create an account to get started.'}
          </p>

          {/* Tabs */}
          <div className="flex rounded-xl bg-gray-100 overflow-hidden mb-6 shadow-sm">
            <button
              onClick={() => {
                setIsLogin(true);
                setPasswordError('');
              }}
              className={`flex-1 py-2 md:py-3 text-sm font-semibold transition-all duration-200 text-center ${
                isLogin
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setPasswordError('');
              }}
              className={`flex-1 py-2 md:py-3 text-sm font-semibold transition-all duration-200 text-center ${
                !isLogin
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 text-left">
            {!isLogin && (
              <div className="space-y-1">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                {isLogin && (
                  <Link to="/forgot-password" className="text-xs text-blue-600 hover:underline">
                    Forgot password?
                  </Link>
                )}
              </div>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                  passwordError ? 'border-red-500' : 'border-gray-300'
                }`}
                required
              />
              {!isLogin && (
                <p className="text-xs text-gray-500 mt-1">
                  Must be 8+ chars with uppercase, lowercase, number & symbol
                </p>
              )}
              {passwordError && (
                <p className="text-red-500 text-xs mt-1">{passwordError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition disabled:opacity-70"
            >
              {loading ? 'Loading...' : isLogin ? 'Sign in' : 'Create Account'}
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-6">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setPasswordError('');
              }}
              className="text-blue-600 hover:underline font-medium"
            >
              {isLogin ? 'Sign up' : 'Login'}
            </button>
          </p>
        </div>
      </div>

      {/* Right Side - Image (Hidden on mobile) */}
      <div className="hidden md:flex md:w-1/2 h-screen relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=80"
          alt="Secure Banking"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/80"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">Secure Banking</h2>
          <p className="text-sm md:text-base opacity-90 max-w-md mx-auto leading-relaxed">
            MyBank is the easiest way to securely manage your finances. Sign up today to get started.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;