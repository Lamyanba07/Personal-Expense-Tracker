const categoryStyles = {
  Food:       { badge: "bg-orange-100 text-orange-600",  dot: "bg-orange-400" },
  Travel:     { badge: "bg-blue-100 text-blue-600",      dot: "bg-blue-400" },
  Marketing:  { badge: "bg-purple-100 text-purple-600",  dot: "bg-purple-400" },
  Utilities:  { badge: "bg-yellow-100 text-yellow-700",  dot: "bg-yellow-400" },
  Other:      { badge: "bg-slate-100 text-slate-600",    dot: "bg-slate-400" },
}

function ExpenseList({ expenses, onDeleteExpense }) {

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 h-full flex flex-col">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-5 bg-emerald-500 rounded-full"></div>
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">All Expenses</h2>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
          
          <p className="text-sm font-medium text-slate-400">No expenses yet</p>
          <p className="text-xs text-slate-300 mt-1">Add your first expense using the form</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-emerald-500 rounded-full"></div>
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">All Expenses</h2>
        </div>
        <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
          {expenses.length} {expenses.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${categoryStyles[expense.category]?.dot}`} />
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-lg flex-shrink-0 ${categoryStyles[expense.category]?.badge}`}
              >
                {expense.category}
              </span>
              <span className="text-sm font-medium text-slate-700 truncate">
                {expense.name}
              </span>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0 ml-3">
              <span className="text-sm font-bold text-slate-800">
                ₹{expense.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
              <button
                onClick={() => onDeleteExpense(expense.id)}
                className="text-xs font-medium text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExpenseList