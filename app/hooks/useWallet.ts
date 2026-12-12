"use client"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

export function useWallet(){
  const [balance, setBalance] = useState(0)
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    async function load(){
      const { data } = await supabase.from("transactions").select("*").order("created_at", {ascending:false})
      if(data){
        setTransactions(data)
        const total = data.reduce((s:any, t:any)=> t.type==="in" ? s+t.amount : s-t.amount, 0)
        setBalance(total)
      }
      setLoading(false)
    }
    load()
  },[])

  return { balance, transactions, loading }
}