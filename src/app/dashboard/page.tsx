import Link from "next/link";
export default function DashboardHome(){return <div className="card"><h2>Command overview</h2><p className="muted">Each panel below loads independently. Open telemetry to see the statistics slot change while the other active slots stay in place during soft navigation.</p><Link className="btn" href="/dashboard/telemetry">Open telemetry →</Link></div>;}
