import React from 'react'
import { Home, Target, Award, Plus } from 'lucide-react'

export function AppShell({ children, activeTab, onTabChange }) {
  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'goals', icon: Target, label: 'Goals' },
    { id: 'achievements', icon: Award, label: 'Badges' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-dark-surface border-b border-gray-800 px-4 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-primary">CoinBloom</h1>
            <p className="text-sm text-dark-muted">Grow your savings</p>
          </div>
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white font-semibold">S</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-dark-surface border-t border-gray-800 px-4 py-2">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-dark-muted hover:text-dark-text'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs mt-1">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>
    </div>
  )
}