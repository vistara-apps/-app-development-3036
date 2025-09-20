import React from 'react'

export function ProgressChart({ progress, variant = 'bar', size = 'md' }) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100)
  
  if (variant === 'circular') {
    const radius = size === 'lg' ? 40 : size === 'sm' ? 20 : 30
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (clampedProgress / 100) * circumference
    
    return (
      <div className="relative inline-flex items-center justify-center">
        <svg
          className="transform -rotate-90"
          width={radius * 2 + 10}
          height={radius * 2 + 10}
        >
          <circle
            cx={radius + 5}
            cy={radius + 5}
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-gray-700"
          />
          <circle
            cx={radius + 5}
            cy={radius + 5}
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="text-primary transition-all duration-500"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold">
            {Math.round(clampedProgress)}%
          </span>
        </div>
      </div>
    )
  }
  
  return (
    <div className="w-full bg-gray-700 rounded-full h-2">
      <div
        className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${clampedProgress}%` }}
      />
    </div>
  )
}