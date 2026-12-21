import { useState } from 'react'
import api from '../api/api.js'

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other']

const getInitialForm = (expense) => ({
  amount: expense ? String(expense.amount) : '',
  category: expense?.category || '',
  date: expense ? new Date(expense.date).toISOString().slice(0, 10) : '',
  note: expense?.note || '',
})

function ExpenseForm({ expense, onSaved, onCancel }) {
  const [form, setForm] = useState(() => getInitialForm(expense))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(expense)

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const amount = Number(form.amount)
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Enter an amount greater than zero.')
      return
    }
    if (!categories.includes(form.category)) {
      setError('Choose a valid category.')
      return
    }
    if (!form.date || Number.isNaN(new Date(form.date).getTime())) {
      setError('Enter a valid date.')
      return
    }
    if (form.note.length > 200) {
      setError('Note must be 200 characters or fewer.')
      return
    }

    setSaving(true)
    try {
      const payload = { ...form, amount }
      if (isEditing) {
        await api.put(`/expense/${expense._id}`, payload)
      } else {
        await api.post('/expense', payload)
      }
      await onSaved()
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Unable to save this expense.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? 'Edit expense' : 'Add expense'}</h2>
      <label>
        Amount
        <input
          type="number"
          name="amount"
          min="0.01"
          step="0.01"
          value={form.amount}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Category
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="" disabled>Select a category</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </label>
      <label>
        Date
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Note
        <input
          type="text"
          name="note"
          maxLength="200"
          value={form.note}
          onChange={handleChange}
        />
      </label>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <div className="expense-form-actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : isEditing ? 'Save changes' : 'Add expense'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default ExpenseForm
