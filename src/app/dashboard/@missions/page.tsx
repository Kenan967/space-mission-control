import {getMissions} from "@/lib/data";
export default async function MissionsSlot(){const items=(await getMissions()).filter(x=>x.status==="Active");return <div className="card"><h2>Active missions</h2>{items.slice(0,4).map(x=><p className="muted" key={x.id}>{x.name} · {x.progress}%</p>)}</div>;}
