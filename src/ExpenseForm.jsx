import React, { useRef, useState } from 'react'

const ExpenseForm = ({ onAddExpenses }) => {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('')
    const titleRef = useRef();
    const handleSubmit = (e) => {
        e.preventDefault();

        // validating that user enter something not empty.
        if (!title || !amount) return alert("Please fill all feilds")

        // Creating New Expenses in form of array of object and pass it to the parent 
        const newExpense = {
            id: Date.now(),
            title,
            amount: parseFloat(amount)
        }
        onAddExpenses(newExpense)
        setAmount("")
        setTitle("")
        // When the user added there expenses the the cursor again start pointing to the title field
        titleRef.current.focus();
    }
    return (
        <form class="expense-form" onSubmit={handleSubmit}>
            <input placeholder="Expense Title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} ref={titleRef} />
            <input placeholder="Amount ₹" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <button type="submit">Add Expense</button>
        </form>
    )
}

export default ExpenseForm