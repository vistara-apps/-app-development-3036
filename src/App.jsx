import React, { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { Goals } from './components/Goals'
import { Achievements } from './components/Achievements'
import { Onboarding } from './components/Onboarding'
import { TransactionModal } from './components/TransactionModal'
import { GoalModal } from './components/GoalModal'
import { useLocalStorage } from './hooks/useLocalStorage'
import { calculateStreak, checkAchievements } from './utils/gamification'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isOnboarded, setIsOnboarded] = useLocalStorage('coinbloom_onboarded', false)
  const [showTransactionModal, setShowTransactionModal] = useState(false)
  const [showGoalModal, setShowGoalModal] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)
  
  // Core data
  const [user, setUser] = useLocalStorage('coinbloom_user', {
    userId: '1',
    username: 'Saver',
    email: '',
    createdAt: new Date().toISOString(),
    premiumStatus: false
  })
  
  const [goals, setGoals] = useLocalStorage('coinbloom_goals', [])
  const [savingsEntries, setSavingsEntries] = useLocalStorage('coinbloom_entries', [])
  const [userAchievements, setUserAchievements] = useLocalStorage('coinbloom_achievements', [])
  
  // Calculate derived data
  const currentStreak = calculateStreak(savingsEntries)
  const totalSavings = savingsEntries.reduce((sum, entry) => sum + entry.amount, 0)

  useEffect(() => {
    // Check for new achievements whenever data changes
    const newAchievements = checkAchievements({
      totalSavings,
      currentStreak,
      goalsCompleted: goals.filter(g => g.status === 'completed').length,
      currentAchievements: userAchievements
    })
    
    if (newAchievements.length > 0) {
      setUserAchievements(prev => [...prev, ...newAchievements])
    }
  }, [totalSavings, currentStreak, goals, userAchievements, setUserAchievements])

  const handleCompleteOnboarding = (userData) => {
    setUser({ ...user, ...userData })
    setIsOnboarded(true)
  }

  const handleAddGoal = (goalData) => {
    const newGoal = {
      goalId: Date.now().toString(),
      userId: user.userId,
      currentAmount: 0,
      status: 'active',
      createdAt: new Date().toISOString(),
      ...goalData
    }
    setGoals(prev => [...prev, newGoal])
  }

  const handleUpdateGoal = (goalId, updates) => {
    setGoals(prev => prev.map(goal => 
      goal.goalId === goalId ? { ...goal, ...updates } : goal
    ))
  }

  const handleDeleteGoal = (goalId) => {
    setGoals(prev => prev.filter(goal => goal.goalId !== goalId))
    setSavingsEntries(prev => prev.filter(entry => entry.goalId !== goalId))
  }

  const handleAddSavingsEntry = (entryData) => {
    const newEntry = {
      entryId: Date.now().toString(),
      userId: user.userId,
      createdAt: new Date().toISOString(),
      ...entryData
    }
    
    setSavingsEntries(prev => [...prev, newEntry])
    
    // Update goal progress if applicable
    if (entryData.goalId) {
      setGoals(prev => prev.map(goal => {
        if (goal.goalId === entryData.goalId) {
          const newAmount = goal.currentAmount + entryData.amount
          const status = newAmount >= goal.targetAmount ? 'completed' : 'active'
          return { ...goal, currentAmount: newAmount, status }
        }
        return goal
      }))
    }
  }

  const handleEditGoal = (goal) => {
    setEditingGoal(goal)
    setShowGoalModal(true)
  }

  if (!isOnboarded) {
    return <Onboarding onComplete={handleCompleteOnboarding} />
  }

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'dashboard' && (
          <Dashboard
            totalSavings={totalSavings}
            currentStreak={currentStreak}
            goals={goals}
            recentEntries={savingsEntries.slice(-5)}
            onAddTransaction={() => setShowTransactionModal(true)}
            onAddGoal={() => setShowGoalModal(true)}
          />
        )}
        
        {activeTab === 'goals' && (
          <Goals
            goals={goals}
            onAddGoal={() => setShowGoalModal(true)}
            onEditGoal={handleEditGoal}
            onDeleteGoal={handleDeleteGoal}
          />
        )}
        
        {activeTab === 'achievements' && (
          <Achievements
            userAchievements={userAchievements}
            currentStreak={currentStreak}
            totalSavings={totalSavings}
            goalsCompleted={goals.filter(g => g.status === 'completed').length}
          />
        )}
      </AppShell>

      {showTransactionModal && (
        <TransactionModal
          goals={goals.filter(g => g.status === 'active')}
          onClose={() => setShowTransactionModal(false)}
          onSubmit={handleAddSavingsEntry}
        />
      )}

      {showGoalModal && (
        <GoalModal
          goal={editingGoal}
          onClose={() => {
            setShowGoalModal(false)
            setEditingGoal(null)
          }}
          onSubmit={(goalData) => {
            if (editingGoal) {
              handleUpdateGoal(editingGoal.goalId, goalData)
            } else {
              handleAddGoal(goalData)
            }
            setShowGoalModal(false)
            setEditingGoal(null)
          }}
        />
      )}
    </div>
  )
}

export default App