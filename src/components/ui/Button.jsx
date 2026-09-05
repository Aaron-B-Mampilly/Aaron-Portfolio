const base =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border px-7 py-[0.85rem] font-display text-[0.95rem] font-semibold transition-all duration-[250ms] ease-bounce'

const variants = {
  primary:
    'border-primary bg-primary text-ink shadow-[0_4px_20px_rgba(124,92,255,0.3)] hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_8px_25px_rgba(124,92,255,0.3)]',
  secondary:
    'border-edge bg-[rgba(16,20,28,0.6)] text-ink backdrop-blur-[5px] hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_4px_15px_rgba(0,229,160,0.25)]',
}

export function Button({ variant = 'primary', href, className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
