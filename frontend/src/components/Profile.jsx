// import { useState, useEffect } from 'react';
// import API from '../services/api';

// function Profile() {
//   const [user, setUser] = useState({ name: '', email: '' });
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     API.get('/accounts').then(res => setUser({ name: res.data.name, email: res.data.email }));
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     API.put('/accounts/profile', user)
//       .then(() => setMessage('Profile updated!'))
//       .catch(() => setMessage('Update failed.'));
//   };

//   return (
//     <div className="bg-white p-6 rounded-lg shadow mt-6">
//       <h2 className="text-xl font-bold mb-4">Profile Settings</h2>
//       {message && <p className="text-green-500 mb-4">{message}</p>}
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Name"
//           value={user.name}
//           onChange={e => setUser({ ...user, name: e.target.value })}
//           className="border p-2 rounded w-full mb-2"
//           required
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={user.email}
//           onChange={e => setUser({ ...user, email: e.target.value })}
//           className="border p-2 rounded w-full mb-2"
//           required
//         />
//         <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">Save</button>
//       </form>
//     </div>
//   );
// }

// export default Profile;

// frontend/src/components/Profile.jsx
import { useState, useEffect } from "react";
import API from "../services/api";

function Profile() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [message, setMessage] = useState("");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    API.get("/accounts")
      .then((res) => {
        setUser({ name: res.data.name, email: res.data.email });
      })
      .catch(() => {
        setMessage("Failed to load profile");
      });
  }, []);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    API.put("/accounts/profile", user)
      .then(() => {
        setMessage("Profile updated successfully!");
        setTimeout(() => setMessage(""), 3000);
      })
      .catch(() => {
        setMessage("Update failed. Please try again.");
      });
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPasswordMessage("");
    setPasswordError("");

    const { currentPassword, newPassword, confirmPassword } = passwordData;

    // Validate
    if (!currentPassword || !newPassword || !confirmPassword) {
      return setPasswordError("All fields are required");
    }

    if (newPassword !== confirmPassword) {
      return setPasswordError("New passwords do not match");
    }

    if (newPassword.length < 8) {
      return setPasswordError("New password must be at least 8 characters");
    }

    // Send request
    API.put("/accounts/password", passwordData)
      .then(() => {
        setPasswordMessage("Password updated successfully!");
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        setTimeout(() => setPasswordMessage(""), 3000);
      })
      .catch((err) => {
        const errorMsg =
          err.response?.data?.error || "Failed to update password";
        setPasswordError(errorMsg);
      });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-6">
      <h2 className="text-xl font-bold mb-6">Profile Settings</h2>

      {/* Profile Update Form */}
      {message && <p className="text-green-500 mb-4">{message}</p>}
      <form onSubmit={handleProfileSubmit} className="mb-8">
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            className="border p-2 rounded w-full"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Save Profile
          </button>
        </div>
      </form>

      {/* Divider */}
      <div className="border-t pt-6">
        {/* <h3 className="text-lg font-semibold mb-4">Change Password</h3> */}
        {passwordMessage && (
          <p className="text-green-500 mb-4">{passwordMessage}</p>
        )}
        {passwordError && <p className="text-red-500 mb-4">{passwordError}</p>}

        {!showPasswordForm ? (
          // <button
          //   type="button"
          //   onClick={() => setShowPasswordForm(true)}
          //   className="text-blue-600 hover:underline"
          // >
          //   Change your password
          // </button>
          <button
            type="button"
            onClick={() => setShowPasswordForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-medium rounded-lg transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.99.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            Change Password
          </button>
        ) : (
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <input
              type="password"
              placeholder="Current password"
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  currentPassword: e.target.value,
                })
              }
              className="border p-2 rounded w-full"
              required
            />
            <input
              type="password"
              placeholder="New password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  newPassword: e.target.value,
                })
              }
              className="border p-2 rounded w-full"
              required
            />
            <input
              type="password"
              placeholder="Confirm new password"
              value={passwordData.confirmPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  confirmPassword: e.target.value,
                })
              }
              className="border p-2 rounded w-full"
              required
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Update Password
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPasswordForm(false);
                  setPasswordData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                  });
                  setPasswordError("");
                }}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Profile;
