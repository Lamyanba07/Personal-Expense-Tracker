import { useState } from "react"
import ExpenseForm from "./components/ExpenseForm"
import ExpenseList from "./components/ExpenseList"
import SummaryPanel from "./components/SummaryPanel"
import CurrencyConverter from "./components/CurrencyConverter"

function App() {
  const [expenses, setExpenses] = useState([])

  function handleAddExpense(newExpense) {
    setExpenses([...expenses, newExpense])
  }

  function handleDeleteExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10 shadow-sm">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="border-2 border-emerald-500 rounded-2xl px-5 py-2">
                    <h1 className="text-base font-bold text-slate-800 leading-tight">Personal Expense Tracker</h1>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full">
                    <span className="text-sm font-semibold text-emerald-600">
                    {expenses.length} {expenses.length === 1 ? "expense" : "expenses"}
                    </span>
                </div>
            </div>
        </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left Column */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            <ExpenseForm onAddExpense={handleAddExpense} />
            <SummaryPanel expenses={expenses} />
            <CurrencyConverter totalInINR={total} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2">
            <ExpenseList
              expenses={expenses}
              onDeleteExpense={handleDeleteExpense}
            />
          </div>

        </div>
      </main>

    </div>
  )
}

export default App