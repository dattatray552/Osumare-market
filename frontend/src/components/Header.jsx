import { useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "How we work", href: "#process" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" className="brand" aria-label="Osumare Marketing Solutions, home">
          <img src="/assets/logo-mark.svg" alt="" width="36" height="36" />
          <span>Osumare</span>
        </a>

        <button
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav id="main-nav" className={`nav ${menuOpen ? "nav--open" : ""}`} aria-label="Main">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
