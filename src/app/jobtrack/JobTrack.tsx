"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { FormEvent } from "react";
import { usePortfolioLanguage } from "@/hooks/usePortfolioLanguage";
import styles from "./jobtrack.module.css";

const statuses = ["saved", "applied", "interview", "offer", "closed"] as const;
type Status = typeof statuses[number];
type Entry = { id: string; company: string; role: string; status: Status; deadline: string; nextAction: string };
const blank = { company: "", role: "", status: "saved" as Status, deadline: "", nextAction: "" };
const initial: Entry[] = [
  { id: "sample-1", company: "Example Studio", role: "Software Co-op", status: "applied", deadline: "", nextAction: "" },
  { id: "sample-2", company: "Example Labs", role: "Developer Intern", status: "saved", deadline: "", nextAction: "" },
];
const storageKey = "jobtrack-v1";
const api = process.env.NEXT_PUBLIC_JOBTRACK_API_URL?.replace(/\/$/, "") ?? "";
const localApi = api === "http://localhost:5088" || api === "http://127.0.0.1:5088" ? api : "";
const configuredDemoApi = process.env.NEXT_PUBLIC_JOBTRACK_DEMO_API_URL?.replace(/\/$/, "") ?? "";
// Only GET synthetic samples from a configured HTTPS Render service; never transmit local entries.
const demoApi = /^https:\/\/[a-z0-9-]+\.onrender\.com$/.test(configuredDemoApi) ? configuredDemoApi : "";
const words = {
  en: {
    home:"Back to portfolio", title:"JobTrack", tagline:"Your co-op applications, organized.", demo:"Interactive prototype · AI-assisted", local:"Browser-only demo. Sample companies are fictional. Changes stay in this browser; do not enter sensitive information.", api:"Local API mode. Data is stored in your local PostgreSQL database. Not for shared or public use.", failed:"Unable to save or load entries. Please try again.", total:"Total", active:"Active", interviews:"Interviews", offers:"Offers", newEntry:"Add application", edit:"Edit application", company:"Company", role:"Role", status:"Status", deadline:"Deadline", nextAction:"Next action", save:"Save application", add:"Add application", cancel:"Cancel", applications:"Applications", search:"Search company or role", all:"All statuses", empty:"No matching applications.", remove:"Delete", editButton:"Edit", confirm:"Delete this application?", noDate:"No deadline", loading:"Loading…", source:"Source and local API setup", saved:"Saved", applied:"Applied", interview:"Interview", offer:"Offer", closed:"Closed", storage:"Browser storage is unavailable. Changes may be lost when you leave.", noAction:"No next action", samples:"Load fictional API examples", sampleSuccess:"Fictional examples imported. Your own entries stay on this device.", sampleError:"The example API is unavailable. Browser features still work."
  },
  fr: {
    home:"Retour au portfolio", title:"JobTrack", tagline:"Organisez vos candidatures CO-OP.", demo:"Prototype interactif · assisté par IA", local:"Démo dans le navigateur seulement. Les entreprises sont fictives. Les modifications restent ici ; évitez les renseignements sensibles.", api:"Mode API locale. Les données résident dans votre base PostgreSQL locale. Non destiné à un usage partagé ou public.", failed:"Impossible de sauvegarder ou charger les candidatures. Réessayez.", total:"Total", active:"Actives", interviews:"Entrevues", offers:"Offres", newEntry:"Ajouter une candidature", edit:"Modifier une candidature", company:"Entreprise", role:"Poste", status:"Statut", deadline:"Échéance", nextAction:"Prochaine action", save:"Enregistrer", add:"Ajouter", cancel:"Annuler", applications:"Candidatures", search:"Rechercher une entreprise ou un poste", all:"Tous les statuts", empty:"Aucune candidature correspondante.", remove:"Supprimer", editButton:"Modifier", confirm:"Supprimer cette candidature ?", noDate:"Sans échéance", loading:"Chargement…", source:"Code source et installation de l’API locale", saved:"À suivre", applied:"Postulé", interview:"Entrevue", offer:"Offre", closed:"Clôturé", storage:"Le stockage du navigateur est indisponible. Les changements pourraient être perdus en quittant la page.", noAction:"Aucune action prévue", samples:"Charger les exemples fictifs de l’API", sampleSuccess:"Exemples fictifs importés. Vos données restent sur cet appareil.", sampleError:"L’API de démonstration est indisponible. Les fonctions locales restent disponibles."
  }
};
function isEntry(value: unknown): value is Entry {
  if (!value || typeof value !== "object") return false;
  const item = value as Entry;
  return [item.id,item.company,item.role,item.deadline,item.nextAction].every(v => typeof v === "string") && statuses.includes(item.status);
}
async function request(path: string, options?: RequestInit) {
  const response = await fetch(localApi + "/applications" + path, options);
  if (!response.ok) throw new Error("Request failed");
  return response.status === 204 ? null : response.json();
}

export default function JobTrack() {
  const [language, setLanguage] = usePortfolioLanguage();
  const t = words[language];
  const [entries, setEntries] = useState<Entry[]>([]);
  const [ready, setReady] = useState(false);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState<"load" | "storage" | null>(null);
  const [busy, setBusy] = useState(false);
  const [sampleStatus, setSampleStatus] = useState<"success" | "error" | null>(null);

  useEffect(() => {
    let live = true;
    async function load() {
      try {
        const data = localApi ? await request("") : JSON.parse(localStorage.getItem(storageKey) ?? "null") ?? initial;
        if (!Array.isArray(data) || !data.every(isEntry)) throw new Error("Invalid entries");
        if (live) setEntries(data);
      } catch {
        if (live) { setError(localApi ? "load" : "storage"); if (!localApi) setEntries(initial); }
      } finally {
        if (live) setReady(true);
      }
    }
    void load();
    return () => { live = false; };
  }, []);
  useEffect(() => { document.documentElement.lang = language; }, [language]);

  function persist(next: Entry[]) {
    setEntries(next);
    if (!localApi) {
      try { localStorage.setItem(storageKey, JSON.stringify(next)); }
      catch { setError("storage"); }
    }
  }
  async function importExamples() {
    if (!demoApi || localApi || busy || !ready) return;
    setBusy(true); setSampleStatus(null);
    try {
      const response = await fetch(demoApi + "/samples", { method: "GET", credentials: "omit", signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error("Sample API unavailable");
      const samples: unknown = await response.json();
      if (!Array.isArray(samples) || !samples.every(isEntry)) throw new Error("Invalid sample data");
      const ids = new Set(entries.map(item => item.id));
      persist([...entries, ...samples.filter(item => !ids.has(item.id))]);
      setSampleStatus("success");
    } catch { setSampleStatus("error"); }
    finally { setBusy(false); }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !ready || !form.company.trim() || !form.role.trim()) return;
    setBusy(true); setError(null);
    const clean = { ...form, company: form.company.trim(), role: form.role.trim(), nextAction: form.nextAction.trim() };
    try {
      const entry: Entry = localApi ? await request(editing ? "/" + editing : "", {
        method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(clean)
      }) : { ...clean, id: editing ?? crypto.randomUUID() };
      if (!isEntry(entry)) throw new Error("Invalid response");
      persist(editing ? entries.map(item => item.id === editing ? entry : item) : [entry, ...entries]);
      setForm(blank); setEditing(null);
    } catch { setError("load"); }
    finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (busy || !window.confirm(t.confirm)) return;
    setBusy(true); setError(null);
    try {
      if (localApi) await request("/" + id, { method:"DELETE" });
      persist(entries.filter(item => item.id !== id));
      if (editing === id) { setEditing(null); setForm(blank); }
    } catch { setError("load"); }
    finally { setBusy(false); }
  }
  const shown = entries.filter(item => (filter === "all" || item.status === filter) && (item.company + " " + item.role).toLowerCase().includes(search.trim().toLowerCase()));
  const stats = [[t.total, entries.length], [t.active, entries.filter(item => ["applied","interview"].includes(item.status)).length], [t.interviews, entries.filter(item => item.status === "interview").length], [t.offers, entries.filter(item => item.status === "offer").length]];
  return (
    <main className={styles.root}>
      <header className={styles.header}>
        <Link href="/" prefetch={false} className={styles.back}>← {t.home}</Link>
        <div className={styles.languages} aria-label="Language / Langue">
          {(["en","fr"] as const).map(lang => <button key={lang} type="button" aria-pressed={language === lang} onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</button>)}
        </div>
      </header>
      <p className={styles.kicker}>{t.demo}</p>
      <h1>{t.title}</h1><p className={styles.intro}>{t.tagline}</p>
      <p className={styles.notice}>{localApi ? t.api : t.local}</p>
      {error && <p role="alert" className={styles.notice}>{error === "storage" ? t.storage : t.failed}</p>}
      {demoApi && !localApi && <button type="button" disabled={busy || !ready} onClick={() => void importExamples()}>{t.samples}</button>}
      {sampleStatus && <p role="status" className={styles.notice}>{sampleStatus === "success" ? t.sampleSuccess : t.sampleError}</p>}
      <section className={styles.stats} aria-label={t.applications}>
        {stats.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
      </section>
      <div className={styles.workspace}>
        <section className={styles.panel}>
          <h2>{editing ? t.edit : t.newEntry}</h2>
          <form onSubmit={submit} className={styles.form}>
            <label>{t.company}<input required maxLength={100} value={form.company} onChange={e => setForm({...form,company:e.target.value})}/></label>
            <label>{t.role}<input required maxLength={120} value={form.role} onChange={e => setForm({...form,role:e.target.value})}/></label>
            <label>{t.status}<select value={form.status} onChange={e => setForm({...form,status:e.target.value as Status})}>{statuses.map(status => <option key={status} value={status}>{t[status]}</option>)}</select></label>
            <label>{t.deadline}<input type="date" value={form.deadline} onChange={e => setForm({...form,deadline:e.target.value})}/></label>
            <label>{t.nextAction}<input maxLength={200} value={form.nextAction} onChange={e => setForm({...form,nextAction:e.target.value})}/></label>
            <button className={styles.primary} type="submit" disabled={!ready || busy}>{editing ? t.save : t.add}</button>
            {editing && <button type="button" onClick={() => {setEditing(null);setForm(blank);}}>{t.cancel}</button>}
          </form>
        </section>
        <section className={styles.panel}>
          <h2>{t.applications} ({shown.length})</h2>
          <div className={styles.filters}>
            <label>{t.search}<input type="search" value={search} onChange={e => setSearch(e.target.value)}/></label>
            <label>{t.status}<select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">{t.all}</option>{statuses.map(status => <option key={status} value={status}>{t[status]}</option>)}</select></label>
          </div>
          {!ready ? <p role="status">{t.loading}</p> : shown.length === 0 ? <p>{t.empty}</p> : <ul className={styles.list}>
            {shown.map(item => <li key={item.id}>
              <div className={styles.entryHead}><h3>{item.role}</h3><span className={styles.status} data-status={item.status}>{t[item.status]}</span></div>
              <p>{item.company} · {item.deadline || t.noDate}</p><p>{item.nextAction || t.noAction}</p>
              <div className={styles.actions}>
                <button disabled={busy} type="button" onClick={() => {setEditing(item.id);setForm({company:item.company,role:item.role,status:item.status,deadline:item.deadline,nextAction:item.nextAction});}}>{t.editButton}</button>
                <button disabled={busy} type="button" onClick={() => void remove(item.id)}>{t.remove}</button>
              </div>
            </li>)}
          </ul>}
        </section>
      </div>
      <footer><a href="https://github.com/Khaled-Abidi-Tech/khaled-abidi-tech.github.io/tree/main/projects/jobtrack">{t.source} ↗</a></footer>
    </main>
  );
}
