// hooks/useWallet.ts - Utok sa Wallet, Fee FINAL
"use client";
import { useState } from "react";

export function useWallet() {
  const [balance, setBalance] = useState(0);
  const [myFee, setMyFee] = useState(0); // imoha - 2
  const [greenInvest, setGreenInvest] = useState(0); // green - 3
  const [history, setHistory] = useState<any[]>([]);

  function calcFee(amount: number) {
    const fee = amount * 0.05; // FINAL: 5%
    const akoa = fee * 0.4; // 2
    const green = fee * 0.6; // 3
    const moSulod = amount - fee;
    return { fee, akoa, green, moSulod };
  }

  function cashIn(amount: number) {
    const { akoa, green, moSulod } = calcFee(amount);
    setBalance(balance + moSulod);
    setMyFee(myFee + akoa);
    setGreenInvest(greenInvest + green);
    setHistory([...history, { type: "Cash In", amount: moSulod, date: "Karon" }]);
  }

  function cashOut(amount: number) {
    const { akoa, green } = calcFee(amount);
    setBalance(balance - amount);
    setMyFee(myFee + akoa);
    setGreenInvest(greenInvest + green);
    setHistory([...history, { type: "Cash Out", amount, date: "Karon" }]);
  }

  function transfer(amount: number) {
    const { akoa, green } = calcFee(amount);
    setBalance(balance - amount);
    setMyFee(myFee + akoa);
    setGreenInvest(greenInvest + green);
    setHistory([...history, { type: "Transfer", amount, date: "Karon" }]);
  }

  return { balance, myFee, greenInvest, history, cashIn, cashOut, transfer, calcFee };
}