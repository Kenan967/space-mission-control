"use client";
export default function Error({reset}:{error:Error;reset:()=>void}){return <div className="card"><h3>Statistics panel error</h3><p className="muted">This slot could not load.</p><button className="btn" onClick={()=>reset()}>Try again</button></div>;}
