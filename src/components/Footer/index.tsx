type FooterProps = {
  name: string
}

export default function Footer({ name }: FooterProps) {
  return (
    <footer className="py-8 px-6 border-t border-gray-200 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} {name}
    </footer>
  )
}
