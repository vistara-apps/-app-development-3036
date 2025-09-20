import React from 'react'
import { Plus, Target, Calendar, Trash2, Edit } from 'lucide-react'
import { ProgressChart } from './ProgressChart'
import { format } from 'date-fns'

export function Goals({ goals, onAddGoal, onEditGoal, onDeleteGoal }) {
  const activeGoals = goals.filter(g => g.status === 'active')
  const completedGoals = goals.filter(g => g.status === 'completed')

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Your Goals</h2>
          <p className="text-dark-muted">{activeGoals.length} active goals</p>
        </div>
        <button
          onClick={onAddGoal}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Add Goal
        </button>
      </div>

      {/* Active Goals */}
      {activeGoals.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Active Goals</h3>
          {activeGoals.map(goal => (
            <GoalCard 
              key={goal.goalId} 
              goal={goal} 
              onEdit={onEditGoal}
              onDelete={onDeleteGoal}
            />
          ))}
        </div>
      )}

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Completed Goals</h3>
          {completedGoals.map(goal => (
            <GoalCard 
              key={goal.goalId} 
              goal={goal} 
              onEdit={onEditGoal}
              onDelete={onDeleteGoal}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {goals.length === 0 && (
        <div className="card text-center py-12">
          <Target size={48} className="mx-auto mb-4 text-dark-muted" />
          <h3 className="font-semibold mb-2">No goals yet</h3>
          <p className="text-dark-muted mb-6">
            Create your first savings goal to get started!
          </p>
          <button onClick={onAddGoal} className="btn-primary">
            Create Your First Goal
          </button>
        </div>
      )}
    </div>
  )
}

function GoalCard({ goal, onEdit, onDelete }) {
  const progress = (goal.currentAmount / goal.targetAmount) * 100
  const isCompleted = goal.status === 'completed'
  const daysLeft = goal.deadline ? Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24)) : null

  return (
    <div className={`card ${isCompleted ? 'border border-primary/30 bg-primary/5' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h4 className="font-semibold text-lg">{goal.name}</h4>
          <div className="flex items-center gap-4 text-sm text-dark-muted mt-1">
            <span>${goal.currentAmount} of ${goal.targetAmount}</span>
            {goal.deadline && (
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>
                  {daysLeft > 0 ? `${daysLeft} days left` : 
                   daysLeft === 0 ? 'Due today' : 'Overdue'}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(goal)}
            className="p-2 text-dark-muted hover:text-dark-text transition-colors"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => onDelete(goal.goalId)}
            className="p-2 text-dark-muted hover:text-red-500 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <ProgressChart progress={progress} variant="bar" />
      </div>

      {isCompleted && (
        <div className="mt-4 text-center">
          <span className="inline-flex items-center gap-1 text-primary font-semibold">
            🎉 Goal Completed!
          </span>
        </div>
      )}

      {goal.deadline && daysLeft <= 7 && daysLeft > 0 && !isCompleted && (
        <div className="mt-4 p-2 bg-yellow-500/10 border border-yellow-500/20 rounded text-center">
          <span className="text-yellow-400 text-sm font-medium">
            ⚠️ Due in {daysLeft} day{daysLeft !== 1 ? 's' : ''}
          </span>
        </div>
      )}
    </div>
  )
}