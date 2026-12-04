import Reveal from './Reveal'

export default function PageHeader({ title, children, image }) {
  return (
    <section className="relative isolate overflow-hidden bg-champagne">
      {image && <img src={image} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-25" />}
      <Reveal className="mx-auto max-w-6xl px-5 py-8 md:py-12">
        <h1 className="text-4xl font-semibold text-espresso md:text-5xl">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-base leading-relaxed text-espresso/90 md:text-lg">{children}</p>}
      </Reveal>
    </section>
  )
}
