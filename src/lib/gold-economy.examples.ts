import { allocateGold, distributableSurplus } from "./gold-economy";
export function verifyGoldExamples() {
  const equal = (actual: unknown, expected: unknown) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("GOLD allocation mismatch"); };
  equal(allocateGold(100000), {creator:61803,development:23607,common:14590});
  equal(allocateGold(1), {creator:1,development:0,common:0});
  equal(allocateGold(0), {creator:0,development:0,common:0});
  equal(distributableSurplus({receipts:1000,obligations:1200}), 0);
  for (let n=0;n<10000;n++) {
    const a=allocateGold(n);
    equal(a.creator+a.development+a.common,n);
    if(Object.values(a).some(v=>v<0 || !Number.isSafeInteger(v))) throw new Error("Invalid allocation");
  }
  for(const n of [-1,0.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1]) {
    let rejected=false; try { allocateGold(n); } catch { rejected=true; }
    equal(rejected,true);
  }
}
