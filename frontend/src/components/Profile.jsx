import { useState, useEffect } from 'react';
import API from '../services/api';

function Profile() {
  const [user, setUser] = useState({ name: '', email: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    API.get('/accounts').then(res => setUser({ name: res.data.name, email: res.data.email }));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    API.put('/accounts/profile', user)
      .then(() => setMessage('Profile updated!'))
      .catch(() => setMessage('Update failed.'));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-6">
      <h2 className="text-xl font-bold mb-4">Profile Settings</h2>
      {message && <p className="text-green-500 mb-4">{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={user.name}
          onChange={e => setUser({ ...user, name: e.target.value })}
          className="border p-2 rounded w-full mb-2"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={e => setUser({ ...user, email: e.target.value })}
          className="border p-2 rounded w-full mb-2"
          required
        />
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">Save</button>
      </form>
    </div>
  );
}

export default Profile;