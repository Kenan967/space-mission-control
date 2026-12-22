import Link from "next/link";
export default function NotFound(){return <div className="hero"><div className="eyebrow">404 · Mission not found</div><h1>Unknown mission signal.</h1><p className="muted">The mission ID does not exist in this simulation.</p><Link className="btn" href="/missions">Back to missions</Link></div>;}
