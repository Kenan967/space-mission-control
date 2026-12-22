import Link from "next/link";
import {getStats} from "@/lib/data";
export default async function StatisticsSlot(){const stats=await getStats();return <div className="card"><h2>Statistics</h2><p className="muted">Missions: {stats.missions}</p><p className="muted">Active: {stats.active}</p><p className="muted">Crew: {stats.astronauts}</p><p className="muted">Satellites: {stats.satellites}</p><Link className="btn btn-secondary" href="/dashboard/telemetry">Telemetry →</Link></div>;}
