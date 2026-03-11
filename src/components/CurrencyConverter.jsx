import { useState, useEffect } from "react"

const supportedCurrencies = ["USD", "EUR", "GBP", "JPY", "CAD", "SGD", "AUD"]

function CurrencyConverter({ totalInINR }) {
  const [selectedCurrency, setSelectedCurrency] = useState("USD")
  const [exchangeRate, setExchangeRate] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    setLoading(true)
    setError("")

    fetch(`https://api.frankfurter.app/latest?from=INR&to=${selectedCurrency}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch")
        return res.json()
      })
      .then((data) => {
        setExchangeRate(data.rates[selectedCurrency])
        setLoading(false)
      })
      .catch(() => {
        setError("Could not load exchange rate. Please try again.")
        setLoading(false)
      })
  }, [selectedCurrency])

  const convertedTotal = exchangeRate ? totalInINR * exchangeRate : null

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-1 h-5 bg-emerald-500 rounded-full"></div>
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Currency Converter</h2>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
          Convert total to
        </label>
        <select
          value={selectedCurrency}
          onChange={(e) => setSelectedCurrency(e.target.value)}
          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white transition"
        >
          {supportedCurrencies.map((cur) => (
            <option key={cur} value={cur}>{cur}</option>
          ))}
        </select>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center min-h-[80px] flex flex-col justify-center">
        {loading && (
          <div className="flex items-center justify-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        )}

        {error && !loading && (
          <p className="text-xs font-medium text-red-400">{error}</p>
        )}

        {!loading && !error && totalInINR === 0 && (
          <p className="text-xs text-slate-300 font-medium">Add expenses to see conversion</p>
        )}

        {!loading && !error && convertedTotal !== null && totalInINR > 0 && (
          <>
            <p className="text-xs text-slate-400 mb-1">
              ₹{totalInINR.toLocaleString("en-IN")} INR =
            </p>
            <p className="text-2xl font-bold text-slate-800">
              {convertedTotal.toFixed(2)}{" "}
              <span className="text-emerald-500">{selectedCurrency}</span>
            </p>
            <p className="text-xs text-slate-300 mt-1">
              1 INR = {exchangeRate} {selectedCurrency}
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default CurrencyConverter