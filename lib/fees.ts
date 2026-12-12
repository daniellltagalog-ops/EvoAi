// lib/fees.ts - Fee FINAL, 5% ra
export function calcFee(amount: number) {
  const fee = amount * 0.05;
  const akoa = fee * 0.4; // 2
  const green = fee * 0.6; // 3
  const moSulod = amount - fee;
  return { fee, akoa, green, moSulod };
}