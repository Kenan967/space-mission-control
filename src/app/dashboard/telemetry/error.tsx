"use client";
export default function Error({reset}:{error:Error;reset:()=>void}){return <div className="card"><h2>Telemetry unavailable</h2><button className="btn" onClick={()=>reset()}>Retry</button></div>;}
