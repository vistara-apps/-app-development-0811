import React from 'react'
import clsx from 'clsx'

interface DashboardCardProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'transparent'
  className?: string
}

export default function DashboardCard({ 
  children, 
  variant = 'primary',
  className 
}: DashboardCardProps) {
  return (
    <div className={clsx(
      'rounded-lg transition-smooth',
      {
        'bg-surface shadow-card': variant === 'primary',
        'bg-neutral-100': variant === 'secondary',
        'bg-transparent': variant === 'transparent',
      },
      className
    )}>
      {children}
    </div>
  )
}