import { useState, useEffect } from 'react';
import API from '../services/api';

function Dashboard() {
  const [account, setAccount] = useState(null);

  useEffect(() => {
    API.get('/accounts').then(res => setAccount(res.data));
  }, []);

  if (!account) return <div>Loading...</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Account Dashboard</h2>
      <p><strong>Name:</strong> {account.name}</p>
      <p><strong>Email:</strong> {account.email}</p>
      <p><strong>Account Number:</strong> {account.accountNumber}</p>
      <p><strong>Type:</strong> {account.accountType}</p>
      <p className="text-2xl mt-4">
        Balance: <strong>${account.balance.toFixed(2)}</strong>
      </p>
    </div>
  );
}

export default Dashboard;