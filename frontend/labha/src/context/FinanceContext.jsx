import { createContext, useContext, useState } from "react";

const FinanceContext = createContext(null);

const initialTransactions = [
  { id: 1, title: "Swiggy Instamart", category: "Food", account: "HDFC UPI Lite", date: "11 Dec 2026", amount: 1480, type: "Expense" },
  { id: 2, title: "Monthly Salary", category: "Salary", account: "ICICI Salary", date: "10 Dec 2026", amount: 85000, type: "Income" },
  { id: 3, title: "Metro Card Recharge", category: "Transportation", account: "HDFC UPI Lite", date: "09 Dec 2026", amount: 500, type: "Expense" },
  { id: 4, title: "Electricity Bill", category: "Bills", account: "HDFC Savings", date: "08 Dec 2026", amount: 2140, type: "Expense" },
  { id: 5, title: "Freelance Project", category: "Salary & Freelance", account: "HDFC Savings", date: "06 Dec 2026", amount: 12500, type: "Income" },
  { id: 6, title: "Grocery Store", category: "Food", account: "Physical Cash", date: "05 Dec 2026", amount: 1860, type: "Expense" },
];

const initialAccounts = [
  { id: 1, name: "HDFC Savings", type: "Bank account", balance: 125000, icon: "bank" },
  { id: 2, name: "ICICI Salary", type: "Bank account", balance: 85900, icon: "bank" },
  { id: 3, name: "HDFC UPI Lite", type: "UPI wallet", balance: 12400, icon: "wallet" },
  { id: 4, name: "Paytm Wallet", type: "Digital wallet", balance: 13980, icon: "wallet" },
  { id: 5, name: "Physical Cash", type: "Cash", balance: 8400, icon: "cash" },
];

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [accounts, setAccounts] = useState(initialAccounts);
  const [budgets, setBudgets] = useState([
    { name: "Food", spent: 15460, limit: 20000, color: "#1E3A8A" },
    { name: "Shopping", spent: 9800, limit: 12000, color: "#D97706" },
    { name: "Bills", spent: 8200, limit: 10000, color: "#BE185D" },
    { name: "Transportation", spent: 4860, limit: 8000, color: "#0284C7" },
    { name: "Personal Care", spent: 3000, limit: 5000, color: "#64748B" },
  ]);

  function addTransaction(transaction) {
    setTransactions((items) => [{ ...transaction, id: Date.now(), date: "Today" }, ...items]);
  }

  return (
    <FinanceContext.Provider value={{ transactions, setTransactions, accounts, setAccounts, budgets, setBudgets, addTransaction }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  return useContext(FinanceContext);
}