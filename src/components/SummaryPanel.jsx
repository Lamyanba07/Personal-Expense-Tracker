const categories = ["Food", "Travel", "Marketing", "Utilities", "Other"]

const categoryStyles = {
  Food:       { dot: "bg-orange-400", bar: "bg-orange-400" },
  Travel:     { dot: "bg-blue-400",   bar: "bg-blue-400" },
  Marketing:  { dot: "bg-purple-400", bar: "bg-purple-400" },
  Utilities:  { dot: "bg-yellow-400", bar: "bg-yellow-400" },
  Other:      { dot: "bg-slate-400",  bar: "bg-slate-400" },
}

function SummaryPanel({ expenses }) {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  const breakdown = categories.map((cat) => {
    const catTotal = expenses
      .filter((exp) => exp.category === cat)
      .reduce((sum, exp) => sum + exp.amount, 0)
    return { category: cat, total: catTotal }
  }).filter((item) => item.total > 0)

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-1 h-5 bg-emerald-500 rounded-full"></div>
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Summary</h2>
      </div>

      {/* Total */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-4 mb-5 text-white">
        <p className="text-xs font-semibold opacity-80 mb-1 uppercase tracking-wide">Total Spent</p>
        <p className="text-2xl font-bold">
          ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
        </p>
        <p className="text-xs opacity-60 mt-1">{expenses.length} transactions</p>
      </div>

      {/* Category Breakdown */}
      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">By Category</p>

      {breakdown.length === 0 ? (
        <p className="text-xs text-slate-300 text-center py-4">No data yet</p>
      ) : (
        <div className="flex flex-col gap-3">
          {breakdown.map((item) => {
            const percentage = total > 0 ? (item.total / total) * 100 : 0
            return (
              <div key={item.category}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${categoryStyles[item.category]?.dot}`} />
                    <span className="text-xs font-medium text-slate-600">{item.category}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-700">
                    ₹{item.total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-500 ${categoryStyles[item.category]?.bar}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default SummaryPanel