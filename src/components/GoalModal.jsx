import React, { useState, useEffect } from 'react'
import { X, Target } from 'lucide-react'

export function GoalModal({ goal, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    deadline: ''
  })

  useEffect(() => {
    if (goal) {
      setFormData({
        name: goal.name || '',
        targetAmount: goal.targetAmount?.toString() || '',
        deadline: goal.deadline ? goal.deadline.split('T')[0] : ''
      })
    }
  }, [goal])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.targetAmount || parseFloat(formData.targetAmount) <= 0) return

    onSubmit({
      name: formData.name.trim(),
      targetAmount: parseFloat(formData.targetAmount),
      deadline: formData.deadline || null
    })
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const isEditing = !!goal

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-dark-surface rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl font-semibold">
            {isEditing ? 'Edit Goal' : 'Create New Goal'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-dark-muted hover:text-dark-text transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Goal Name */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Goal Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="input-field"
              placeholder="e.g., New Laptop, Vacation Fund"
              required
            />
          </div>

          {/* Target Amount */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Target Amount
            </label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-dark-muted">$</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.targetAmount}
                onChange={(e) => handleInputChange('targetAmount', e.target.value)}
                className="input-field pl-8"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {/* Deadline (Optional) */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Deadline (Optional)
            </label>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => handleInputChange('deadline', e.target.value)}
              className="input-field"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Goal Ideas */}
          {!isEditing && (
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <h4 className="font-medium mb-2">💡 Goal Ideas</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <button
                  type="button"
                  onClick={() => {
                    handleInputChange('name', 'Emergency Fund')
                    handleInputChange('targetAmount', '1000')
                  }}
                  className="text-left p-2 rounded hover:bg-primary/10 transition-colors"
                >
                  Emergency Fund ($1,000)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleInputChange('name', 'New Laptop')
                    handleInputChange('targetAmount', '1200')
                  }}
                  className="text-left p-2 rounded hover:bg-primary/10 transition-colors"
                >
                  New Laptop ($1,200)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleInputChange('name', 'Vacation')
                    handleInputChange('targetAmount', '2000')
                  }}
                  className="text-left p-2 rounded hover:bg-primary/10 transition-colors"
                >
                  Vacation ($2,000)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleInputChange('name', 'Car Down Payment')
                    handleInputChange('targetAmount', '5000')
                  }}
                  className="text-left p-2 rounded hover:bg-primary/10 transition-colors"
                >
                  Car Down Payment ($5,000)
                </button>
              </div>
            </div>
          )}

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
              disabled={!formData.name.trim() || !formData.targetAmount || parseFloat(formData.targetAmount) <= 0}
            >
              {isEditing ? 'Update Goal' : 'Create Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}