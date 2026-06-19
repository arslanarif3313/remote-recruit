const variants = {
  primary: 'bg-nav-btn text-nav-text hover:brightness-110',
  outline:
    'border-2 border-blue/70 bg-transparent text-blue-dark hover:bg-detail/50',
  ghost: 'bg-transparent text-nav-text hover:text-white',
  gradient: 'bg-gradient-btn text-white shadow-[10px_0_50px_rgba(49,89,211,0.28)] hover:brightness-105',
}

export default function Button({ children, variant = 'primary', className = '', href, ...props }) {
  const classes = `inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue active:scale-[0.98] ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
