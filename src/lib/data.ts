import { cacheLife, cacheTag } from "next/cache";

export type Mission = { id:string; name:string; date:string; destination:string; status:"Active"|"Upcoming"|"Completed"; progress:number; ship:string; description:string; image:string; crew:string[]; stages:string[]; updates:string[]; related:string[] };
export type Astronaut = { id:string; name:string; country:string; role:string; missions:number; emoji:string };
export type Satellite = { id:string; name:string; orbit:string; status:string; purpose:string };

const missions: Mission[] = [
 {id:"orion-1",name:"Orion Lunar Gateway",date:"2027-03-18",destination:"Lunar Orbit",status:"Active",progress:72,ship:"Orion Explorer",description:"A crewed demonstration mission preparing the next generation of long-duration lunar exploration.",image:"🌕",crew:["Maya Chen","Daniel Brooks"],stages:["Launch and ascent","Earth orbit checks","Trans-lunar injection","Lunar orbit operations"],updates:["Navigation systems passed review.","Crew completed the lunar approach simulation."],related:["artemis-path","europa-survey"]},
 {id:"artemis-path",name:"Artemis Pathfinder",date:"2027-06-02",destination:"Moon",status:"Upcoming",progress:18,ship:"Asteria II",description:"An uncrewed pathfinder mission testing navigation and landing support systems.",image:"🚀",crew:["Aisha Rahman"],stages:["Vehicle integration","Launch window","Lunar transfer","Surface mapping"],updates:["Payload integration is underway."],related:["orion-1","lunar-relay"]},
 {id:"europa-survey",name:"Europa Ocean Survey",date:"2026-09-12",destination:"Europa",status:"Active",progress:46,ship:"Deep Space Voyager",description:"A robotic science mission studying the icy surface and environment of Europa.",image:"🪐",crew:["Leo Martins"],stages:["Cruise phase","Jupiter arrival","Europa flyby series","Data transmission"],updates:["The latest instrument calibration is complete."],related:["orion-1","mars-scout"]},
 {id:"lunar-relay",name:"Lunar Relay Network",date:"2026-05-21",destination:"Lunar Orbit",status:"Completed",progress:100,ship:"Relay-3",description:"A communications network demonstration for reliable lunar operations.",image:"📡",crew:["Maya Chen"],stages:["Deployment","Orbit validation","Signal testing","Mission closeout"],updates:["All mission objectives were achieved."],related:["artemis-path","orion-1"]},
 {id:"mars-scout",name:"Mars Scout Alpha",date:"2028-01-09",destination:"Mars",status:"Upcoming",progress:8,ship:"Red Horizon",description:"A technology demonstrator for future robotic exploration of Mars.",image:"🔴",crew:["Noah Williams"],stages:["Design review","Assembly","Cruise","Mars entry"],updates:["Preliminary design review approved."],related:["europa-survey","asteroid-watch"]},
 {id:"asteroid-watch",name:"Asteroid Watch",date:"2026-11-04",destination:"Near-Earth Asteroid",status:"Active",progress:61,ship:"Sentinel One",description:"A survey mission tracking near-Earth objects and collecting spectral observations.",image:"☄️",crew:["Aisha Rahman","Leo Martins"],stages:["Launch","Orbit insertion","Observation campaign","Return data"],updates:["Observation window extended."],related:["mars-scout","solar-observer"]},
 {id:"solar-observer",name:"Solar Observer",date:"2026-02-15",destination:"Solar Orbit",status:"Completed",progress:100,ship:"Helios",description:"A completed mission monitoring solar activity and space weather patterns.",image:"☀️",crew:["Daniel Brooks"],stages:["Launch","Solar orbit","Instrument operation","Final report"],updates:["Final science package archived."],related:["asteroid-watch","deep-field"]},
 {id:"deep-field",name:"Deep Field Telescope",date:"2027-08-20",destination:"Sun-Earth L2",status:"Upcoming",progress:25,ship:"Hubble Next",description:"A next-generation observatory deployment to study distant galaxies.",image:"🔭",crew:["Maya Chen","Noah Williams"],stages:["Mirror testing","Launch","L2 transfer","First light"],updates:["Optical testing is progressing."],related:["solar-observer","europa-survey"]},
 {id:"polar-ice",name:"Polar Ice Mapper",date:"2026-12-11",destination:"Earth Orbit",status:"Active",progress:83,ship:"TerraScan",description:"An Earth-observation mission mapping polar ice and seasonal changes.",image:"🛰️",crew:["Aisha Rahman"],stages:["Launch","Calibration","Mapping","Data delivery"],updates:["Mapping coverage reached 83 percent."],related:["climate-eye","lunar-relay"]},
 {id:"climate-eye",name:"Climate Eye",date:"2028-04-07",destination:"Earth Orbit",status:"Upcoming",progress:5,ship:"Atmos-4",description:"A satellite mission designed to monitor atmospheric conditions.",image:"🌍",crew:["Leo Martins"],stages:["Manufacturing","Launch","Calibration","Operations"],updates:["Satellite bus manufacturing started."],related:["polar-ice","deep-field"]},
 {id:"comet-tracker",name:"Comet Tracker",date:"2026-07-30",destination:"Outer Solar System",status:"Completed",progress:100,ship:"IceTrail",description:"A completed flyby mission collecting data about a passing comet.",image:"🌠",crew:["Noah Williams"],stages:["Launch","Cruise","Comet flyby","Data archive"],updates:["The science archive is now public."],related:["asteroid-watch","europa-survey"]},
 {id:"exoplanet-hunt",name:"Exoplanet Hunt",date:"2027-10-16",destination:"Sun-Earth L2",status:"Active",progress:39,ship:"Kepler II",description:"A space telescope survey identifying possible planets around distant stars.",image:"✨",crew:["Daniel Brooks","Maya Chen"],stages:["Launch","Commissioning","Survey","Candidate review"],updates:["New candidate observations are being reviewed."],related:["deep-field","solar-observer"]}
];
const astronauts: Astronaut[] = [
 {id:"a1",name:"Maya Chen",country:"United States",role:"Mission Commander",missions:4,emoji:"👩‍🚀"},
 {id:"a2",name:"Daniel Brooks",country:"Canada",role:"Flight Engineer",missions:3,emoji:"👨‍🚀"},
 {id:"a3",name:"Aisha Rahman",country:"United Kingdom",role:"Mission Specialist",missions:2,emoji:"👩‍🚀"},
 {id:"a4",name:"Leo Martins",country:"Brazil",role:"Science Officer",missions:5,emoji:"👨‍🚀"},
 {id:"a5",name:"Noah Williams",country:"Australia",role:"Pilot",missions:2,emoji:"👨‍🚀"},
 {id:"a6",name:"Elena Petrova",country:"Kazakhstan",role:"Robotics Specialist",missions:3,emoji:"👩‍🚀"}
];
const satellites: Satellite[] = [
 {id:"s1",name:"Aurora-1",orbit:"Low Earth Orbit",status:"Operational",purpose:"Earth observation"},
 {id:"s2",name:"LunaLink",orbit:"Lunar Orbit",status:"Operational",purpose:"Lunar communications"},
 {id:"s3",name:"TerraScan",orbit:"Sun-synchronous",status:"Maintenance",purpose:"Polar ice mapping"},
 {id:"s4",name:"Helios-4",orbit:"Solar Orbit",status:"Operational",purpose:"Space weather"},
 {id:"s5",name:"DeepSpace Relay",orbit:"Sun-Earth L2",status:"Standby",purpose:"Deep-space signal relay"},
 {id:"s6",name:"Atmos-4",orbit:"Low Earth Orbit",status:"In Development",purpose:"Atmosphere monitoring"}
];

export async function getMissions() { "use cache"; cacheLife("hours"); cacheTag("missions"); return missions; }
export async function getMission(id:string) { "use cache"; cacheLife("hours"); cacheTag("missions"); return missions.find((item)=>item.id===id); }
export async function getAstronauts() { "use cache"; cacheLife("hours"); cacheTag("astronauts"); return astronauts; }
export async function getSatellites() { "use cache"; cacheLife("hours"); cacheTag("satellites"); return satellites; }
export async function getCrewForMission(id:string) { "use cache"; cacheLife("hours"); cacheTag("missions"); const mission=missions.find((item)=>item.id===id); return astronauts.filter((person)=>mission?.crew.includes(person.name)); }
export async function getMissionUpdates(id:string) { "use cache"; cacheLife("minutes"); cacheTag("missions"); return missions.find((item)=>item.id===id)?.updates ?? []; }
export async function getRelatedMissions(id:string) { "use cache"; cacheLife("hours"); cacheTag("missions"); const mission=missions.find((item)=>item.id===id); return missions.filter((item)=>mission?.related.includes(item.id)); }
export async function getStats() { "use cache"; cacheLife("hours"); cacheTag("missions"); return {missions:missions.length,active:missions.filter(x=>x.status==="Active").length,astronauts:astronauts.length,satellites:satellites.length}; }
