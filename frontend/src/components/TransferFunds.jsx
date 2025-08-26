import { useState } from 'react';
import API from '../services/api';

function TransferFunds() {
  const [formData, setFormData] = useState({ toAccount: '', amount: '', description: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/transactions/transfer', formData);
      setMessage('Transfer successful!');
      setFormData({ toAccount: '', amount: '', description: '' });
    } catch (err) {
      setMessage(err.response?.data?.error || 'Transfer failed');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-6">
      <h2 className="text-xl font-bold mb-4">Transfer Funds</h2>
      {message && <p className={`mb-4 ${message.includes('failed') ? 'text-red-500' : 'text-green-500'}`}>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Recipient Account Number"
          value={formData.toAccount}
          onChange={e => setFormData({ ...formData, toAccount: e.target.value })}
          className="border p-2 rounded w-full mb-2"
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={formData.amount}
          onChange={e => setFormData({ ...formData, amount: e.target.value })}
          className="border p-2 rounded w-full mb-2"
          required
          min="0.01"
          step="0.01"
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={formData.description}
          onChange={e => setFormData({ ...formData, description: e.target.value })}
          className="border p-2 rounded w-full mb-2"
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Transfer</button>
      </form>
    </div>
  );
}


export default TransferFunds;