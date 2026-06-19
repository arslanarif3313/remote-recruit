export function BrandBall({ size = 22, className = '', children }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-ball-brand ${className}`}
      style={{ width: size, height: size }}
    >
      {children}
    </div>
  )
}

export function BrandBadge({ className = '', children }) {
  return (
    <div
      className={`flex h-[91px] w-[91px] items-center justify-center rounded-[45.5px] bg-ball-brand shadow-[14px_41px_50px_rgba(49,89,211,0.07)] ${className}`}
    >
      {children}
    </div>
  )
}

export function PayPalBall({ className = '', children }) {
  return (
    <div
      className={`flex h-[61px] w-[61px] shrink-0 items-center justify-center rounded-[40px] bg-ball-paypal shadow-[var(--shadow-card-sm)] ${className}`}
    >
      {children}
    </div>
  )
}

export function AvatarBall({ className = '', children }) {
  return (
    <div
      className={`flex h-[61px] w-[61px] shrink-0 items-center justify-center overflow-hidden rounded-[40px] bg-ball-avatar p-1 shadow-[var(--shadow-card-sm)] ${className}`}
    >
      {children}
    </div>
  )
}
