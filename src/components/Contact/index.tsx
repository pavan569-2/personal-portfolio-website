import type { SocialLink } from '../../data/portfolio'

type ContactProps = {
  email: string
  social: SocialLink[]
}

export default function Contact({ email, social }: ContactProps) {
  return (
    <section id="contact" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact</h2>
        <p className="text-gray-600 mb-6">
          Get in touch via email or connect on social.
        </p>
        <div className="flex flex-col gap-3">
          <a
            href={`mailto:${email}`}
            className="text-blue-600 hover:underline"
          >
            {email}
          </a>
          {social.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
