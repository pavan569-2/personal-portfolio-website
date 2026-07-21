type AboutProps = {
  bio: string
}

export default function About({ bio }: AboutProps) {
  return (
    <section id="about" className="py-16 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">About</h2>
        <p className="text-gray-600 leading-relaxed">{bio}</p>
      </div>
    </section>
  )
}
