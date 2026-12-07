
import { useEffect, useMemo, useState } from "react";
import ExpenseList from "./components/ExpenseList";

const App = () => {

  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses")) || [];
  });

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [month, setMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  // Save expenses in localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add expense
  const handleClick = (e) => {
    e.preventDefault();

    if (!name || !amount || !date) {
      alert("Please fill all fields");
      return;
    }

    const obj = {
      id: Date.now(),
      name,
      amount: Number(amount),
      date
    };

    setExpenses((prev) => [...prev, obj]);

    setName("");
    setAmount("");
    setDate("");
  };

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses((prev) =>
      prev.filter((e) => e.id !== id)
    );
  };

  // Filter expenses based on selected month
  const filteredData = useMemo(() => {
    return expenses.filter((e) =>
      e.date.startsWith(month)
    );
  }, [expenses, month]);

  // Calculate expense count
  const expenseCount = useMemo(() => {
    return filteredData.length;
  }, [filteredData]);

  // Calculate total amount
  const totalAmount = useMemo(() => {
    return filteredData.reduce(
      (total, e) => total + e.amount,
      0
    );
  }, [filteredData]);

  return (
    <>
      <h1>Expense Tracker</h1>

      <form onSubmit={handleClick}>
        <input
          type="text"
          placeholder="Expense Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button type="submit">Add Expense</button>
      </form>

      <h2>Monthly Summary</h2>

      <input
        type="month"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      />

      <h3>Expense Count: {expenseCount}</h3>
      <h3>Total Amount: ₹{totalAmount}</h3>

      <h2>Expense List</h2>

      {filteredData.length > 0 ? (
        filteredData.map((e) => (
          <ExpenseList
            key={e.id}
            datas={e}
            deleteExpense={deleteExpense}
          />
        ))
      ) : (
        <h3>No expenses found</h3>
      )}
    </>
  );
};

export default App;
