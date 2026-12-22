import { connection } from "next/server";
import { use } from "react";
import { getMissions,getAstronauts,getSatellites } from "@/lib/data";
import MissionCard from "./MissionCard";

async function wait(ms:number){await new Promise(resolve=>setTimeout(resolve,ms));}
export async function ActiveMissions(){await connection();await wait(2000);const missions=await getMissions();return <div className="grid grid-2">{missions.filter(x=>x.status==="Active").slice(0,2).map(x=><MissionCard key={x.id} mission={x}/>)}</div>;}
export async function AstronautPanel(){await connection();await wait(3000);const people=await getAstronauts();return <div className="grid grid-3">{people.slice(0,3).map(p=><div className="card" key={p.id}><div style={{fontSize:34}}>{p.emoji}</div><h3>{p.name}</h3><p className="muted">{p.role} · {p.country}</p></div>)}</div>;}
export async function SatellitePanel(){await connection();await wait(4000);const items=await getSatellites();return <div className="grid grid-3">{items.slice(0,3).map(s=><div className="card" key={s.id}><span className="tag">{s.status}</span><h3>{s.name}</h3><p className="muted">{s.orbit}</p></div>)}</div>;}
type TelemetryData={temperature:number;speed:number;signal:number;energy:number};
async function loadTelemetry():Promise<TelemetryData>{await connection();await wait(6000);return {temperature:-63,speed:27800,signal:98,energy:87};}
export function TelemetryReadout({promise}:{promise:Promise<TelemetryData>}){const data=use(promise);return <div className="grid grid-4">{Object.entries(data).map(([key,value])=><div className="card" key={key}><div className="eyebrow">{key}</div><div className="stat">{value}{key==="temperature"?"°C":key==="speed"?" km/s":key==="signal"||key==="energy"?"%":""}</div><p className="muted">Simulated live reading</p></div>)}</div>;}
export {loadTelemetry};
