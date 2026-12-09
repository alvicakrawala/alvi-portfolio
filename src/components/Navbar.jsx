const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Education', '#education'], ['Contact', '#contact']]
export default function Navbar() {
  return <header className="navbar">
    <a className="brand" href="#home">AF<span>.</span></a>
    <nav>{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
    <a className="nav-cta" href="#contact">Let's talk <span>↗</span></a>
  </header>
}
