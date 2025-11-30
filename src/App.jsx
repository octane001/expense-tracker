import { useState, useEffect } from "react"
import "./App.css"
import ExpenseForm from "./ExpenseForm"
import ExpenseList from "./ExpenseList"

const App = () => {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses')
    return saved ? JSON.parse(saved) : [];
  })

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  const onAddExpenses = (expenses) => {
    setExpenses((prev) => [...prev, expenses])
  }
  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id != id))
  }
  // Derived state 
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0)
  return (
    <div class="app-container">
      <h1>💰 Expense Tracker</h1>
      {/* Sending as a prop to its child */}
      <ExpenseForm onAddExpenses={onAddExpenses} />
      <h3 class="total">Total Expense: ₹{totalExpenses.toFixed(2)}</h3>
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </div>
  )
}

export default App