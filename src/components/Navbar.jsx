const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Education', '#education'], ['Contact', '#contact']]

export default function Navbar() {
  return <header className="navbar">
    <a className="brand" href="#home">Muhammad Alvi Fatih<span>.</span></a>
    <nav aria-label="Main navigation">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
    <a className="nav-cta" href="#contact">Let's talk <span>↗</span></a>
  </header>
}
