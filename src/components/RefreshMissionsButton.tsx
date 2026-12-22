"use client";
import { useTransition } from "react";
import { refreshMissionCatalog } from "@/app/actions";
export default function RefreshMissionsButton(){const [pending,startTransition]=useTransition();return <button className="btn btn-secondary" disabled={pending} onClick={()=>startTransition(()=>refreshMissionCatalog())}>{pending?"Refreshing...":"Refresh cached data"}</button>; }
