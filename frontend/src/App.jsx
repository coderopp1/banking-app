// import { useState } from 'react';
// import Dashboard from './components/Dashboard';
// import TransactionHistory from './components/TransactionHistory';
// import TransferFunds from './components/TransferFunds';
// import Profile from './components/Profile';
// import API from './services/api';

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     const { email, password } = e.target;
//     try {
//       const res = await API.post('/auth/login', {
//         email: email.value,
//         password: password.value
//       });
//       localStorage.setItem('token', res.data.token);
//       setIsAuthenticated(true);
//     } catch (err) {
//       alert('Login failed');
//     }
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     const { name, email, password } = e.target;
//     try {
//       const res = await API.post('/auth/register', {
//         name: name.value,
//         email: email.value,
//         password: password.value
//       });
//       localStorage.setItem('token', res.data.token);
//       setIsAuthenticated(true);
//     } catch (err) {
//       alert('Registration failed');
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     setIsAuthenticated(false);
//   };

//   if (!isAuthenticated) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <div className="bg-white p-8 rounded-lg shadow-md w-96">
//           <h1 className="text-2xl font-bold mb-6 text-center">Banking App</h1>
//           <div className="border-b mb-6"></div>

//           <form onSubmit={handleLogin} className="mb-6">
//             <h2 className="text-xl mb-4">Login</h2>
//             <input name="email" placeholder="Email" className="border p-2 rounded w-full mb-2" required />
//             <input name="password" type="password" placeholder="Password" className="border p-2 rounded w-full mb-2" required />
//             <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
//           </form>

//           <form onSubmit={handleRegister}>
//             <h2 className="text-xl mb-4">Register</h2>
//             <input name="name" placeholder="Name" className="border p-2 rounded w-full mb-2" required />
//             <input name="email" placeholder="Email" className="border p-2 rounded w-full mb-2" required />
//             <input name="password" type="password" placeholder="Password" className="border p-2 rounded w-full mb-2" required />
//             <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">Register</button>
//           </form>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-4xl mx-auto">
//         <header className="flex justify-between items-center mb-6">
//           <h1 className="text-3xl font-bold text-blue-700">MyBank</h1>
//           <button onClick={logout} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">Logout</button>
//         </header>

//         <Dashboard />
//         <TransactionHistory />
//         <TransferFunds />
//         <Profile />
//       </div>
//     </div>
//   );
// }

// export default App;

// src/App.js
// import { useState, useEffect } from 'react';
// import Dashboard from './components/Dashboard';
// import TransactionHistory from './components/TransactionHistory';
// import TransferFunds from './components/TransferFunds';
// import Profile from './components/Profile';
// import LoginPage from './components/LoginPage'

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   // Check for token on component mount
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       setIsAuthenticated(true);
//     }
//   }, []);

//   const handleLogin = () => {
//     setIsAuthenticated(true);
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     setIsAuthenticated(false);
//   };

//   if (!isAuthenticated) {
//     return <LoginPage onLogin={handleLogin} />;
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-4xl mx-auto">
//         <header className="flex justify-between items-center mb-6">
//           <h1 className="text-3xl font-bold text-blue-700">MyBank</h1>
//           <button
//             onClick={logout}
//             className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
//           >
//             Logout
//           </button>

//         </header>

//         <Dashboard />
//         <TransactionHistory />
//         <TransferFunds />
//         <Profile />
//       </div>
//     </div>
//   );
// }

// export default App;

// import { useState, useEffect } from 'react';
// import Dashboard from './components/Dashboard';
// import TransactionHistory from './components/TransactionHistory';
// import TransferFunds from './components/TransferFunds';
// import Profile from './components/Profile';
// import LoginPage from './components/LoginPage';
// import Navbar from './components/Navbar'; // ← Make sure this is created

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   // Check for token on mount
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       setIsAuthenticated(true);
//     }
//   }, []);

//   const handleLogin = () => {
//     setIsAuthenticated(true);
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     setIsAuthenticated(false);
//   };

//   if (!isAuthenticated) {
//     return <LoginPage onLogin={handleLogin} />;
//   }

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Navbar */}
//       <Navbar onLogout={logout} />

//       {/* Main Content */}
//       <div className="max-w-4xl mx-auto pt-6 px-4 pb-10">
//         {/* Page Sections with IDs for navigation */}
//         <section id="dashboard">
//           <Dashboard />
//         </section>

//         <section id="transactions" className="mt-6">
//           <TransactionHistory />
//         </section>

//         <section id="transfer" className="mt-6">
//           <TransferFunds />
//         </section>

//         <section id="profile" className="mt-6">
//           <Profile />
//         </section>
//       </div>
//     </div>
//   );
// }

// export default App;
// frontend/src/App.jsx
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "./components/LoginPage";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import TransactionHistory from "./components/TransactionHistory";
import TransferFunds from "./components/TransferFunds";
import Profile from "./components/Profile";
import Navbar from "./components/Navbar";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar is always visible */}
      <Navbar onLogout={logout} />

      {/* Main Content */}
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<TransactionHistory />} />
          <Route path="/transfer" element={<TransferFunds />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
