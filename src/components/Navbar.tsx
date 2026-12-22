import Link from "next/link";
const links=[ ["Home","/"],["Missions","/missions"],["Astronauts","/astronauts"],["Satellites","/satellites"],["Dashboard","/dashboard"],["About","/about"] ];
export default function Navbar(){ return <header className="container nav"><Link href="/" className="brand"><span className="brand-mark">✦</span> ORBITAL / CONTROL</Link><nav className="navlinks">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav></header>; }
