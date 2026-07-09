export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-shadow duration-150 shadow-sm bg-primaryGreen text-white hover:shadow-md',
    outline: 'inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors border border-primaryGreen text-primaryGreen bg-white hover:bg-primaryGreen hover:text-white',
    neutral: 'inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors border border-slate-200 text-slate-700 bg-white hover:bg-slate-50',
    danger: 'inline-flex items-center gap-2 px-3 py-1 rounded-full font-semibold bg-rose-100 text-rose-700 hover:bg-rose-200',
  }

  const cls = `${variants[variant] || variants.primary} ${className}`
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
