import type { NavItem } from '../../data/portfolio'

type HeaderProps = {
  name: string
  nav: NavItem[]
}

export default function Header({ name, nav }: HeaderProps) {
  return (
    <header className="sticky top-0 bg-white border-b border-gray-200 z-10">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-semibold text-gray-900">{name}</span>
        <nav>
          <ul className="flex gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-gray-600 hover:text-gray-900 text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
