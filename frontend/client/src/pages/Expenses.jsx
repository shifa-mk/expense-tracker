import { useEffect, useState } from 'react'
import api from '../api/api.js'
import ExpenseForm from '../components/ExpenseForm.jsx'
import './Expenses.css'

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other']

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback

function Expenses() {
  const [expenses, setExpenses] = useState([])
  const [category, setCategory] = useState('')
  const [month, setMonth] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [editingId, setEditingId] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [deletingId, setDeletingId] = useState('')

  useEffect(() => {
    let active = true
    const params = {}
    if (category) params.category = category
    if (month) params.month = month

    const fetchExpenses = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await api.get('/expense', { params })
        if (active) setExpenses(response.data.expenses)
      } catch (requestError) {
        if (active) {
          setError(getErrorMessage(requestError, 'Unable to load expenses. Please try again.'))
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchExpenses()
    return () => {
      active = false
    }
  }, [category, month, refreshKey])

  const startEditing = (expense) => {
    setActionError('')
    setIsAdding(false)
    setEditingId(expense._id)
  }

  const handleSaved = () => {
    setEditingId('')
    setIsAdding(false)
    setRefreshKey((current) => current + 1)
  }

  const deleteExpense = async (id) => {
    setActionError('')
    setDeletingId(id)
    try {
      await api.delete(`/expense/${id}`)
      setExpenses((currentExpenses) => currentExpenses.filter((expense) => expense._id !== id))
    } catch (requestError) {
      setActionError(getErrorMessage(requestError, 'Unable to delete this expense. Please try again.'))
    } finally {
      setDeletingId('')
    }
  }

  return (
    <main className="expenses-page">
      <h1>Expenses</h1>

      <button
        type="button"
        onClick={() => {
          setEditingId('')
          setIsAdding((current) => !current)
        }}
      >
        {isAdding ? 'Cancel adding' : 'Add expense'}
      </button>
      {isAdding && (
        <ExpenseForm
          onSaved={handleSaved}
          onCancel={() => setIsAdding(false)}
        />
      )}

      <div className="expense-filters">
        <label>
          Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Month
          <input
            type="month"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
          />
        </label>
      </div>

      {error && <p className="auth-error" role="alert">{error}</p>}
      {actionError && <p className="auth-error" role="alert">{actionError}</p>}
      {loading && <p role="status">Loading expenses…</p>}
      {!loading && !error && expenses.length === 0 && <p>No expenses found.</p>}

      {!loading && !error && expenses.length > 0 && (
        <div className="expense-table-wrapper">
          <table className="expense-table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Category</th>
                <th scope="col">Amount</th>
                <th scope="col">Note</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense._id}>
                  {editingId === expense._id ? (
                    <td colSpan="5">
                      <ExpenseForm
                        expense={expense}
                        onSaved={handleSaved}
                        onCancel={() => setEditingId('')}
                      />
                    </td>
                  ) : (
                    <>
                      <td>{new Date(expense.date).toLocaleDateString()}</td>
                      <td>{expense.category}</td>
                      <td>{expense.amount}</td>
                      <td>{expense.note || '—'}</td>
                      <td className="expense-actions">
                        <button type="button" onClick={() => startEditing(expense)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteExpense(expense._id)}
                          disabled={deletingId === expense._id}
                        >
                          {deletingId === expense._id ? 'Deleting…' : 'Delete'}
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default Expenses
