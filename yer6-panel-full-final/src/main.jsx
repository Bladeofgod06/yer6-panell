
import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AlertTriangle, Ban, Bell, CheckCircle2, ClipboardList, FileText, Gavel,
  LogOut, Save, Search, Shield, Ticket, UserPlus, Users, XCircle
} from "lucide-react";
import "./style.css";

const punishments = [
  [
    "Ailevi Değerlere Küfür (ADK)",
    "3 Gün WL",
    "Ağır",
    "Genel"
  ],
  [
    "Aktif Rolde Desteğe Çıkmak",
    "4x Uyarı",
    "Orta",
    "Genel"
  ],
  [
    "Aile Kıyafet Kurallarına Uymamak / Claimsiz Gezmek",
    "3x Uyarı",
    "Orta",
    "Aile"
  ],
  [
    "Başka Ailenin Claimini Kullanmak",
    "1 Gün WL",
    "Ağır",
    "Aile"
  ],
  [
    "Badcop (BC)",
    "2 Gün WL + İhraç + CK",
    "Ağır",
    "Legal"
  ],
  [
    "Bug Abuse",
    "3 Gün WL",
    "Ağır",
    "Sistem"
  ],
  [
    "Combatlog",
    "2 Gün WL + Envanter Silinecek",
    "Ağır",
    "RP"
  ],
  [
    "Copbait (Normal)",
    "3x Uyarı",
    "Orta",
    "Legal"
  ],
  [
    "Copbait (Rol Baltalama)",
    "2 Gün WL",
    "Ağır",
    "Legal"
  ],
  [
    "Destekte Yetkiliye Saygısızlık/Küfür",
    "1 Gün WL",
    "Ağır",
    "Destek"
  ],
  [
    "Destekte Karşı Tarafa Saygısızlık",
    "3x Uyarı",
    "Orta",
    "Destek"
  ],
  [
    "Dini Değerlere Küfür (DDK)",
    "PERMA",
    "Perma",
    "Perma"
  ],
  [
    "Donate Araç/Motor ile Soygun Yapmak",
    "2x Uyarı",
    "Orta",
    "Soygun"
  ],
  [
    "Dolandırıcılık Rolü",
    "4x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Dupe / Eşya-Silah Çoğaltma",
    "PERMA",
    "Perma",
    "Perma"
  ],
  [
    "Etkinlik Baltalamak",
    "4x Uyarı + Kick + Devamında 1 Gün WL",
    "Ağır",
    "Etkinlik"
  ],
  [
    "Fail RP",
    "4x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Fear RP",
    "4x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Force RP",
    "4x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Gang Up",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Gereksiz Agresif Başlatmak/Devam Ettirmek",
    "4x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Güvenli Bölgede Adam Kaçırmak",
    "4x Uyarı",
    "Orta",
    "Güvenli Bölge"
  ],
  [
    "Güvenli Bölge Dışındaki Rolü Güvenli Bölgede Devam Ettirmek",
    "4x Uyarı",
    "Orta",
    "Güvenli Bölge"
  ],
  [
    "Güvenli Bölgeye Dışarıdan Ateş Etmek",
    "1 Gün WL",
    "Ağır",
    "Güvenli Bölge"
  ],
  [
    "Güvenli Bölgede Agresif Rol Başlatmak",
    "4x Uyarı",
    "Orta",
    "Güvenli Bölge"
  ],
  [
    "Hile / 3. Parti Yazılım",
    "PERMA",
    "Perma",
    "Perma"
  ],
  [
    "IC/OOC Mixing",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Illegal RPF 1. Tespit",
    "Sözlü Uyarı",
    "Hafif",
    "Illegal RPF"
  ],
  [
    "Illegal RPF 2. Tespit",
    "1x İllegal Uyarı + 3x Uyarı",
    "Orta",
    "Illegal RPF"
  ],
  [
    "Illegal RPF 3. Tespit",
    "2x İllegal Uyarı + 4x Uyarı",
    "Ağır",
    "Illegal RPF"
  ],
  [
    "Illegal RPF 4. Tespit",
    "PERMA BAN",
    "Perma",
    "Illegal RPF"
  ],
  [
    "İllegal/Legal Yasağı Kuralını Çiğnemek",
    "1 Gün WL",
    "Ağır",
    "Illegal"
  ],
  [
    "İzinsiz E Çekmek",
    "3x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "İzinsiz ERP",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "İzinsiz Soygun / Banka-Kuyumcu",
    "1 Gün WL",
    "Ağır",
    "Soygun"
  ],
  [
    "Kadın Oyuncuya Cinsel Hakaret",
    "2 Gün WL",
    "Ağır",
    "Genel"
  ],
  [
    "Kadın Oyuncuya Taciz",
    "PERMA",
    "Perma",
    "Perma"
  ],
  [
    "Kamu Alanında Triggerlamak",
    "3x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Kaza Rolüne Girmemek",
    "3x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Kenevir/Meth Bölgesine Siren Açıp Girmek",
    "4x Uyarı",
    "Orta",
    "Illegal"
  ],
  [
    "Low RP",
    "2 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Maskesiz Soygun",
    "2x Uyarı",
    "Orta",
    "Soygun"
  ],
  [
    "Meta Gaming",
    "2 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Milli Değerlere Küfür (MDK)",
    "PERMA",
    "Perma",
    "Perma"
  ],
  [
    "NLR / New Life Rule",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Non-RP Driving",
    "4x Uyarı",
    "Orta",
    "Araç"
  ],
  [
    "OOC Kin",
    "4x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Pit Demirsiz Araçla Pit Atmak",
    "4x Uyarı",
    "Orta",
    "Araç"
  ],
  [
    "Polisin 5 Dakika Dolmadan Pit Atması",
    "3x Uyarı",
    "Orta",
    "Legal"
  ],
  [
    "Polis Kıyafeti Giymek / Sivil",
    "3 Gün WL",
    "Ağır",
    "Legal"
  ],
  [
    "Power Gaming",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Polis Soymak / Teçhizat-Legal Item Almak",
    "4x Uyarı",
    "Orta",
    "Legal"
  ],
  [
    "RDM",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Refuse RP",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Retarded RP",
    "3x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Revenge Kill",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Rol Baltalama",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Rol Block Uymamak",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Rol Check",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Rol Clear'ı Hatırlamak",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Rolde OOC Konuşmak",
    "4x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Saçma Hitaplarla Rol Baltalamak",
    "5 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Sarı Sayfalarda 30 Dakika Geçmeden İlan Atmak",
    "1x Uyarı",
    "Hafif",
    "Genel"
  ],
  [
    "Sağlık Çalışanına Fiziksel Şiddet / Rehin Almak",
    "4x Uyarı",
    "Orta",
    "Legal"
  ],
  [
    "SS Dışında Adam Soymak",
    "4x Uyarı",
    "Orta",
    "Soygun"
  ],
  [
    "Soygunda Polis Gelmeden Gitmek / ATM-Ev Hariç",
    "4x Uyarı",
    "Orta",
    "Soygun"
  ],
  [
    "Sunucuya Küfür",
    "PERMA",
    "Perma",
    "Perma"
  ],
  [
    "Tehdit / Şantaj / Data Sorgusu / Sanal Mafyacılık",
    "PERMA",
    "Perma",
    "Perma"
  ],
  [
    "Triggerlamak",
    "1 Gün WL",
    "Ağır",
    "RP"
  ],
  [
    "Üniformalı Polisi 30+ Dakika Esir Tutmak",
    "3x Uyarı",
    "Orta",
    "Legal"
  ],
  [
    "VDM",
    "1 Gün WL",
    "Ağır",
    "Araç"
  ],
  [
    "Yanlış /ME ve /DO Kullanımı",
    "3x Uyarı",
    "Orta",
    "RP"
  ],
  [
    "Yayıncıları Ghostlamak",
    "1 Gün WL",
    "Ağır",
    "Yayıncı"
  ],
  [
    "Yayıncının Yayınını Baltalamak",
    "1 Gün WL",
    "Ağır",
    "Yayıncı"
  ],
  [
    "Yetkiliyi Kandırmak",
    "2 Gün WL",
    "Ağır",
    "Yetkili"
  ],
  [
    "Yetkiliye Ağır Hakaret",
    "4 Gün WL",
    "Ağır",
    "Yetkili"
  ],
  [
    "Yetkiliye Hakaret",
    "1 Gün WL",
    "Ağır",
    "Yetkili"
  ],
  [
    "Yetkiliye Melek vb. Demek",
    "4x Uyarı",
    "Orta",
    "Yetkili"
  ],
  [
    "WL Cezası Varken Oyuna Girmek / Quit Atıp Geri Girmek",
    "1 Gün WL",
    "Ağır",
    "Sistem"
  ]
].map(([name, penalty, level, category], index) => ({ id: index + 1, name, penalty, level, category }));

const ranks = [
  { name: "Staff I", level: 10, staff: false, app: false, punish: false, ticket: true },
  { name: "Staff II", level: 20, staff: false, app: false, punish: true, ticket: true },
  { name: "Staff III", level: 30, staff: false, app: false, punish: true, ticket: true },
  { name: "Staff IV", level: 40, staff: false, app: false, punish: true, ticket: true },
  { name: "Staff V", level: 50, staff: false, app: false, punish: true, ticket: true },
  { name: "Head Staff", level: 60, staff: false, app: true, punish: true, ticket: true },
  { name: "Guide Staff", level: 65, staff: false, app: true, punish: true, ticket: true },
  { name: "General Staff", level: 70, staff: false, app: true, punish: true, ticket: true },
  { name: "Moderatör", level: 75, staff: false, app: true, punish: true, ticket: true },
  { name: "Head Moderatör", level: 80, staff: true, app: true, punish: true, ticket: true },
  { name: "Trial Admin", level: 90, staff: true, app: true, punish: true, ticket: true },
  { name: "General Admin", level: 100, staff: true, app: true, punish: true, ticket: true },
];

const supportTypes = ["Kayıt Talebi", "Oyuncu Şikayet", "Ban İtiraz", "Yetkili Şikayet", "Teknik Destek", "Diğer"];
const categories = ["Tümü", ...Array.from(new Set(punishments.map((p) => p.category)))];

const starterAdmins = [
  { username: "Arda Eker", password: "Arda1234", discordId: "1144954440667910155", role: "General Admin" },
  { username: "Can Polat", password: "123456", discordId: "987654321098765432", role: "General Admin" },
];

const starterPlayers = [
  { username: "Onaylı Oyuncu", password: "123456", discordId: "123456789012345678", steamUrl: "https://steamcommunity.com/profiles/76561198000000001", status: "Onaylandı" },
];

function getRank(role) {
  return ranks.find((rank) => rank.name === role) || ranks[0];
}

function isValidSteam(url) {
  return /^https:\/\/steamcommunity\.com\/(id|profiles)\/[A-Za-z0-9_-]+\/?$/.test(String(url || "").trim());
}

function Button({ children, onClick, disabled = false, variant = "primary", className = "" }) {
  return <button disabled={disabled} onClick={onClick} className={`btn ${variant === "ghost" ? "btnGhost" : "btnPrimary"} ${className}`}>{children}</button>;
}

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Field({ value, onChange, placeholder, type = "text", disabled = false }) {
  return <input disabled={disabled} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="field" />;
}

function TextArea({ value, onChange, placeholder }) {
  return <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="textarea" />;
}

function Badge({ children, tone = "default" }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

function Stat({ icon: Icon, title, value }) {
  return <Card className="stat"><Icon className="statIcon" /><div><p>{title}</p><b>{value}</b></div></Card>;
}

function Section({ children }) { return <section className="section">{children}</section>; }
function Row({ children }) { return <div className="row">{children}</div>; }

function Info({ title, text }) {
  return <Card className="p24"><h2>{title}</h2><p className="muted">{text}</p></Card>;
}

function Warn({ text }) { return <div className="warn">{text}</div>; }

function LogBox({ logs }) {
  return (
    <Card className="p24">
      <h2>Loglar</h2>
      <div className="list">
        {logs.map((log, i) => <div key={`${log}-${i}`} className="log"><AlertTriangle size={16} /><span>{log}</span></div>)}
      </div>
    </Card>
  );
}

function SupportForm({ supportForm, setSupportForm, onSubmit }) {
  return (
    <Section>
      <Card className="p24">
        <h2>Oyuncu Destek Aç</h2>
        <div className="grid2">
          <select className="field" value={supportForm.type} onChange={(e) => setSupportForm({ ...supportForm, type: e.target.value })}>
            {supportTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
          <Field placeholder="Discord ID" value={supportForm.discordId || ""} onChange={(v) => setSupportForm({ ...supportForm, discordId: v })} />
          <Field placeholder="Steam linki" value={supportForm.steamUrl || ""} onChange={(v) => setSupportForm({ ...supportForm, steamUrl: v })} />
          <Field placeholder="Başlık" value={supportForm.title} onChange={(v) => setSupportForm({ ...supportForm, title: v })} />
        </div>
        <div className="stack">
          <TextArea placeholder="Açıklama" value={supportForm.description} onChange={(v) => setSupportForm({ ...supportForm, description: v })} />
          <Field placeholder="Kanıt linki" value={supportForm.proof} onChange={(v) => setSupportForm({ ...supportForm, proof: v })} />
          <Button onClick={onSubmit}><Ticket size={16} /> Destek Oluştur</Button>
        </div>
      </Card>
    </Section>
  );
}

function App() {
  const [admins, setAdmins] = useState(starterAdmins);
  const [players, setPlayers] = useState(starterPlayers);
  const [pendingPlayers, setPendingPlayers] = useState([]);
  const [tickets, setTickets] = useState([
    { id: "#1021", type: "Oyuncu Şikayet", title: "RDM Şikayeti", discordId: "123456789012345678", steamUrl: "", description: "RDM şikayeti", proof: "", priority: "Yüksek", assigned: "Boşta", state: "Açık" },
  ]);
  const [applications, setApplications] = useState([]);
  const [bans, setBans] = useState([]);
  const [logs, setLogs] = useState(["[Sistem] Panel açıldı."]);

  const [authMode, setAuthMode] = useState("admin-login");
  const [auth, setAuth] = useState({ username: "", password: "", discordId: "", steamUrl: "" });
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [active, setActive] = useState("Dashboard");

  const [ruleSearch, setRuleSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Tümü");
  const [playerSearch, setPlayerSearch] = useState("");
  const [selectedPunishment, setSelectedPunishment] = useState(null);
  const [punishmentForm, setPunishmentForm] = useState({ punishedDiscordId: "", staffDiscordId: "", proof: "", note: "" });
  const [supportForm, setSupportForm] = useState({ type: "Kayıt Talebi", title: "", description: "", proof: "" });
  const [staffAppForm, setStaffAppForm] = useState({ name: "", age: "", experience: "", reason: "" });
  const [newStaff, setNewStaff] = useState({ username: "", password: "", discordId: "", role: "Staff I" });
  const [banForm, setBanForm] = useState({ discordId: "", steamUrl: "", reason: "AntiCheat Tespiti", duration: "PERMA", proof: "", source: "AntiCheat" });

  const rank = currentAdmin ? getRank(currentAdmin.role) : null;
  const canStaff = Boolean(rank?.staff);
  const canApp = Boolean(rank?.app);
  const canPunish = Boolean(rank?.punish);
  const canTicket = Boolean(rank?.ticket);
  const canBan = Boolean(rank && rank.level >= 60);

  const filteredPunishments = useMemo(() => {
    const q = ruleSearch.toLowerCase();
    return punishments.filter((p) => {
      const matchText = `${p.name} ${p.penalty} ${p.category}`.toLowerCase().includes(q);
      const matchCategory = categoryFilter === "Tümü" || p.category === categoryFilter;
      return matchText && matchCategory;
    });
  }, [ruleSearch, categoryFilter]);

  const filteredPlayers = useMemo(() => {
    const q = playerSearch.toLowerCase();
    return players.filter((p) => `${p.username} ${p.discordId} ${p.steamUrl}`.toLowerCase().includes(q));
  }, [players, playerSearch]);

  function addLog(text) { setLogs((prev) => [`[${new Date().toLocaleString("tr-TR")}] ${text}`, ...prev]); }
  function resetAuth() { setAuth({ username: "", password: "", discordId: "", steamUrl: "" }); }

  function loginAdmin() {
    const admin = admins.find((a) => a.discordId === auth.discordId.trim() && a.password === auth.password.trim());
    if (!admin) return addLog("Admin giriş başarısız: Discord ID veya şifre hatalı.");
    setCurrentAdmin(admin);
    setPunishmentForm((p) => ({ ...p, staffDiscordId: admin.discordId }));
    resetAuth();
    addLog(`${admin.username} admin girişi yaptı.`);
  }

  function registerPlayer() {
    const username = auth.username.trim();
    const password = auth.password.trim();
    const discordId = auth.discordId.trim();
    const steamUrl = auth.steamUrl.trim();

    if (!username || !password || !discordId || !steamUrl) return addLog("Oyuncu kayıt başarısız: tüm alanlar zorunlu.");
    if (!isValidSteam(steamUrl)) return addLog("Oyuncu kayıt başarısız: Steam profil linki geçersiz.");
    if (bans.some((b) => b.discordId === discordId && b.status === "Aktif")) return addLog("Banlı kullanıcı kayıt olamaz.");
    if (players.some((p) => p.discordId === discordId || p.steamUrl === steamUrl) || pendingPlayers.some((p) => p.discordId === discordId || p.steamUrl === steamUrl)) return addLog("Bu Discord ID veya Steam zaten kayıtlı/onay bekliyor.");

    setPendingPlayers((prev) => [{ username, password, discordId, steamUrl, status: "Beklemede" }, ...prev]);
    resetAuth();
    setAuthMode("player-login");
    addLog(`Oyuncu kayıt başvurusu geldi: ${username}`);
  }

  function loginPlayer() {
    const discordId = auth.discordId.trim();
    if (bans.some((b) => b.discordId === discordId && b.status === "Aktif")) return addLog("Banlı oyuncu siteye giriş yapamaz.");
    const player = players.find((p) => p.discordId === discordId && p.password === auth.password.trim());
    if (!player) {
      const pending = pendingPlayers.find((p) => p.discordId === discordId);
      return addLog(pending ? "Hesabın onay bekliyor." : "Oyuncu giriş başarısız: Discord ID veya şifre hatalı.");
    }
    setCurrentPlayer(player);
    resetAuth();
    addLog(`${player.username} oyuncu girişi yaptı.`);
  }

  function approvePlayer(discordId) {
    if (!canApp) return addLog("Bu rütbe oyuncu onaylayamaz.");
    const player = pendingPlayers.find((p) => p.discordId === discordId);
    if (!player) return;
    if (!isValidSteam(player.steamUrl)) return addLog("Oyuncu onaylanamadı: Steam linki geçersiz.");
    setPlayers((prev) => [{ ...player, status: "Onaylandı" }, ...prev]);
    setPendingPlayers((prev) => prev.filter((p) => p.discordId !== discordId));
    addLog(`Oyuncu onaylandı: ${player.username}`);
  }

  function rejectPlayer(discordId) {
    if (!canApp) return addLog("Bu rütbe oyuncu reddedemez.");
    setPendingPlayers((prev) => prev.filter((p) => p.discordId !== discordId));
    addLog(`Oyuncu kaydı reddedildi: ${discordId}`);
  }

  function createTicket(source = "admin") {
    const discordId = source === "player" ? currentPlayer.discordId : supportForm.discordId;
    const steamUrl = source === "player" ? currentPlayer.steamUrl : supportForm.steamUrl;
    if (!discordId || !supportForm.title || !supportForm.description) return addLog("Destek açılamadı: Discord ID, başlık ve açıklama zorunlu.");

    const ticket = {
      id: `#${1024 + tickets.length}`,
      type: supportForm.type,
      title: `${supportForm.type} - ${supportForm.title}`,
      discordId, steamUrl,
      description: supportForm.description,
      proof: supportForm.proof,
      priority: supportForm.type === "Oyuncu Şikayet" || supportForm.type === "Ban İtiraz" ? "Yüksek" : "Normal",
      assigned: "Boşta",
      state: "Açık",
    };
    setTickets((prev) => [ticket, ...prev]);
    setSupportForm({ type: "Kayıt Talebi", title: "", description: "", proof: "" });
    addLog(`${source === "player" ? "Oyuncu" : "Admin"} destek açtı: ${ticket.id}`);
    if (source === "admin") setActive("Destekler");
  }

  function updateTicket(id, action) {
    if (!canTicket) return addLog("Bu rütbe destek işlemi yapamaz.");
    setTickets((prev) => prev.map((t) => {
      if (t.id !== id) return t;
      if (action === "assign") return { ...t, assigned: currentAdmin.username };
      if (action === "review") return { ...t, state: "İncelemede" };
      if (action === "close") return { ...t, state: "Kapalı" };
      return t;
    }));
    addLog(`Destek işlemi: ${id} - ${action}`);
  }

  function submitPunishment() {
    if (!canPunish) return addLog("Bu rütbe ceza veremez.");
    if (!selectedPunishment || !punishmentForm.punishedDiscordId || !punishmentForm.staffDiscordId) return addLog("Ceza için Discord ID alanları zorunlu.");
    addLog(`CEZA LOG | ${selectedPunishment.name} | ${selectedPunishment.penalty} | Ceza yiyen: ${punishmentForm.punishedDiscordId} | Yetkili: ${punishmentForm.staffDiscordId}`);
    setSelectedPunishment(null);
    setPunishmentForm({ punishedDiscordId: "", staffDiscordId: currentAdmin?.discordId || "", proof: "", note: "" });
  }

  function submitStaffApplication() {
    if (!staffAppForm.name || !staffAppForm.reason) return addLog("Yetkili başvurusu için isim ve açıklama zorunlu.");
    const alreadyApplied = applications.some((a) => a.discordId === currentPlayer.discordId);
    if (alreadyApplied) return addLog("Bu oyuncu zaten yetkili başvurusu göndermiş. Tekrar başvuru atamaz.");
    setApplications((prev) => [{ ...staffAppForm, discordId: currentPlayer.discordId, steamUrl: currentPlayer.steamUrl, status: "Bekliyor", type: "Yetkili Başvurusu", score: 0, locked: false }, ...prev]);
    setStaffAppForm({ name: "", age: "", experience: "", reason: "" });
    addLog("Yetkili başvurusu gönderildi.");
  }

  function updateApplication(index, status) {
    if (!canApp) return addLog("Bu rütbe başvuru yönetemez.");
    const app = applications[index];
    if (!app || app.locked || app.status !== "Bekliyor") return addLog("Bu başvuru daha önce sonuçlandırılmış. Tekrar değiştirilemez.");
    setApplications((prev) => prev.map((a, i) => i === index ? { ...a, status, locked: true } : a));
    addLog(`Başvuru ${status}: ${app.name || "Bilinmiyor"}`);
  }

  function addStaff() {
    if (!canStaff) return addLog("Bu rütbe yetkili ekleyemez.");
    if (!newStaff.username || !newStaff.password || !newStaff.discordId) return addLog("Yetkili eklemek için tüm alanlar zorunlu.");
    if (admins.some((a) => a.discordId === newStaff.discordId)) return addLog("Bu Discord ID zaten yetkili.");
    setAdmins((prev) => [{ ...newStaff }, ...prev]);
    setNewStaff({ username: "", password: "", discordId: "", role: "Staff I" });
    addLog("Yeni yetkili eklendi.");
  }

  function removeStaff(discordId) {
    if (!canStaff) return addLog("Bu rütbe yetkili silemez.");
    if (discordId === currentAdmin.discordId) return addLog("Kendi hesabını silemezsin.");
    setAdmins((prev) => prev.filter((a) => a.discordId !== discordId));
    addLog(`Yetkili silindi: ${discordId}`);
  }

  function submitBan() {
    if (!canBan) return addLog("Bu rütbe ban atamaz.");
    if (!banForm.discordId || !banForm.reason) return addLog("Ban için Discord ID ve sebep zorunlu.");
    if (bans.some((b) => b.discordId === banForm.discordId && b.status === "Aktif")) return addLog("Bu oyuncu zaten banlı.");
    const ban = { ...banForm, id: `BAN-${1000 + bans.length}`, status: "Aktif", bannedBy: currentAdmin.username, createdAt: new Date().toLocaleString("tr-TR") };
    setBans((prev) => [ban, ...prev]);
    setBanForm({ discordId: "", steamUrl: "", reason: "AntiCheat Tespiti", duration: "PERMA", proof: "", source: "AntiCheat" });
    addLog(`BAN LOG | ${ban.discordId} | ${ban.reason} | ${ban.duration}`);
  }

  if (!currentAdmin && !currentPlayer) {
    const isAdmin = authMode === "admin-login";
    const isRegister = authMode === "player-register";
    return (
      <div className="loginPage">
        <div className="bgOrb orb1" /><div className="bgOrb orb2" />
        <div className="loginGrid">
          <Card className="p24">
            <div className="logoBox"><Shield size={42} /></div>
            <h1 className="brand">YER6</h1>
            <h2 className="brandSub">Roleplay Yönetim Sistemi</h2>
            <p className="muted">Destek, kayıt, ceza, ban ve yetkili başvuru sistemi. Tüm işlemler loglanır ve yönetim tarafından incelenir.</p>
            <div className="founders"><div><small>Kurucu</small><b>Can Polat</b></div><div><small>Kurucu</small><b>Arda Eker</b></div></div>
          </Card>
          <Card className="p24">
            <h2 className="centerTitle">Giriş Paneli</h2>
            <p className="muted center">Admin girişi yetki verilmiş Discord ID ile yapılır. Oyuncu kayıtları onay bekler.</p>
            <div className="tabGrid">
              <Button onClick={() => setAuthMode("admin-login")} variant={authMode === "admin-login" ? "primary" : "ghost"}>Admin Giriş</Button>
              <Button onClick={() => setAuthMode("player-login")} variant={authMode === "player-login" ? "primary" : "ghost"}>Oyuncu Giriş</Button>
              <Button onClick={() => setAuthMode("player-register")} variant={authMode === "player-register" ? "primary" : "ghost"} className="wide">Oyuncu Kayıt</Button>
            </div>
            <div className="stack">
              {isRegister && <Field placeholder="Kullanıcı adı" value={auth.username} onChange={(v) => setAuth({ ...auth, username: v })} />}
              <Field placeholder="Discord ID" value={auth.discordId} onChange={(v) => setAuth({ ...auth, discordId: v })} />
              <Field placeholder="Şifre" type="password" value={auth.password} onChange={(v) => setAuth({ ...auth, password: v })} />
              {isRegister && <Field placeholder="Steam profil linki: https://steamcommunity.com/id/..." value={auth.steamUrl} onChange={(v) => setAuth({ ...auth, steamUrl: v })} />}
              <Button onClick={isAdmin ? loginAdmin : isRegister ? registerPlayer : loginPlayer} className="full">{isAdmin ? "Admin Girişi Yap" : isRegister ? "Oyuncu Kayıt Başvurusu Gönder" : "Oyuncu Girişi Yap"}</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (currentPlayer && !currentAdmin) {
    const hasApplied = applications.some((a) => a.discordId === currentPlayer.discordId);
    return (
      <div className="page">
        <div className="container">
          <header className="topbar"><div><h1>YER6 Oyuncu Paneli</h1><p>Hoş geldin {currentPlayer.username}</p></div><Button variant="ghost" onClick={() => setCurrentPlayer(null)}><LogOut size={16} /> Çıkış</Button></header>
          <Card className="p24">
            <h2>Oyuncu Merkezi</h2><p className="muted">Kayıt talebi, şikayet, ban itirazı ve teknik destek açabilirsin.</p>
            <div className="quickGrid">{["Kayıt Talebi", "Oyuncu Şikayet", "Ban İtiraz", "Teknik Destek"].map((type) => <Button key={type} onClick={() => setSupportForm({ ...supportForm, type })}>{type}</Button>)}</div>
          </Card>
          <Card className="p24">
            <h2>Destek Aç</h2>
            <div className="grid2">
              <select className="field" value={supportForm.type} onChange={(e) => setSupportForm({ ...supportForm, type: e.target.value })}>{supportTypes.map((t) => <option key={t}>{t}</option>)}</select>
              <Field placeholder="Başlık" value={supportForm.title} onChange={(v) => setSupportForm({ ...supportForm, title: v })} />
            </div>
            <div className="stack"><TextArea placeholder="Açıklama" value={supportForm.description} onChange={(v) => setSupportForm({ ...supportForm, description: v })} /><Field placeholder="Kanıt linki" value={supportForm.proof} onChange={(v) => setSupportForm({ ...supportForm, proof: v })} /><Button onClick={() => createTicket("player")}><Ticket size={16} /> Destek Gönder</Button></div>
          </Card>
          <Card className="p24">
            <h2>Yetkili Başvurusu</h2>
            {hasApplied && <Warn text="Bu hesap daha önce yetkili başvurusu göndermiş. Başvuru tek seferliktir." />}
            <div className="grid2"><Field disabled={hasApplied} placeholder="Ad Soyad" value={staffAppForm.name} onChange={(v) => setStaffAppForm({ ...staffAppForm, name: v })} /><Field disabled={hasApplied} placeholder="Yaş" value={staffAppForm.age} onChange={(v) => setStaffAppForm({ ...staffAppForm, age: v })} /></div>
            <div className="stack"><TextArea placeholder="Deneyim" value={staffAppForm.experience} onChange={(v) => setStaffAppForm({ ...staffAppForm, experience: v })} /><TextArea placeholder="Neden yetkili olmak istiyorsun?" value={staffAppForm.reason} onChange={(v) => setStaffAppForm({ ...staffAppForm, reason: v })} /><Button disabled={hasApplied} onClick={submitStaffApplication}><FileText size={16} /> Başvuru Gönder</Button></div>
          </Card>
          <Card className="p24"><h2>Benim Desteklerim</h2>{tickets.filter((t) => t.discordId === currentPlayer.discordId).map((t) => <Row key={t.id}><div><b>{t.id} - {t.title}</b><p>{t.state}</p></div></Row>)}</Card>
        </div>
      </div>
    );
  }

  const menu = [
    { name: "Dashboard", icon: ClipboardList },
    { name: "Oyuncu Onayları", icon: UserPlus },
    { name: "Cezalar", icon: Gavel },
    { name: "AntiCheat / Ban", icon: Ban },
    { name: "Oyuncular", icon: Users },
    { name: "Başvurular", icon: FileText },
    { name: "Destekler", icon: Ticket },
    { name: "Yetkililer", icon: Shield },
    { name: "Loglar", icon: ClipboardList },
  ];

  return (
    <div className="adminApp">
      <aside>
        <div className="adminHead"><div className="smallLogo"><Shield /></div><div><h2>YER6 Admin</h2><p>{currentAdmin.username} • {currentAdmin.role}</p></div></div>
        <nav>{menu.map((item) => { const Icon = item.icon; return <button key={item.name} onClick={() => setActive(item.name)} className={active === item.name ? "active" : ""}><Icon size={18} />{item.name}</button>; })}</nav>
        <Button variant="ghost" onClick={() => setCurrentAdmin(null)}><LogOut size={16} /> Çıkış</Button>
      </aside>
      <main>
        <header className="adminTop"><div><h1>{active}</h1><p>DC: {currentAdmin.discordId} • {currentAdmin.role}</p></div><Button onClick={() => addLog("Bildirimler kontrol edildi.")}><Bell size={16} /> Bildirim</Button></header>
        {active === "Dashboard" && <Section><div className="stats"><Stat icon={Gavel} title="Ceza" value={punishments.length} /><Stat icon={Ticket} title="Açık Destek" value={tickets.filter((t) => t.state !== "Kapalı").length} /><Stat icon={UserPlus} title="Oyuncu Onayı" value={pendingPlayers.length} /><Stat icon={Ban} title="Aktif Ban" value={bans.filter((b) => b.status === "Aktif").length} /></div><LogBox logs={logs.slice(0, 6)} /></Section>}
        {active === "Oyuncu Onayları" && <Section><Info title="Oyuncu Kayıt Onayları" text="Oyuncular kayıt başvurusu atar, yetkili onaylayınca giriş yapabilir." />{pendingPlayers.length === 0 && <Info title="Bekleyen yok" text="Yeni başvurular burada görünür." />}{pendingPlayers.map((p) => <Row key={p.discordId}><div><b>{p.username}</b><p>{p.discordId}</p><small>{p.steamUrl}</small></div><div className="actions"><Button disabled={!canApp} onClick={() => approvePlayer(p.discordId)}><CheckCircle2 size={16} /> Onayla</Button><Button disabled={!canApp} variant="ghost" onClick={() => rejectPlayer(p.discordId)}><XCircle size={16} /> Reddet</Button></div></Row>)}</Section>}
        {active === "Cezalar" && <Section><div className="filterBar"><div className="search"><Search size={18} /><input value={ruleSearch} onChange={(e) => setRuleSearch(e.target.value)} placeholder="Ceza ara..." /></div><select className="field categorySelect" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>{categories.map((c) => <option key={c}>{c}</option>)}</select></div><Card>{filteredPunishments.map((p) => <div key={p.id} className="punishRow"><span>{p.id}</span><button onClick={() => setSelectedPunishment(p)}>{p.name}</button><Badge>{p.category}</Badge><Badge tone={p.level === "Perma" || p.level === "Ağır" ? "bad" : "warn"}>{p.penalty}</Badge><Button onClick={() => setSelectedPunishment(p)}><Save size={16} /></Button></div>)}</Card></Section>}
        {active === "AntiCheat / Ban" && <Section><Card className="p24"><h2>Ban Paneli</h2>{!canBan && <Warn text="Bu rütbe ban atamaz." />}<div className="grid2"><Field disabled={!canBan} placeholder="Discord ID" value={banForm.discordId} onChange={(v) => setBanForm({...banForm, discordId:v})} /><Field disabled={!canBan} placeholder="Steam linki" value={banForm.steamUrl} onChange={(v) => setBanForm({...banForm, steamUrl:v})} /><Field disabled={!canBan} placeholder="Sebep" value={banForm.reason} onChange={(v) => setBanForm({...banForm, reason:v})} /><select disabled={!canBan} className="field" value={banForm.duration} onChange={(e) => setBanForm({...banForm, duration:e.target.value})}><option>PERMA</option><option>1 Gün</option><option>7 Gün</option><option>30 Gün</option></select></div><Button disabled={!canBan} onClick={submitBan}><Ban size={16} /> Ban At</Button></Card><Card>{bans.length === 0 && <p className="empty">Ban yok.</p>}{bans.map((b) => <Row key={b.id}><div><b>{b.id}</b><p>{b.discordId} • {b.reason} • {b.duration}</p></div><Badge tone={b.status === "Aktif" ? "bad" : "good"}>{b.status}</Badge></Row>)}</Card></Section>}
        {active === "Oyuncular" && <Section><Field placeholder="Oyuncu ara" value={playerSearch} onChange={setPlayerSearch} /><Card>{filteredPlayers.map((p) => <Row key={p.discordId}><div><b>{p.username}</b><p>{p.discordId}</p><small>{p.steamUrl}</small></div><Badge tone="good">{p.status}</Badge></Row>)}</Card></Section>}
        {active === "Başvurular" && <Section>{applications.length === 0 && <Info title="Başvuru yok" text="Oyuncuların yetkili başvuruları burada görünür." />}{applications.map((a, i) => <Row key={`${a.discordId}-${i}`}><div><b>{a.name}</b><p>{a.discordId} • {a.status}</p><small>{a.reason}</small>{a.locked && <div className="lockedText">Bu başvuru sonuçlandırıldı ve tekrar değiştirilemez.</div>}</div><div className="actions"><Button disabled={!canApp || a.locked || a.status !== "Bekliyor"} onClick={() => updateApplication(i, "Kabul Edildi")}>Kabul</Button><Button disabled={!canApp || a.locked || a.status !== "Bekliyor"} variant="ghost" onClick={() => updateApplication(i, "Reddedildi")}>Red</Button></div></Row>)}</Section>}
        {active === "Destekler" && <Section>{tickets.map((t) => <Row key={t.id}><div><b>{t.id} - {t.title}</b><p>{t.discordId} • {t.state} • {t.assigned}</p><small>{t.description}</small></div><div className="actions"><Button onClick={() => updateTicket(t.id, "assign")}>Üstlen</Button><Button variant="ghost" onClick={() => updateTicket(t.id, "review")}>İncele</Button><Button variant="ghost" onClick={() => updateTicket(t.id, "close")}>Kapat</Button><Button onClick={() => { setSelectedPunishment(punishments.find((p) => p.name === "RDM") || punishments[0]); setPunishmentForm({ punishedDiscordId: t.discordId, staffDiscordId: currentAdmin.discordId, proof: t.proof, note: `${t.id} destek üzerinden işlem` }); setActive("Cezalar"); }}>Ceza Ver</Button></div></Row>)}</Section>}
        {active === "Yetkililer" && <Section><Card className="p24"><h2>Yetkili Ekle</h2>{!canStaff && <Warn text="Bu rütbe yetkili ekleyemez." />}<div className="grid4"><Field disabled={!canStaff} placeholder="Ad" value={newStaff.username} onChange={(v) => setNewStaff({...newStaff, username:v})} /><Field disabled={!canStaff} placeholder="Şifre" value={newStaff.password} onChange={(v) => setNewStaff({...newStaff, password:v})} /><Field disabled={!canStaff} placeholder="Discord ID" value={newStaff.discordId} onChange={(v) => setNewStaff({...newStaff, discordId:v})} /><select disabled={!canStaff} className="field" value={newStaff.role} onChange={(e) => setNewStaff({...newStaff, role:e.target.value})}>{ranks.map((r) => <option key={r.name}>{r.name}</option>)}</select></div><Button disabled={!canStaff} onClick={addStaff}><UserPlus size={16} /> Yetkili Ekle</Button></Card><Card>{admins.map((a) => <Row key={a.discordId}><div><b>{a.username}</b><p>{a.discordId} • {a.role}</p></div><Button disabled={!canStaff} variant="ghost" onClick={() => removeStaff(a.discordId)}>Sil</Button></Row>)}</Card></Section>}
        {active === "Loglar" && <LogBox logs={logs} />}
        {selectedPunishment && <div className="modal"><Card className="modalCard"><div className="modalHead"><div><h2>Ceza Ver</h2><p>{selectedPunishment.name}</p><Badge>{selectedPunishment.category}</Badge><Badge tone="bad">{selectedPunishment.penalty}</Badge></div><Button variant="ghost" onClick={() => setSelectedPunishment(null)}>Kapat</Button></div><div className="grid2"><Field placeholder="Ceza yiyen Discord ID" value={punishmentForm.punishedDiscordId} onChange={(v) => setPunishmentForm({...punishmentForm, punishedDiscordId:v})} /><Field placeholder="Yetkili Discord ID" value={punishmentForm.staffDiscordId} onChange={(v) => setPunishmentForm({...punishmentForm, staffDiscordId:v})} /></div><div className="stack"><Field placeholder="Kanıt linki" value={punishmentForm.proof} onChange={(v) => setPunishmentForm({...punishmentForm, proof:v})} /><TextArea placeholder="Not" value={punishmentForm.note} onChange={(v) => setPunishmentForm({...punishmentForm, note:v})} /><Button onClick={submitPunishment}><Save size={16} /> Kaydet</Button></div></Card></div>}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
