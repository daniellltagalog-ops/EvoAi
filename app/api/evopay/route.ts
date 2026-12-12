import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(req: Request){
  const { amount, type } = await req.json()
  const { data, error } = await supabase.from("transactions").insert([{ amount, type }]).select()
  if(error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function GET(){
  const { data } = await supabase.from("transactions").select("*").order("created_at", {ascending:false})
  return NextResponse.json(data)
}