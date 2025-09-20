import { differenceInDays, parseISO, isToday, isYesterday } from 'date-fns'

export const ACHIEVEMENTS = [
  {
    achievementId: 'first_save',
    name: 'First Steps',
    description: 'Made your first savings entry',
    iconUrl: '🌱',
    condition: (data) => data.totalSavings > 0
  },
  {
    achievementId: 'week_streak',
    name: 'Week Warrior',
    description: 'Maintained a 7-day saving streak',
    iconUrl: '🔥',
    condition: (data) => data.currentStreak >= 7
  },
  {
    achievementId: 'month_streak',
    name: 'Monthly Master',
    description: 'Maintained a 30-day saving streak',
    iconUrl: '💎',
    condition: (data) => data.currentStreak >= 30
  },
  {
    achievementId: 'century_club',
    name: 'Century Club',
    description: 'Saved $100 or more',
    iconUrl: '💰',
    condition: (data) => data.totalSavings >= 100
  },
  {
    achievementId: 'goal_getter',
    name: 'Goal Getter',
    description: 'Completed your first savings goal',
    iconUrl: '🎯',
    condition: (data) => data.goalsCompleted >= 1
  },
  {
    achievementId: 'consistent_saver',
    name: 'Consistent Saver',
    description: 'Made 10 savings entries',
    iconUrl: '⭐',
    condition: (data) => data.entriesCount >= 10
  }
]

export function calculateStreak(savingsEntries) {
  if (savingsEntries.length === 0) return 0

  // Sort entries by date (newest first)
  const sortedEntries = [...savingsEntries].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  )

  // Get unique dates
  const uniqueDates = [...new Set(sortedEntries.map(entry => entry.date))]
    .sort((a, b) => new Date(b) - new Date(a))

  if (uniqueDates.length === 0) return 0

  let streak = 0
  let currentDate = new Date()

  for (let i = 0; i < uniqueDates.length; i++) {
    const entryDate = new Date(uniqueDates[i])
    
    if (i === 0) {
      // First entry - check if it's today or yesterday
      if (isToday(entryDate)) {
        streak = 1
        currentDate = entryDate
      } else if (isYesterday(entryDate)) {
        streak = 1
        currentDate = entryDate
      } else {
        break // Streak is broken
      }
    } else {
      // Check if this entry is the day before the current date
      const daysDiff = differenceInDays(currentDate, entryDate)
      if (daysDiff === 1) {
        streak++
        currentDate = entryDate
      } else {
        break // Streak is broken
      }
    }
  }

  return streak
}

export function checkAchievements({ totalSavings, currentStreak, goalsCompleted, currentAchievements }) {
  const earnedAchievementIds = currentAchievements.map(ua => ua.achievementId)
  const newAchievements = []

  ACHIEVEMENTS.forEach(achievement => {
    if (!earnedAchievementIds.includes(achievement.achievementId)) {
      if (achievement.condition({ totalSavings, currentStreak, goalsCompleted })) {
        newAchievements.push({
          userAchievementId: Date.now().toString() + Math.random(),
          userId: '1',
          achievementId: achievement.achievementId,
          unlockedAt: new Date().toISOString()
        })
      }
    }
  })

  return newAchievements
}

export function getAchievementById(achievementId) {
  return ACHIEVEMENTS.find(a => a.achievementId === achievementId)
}