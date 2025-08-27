// import { useState, useEffect } from 'react';
// import API from '../services/api';

// function Dashboard() {
//   const [account, setAccount] = useState(null);

//   useEffect(() => {
//     API.get('/accounts').then(res => setAccount(res.data));
//   }, []);

//   if (!account) return <div>Loading...</div>;

//   return (
//     <div className="bg-white p-6 rounded-lg shadow">
//       <h2 className="text-xl font-bold mb-4">Account Dashboard</h2>
//       <p><strong>Name:</strong> {account.name}</p>
//       <p><strong>Email:</strong> {account.email}</p>
//       <p><strong>Account Number:</strong> {account.accountNumber}</p>
//       <p><strong>Type:</strong> {account.accountType}</p>
//       <p className="text-2xl mt-4">
//         Balance: <strong>${account.balance.toFixed(2)}</strong>
//       </p>
//     </div>
//   );
// }

// export default Dashboard;

// frontend/src/components/Dashboard.jsx
import { useState, useEffect } from 'react';
import API from '../services/api';

function Dashboard() {
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    Promise.all([
      API.get('/accounts'),
      API.get('/transactions/history?page=1&limit=5'),
    ])
      .then(([accountRes, transactionsRes ]) => {
        setAccount(accountRes.data);
        setTransactions(transactionsRes.data.transactions);
      })
      .catch(err => console.error('Failed to load dashboard:', err));
  }, []);

  if (!account) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Account Summary Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-sm text-gray-600 mb-1">Name</p>
                <p className="font-medium text-gray-900">{account.name }</p>
              </div>
              <div>
                <p className=" text-sm text-gray-600 mb-1">Email</p>
                <p className="font-medium text-gray-900">{ account.email }</p>
              </div>
              <div>
                <p className=" text-sm text-gray-600 mb-1">Account Number</p>
                <p className=" font-medium text-gray-900">{ account.accountNumber }</p>
              </div>
              <div>
                <p className=" text-sm text-gray-600 mb-1">Type</p>
                <p className=" font-medium text-gray-900">{ account.accountType }</p>
              </div>
            </div>

            {/* Balance */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <span className="text-lg font-semibold text-gray-700">Balance:</span>
              <span className="text-3xl font-bold text-green-600">${ account.balance.toFixed(2) }</span>
            </div>
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className=" text-lg font-semibold text-gray-900">Recent Transactions</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full caption-bottom text-sm">
              < thead className="[&_tr]:border-b">
                < tr className="border-b transition-colors hover:bg-muted/50">
                  < th className="px-4 py-3 text-left align-middle font-medium text-muted-foreground">Type</th>
                  < th className=" px-4 py-3 text-left align-middle font-medium text-muted- foreground">Amount</th>
                  < th className=" px-4 py-3 text-left align-middle font-medium text-muted- foreground">Description</th>
                  < th className=" px-4 py-3 text-left align-middle font-medium text-muted- foreground">Date</th>
                </ tr>
              </ thead>
              < tbody className="[ &_tr:last-child]:border-0">
                { transactions.length === 0 ? (
                  < tr>
                    < td colSpan="4" className=" h-16 text-center text-gray-500">
                      No recent transactions
                    </td>
                  </ tr>
                ) : (
                  transactions.map((t) => (
                    < tr key={ t.id } className="border-b transition-colors hover:bg-muted/50">
                      < td className=" p-4 align-middle">
                        < span
                          className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                            t.type === 'debit'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          { t.type === 'debit' ? 'Debit' : 'Credit' }
                        </ span>
                      </ td>
                      < td
                        className={` p-4 align-middle font-medium ${
                          t.type === 'debit' ? 'text-red-600' : ' text-green-600' 
                        }`}
                      >
                        { t.type === 'debit' ? '-' : '+' }${ t.amount.toFixed(2) }
                      </ td>
                      < td className=" p-4 align-middle">{ t.description || '—' }</td>
                      < td className=" p-4 align-middle text-gray-600 text-sm">
                        { new Date(t.date).toLocaleString() }
                      </ td>
                    </ tr>
                  ))
                )}
              </ tbody>
            </ table>
          </ div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;