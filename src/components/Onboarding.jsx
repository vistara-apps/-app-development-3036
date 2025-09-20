import React, { useState } from 'react'
import { ChevronRight, Target, TrendingUp, Award } from 'lucide-react'

export function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1)
  const [userData, setUserData] = useState({
    username: '',
    email: ''
  })

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      onComplete(userData)
    }
  }

  const handleInputChange = (field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }))
  }

  const steps = [
    {
      title: "Welcome to CoinBloom",
      subtitle: "Grow your savings with gamified insights",
      content: (
        <div className="text-center space-y-6">
          <div className="text-6xl mb-4">🌱</div>
          <p className="text-dark-muted">
            Turn saving money into an engaging game. Track your progress, 
            set goals, and earn achievements as you build your financial future.
          </p>
        </div>
      )
    },
    {
      title: "Track Your Progress",
      subtitle: "Visualize your savings journey",
      content: (
        <div className="text-center space-y-6">
          <TrendingUp size={64} className="mx-auto text-primary" />
          <p className="text-dark-muted">
            Watch your savings grow with beautiful charts and progress bars. 
            Build streaks by saving consistently and stay motivated every day.
          </p>
        </div>
      )
    },
    {
      title: "Set & Achieve Goals",
      subtitle: "Turn dreams into achievable targets",
      content: (
        <div className="text-center space-y-6">
          <Target size={64} className="mx-auto text-accent" />
          <p className="text-dark-muted">
            Create custom savings goals for things you want. Set target amounts, 
            deadlines, and track your progress towards each goal.
          </p>
        </div>
      )
    },
    {
      title: "Unlock Achievements",
      subtitle: "Earn badges for your success",
      content: (
        <div className="text-center space-y-6">
          <Award size={64} className="mx-auto text-yellow-500" />
          <p className="text-dark-muted">
            Collect badges and achievements as you hit milestones. 
            From your first save to month-long streaks, celebrate every win!
          </p>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="What should we call you?"
              value={userData.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              className="input-field"
            />
            <input
              type="email"
              placeholder="Email (optional)"
              value={userData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="input-field"
            />
          </div>
        </div>
      )
    }
  ]

  const currentStep = steps[step - 1]

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text flex flex-col">
      {/* Progress Indicator */}
      <div className="p-4">
        <div className="max-w-md mx-auto">
          <div className="flex space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  index < step ? 'bg-primary' : 'bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center p-4">
        <div className="max-w-md mx-auto w-full">
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold text-center mb-2">
              {currentStep.title}
            </h1>
            <p className="text-center text-dark-muted mb-8">
              {currentStep.subtitle}
            </p>
            
            <div className="mb-12">
              {currentStep.content}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleNext}
            disabled={step === 4 && !userData.username.trim()}
            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 4 ? 'Get Started' : 'Continue'}
            <ChevronRight size={20} />
          </button>
          
          {step < 4 && (
            <button
              onClick={() => onComplete(userData)}
              className="w-full mt-3 text-dark-muted hover:text-dark-text transition-colors"
            >
              Skip for now
            </button>
          )}
        </div>
      </div>
    </div>
  )
}