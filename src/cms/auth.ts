import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
const COOKIE="landell-studio";
const password=()=>process.env.DASHBOARD_PASSWORD||(process.env.NODE_ENV==="development"?"landell":"");
const secret=()=>process.env.DASHBOARD_SECRET||password();
const digest=(value:string)=>createHash("sha256").update(`${value}:${secret()}`).digest("hex");
export function validPassword(value:string){const expected=password();if(!expected)return false;const a=Buffer.from(digest(value));const b=Buffer.from(digest(expected));return a.length===b.length&&timingSafeEqual(a,b)}
export async function isAuthenticated(){return (await cookies()).get(COOKIE)?.value===digest(password())&&Boolean(password())}
export async function requireAuth(){if(!(await isAuthenticated()))redirect("/studio/login")}
export async function createSession(){(await cookies()).set(COOKIE,digest(password()),{httpOnly:true,sameSite:"strict",secure:process.env.NODE_ENV==="production",path:"/studio",maxAge:60*60*12})}
export async function destroySession(){(await cookies()).set(COOKIE,"",{httpOnly:true,sameSite:"strict",secure:process.env.NODE_ENV==="production",path:"/studio",maxAge:0})}
export async function assertAuthenticated(){if(!(await isAuthenticated()))throw new Error("Unauthorized")}
