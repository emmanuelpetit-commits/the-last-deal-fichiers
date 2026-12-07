// Robot d'annonces Discord de la page d'Aylic. Voir .github/workflows/annonces.yml.
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const JETON = process.env.DISCORD_BOT_TOKEN;
const SERVEUR = "1578181516213887048";
const BACKEND = "https://script.google.com/macros/s/AKfycbyFQ5YPNwOLwYAyQ-OKNrj-G7sPbjjCpOGppbQcjLdenbzUICe6vuV2oW3lbaLjduyd/exec";
const CODE = process.env.BACKEND_CODE;
const PAGE = "https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/";
const CURSEUR = path.join(os.homedir(), "curseur", "tableur.txt");
const API = "https://discord.com/api/v10";

if (!JETON) { console.log("Pas de secret DISCORD_BOT_TOKEN : rien à faire."); process.exit(0); }

async function discord(methode, chemin, corps) {
  const r = await fetch(API + chemin, {
    method: methode,
    headers: { Authorization: "Bot " + JETON, "Content-Type": "application/json", "User-Agent": "DiscordBot (https://discord.com, 1.0) annonces-tld" },
    body: corps ? JSON.stringify(corps) : undefined
  });
  if (r.status === 429) { const j = await r.json(); await new Promise(s => setTimeout(s, (j.retry_after || 1) * 1000 + 200)); return discord(methode, chemin, corps); }
  if (!r.ok) throw new Error(methode + " " + chemin + " : " + r.status + " " + (await r.text()));
  return r.status === 204 ? null : r.json();
}
const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
let CANAUX = null;
async function canal(nom) {
  if (!CANAUX) CANAUX = (await discord("GET", `/guilds/${SERVEUR}/channels`)).filter(c => c.type === 0);
  const c = CANAUX.find(c => norm(c.name) === norm(nom)) || CANAUX.find(c => norm(c.name) === "annonces");
  return c && c.id;
}
async function poster(nomCanal, texte) {
  const id = await canal(nomCanal);
  if (!id) return console.log("Canal introuvable :", nomCanal);
  for (let i = 0; i < texte.length; i += 1900) {
    await discord("POST", `/channels/${id}/messages`, { content: texte.slice(i, i + 1900), flags: 4, allowed_mentions: { parse: [] } });
  }
}
const propre = s => String(s || "").replace(/https?:\/\/\S+/g, "").replace(/[`*_~|<>@]/g, "").replace(/\s+/g, " ").trim();
const sh = c => execSync(c, { encoding: "utf8" }).trim();

// 1) Mises en ligne
async function misesEnLigne() {
  if (process.env.EVENEMENT !== "push") return;
  const avant = process.env.AVANT, apres = process.env.APRES;
  let liste;
  try { liste = /^0+$/.test(avant || "") || !avant ? [apres] : sh(`git rev-list --reverse ${avant}..${apres}`).split("\n").filter(Boolean); }
  catch (e) { liste = [apres]; }
  const lignes = [];
  for (const sha of liste.slice(-15)) {
    const sujet = sh(`git log -1 --format=%s ${sha}`);
    const corps = sh(`git log -1 --format=%b ${sha}`);
    if (/\[sans annonce\]/i.test(sujet + corps)) continue;
    const fichiers = sh(`git diff-tree --no-commit-id --name-only -r ${sha}`).split("\n").filter(Boolean);
    if (!fichiers.length || fichiers.every(f => f === "etat.json" || f.startsWith(".github/"))) continue;
    lignes.push(`• ${propre(sujet)} ([${sha.slice(0, 7)}](<https://github.com/${process.env.DEPOT}/commit/${sha}>))`);
  }
  if (!lignes.length) return console.log("Rien à annoncer (état ou robot seulement).");
  await poster("annonces", `📦 **Mis en ligne sur la page d'Aylic** : <${PAGE}>\n` + lignes.join("\n"));
}

// 2) Téléchargements signalés
function salonPour(ev) {
  const id = String(ev.id || "").toLowerCase(), s = (id + " " + (ev.href || "") + " " + (ev.onglet || "")).toLowerCase();
  if (/^fam:|^familiers|assets\/familiers/.test(s)) return "familiers";
  if (/^corps:/.test(id) || /assets\/corps/.test(s)) return "personnages-et-peuples";
  if (/^anims:/.test(id) || /assets\/anims/.test(s)) return "animations";
  if (/^combat|test-combat|assets\/combat/.test(s)) return "système-de-combat";
  if (/^objet:|^mainrevolver:|^mainsfermees|assets\/(armes|tailles|main-revolver|mains-fermees)/.test(s)) return "armes-et-accessoires";
  if (/^piece:|^armure|assets\/(pieces|armures|races)|races|bibliotheque/.test(s)) return "armures";
  return "annonces";
}
async function telechargements() {
  if (!CODE || !/^https:\/\/script\.google\.com\//.test(BACKEND)) return console.log("Tableur pas branché (URL ou secret BACKEND_CODE manquant).");
  let depuis = Date.now() - 30 * 60000;
  try { depuis = Number(fs.readFileSync(CURSEUR, "utf8").trim()) || depuis; } catch (e) {}
  const r = await fetch(`${BACKEND}?code=${encodeURIComponent(CODE)}&onglet=telechargements`);
  if (!r.ok) return console.log("Tableur :", r.status);
  const j = await r.json().catch(() => ({}));
  const lignes = (j.lignes || []).map(l => ({ ...l, t: Date.parse(l["Reçu le"]) || 0 })).filter(l => l.t > depuis && l.Id).sort((x, y) => x.t - y.t);
  fs.mkdirSync(path.dirname(CURSEUR), { recursive: true });
  if (!lignes.length) { fs.writeFileSync(CURSEUR, String(depuis)); return console.log("Aucun téléchargement nouveau."); }
  const parSalon = {};
  const FAC = { house: "The House", river: "The River", burned: "The Burned" };
  for (const l of lignes) {
    const ev = { id: String(l.Id), href: String(l.Lien || ""), onglet: String(l.Onglet || "") };
    const qui = propre(l.Qui).slice(0, 30) || "Aylic";
    let nom = propre(l.Nom).slice(0, 140) || propre(ev.id).slice(0, 140);
    const fac = /(?:^|[\/:-])(house|river|burned)(?:[\/:-]|$)/i.exec(ev.href + " " + ev.id);
    if (fac && !/the (house|river|burned)/i.test(nom)) nom = FAC[fac[1].toLowerCase()] + " · " + nom;
    const sal = salonPour(ev);
    (parSalon[sal] = parSalon[sal] || []).push(`⬇️ **${nom}** a été téléchargé par ${qui}`);
  }
  for (const [sal, l] of Object.entries(parSalon)) await poster(sal, l.slice(0, 25).join("\n") + (l.length > 25 ? `\n… et ${l.length - 25} autres` : ""));
  fs.writeFileSync(CURSEUR, String(lignes[lignes.length - 1].t));
}

await misesEnLigne().catch(e => { console.error(e); process.exitCode = 1; });
await telechargements().catch(e => { console.error(e); process.exitCode = 1; });
