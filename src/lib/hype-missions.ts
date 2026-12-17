export type MissionKind = "instagram" | "visit" | "private-feedback";
export type MissionState = "available" | "reserved" | "submitted" | "approved" | "redeemed";
export type Mission = { id: string; venue: string; kind: MissionKind; reward: string; terms: string; limit: number };
export type Claim = { missionId: string; state: MissionState; evidence?: string };

export function reserve(mission: Mission): Claim {
  if (!Number.isInteger(mission.limit) || mission.limit < 1) throw new Error("Brak dostępnych miejsc");
  return { missionId: mission.id, state: "reserved" };
}

export function submit(mission: Mission, claim: Claim, evidence: string, disclosed: boolean): Claim {
  if (claim.missionId !== mission.id || claim.state !== "reserved") throw new Error("Najpierw zarezerwuj zadanie");
  const clean = evidence.trim();
  if (!clean || clean.length > 1000) throw new Error("Podaj potwierdzenie wykonania");
  if (mission.kind === "instagram") {
    let url: URL;
    try { url = new URL(clean); } catch { throw new Error("Podaj link do publikacji na Instagramie"); }
    if (url.protocol !== "https:" || !["instagram.com", "www.instagram.com"].includes(url.hostname) || !/^\/(p|reel|stories)\//.test(url.pathname)) throw new Error("Podaj poprawny link do publikacji na Instagramie");
    if (!disclosed) throw new Error("Oznacz współpracę reklamową");
  }
  return { ...claim, evidence: clean, state: "submitted" };
}

// Pure transitions for the local demo. Production must authorize venue staff on the server
// and use a transaction with an inventory check and unique claim/redemption constraints.
export function approve(claim: Claim): Claim {
  if (claim.state !== "submitted") throw new Error("Zadanie nie zostało przesłane");
  return { ...claim, state: "approved" };
}
export function redeem(claim: Claim): Claim {
  if (claim.state !== "approved") throw new Error("Nagroda niedostępna lub już odebrana");
  return { ...claim, state: "redeemed" };
}
