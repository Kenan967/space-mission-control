import PageTitle from "@/components/PageTitle";
import {getAstronauts} from "@/lib/data";
export default async function Astronauts()
{const people=await getAstronauts();return <><PageTitle eyebrow="Crew directory" title="Meet the astronauts" description="The specialists and explorers supporting our simulated mission program."/>
<div className="grid grid-3">{people.map(p=><div className="card" key={p.id}><div style={{fontSize:42}}>{p.emoji}</div>
<h2 style={{marginTop:10}}>{p.name}</h2><span className="tag">{p.role}</span>
<p className="muted">Country: {p.country}<br/>Missions: {p.missions}</p></div>)}</div></>;}
