"use client";
export default function Error({reset}:{error:Error;reset:()=>void}){return <div className="hero"><h1>Something went wrong.</h1><button className="btn" onClick={()=>reset()}>Try again</button></div>;}
