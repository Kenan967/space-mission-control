import { NextResponse } from "next/server";
import { getMissions } from "@/lib/data";
export async function GET(){return NextResponse.json(await getMissions());}
