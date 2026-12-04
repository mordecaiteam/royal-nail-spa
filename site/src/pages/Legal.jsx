import PageHeader from '../components/PageHeader'
import { business } from '../data/business'

const content = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      ['Information we collect', `This website does not ask for or store personal information. If you call or visit ${business.name}, we only use the details you share to schedule and provide your service.`],
      ['Third-party services', 'Pages include an embedded Google Map and links to Google, Apple Maps, Instagram, and TikTok. Those services have their own privacy policies and may set cookies when you use them.'],
      ['Contact', `Questions about privacy? Call us at ${business.phone}.`],
    ],
  },
  terms: {
    title: 'Terms of Service',
    body: [
      ['Using this site', 'This website shares general information about our salon and services. Details such as hours and services may change without notice.'],
      ['Appointments', 'Appointments and walk-ins are subject to availability. Please call ahead if you are running late or need to cancel.'],
      ['Pricing', 'Prices depend on the service, nail length, design, and add-ons, and are confirmed in the salon before your service begins.'],
    ],
  },
}

export default function Legal({ type }) {
  const page = content[type]
  return (
    <>
      <PageHeader title={page.title} />
      <div className="mx-auto max-w-3xl px-5 py-9">
        {page.body.map(([h, p]) => (
          <section key={h} className="mb-8">
            <h2 className="text-2xl font-semibold">{h}</h2>
            <p className="mt-2 leading-relaxed text-espresso-soft">{p}</p>
          </section>
        ))}
        <p className="text-sm text-espresso-soft">Last updated December 2026.</p>
      </div>
    </>
  )
}
