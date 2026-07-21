type HeroProps = {
  name: string
  title: string
}

export default function Hero({ name, title }: HeroProps) {
  return (
    <section id="hero" className="py-24 px-6 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">{name}</h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-3">{title}</p>
      <p className="text-gray-500 mb-8">Turning data into decisions.</p>
      <div className="flex justify-center gap-4">
        <a
          href="#projects"
          className="px-6 py-2 bg-gray-900 text-white text-sm font-medium rounded hover:bg-gray-700"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-2 border border-gray-900 text-gray-900 text-sm font-medium rounded hover:bg-gray-100"
        >
          Contact Me
        </a>
      </div>
    </section>
  )
}
