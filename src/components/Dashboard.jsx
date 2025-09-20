import React from 'react'
import { Plus, TrendingUp, Target, Clock } from 'lucide-react'
import { ProgressChart } from './ProgressChart'
import { format } from 'date-fns'

export function Dashboard({ totalSavings, currentStreak, goals, recentEntries, onAddTransaction, onAddGoal }) {
  const activeGoals = goals.filter(g => g.status === 'active')
  const completedGoals = goals.filter(g => g.status === 'completed')

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      {/* Welcome Section */}
      <div className="text-center py-4">
        <h2 className="text-2xl font-bold mb-2">Welcome back, Saver!</h2>
        <p className="text-dark-muted">Keep growing your financial future</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">${totalSavings.toFixed(2)}</div>
          <div className="text-sm text-dark-muted">Total Saved</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">{currentStreak}</div>
          <div className="text-sm text-dark-muted">Day Streak</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={onAddTransaction}
          className="btn-primary flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Log Savings
        </button>
        <button
          onClick={onAddGoal}
          className="btn-secondary flex items-center justify-center gap-2"
        >
          <Target size={16} />
          New Goal
        </button>
      </div>

      {/* Active Goals Preview */}
      {activeGoals.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Active Goals</h3>
            <span className="text-sm text-dark-muted">{activeGoals.length} goals</span>
          </div>
          <div className="space-y-3">
            {activeGoals.slice(0, 3).map(goal => (
              <div key={goal.goalId} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{goal.name}</span>
                  <span>${goal.currentAmount} / ${goal.targetAmount}</span>
                </div>
                <ProgressChart 
                  progress={(goal.currentAmount / goal.targetAmount) * 100}
                  variant="bar"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {recentEntries.length > 0 && (
        <div className="card">
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentEntries.map(entry => (
              <div key={entry.entryId} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <TrendingUp size={16} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">${entry.amount}</div>
                    <div className="text-xs text-dark-muted">
                      {format(new Date(entry.date), 'MMM dd')}
                    </div>
                  </div>
                </div>
                <div className="text-sm text-dark-muted">
                  {entry.entryType === 'deposit' ? '+' : '-'}${entry.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievements Preview */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Achievements</h3>
          <span className="text-sm text-primary">View all</span>
        </div>
        <div className="text-center py-8 text-dark-muted">
          <Award size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">Keep saving to unlock badges!</p>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
        <div className="text-center">
          <h4 className="font-semibold mb-2">🌟 You're doing great!</h4>
          <p className="text-sm text-dark-muted">
            {currentStreak > 0 
              ? `You've saved for ${currentStreak} days in a row. Keep it up!`
              : "Start your savings journey today!"
            }
          </p>
        </div>
      </div>
    </div>
  )
}