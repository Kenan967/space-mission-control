import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";
export const metadata:Metadata={title:"Orbital Control | Space Mission Platform",description:"A simulated space mission and astronaut management platform."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><div className="shell"><Navbar/><main className="container">{children}</main><footer className="container footer">ORBITAL CONTROL · Educational space mission simulation · All telemetry is simulated.</footer></div></body></html>;}
