import React, { useState } from 'react'
import { X, DollarSign } from 'lucide-react'

export function TransactionModal({ goals, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    amount: '',
    goalId: '',
    entryType: 'deposit',
    date: new Date().toISOString().split('T')[0]
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.amount || parseFloat(formData.amount) <= 0) return

    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount),
      goalId: formData.goalId || null
    })

    onClose()
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-dark-surface rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl font-semibold">Log Savings</h2>
          <button
            onClick={onClose}
            className="p-2 text-dark-muted hover:text-dark-text transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Amount */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Amount
            </label>
            <div className="relative">
              <DollarSign size={20} className="absolute left-3 top-3 text-dark-muted" />
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', e.target.value)}
                className="input-field pl-10"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {/* Goal Selection */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Goal (Optional)
            </label>
            <select
              value={formData.goalId}
              onChange={(e) => handleInputChange('goalId', e.target.value)}
              className="input-field"
            >
              <option value="">General Savings</option>
              {goals.map(goal => (
                <option key={goal.goalId} value={goal.goalId}>
                  {goal.name} (${goal.currentAmount} / ${goal.targetAmount})
                </option>
              ))}
            </select>
          </div>

          {/* Entry Type */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleInputChange('entryType', 'deposit')}
                className={`p-3 rounded-lg border transition-colors ${
                  formData.entryType === 'deposit'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-gray-700 text-dark-muted hover:text-dark-text'
                }`}
              >
                💰 Deposit
              </button>
              <button
                type="button"
                onClick={() => handleInputChange('entryType', 'withdrawal')}
                className={`p-3 rounded-lg border transition-colors ${
                  formData.entryType === 'withdrawal'
                    ? 'border-red-500 bg-red-500/10 text-red-400'
                    : 'border-gray-700 text-dark-muted hover:text-dark-text'
                }`}
              >
                📤 Expense
              </button>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              className="input-field"
              required
            />
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
              disabled={!formData.amount || parseFloat(formData.amount) <= 0}
            >
              Save Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}