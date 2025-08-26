import { useState, useEffect } from 'react';
import API from '../services/api';

function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, [page, search]);

  const fetchTransactions = () => {
    API.get(`/transactions/history?page=${page}&limit=5&search=${search}`)
      .then(res => {
        setTransactions(res.data.transactions);
        setTotalPages(res.data.totalPages);
      });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-6">
      <h2 className="text-xl font-bold mb-4">Transaction History</h2>
      <input
        type="text"
        placeholder="Search by date, amount, or description..."
        value={search}
        onChange={(e) => { setPage(1); setSearch(e.target.value); }}
        className="border p-2 rounded w-full mb-4"
      />
      <ul className="space-y-2">
        {transactions.map(t => (
          <li key={t.id} className={`p-3 border rounded ${t.type === 'debit' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
            <strong>{t.type === 'debit' ? '-' : '+'}${t.amount.toFixed(2)}</strong>
            <p className="text-sm">{t.description} - {new Date(t.date).toLocaleString()}</p>
          </li>
        ))}
      </ul>
      <div className="flex justify-between mt-4">
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page <= 1} className="px-4 py-2 bg-gray-200 rounded">Previous</button>
        <span>Page {page} of {totalPages}</span>
        <button onClick={() => setPage(p => p + 1)} disabled={page >= totalPages} className="px-4 py-2 bg-gray-200 rounded">Next</button>
      </div>
    </div>
  );
}

export default TransactionHistory;