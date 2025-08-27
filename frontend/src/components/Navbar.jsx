// // frontend/src/components/Navbar.js
// import { useState } from 'react';

// function Navbar({ onLogout }) {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <nav className="bg-blue-800 text-white shadow-lg">
//       <div className="max-w-6xl mx-auto px-4">
//         <div className="flex justify-between h-16">
//           {/* Logo / App Name */}
//           <div className="flex items-center">
//             <h1 className="text-xl font-bold">MyBank</h1>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-6">
//             <a href="#dashboard" className="hover:text-blue-200 transition">Dashboard</a>
//             <a href="#transactions" className="hover:text-blue-200 transition">Transactions</a>
//             <a href="#transfer" className="hover:text-blue-200 transition">Transfer</a>
//             <a href="#profile" className="hover:text-blue-200 transition">Profile</a>
//             <button
//               onClick={onLogout}
//               className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition"
//             >
//               Logout
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="focus:outline-none"
//             >
//               <svg
//                 className="w-6 h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
//                 ></path>
//               </svg>
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-blue-700 rounded-lg mt-2 py-2 px-4 space-y-3">
//             <a
//               href="#dashboard"
//               className="block hover:text-blue-200 transition"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               Dashboard
//             </a>
//             <a
//               href="#transactions"
//               className="block hover:text-blue-200 transition"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               Transactions
//             </a>
//             <a
//               href="#transfer"
//               className="block hover:text-blue-200 transition"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               Transfer Funds
//             </a>
//             <a
//               href="#profile"
//               className="block hover:text-blue-200 transition"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               Profile
//             </a>
//             <button
//               onClick={() => {
//                 setIsMenuOpen(false);
//                 onLogout();
//               }}
//               className="w-full text-left bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition"
//             >
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


// frontend/src/components/Navbar.js
// import { useState } from 'react';

// export default function Navbar({ onLogout }) {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Close mobile menu on link click
//   const handleLinkClick = () => {
//     setIsMenuOpen(false);
//   };

//   return (
//     <nav className="bg-blue-800 text-white shadow-lg fixed w-full top-0 z-50">
//       <div className="max-w-6xl mx-auto px-4">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex items-center">
//             <h1 className="text-xl font-bold">MyBank</h1>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-8">
//             <a
//               href="#dashboard"
//               className="hover:text-blue-200 transition duration-200"
//               onClick={handleLinkClick}
//             >
//               Dashboard
//             </a>
//             <a
//               href="#transactions"
//               className="hover:text-blue-200 transition duration-200"
//               onClick={handleLinkClick}
//             >
//               Transactions
//             </a>
//             <a
//               href="#transfer"
//               className="hover:text-blue-200 transition duration-200"
//               onClick={handleLinkClick}
//             >
//               Transfer
//             </a>
//             <a
//               href="#profile"
//               className="hover:text-blue-200 transition duration-200"
//               onClick={handleLinkClick}
//             >
//               Profile
//             </a>
//             <button
//               onClick={onLogout}
//               className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded-full text-sm font-medium transition duration-200"
//             >
//               Logout
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
//               aria-expanded={isMenuOpen}
//               aria-label="Toggle menu"
//             >
//               <svg
//                 className="w-6 h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu Dropdown */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-blue-700 rounded-lg mt-2 py-2 px-4 shadow-lg">
//             <a
//               href="#dashboard"
//               className="block py-2 px-3 hover:text-blue-200 transition duration-200 rounded"
//               onClick={handleLinkClick}
//             >
//               Dashboard
//             </a>
//             <a
//               href="#transactions"
//               className="block py-2 px-3 hover:text-blue-200 transition duration-200 rounded"
//               onClick={handleLinkClick}
//             >
//               Transactions
//             </a>
//             <a
//               href="#transfer"
//               className="block py-2 px-3 hover:text-blue-200 transition duration-200 rounded"
//               onClick={handleLinkClick}
//             >
//               Transfer
//             </a>
//             <a
//               href="#profile"
//               className="block py-2 px-3 hover:text-blue-200 transition duration-200 rounded"
//               onClick={handleLinkClick}
//             >
//               Profile
//             </a>
//             <button
//               onClick={() => {
//                 handleLinkClick();
//                 onLogout();
//               }}
//               className="w-full text-left bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded mt-2 text-sm font-medium transition"
//             >
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }

// frontend/src/components/Navbar.js
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout(); // Remove token, set auth state
    navigate('/'); // ✅ Navigate after logout
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-blue-800 text-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold" onClick={() => setIsMenuOpen(false)}>
              MyBank
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`transition duration-200 hover:text-blue-200 ${location.pathname === '/' ? 'font-semibold' : ''}`}
              onClick={handleLinkClick}
            >
              Home
            </Link>
            <Link
              to="/dashboard"
              className={`transition duration-200 hover:text-blue-200 ${location.pathname === '/dashboard' ? 'font-semibold' : ''}`}
              onClick={handleLinkClick}
            >
              Dashboard
            </Link>
            <Link
              to="/transactions"
              className={`transition duration-200 hover:text-blue-200 ${location.pathname === '/transactions' ? 'font-semibold' : ''}`}
              onClick={handleLinkClick}
            >
              Transactions
            </Link>
            <Link
              to="/transfer"
              className={`transition duration-200 hover:text-blue-200 ${location.pathname === '/transfer' ? 'font-semibold' : ''}`}
              onClick={handleLinkClick}
            >
              Transfer
            </Link>
            <Link
              to="/profile"
              className={`transition duration-200 hover:text-blue-200 ${location.pathname === '/profile' ? 'font-semibold' : ''}`}
              onClick={handleLinkClick}
            >
              Profile
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-full text-sm font-medium transition"
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              aria-expanded={isMenuOpen}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-blue-700 rounded-lg mt-2 py-2 px-4 shadow-lg">
            <Link
              to="/"
              className="block py-2 px-3 hover:text-blue-200 rounded"
              onClick={handleLinkClick}
            >
              Home
            </Link>
            <Link
              to="/dashboard"
              className="block py-2 px-3 hover:text-blue-200 rounded"
              onClick={handleLinkClick}
            >
              Dashboard
            </Link>
            <Link
              to="/transactions"
              className="block py-2 px-3 hover:text-blue-200 rounded"
              onClick={handleLinkClick}
            >
              Transactions
            </Link>
            <Link
              to="/transfer"
              className="block py-2 px-3 hover:text-blue-200 rounded"
              onClick={handleLinkClick}
            >
              Transfer
            </Link>
            <Link
              to="/profile"
              className="block py-2 px-3 hover:text-blue-200 rounded"
              onClick={handleLinkClick}
            >
              Profile
            </Link>
            <button
              onClick={() => {
                handleLinkClick();
                onLogout();
              }}
              className="w-full text-left bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded mt-2 text-sm font-medium text-white transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}