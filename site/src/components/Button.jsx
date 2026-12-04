import { Link } from 'react-router-dom'

const styles = {
  gold: 'bg-gold text-white hover:bg-[#6b501f]',
  dark: 'bg-champagne text-espresso hover:bg-gold-light',
  outline: 'border border-gold text-gold hover:bg-gold hover:text-white',
  light: 'border border-cream/70 text-cream hover:bg-cream hover:text-espresso',
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium cursor-pointer transition-[background-color,color,transform] duration-200 ease-out active:scale-[0.97]'

// to = internal route (same tab), href = external (new tab), tel/mailto stay native.
export default function Button({ to, href, variant = 'gold', className = '', children, ...rest }) {
  const cls = `${base} ${styles[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    )
  }
  return <button type="button" className={cls} {...rest}>{children}</button>
}
