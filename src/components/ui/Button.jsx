export default function Button({ children, variant = 'primary', className = '', disabled = false, type = 'button', onClick, ...props }) {
  const v = { primary: 'btn-primary', secondary: 'btn-secondary', outline: 'btn-outline', ghost: 'btn-ghost' }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={`${v[variant] || v.primary} ${disabled ? 'opacity-50' : ''} ${className}`} {...props}>
      {children}
    </button>
  )
}
