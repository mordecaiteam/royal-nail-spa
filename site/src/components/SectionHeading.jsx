export default function SectionHeading({ id, title, children, light = false, center = false, headingClassName = 'font-semibold' }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 id={id} className={`text-3xl ${headingClassName} leading-tight md:text-4xl ${light ? 'text-cream' : 'text-espresso'}`}>{title}</h2>
      {children && <p className={`mt-4 text-base leading-relaxed ${light ? 'text-cream/80' : 'text-espresso-soft'}`}>{children}</p>}
    </div>
  )
}
