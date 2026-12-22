export default function Skeleton({count=1}:{count?:number}){return <div className="grid grid-2">{Array.from({length:count}).map((_,i)=><div className="skeleton" key={i}/>)}</div>}
