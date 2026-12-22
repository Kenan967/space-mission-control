import {Suspense} from "react";
import {connection} from "next/server";
import Link from "next/link";
import Skeleton from "@/components/Skeleton";
import {loadTelemetry,TelemetryReadout} from "@/components/LivePanels";
export default async function TelemetryPage(){await connection();const promise=loadTelemetry();return <div className="card"><div className="section-head"><div><div className="eyebrow">Runtime data</div><h2>Telemetry stream</h2></div><Link className="btn btn-secondary" href="/dashboard">Back to dashboard</Link></div><p className="muted">These values are simulated and intentionally not cached.</p><Suspense fallback={<Skeleton count={2}/>}><TelemetryReadout promise={promise}/></Suspense></div>;}
