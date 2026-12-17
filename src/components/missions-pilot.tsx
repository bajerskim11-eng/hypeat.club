import { useState } from "react";
import { Camera, Gift, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { reserve, submit, approve, redeem, type Claim, type Mission } from "@/lib/hype-missions";

const example: Mission = { id: "demo-dessert", venue: "Przykładowa restauracja", kind: "instagram", reward: "Deser", terms: "Własne zdjęcie lub rolka z wizyty; oznacz materiał jako reklamę i wskaż partnera. Nie wymagamy pozytywnej opinii ani recenzji Google.", limit: 1 };

export function MissionsPilot() {
  const [claim, setClaim] = useState<Claim>();
  const [evidence, setEvidence] = useState("");
  const [disclosed, setDisclosed] = useState(false);
  const [error, setError] = useState("");
  const run = (action: () => Claim) => { try { setClaim(action()); setError(""); } catch(e) { setError(e instanceof Error ? e.message : "Spróbuj ponownie"); } };
  return <section className="mt-12 surface p-6 space-y-4" aria-labelledby="missions-title">
    <p className="text-xs uppercase tracking-widest text-primary">Hype Missions · symulator</p>
    <h2 id="missions-title" className="font-display text-3xl">Zostań lokalnym ambasadorem</h2>
    <p className="text-sm text-muted-foreground">Przetestuj drogę od zadania do nagrody. To demo bez prawdziwych ofert, bez wysyłania danych i bez ważnego kuponu.</p>
    <article className="rounded-2xl border border-border p-4 space-y-3">
      <div className="flex items-center gap-2"><Gift className="text-primary" /><h3 className="font-display text-2xl">{example.reward} za kreatywność</h3></div>
      <p className="flex items-center gap-2 text-sm"><MapPin size={16} />{example.venue}</p>
      <p className="flex items-start gap-2 text-sm"><Camera size={18} className="shrink-0" />{example.terms}</p>
      {!claim && <Button onClick={() => run(() => reserve(example))}>Przetestuj rezerwację</Button>}
      {claim?.state === "reserved" && <form className="space-y-3" onSubmit={e => { e.preventDefault(); run(() => submit(example, claim, evidence, disclosed)); }}>
        <label className="block text-sm">Przykładowy link (nie wpisuj prywatnych danych)<Input type="url" required value={evidence} onChange={e => setEvidence(e.target.value)} placeholder="https://www.instagram.com/p/demo/" /></label>
        <label className="flex gap-2 text-sm"><input type="checkbox" checked={disclosed} onChange={e => setDisclosed(e.target.checked)} /> Materiał oznaczony jako reklama / współpraca barterowa</label>
        <Button type="submit">Prześlij do symulacji weryfikacji</Button>
      </form>}
      {claim?.state === "submitted" && <><p className="text-sm">Oczekuje na sprawdzenie przez lokal.</p><Button variant="secondary" onClick={() => run(() => approve(claim))}>Symuluj akceptację lokalu</Button></>}
      {claim?.state === "approved" && <><p className="text-sm">Zadanie zaakceptowane w demo.</p><Button onClick={() => run(() => redeem(claim))}>Symuluj odbiór nagrody</Button></>}
      {claim?.state === "redeemed" && <p role="status" className="text-sm text-primary">Symulacja zakończona. Ponowne użycie tej samej nagrody jest zablokowane.</p>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {claim && <Button variant="outline" onClick={() => {setClaim(undefined); setEvidence(""); setDisclosed(false); setError("");}}>Zresetuj demo</Button>}
    </article>
    <p className="flex items-start gap-2 text-xs text-muted-foreground"><ShieldCheck size={18} className="shrink-0"/> Opinie i zdjęcia w Google Maps nie są zadaniami premiowanymi. Nagrody są za wizytę, prywatny feedback lub odpowiednio oznaczone materiały reklamowe poza Google Maps.</p>
  </section>;
}
