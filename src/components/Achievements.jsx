import React from 'react'
import { Award, Trophy, Star } from 'lucide-react'
import { ACHIEVEMENTS, getAchievementById } from '../utils/gamification'

export function Achievements({ userAchievements, currentStreak, totalSavings, goalsCompleted }) {
  const earnedAchievementIds = userAchievements.map(ua => ua.achievementId)
  const earnedAchievements = userAchievements.map(ua => ({
    ...ua,
    ...getAchievementById(ua.achievementId)
  }))
  
  const lockedAchievements = ACHIEVEMENTS.filter(a => 
    !earnedAchievementIds.includes(a.achievementId)
  )

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Achievements</h2>
        <p className="text-dark-muted">
          {earnedAchievements.length} of {ACHIEVEMENTS.length} badges earned
        </p>
      </div>

      {/* Progress Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-xl font-bold text-primary">${totalSavings.toFixed(0)}</div>
          <div className="text-xs text-dark-muted">Total Saved</div>
        </div>
        <div className="card text-center">
          <div className="text-xl font-bold text-accent">{currentStreak}</div>
          <div className="text-xs text-dark-muted">Day Streak</div>
        </div>
        <div className="card text-center">
          <div className="text-xl font-bold text-yellow-500">{goalsCompleted}</div>
          <div className="text-xs text-dark-muted">Goals Done</div>
        </div>
      </div>

      {/* Earned Achievements */}
      {earnedAchievements.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Trophy size={20} className="text-yellow-500" />
            Earned Badges
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {earnedAchievements.map(achievement => (
              <AchievementBadge 
                key={achievement.userAchievementId}
                achievement={achievement}
                variant="earned"
              />
            ))}
          </div>
        </div>
      )}

      {/* Locked Achievements */}
      {lockedAchievements.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Star size={20} className="text-dark-muted" />
            Locked Badges
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {lockedAchievements.map(achievement => (
              <AchievementBadge 
                key={achievement.achievementId}
                achievement={achievement}
                variant="locked"
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {earnedAchievements.length === 0 && (
        <div className="card text-center py-12">
          <Award size={48} className="mx-auto mb-4 text-dark-muted" />
          <h3 className="font-semibold mb-2">No badges yet</h3>
          <p className="text-dark-muted">
            Start saving to unlock your first achievement!
          </p>
        </div>
      )}

      {/* Motivation */}
      <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
        <div className="text-center">
          <h4 className="font-semibold mb-2">🚀 Keep Going!</h4>
          <p className="text-sm text-dark-muted">
            {lockedAchievements.length > 0 
              ? `${lockedAchievements.length} more badges to unlock!`
              : "You've earned all available badges! 🏆"
            }
          </p>
        </div>
      </div>
    </div>
  )
}

function AchievementBadge({ achievement, variant }) {
  const isEarned = variant === 'earned'
  
  return (
    <div className={`card text-center ${isEarned ? 'border border-primary/30 bg-primary/5' : 'opacity-60'}`}>
      <div className={`text-3xl mb-2 ${!isEarned ? 'grayscale' : ''}`}>
        {achievement.iconUrl}
      </div>
      <h4 className={`font-semibold text-sm mb-1 ${!isEarned ? 'text-dark-muted' : ''}`}>
        {achievement.name}
      </h4>
      <p className="text-xs text-dark-muted">
        {achievement.description}
      </p>
      {isEarned && achievement.unlockedAt && (
        <div className="mt-2 text-xs text-primary">
          Unlocked {format(new Date(achievement.unlockedAt), 'MMM dd')}
        </div>
      )}
    </div>
  )
}