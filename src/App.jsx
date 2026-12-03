import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import Filters from "./components/Filters";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("transactions");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [month, setMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Add transaction
  const addTransaction = (transaction) => {
    setTransactions((prev) => [...prev, transaction]);
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Filter transactions by month, category and search
  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const matchesMonth = item.date.startsWith(month);

      const matchesCategory =
        category === "All" || item.category === category;

      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return (
        matchesMonth &&
        matchesCategory &&
        matchesSearch
      );
    });
  }, [transactions, month, category, search]);

  // Calculate monthly summary
  const income = filteredTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = filteredTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expense;

  // Export CSV
  const exportCSV = () => {
    if (filteredTransactions.length === 0) {
      alert("No transactions to export!");
      return;
    }

    const headers = [
      "Title",
      "Amount",
      "Type",
      "Category",
      "Date"
    ];

    const rows = filteredTransactions.map((item) => [
      item.title,
      item.amount,
      item.type,
      item.category,
      item.date
    ]);

    const csvContent = [
      headers,
      ...rows
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-tracker.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <Summary
          income={income}
          expense={expense}
          balance={balance}
        />

        <ExpenseForm addTransaction={addTransaction} />

        <Filters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          month={month}
          setMonth={setMonth}
          exportCSV={exportCSV}
        />

        <TransactionList
          transactions={filteredTransactions}
          deleteTransaction={deleteTransaction}
        />

        <Charts transactions={filteredTransactions} />
      </main>

      <footer className="footer">
        <p>© 2026 Expense Tracker | Built with React</p>
      </footer>
    </div>
  );
}

export default App;