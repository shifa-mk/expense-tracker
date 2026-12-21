import { useEffect, useState } from 'react'
import api from '../api/api.js'
import './Dashboard.css'

const getCurrentMonth = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

const formatAmount = (amount) =>
  new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0)

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback

function Dashboard() {
  const [month, setMonth] = useState(getCurrentMonth)
  const [summary, setSummary] = useState(null)
  const [budgetInput, setBudgetInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [budgetError, setBudgetError] = useState('')
  const [budgetMessage, setBudgetMessage] = useState('')
  const [savingBudget, setSavingBudget] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true

    const fetchSummary = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await api.get('/expense/summary', { params: { month } })
        if (active) {
          setSummary(response.data)
          setBudgetInput(String(response.data.budget ?? 0))
        }
      } catch (requestError) {
        if (active) {
          setError(getErrorMessage(requestError, 'Unable to load the monthly summary. Please try again.'))
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchSummary()
    return () => {
      active = false
    }
  }, [month, refreshKey])

  const handleBudgetSubmit = async (event) => {
    event.preventDefault()
    setBudgetError('')
    setBudgetMessage('')

    const monthlyBudget = Number(budgetInput)
    if (!Number.isFinite(monthlyBudget) || monthlyBudget < 0) {
      setBudgetError('Enter a valid budget of zero or more.')
      return
    }

    setSavingBudget(true)
    try {
      const response = await api.put('/user/budget', { monthlyBudget })
      if (response.data.user?.monthlyBudget !== undefined) {
        setBudgetInput(String(response.data.user.monthlyBudget))
      }
      setBudgetMessage(response.data.message || 'Budget updated.')
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setBudgetError(getErrorMessage(requestError, 'Unable to update the budget. Please try again.'))
    } finally {
      setSavingBudget(false)
    }
  }

  const categories = summary?.byCategory || []
  const total = Number(summary?.total) || 0

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Monthly spending overview</p>
        </div>
        <label>
          Month
          <input
            type="month"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
            required
          />
        </label>
      </header>

      {error && <p className="auth-error" role="alert">{error}</p>}
      {loading && <p role="status">Loading summary…</p>}

      {!loading && !error && summary && (
        <>
          <section className="dashboard-summary" aria-label="Monthly totals">
            <article className="dashboard-card">
              <h2>Total spending</h2>
              <p>{formatAmount(summary.total)}</p>
            </article>
            <article className="dashboard-card">
              <h2>Monthly budget</h2>
              <p>{formatAmount(summary.budget)}</p>
            </article>
          </section>

          {summary.overBudget && (
            <p className="dashboard-warning" role="status">
              You are over your budget for this month.
            </p>
          )}

          <section className="dashboard-categories">
            <h2>Spending by category</h2>
            {categories.length === 0 ? (
              <p>No spending recorded for this month.</p>
            ) : (
              <ul>
                {categories.map((category) => {
                  const amount = Number(category.total) || 0
                  const percentage = total > 0 ? Math.min((amount / total) * 100, 100) : 0
                  return (
                    <li key={category.category}>
                      <div className="dashboard-category-label">
                        <span>{category.category}</span>
                        <span>{formatAmount(amount)}</span>
                      </div>
                      <div
                        className="dashboard-bar-track"
                        role="img"
                        aria-label={`${category.category}: ${formatAmount(amount)}`}
                      >
                        <div className="dashboard-bar" style={{ width: `${percentage}%` }} />
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </>
      )}

      <form className="dashboard-budget-form" onSubmit={handleBudgetSubmit}>
        <h2>Set monthly budget</h2>
        <label>
          Budget amount
          <input
            type="number"
            min="0"
            step="0.01"
            value={budgetInput}
            onChange={(event) => setBudgetInput(event.target.value)}
            required
          />
        </label>
        {budgetError && <p className="auth-error" role="alert">{budgetError}</p>}
        {budgetMessage && <p className="auth-success" role="status">{budgetMessage}</p>}
        <button type="submit" disabled={savingBudget}>
          {savingBudget ? 'Saving…' : 'Save budget'}
        </button>
      </form>
    </main>
  )
}

export default Dashboard
