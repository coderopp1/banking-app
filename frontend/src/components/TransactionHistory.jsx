// // frontend/src/components/TransactionHistory.jsx
// import { useState, useEffect } from 'react';
// import API from '../services/api';
// import * as XLSX from 'xlsx'; // ✅ Import SheetJS

// function TransactionHistory() {
//   const [transactions, setTransactions] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [search, setSearch] = useState('');

//   useEffect(() => {
//     fetchTransactions();
//   }, [page, search]);

//   const fetchTransactions = () => {
//     API.get(`/transactions/history?page=${page}&limit=5&search=${search}`)
//       .then(res => {
//         setTransactions(res.data.transactions);
//         setTotalPages(res.data.totalPages);
//       })
//       .catch(err => {
//         console.error('Failed to fetch transactions:', err);
//       });
//   };

//   // ✅ Export to Excel
//   const exportToExcel = () => {
//     if (transactions.length === 0) {
//       alert('No transactions to export');
//       return;
//     }

//     // Prepare data
//     const exportData = transactions.map(t => ({
//       'Type': t.type === 'debit' ? 'Debit' : 'Credit',
//       'Amount': t.amount,
//       'Description': t.description,
//       'Date': new Date(t.date).toLocaleString(),
//     }));

//     // Create worksheet
//     const worksheet = XLSX.utils.json_to_sheet(exportData);

//     // Optional: Style headers
//     XLSX.utils.sheet_add_aoa(worksheet, [['Type', 'Amount', 'Description', 'Date']], [0]);

//     // Create workbook
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');

//     // Generate Excel file and trigger download
//     XLSX.writeFile(workbook, `Transactions_Page_${page}.xlsx`);
//   };

//   return (
//     <div className="bg-white p-6 rounded-lg shadow mt-6">
//       <h2 className="text-xl font-bold mb-4">Transaction History</h2>

//       {/* Search & Export Row */}
//       <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
//         <input
//           type="text"
//           placeholder="Search by date, amount, or description..."
//           value={search}
//           onChange={(e) => {
//             setPage(1);
//             setSearch(e.target.value);
//           }}
//           className="border p-2 rounded w-full md:w-64"
//         />

//         {/* Export Button */}
//         <button
//           onClick={exportToExcel}
//           className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-medium transition"
//         >
//           📥 Export to Excel
//         </button>
//       </div>

//       {/* Transactions List */}
//       <ul className="space-y-2">
//         {transactions.map(t => (
//           <li
//             key={t.id}
//             className={`p-3 border rounded flex justify-between ${
//               t.type === 'debit' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
//             }`}
//           >
//             <div>
//               <strong>{t.type === 'debit' ? '-' : '+'}${t.amount.toFixed(2)}</strong>
//               <p className="text-sm">{t.description} - {new Date(t.date).toLocaleString()}</p>
//             </div>
//           </li>
//         ))}
//       </ul>

//       {/* Pagination */}
//       <div className="flex flex-col sm:flex-row justify-between mt-4 gap-2">
//         <button
//           onClick={() => setPage(p => Math.max(1, p - 1))}
//           disabled={page <= 1}
//           className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Previous
//         </button>
//         <span className="self-center">Page {page} of {totalPages}</span>
//         <button
//           onClick={() => setPage(p => p + 1)}
//           disabled={page >= totalPages}
//           className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }

// export default TransactionHistory;

import { useState, useEffect } from "react";
import API from "../services/api";
import * as XLSX from "xlsx";

function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [quickFilter, setQuickFilter] = useState("");

  useEffect(() => {
    if (quickFilter) {
      const today = new Date();
      let start = new Date();

      switch (quickFilter) {
        case "lastMonth":
          start.setMonth(today.getMonth() - 1);
          break;
        case "last3Months":
          start.setMonth(today.getMonth() - 3);
          break;
        default:
          break;
      }

      setFromDate(start.toISOString().split("T")[0]);
      setToDate(today.toISOString().split("T")[0]);
    } else {
      setFromDate("");
      setToDate("");
    }
  }, [quickFilter]);

 
  useEffect(() => {
    fetchTransactions();
  }, [page, search, fromDate, toDate]);

  const fetchTransactions = () => {
    let url = `/transactions/history?page=${page}&limit=5`;

    if (search) url += `&search=${search}`;
    if (fromDate) url += `&from=${fromDate}`;
    if (toDate) url += `&to=${toDate}`;

    API.get(url)
      .then((res) => {
        setTransactions(res.data.transactions);
        setTotalPages(res.data.totalPages);
      })
      .catch((err) => {
        console.error("Failed to fetch transactions:", err);
      });
  };

  const exportToExcel = () => {
    if (transactions.length === 0) {
      alert("No transactions to export");
      return;
    }

    const exportData = transactions.map((t) => ({
      Type: t.type === "debit" ? "Debit" : "Credit",
      Amount: t.amount,
      Description: t.description,
      Date: new Date(t.date).toLocaleString(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.sheet_add_aoa(
      worksheet,
      [["Type", "Amount", "Description", "Date"]],
      [0]
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

    const filename = `Transactions_${
      fromDate ? `${fromDate}_to_${toDate}` : "All"
    }.xlsx`;
    XLSX.writeFile(workbook, filename);
  };

  // ✅ Print as PDF
  const printToPDF = () => {
    if (transactions.length === 0) return alert("No transactions to print");

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Transaction History</title>
          <script>
            function waitForRender() {
              if (document.readyState === 'complete') {
                window.print();
                window.onafterprint = () => window.close();
              } else setTimeout(waitForRender, 100);
            }
          </script>
          <style>
            body { font-family: system-ui, sans-serif; padding: 20px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { padding: 10px; text-align: left; border-bottom: 1px solid #d1d5db; }
            th { background: #f1f5f9; font-weight: 600; }
            .debit { color: #dc2626; }
            .credit { color: #059669; }
            @media print {
              @page { margin: 1cm; }
              body { -webkit-print-color-adjust: exact; }
            }
          </style>
        </head>
        <body onload="waitForRender()">
          <h2>Transaction History</h2>
          <p><strong>Filter:</strong> ${
            fromDate && toDate
              ? `From ${fromDate} to ${toDate}`
              : search
              ? `Search: "${search}"`
              : "All transactions"
          }</p>
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              ${transactions
                .map(
                  (t) => `
                <tr>
                  <td class="${t.type === "debit" ? "debit" : "credit"}">
                    ${t.type === "debit" ? "Debit" : "Credit"}
                  </td>
                  <td class="${t.type === "debit" ? "debit" : "credit"}">
                    ${t.type === "debit" ? "-" : "+"}$${t.amount.toFixed(2)}
                  </td>
                  <td>${t.description}</td>
                  <td>${new Date(t.date).toLocaleString()}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-6">
      <h2 className="text-xl font-bold mb-4">Transaction History</h2>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          className="border p-2 rounded-lg w-full focus:ring-2 focus:ring-blue-100 focus:outline-none"
        />
        <input
          type="date"
          value={fromDate}
          onChange={(e) => {
            setPage(1);
            setQuickFilter("");
            setFromDate(e.target.value);
          }}
          className="border p-2 rounded-lg w-full"
        />
        <input
          type="date"
          value={toDate}
          onChange={(e) => {
            setPage(1);
            setQuickFilter("");
            setToDate(e.target.value);
          }}
          className="border p-2 rounded-lg w-full"
        />
        <select
          value={quickFilter}
          onChange={(e) => {
            setPage(1);
            setQuickFilter(e.target.value);
          }}
          className="border p-2 rounded-lg w-full"
        >
          <option value="">Custom Range</option>
          <option value="lastMonth">Last Month</option>
          <option value="last3Months">Last 3 Months</option>
        </select>
      </div>

      {/* Export Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={exportToExcel}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition"
        >
          📥 Export to Excel
        </button>
        <button
          onClick={printToPDF}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition"
        >
          🖨️ Print as PDF
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Type
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Amount
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Description
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="4" className="h-24 text-center text-gray-500">
                  No transactions found
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr
                  key={t.id}
                  className="border-b transition-colors hover:bg-muted/50"
                >
                  <td className="p-4 align-middle">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        t.type === "debit"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {t.type === "debit" ? "Debit" : "Credit"}
                    </span>
                  </td>
                  <td
                    className={`p-4 align-middle font-medium ${
                      t.type === "debit" ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {t.type === "debit" ? "-" : "+"}${t.amount.toFixed(2)}
                  </td>
                  <td className="p-4 align-middle">{t.description}</td>
                  <td className="p-4 align-middle text-gray-600 text-sm">
                    {new Date(t.date).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <span className="text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page >= totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default TransactionHistory;
