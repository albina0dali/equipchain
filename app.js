"use strict";
const CONFIG = {
  chainId: 11155111,
  chainName: "Sepolia",
  rpcUrl: "https://ethereum-sepolia-rpc.publicnode.com",
  explorer: "https://sepolia.etherscan.io",
  maxDays: 14, 

  addresses: {
    token: "0xB850461497D90f6cB971EA15d3a0af5f2f183f5C", // контракт RentalToken
    equip: "0x4FC90905ACbb2Ec0415Db9eFB93CdfaC9d419AC9", // контракт EquipChain
  },

  abi: {
    token: [
      "function balanceOf(address) view returns (uint256)",
      "function allowance(address owner, address spender) view returns (uint256)",
      "function approve(address spender, uint256 value) returns (bool)",
      "function claim()",
      "function nextClaimAt(address user) view returns (uint256)",
      "function FAUCET_AMOUNT() view returns (uint256)",
      "error FaucetCooldown(uint256 availableAt)",
    ],
    equip: [
      "function totalItems() view returns (uint256)",
      "function getItem(uint256 id) view returns (tuple(string name, string category, string inventoryNumber, uint256 deposit, bool active, uint8 status, address renter, uint256 rentDays, uint256 dueAt))",
      "function owner() view returns (address)",
      "function lateFeePerDay() view returns (uint256)",
      "function goodReturns(address) view returns (uint256)",
      "function badReturns(address) view returns (uint256)",
      "function previewLate(uint256 id) view returns (uint256 lateDays, uint256 fine)",
      "function addItem(string name, string category, string inventoryNumber, uint256 deposit)",
      "function rent(uint256 id, uint256 numDays)",
      "function cancel(uint256 id)",
      "function confirmIssue(uint256 id)",
      "function confirmReturn(uint256 id, uint256 damageFine)",
      "error NoItem()", "error ItemUnavailable()", "error BadDays()", "error WrongStatus()", "error NotAllowed()",
      "error ItemBusy(uint256 id)", "error OwnableUnauthorizedAccount(address account)",
      "error ERC20InsufficientBalance(address sender, uint256 balance, uint256 needed)",
      "error ERC20InsufficientAllowance(address spender, uint256 allowance, uint256 needed)",
    ],
  },
};

const K = {
  "app.subtitle": "Жабдықты жалға беру жүйесі",
  "nav.catalog": "Каталог", "nav.rentals": "Менің жалдауларым", "nav.admin": "Әкімші",

  "wallet.connect": "Әмиянды қосу",
  "wallet.noMetaMask": "MetaMask табылмады. Браузерге кеңейтімді орнатыңыз.",
  "wallet.connectFirst": "Алдымен әмиянды қосыңыз",
  "wallet.wrongNetwork": "Алдымен Sepolia желісіне ауысыңыз",
  "wallet.switch": "Желіні ауыстыру",
  "banner.noConfig": "Деплойдан кейін келісімшарт мекенжайларын app.js файлының басындағы CONFIG ішіне қойыңыз.",
  "banner.readOnly": "Әмиян қосылмаған: каталогты көре аласыз, жалдау үшін әмиянды қосыңыз.",
  "banner.wrongNetwork": "Әмиян басқа желіде. Жалғастыру үшін Sepolia желісіне ауысыңыз.",

  "faucet.btn": "Тест токендерін алу",
  "faucet.ok": "{n} ECT алынды",
  "faucet.wait": "Келесі рет {when} бастап алуға болады",

  "catalog.title": "Жабдықтар каталогы",
  "catalog.search": "Атауы немесе нөмірі бойынша іздеу",
  "catalog.all": "Барлығы",
  "catalog.empty": "Жабдық табылмады",
  "catalog.error": "Деректерді жүктеу мүмкін болмады. Мекенжайларды және желіні тексеріңіз.",
  "item.inv": "Инв. нөмір", "item.deposit": "Кепіл",
  "item.rent": "Жалға алу", "item.passport": "NFT паспорт",
  "item.free": "Бос", "item.reserved": "Брондалған", "item.rented": "Жалда", "item.closed": "Жабық",
  "item.until": "Қайтару мерзімі",
  "item.qr": "QR",
  "qr.title": "Жабдықтың QR-коды",
  "qr.hint": "Басып шығарып жабдыққа жапсырыңыз. Сканерлегенде осы жабдықтың беті ашылады.",
  "qr.print": "Басып шығару",
  "qr.link": "Сілтеме",
  "qr.failed": "QR-кодты жасау мүмкін болмады",
  "link.notFound": "Бұл сілтемедегі жабдық табылмады",

  "rent.title": "Жалға алу",
  "rent.days": "Күн саны",
  "rent.term": "Мерзімі", "rent.termVal": "{n} күн (жабдық берілген сәттен бастап)",
  "rent.deposit": "Кепіл", "rent.late": "Кешіккені үшін айыппұл", "rent.lateVal": "{n} ECT / күн",
  "rent.note": "Кепіл келісімшартта сақталады және жабдықты қайтарғанда қайтарылады. Алдымен токенді жұмсауға рұқсат (approve) беріледі.",
  "rent.confirm": "Жалға алу және кепіл салу", "rent.close": "Жабу",
  "rent.step1": "1/2 — Токенге рұқсат беру…", "rent.step2": "2/2 — Жалға алу…",
  "rent.done": "Жабдық брондалды. Әкімші беруді растайды.",
  "rent.noTokens": "Токен жеткіліксіз. Жоғарыдағы «Тест токендерін алу» батырмасын басыңыз.",

  "rentals.title": "Менің жалдауларым",
  "rentals.empty": "Әзірге белсенді жалдау жоқ",
  "rentals.connect": "Жалдауларды көру үшін әмиянды қосыңыз",
  "stats.good": "Айыппұлсыз қайтару", "stats.bad": "Айыппұлмен қайтару",
  "r.days": "Күн саны", "r.cancel": "Брондаудан бас тарту",
  "r.late": "Мерзімі өтті: {n} күн, айыппұл {fee} ECT",
  "confirm.cancel": "Брондаудан бас тартасыз ба?",
  "toast.cancelled": "Брондау бас тартылды, кепіл қайтарылды",
  "toast.issued": "Жабдық берілді",
  "toast.returned": "Қайтару расталды, кепіл қайтарылды",

  "admin.title": "Әкімші панелі",
  "admin.noAccess": "Бұл бөлім тек әкімшіге қолжетімді",
  "admin.add": "Жаңа жабдық тіркеу",
  "admin.name": "Атауы", "admin.category": "Санаты", "admin.inv": "Инвентарлық нөмір", "admin.deposit": "Кепіл (ECT)",
  "admin.addBtn": "Тіркеу",
  "admin.bulk": "Бірнеше жабдықты қосу",
  "admin.bulkHint": "Әр жолға бір жабдық: Атауы; Санаты; Инвентарлық нөмірі; Кепіл (ECT). Әр жабдық үшін әмиянда растау керек. Нөмірі бар жолдар өткізіледі.",
  "admin.bulkBtn": "Барлығын тіркеу",
  "admin.bulkProgress": "{i}/{n} тіркелуде…",
  "admin.bulkDone": "{n} жабдық тіркелді",
  "admin.bulkSkip": "{n} жол өткізілді (нөмірі бар немесе қате)",
  "admin.bulkEmpty": "Тіркейтін жаңа жол жоқ",
  "admin.added": "Жабдық тіркелді, NFT паспорт жасалды",
  "admin.fillAll": "Барлық өрістерді толтырыңыз",
  "admin.toIssue": "Беруді күтіп тұр", "admin.toReturn": "Қайтаруды күтіп тұр",
  "admin.nothing": "Әзірге ештеңе жоқ",
  "admin.issue": "Беруді растау",
  "admin.renter": "Жалдаушы",
  "admin.damage": "Зақым үшін айыппұл (ECT)",
  "admin.returnBtn": "Қайтаруды растау",
  "admin.badNumber": "Айыппұл сомасы дұрыс емес",

  "tx.confirm": "Әмиянда растаңыз…",
  "tx.waiting": "Блокчейнде расталуын күтуде…",

  "err.rejected": "Сіз транзакциядан бас тарттыңыз",
  "err.unknown": "Қате орын алды",
  "err.NoItem": "Жабдық табылмады",
  "err.ItemUnavailable": "Бұл жабдық қазір бос емес",
  "err.BadDays": "Күн саны 1-ден 14-ке дейін болуы керек",
  "err.WrongStatus": "Бұл әрекетті қазіргі күйде орындауға болмайды",
  "err.NotAllowed": "Рұқсат жоқ",
  "err.ItemBusy": "Жабдық жалдауда, паспортты беруге болмайды",
  "err.OwnableUnauthorizedAccount": "Бұл әрекет тек әкімшіге рұқсат етілген",
  "err.ERC20InsufficientBalance": "Токен жеткіліксіз. Алдымен тест токендерін алыңыз",
  "err.ERC20InsufficientAllowance": "Токенді жұмсауға рұқсат берілмеген",
  "err.FaucetCooldown": "Токенді тәулігіне бір рет қана алуға болады",
};

/* ═══════════════════════════════════════════════════════════════
   3. ҚОСЫМША ЛОГИКАСЫ
   ═══════════════════════════════════════════════════════════════ */
const $ = (id) => document.getElementById(id);
const t = (k, v = {}) => Object.entries(v).reduce((s, [a, b]) => s.replaceAll(`{${a}}`, b), K[k] ?? k);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const short = (a) => a.slice(0, 6) + "…" + a.slice(-4);
const fmt = (wei) => Number(ethers.formatUnits(wei, 18)).toLocaleString("ru-RU", { maximumFractionDigits: 2 });
const same = (a, b) => !!a && !!b && a.toLowerCase() === b.toLowerCase();
const ZERO = ethers.ZeroAddress;
const timeStr = (sec) => new Date(sec * 1000).toLocaleString("ru-RU", { timeZone: "Asia/Almaty", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

const S = { account: null, signer: null, chainOk: false, isOwner: false, tab: "catalog", filter: "all", items: [], c: null };
const readProvider = new ethers.JsonRpcProvider(CONFIG.rpcUrl, CONFIG.chainId, { staticNetwork: true });
const makeContracts = (runner) => ({
  token: new ethers.Contract(CONFIG.addresses.token, CONFIG.abi.token, runner),
  equip: new ethers.Contract(CONFIG.addresses.equip, CONFIG.abi.equip, runner),
});
const hasConfig = () => !Object.values(CONFIG.addresses).some((a) => /^0x0{40}$/i.test(a));

// Алдын ала толтырылған тізім (20 жабдық): өзгертуге немесе өз жабдығыңызбен ауыстыруға болады
const BULK_DEMO = [
  "Бинокулярлық микроскоп; Микроскоп; LAB-001; 40",
  "Цифрлық микроскоп; Микроскоп; LAB-002; 55",
  "Canon EOS R6 камерасы; Камера; LAB-003; 50",
  "Sony A7 III камерасы; Камера; LAB-004; 50",
  "Manfrotto штативі; Камера; LAB-005; 15",
  "Rode микрофоны; Аудио; LAB-006; 12",
  "Диктофон; Аудио; LAB-007; 10",
  "Мультиметр; Өлшеу құралдары; LAB-008; 10",
  "Осциллограф; Өлшеу құралдары; LAB-009; 45",
  "Лабораториялық қуат көзі; Өлшеу құралдары; LAB-010; 30",
  "Лазерлік қашықтық өлшегіш; Өлшеу құралдары; LAB-011; 12",
  "Lenovo ноутбугі; Компьютер; LAB-012; 60",
  "Планшет; Компьютер; LAB-013; 40",
  "VR көзілдірігі; Компьютер; LAB-014; 50",
  "Arduino жиынтығы; Электроника; LAB-015; 15",
  "Raspberry Pi 4 жиынтығы; Электроника; LAB-016; 25",
  "Дәнекерлеу станциясы; Электроника; LAB-017; 20",
  "Проектор; Презентация; LAB-018; 45",
  "Проектор экраны; Презентация; LAB-019; 15",
  "3D принтер; Электроника; LAB-020; 60",
].join("\n");

/* ── уведомления и ошибки ── */
function toast(msg, type = "info", link) {
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = esc(msg) + (link ? ` <a href="${esc(link)}" target="_blank" rel="noopener">↗</a>` : "");
  $("toasts").appendChild(el);
  setTimeout(() => el.remove(), type === "err" ? 8000 : 4500);
}
// ethers не расшифровывает ошибки при отправке транзакции — делаем это сами по ABI
function decodeRevert(e) {
  const data = [e?.data, e?.info?.error?.data?.data, e?.info?.error?.data].find((d) => typeof d === "string" && d.startsWith("0x"));
  if (!data) return null;
  for (const c of Object.values(S.c || {})) {
    try { const p = c.interface.parseError(data); if (p) return p.name; } catch {}
  }
  return null;
}
function errMsg(e) {
  if (e?.custom) return e.custom;
  if (e?.code === "ACTION_REJECTED" || e?.code === 4001 || e?.info?.error?.code === 4001) return t("err.rejected");
  const name = e?.revert?.name || e?.errorName || decodeRevert(e);
  if (name && K[`err.${name}`]) return t(`err.${name}`);
  console.error(e);
  return t("err.unknown") + (e?.shortMessage ? ` (${e.shortMessage})` : "");
}
async function runTx(send) {
  const tx = await send(); // здесь MetaMask просит подтверждение
  toast(t("tx.waiting"), "info", `${CONFIG.explorer}/tx/${tx.hash}`);
  const r = await tx.wait();
  if (r.status !== 1) throw new Error("tx failed");
  return r;
}
async function doAct(btn, fn, okMsg) {
  const old = btn?.textContent;
  if (btn) { btn.disabled = true; btn.textContent = t("tx.confirm"); }
  let ok = false;
  try { await fn(); ok = true; toast(okMsg, "ok"); await refreshAll(); }
  catch (e) { if (!ok) toast(errMsg(e), "err"); else console.error(e); }
  finally { if (btn?.isConnected) { btn.disabled = false; btn.textContent = old; } }
  return ok;
}

/* ── кошелёк ── */
async function connect() {
  if (!window.ethereum) return toast(t("wallet.noMetaMask"), "err");
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    S.signer = await provider.getSigner();
    S.account = await S.signer.getAddress();
    S.chainOk = Number((await provider.getNetwork()).chainId) === CONFIG.chainId;
    S.c = makeContracts(S.chainOk ? S.signer : readProvider);
    await refreshAll();
  } catch (e) { toast(errMsg(e), "err"); }
}
async function switchNetwork() {
  const chainId = "0x" + CONFIG.chainId.toString(16);
  try {
    await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId }] });
  } catch (e) {
    if (e.code !== 4902) throw e;
    await window.ethereum.request({ method: "wallet_addEthereumChain", params: [{ chainId, chainName: CONFIG.chainName,
      rpcUrls: [CONFIG.rpcUrl], nativeCurrency: { name: "Sepolia ETH", symbol: "ETH", decimals: 18 }, blockExplorerUrls: [CONFIG.explorer] }] });
  }
}
async function refreshAccount() {
  if (S.account) {
    try {
      const [bal, owner] = await Promise.all([S.c.token.balanceOf(S.account), S.c.equip.owner()]);
      S.isOwner = same(owner, S.account);
      $("balance").textContent = `${fmt(bal)} ECT`;
    } catch (e) { console.error(e); }
  }
  $("connectBtn").textContent = S.account ? short(S.account) : t("wallet.connect");
  $("connectBtn").classList.toggle("ghost", !!S.account);
  $("balance").classList.toggle("hidden", !S.account);
  $("faucetBtn").classList.toggle("hidden", !S.account || !S.chainOk);
  $("navAdmin").classList.toggle("hidden", !S.isOwner);
  let key = null;
  if (!hasConfig()) key = "banner.noConfig"; else if (!S.account) key = "banner.readOnly"; else if (!S.chainOk) key = "banner.wrongNetwork";
  $("banner").classList.toggle("hidden", !key);
  $("banner").innerHTML = key ? esc(t(key)) + (key === "banner.wrongNetwork" ? ` <button class="btn sm" id="switchBtn">${esc(t("wallet.switch"))}</button>` : "") : "";
  if ($("switchBtn")) $("switchBtn").onclick = () => switchNetwork().catch((e) => toast(errMsg(e), "err"));
}
async function claimFaucet(btn) {
  const next = Number(await S.c.token.nextClaimAt(S.account));
  if (next > Date.now() / 1000) return toast(t("faucet.wait", { when: timeStr(next) }), "err");
  const amount = await S.c.token.FAUCET_AMOUNT();
  await doAct(btn, () => runTx(() => S.c.token.claim()), t("faucet.ok", { n: fmt(amount) }));
}

/* ── навигация и загрузка данных ── */
const loaders = { catalog: () => renderCatalog(), rentals: () => loadRentals(), admin: () => loadAdmin() };
async function showTab(name) {
  S.tab = name;
  document.querySelectorAll("#nav button").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  document.querySelectorAll("main > section").forEach((s) => s.classList.toggle("hidden", s.id !== `tab-${name}`));
  if (!S.items.length) await fetchItems();
  await loaders[name]();
}
async function refreshAll() { await refreshAccount(); await fetchItems(); await loaders[S.tab](); }

async function fetchItems() {
  try {
    const total = Number(await S.c.equip.totalItems());
    S.items = await Promise.all(Array.from({ length: total }, async (_, i) => {
      const id = i + 1, x = await S.c.equip.getItem(id);
      return { id, name: x.name, category: x.category, inv: x.inventoryNumber, deposit: x.deposit, active: x.active,
               status: Number(x.status), renter: x.renter, days: Number(x.rentDays), dueAt: Number(x.dueAt) };
    }));
  } catch (e) { console.error(e); S.items = []; if (hasConfig()) toast(t("catalog.error"), "err"); }
}

/* ── каталог ── */
function renderCatalog() {
  const cats = [...new Set(S.items.map((x) => x.category))];
  $("chips").innerHTML = [["all", t("catalog.all")], ...cats.map((c) => [c, c])]
    .map(([v, l]) => `<button data-cat="${esc(v)}" class="${S.filter === v ? "on" : ""}">${esc(l)}</button>`).join("");
  const q = $("search").value.trim().toLowerCase();
  const list = S.items.filter((x) => (S.filter === "all" || x.category === S.filter) && (!q || `${x.name} ${x.inv}`.toLowerCase().includes(q)));
  $("catalogGrid").innerHTML = list.length ? list.map((x) => {
    const badge = !x.active ? ["mute", t("item.closed")]
      : x.status === 0 ? ["ok", t("item.free")] : x.status === 1 ? ["warn", t("item.reserved")] : ["warn", t("item.rented")];
    const until = x.status === 2 ? `<dt>${esc(t("item.until"))}</dt><dd>${timeStr(x.dueAt)}</dd>` : "";
    return `<article class="card">
      <div class="card-top"><span class="chip">${esc(x.category)}</span><span class="badge ${badge[0]}">${esc(badge[1])}</span></div>
      <img class="photo" src="photos/${encodeURIComponent(x.inv)}.jpg" alt="" loading="lazy" onerror="this.remove()">
      <h3>${esc(x.name)}</h3>
      <dl><dt>${esc(t("item.inv"))}</dt><dd>${esc(x.inv)}</dd><dt>${esc(t("item.deposit"))}</dt><dd>${fmt(x.deposit)} ECT</dd>${until}</dl>
      <div class="actions">
        <button class="btn" data-rent="${x.id}" ${x.active && x.status === 0 ? "" : "disabled"}>${esc(t("item.rent"))}</button>
        <a class="btn ghost" target="_blank" rel="noopener" href="${CONFIG.explorer}/nft/${CONFIG.addresses.equip}/${x.id}">${esc(t("item.passport"))}</a>
        <button class="btn ghost qr" data-qr="${x.id}" title="${esc(t("qr.title"))}">${esc(t("item.qr"))}</button>
      </div></article>`;
  }).join("") : `<p class="empty">${esc(t("catalog.empty"))}</p>`;
}

/* ── QR-код: наклейка на жабдық, сканерлегенде осы жабдықтың беті ашылады ── */
const itemLink = (id) => `${location.href.split(/[?#]/)[0]}?item=${id}`;
function openQr(id) {
  const x = S.items.find((i) => i.id === id);
  if (!x) return;
  let svg;
  try {
    const qr = qrcode(0, "M");
    qr.addData(itemLink(id));
    qr.make();
    svg = qr.createSvgTag({ cellSize: 4, margin: 4, scalable: true });
  } catch (e) { console.error(e); return toast(t("qr.failed"), "err"); }
  $("modalBody").innerHTML = `
    <h2 style="margin-top:0">${esc(t("qr.title"))}</h2>
    <div class="sticker"><div class="qr-svg">${svg}</div><b>${esc(x.name)}</b><span>${esc(x.inv)}</span></div>
    <p class="muted small no-print">${esc(t("qr.hint"))}</p>
    <p class="small no-print"><span class="muted">${esc(t("qr.link"))}:</span> <a href="${esc(itemLink(id))}" target="_blank" rel="noopener" style="word-break:break-all">${esc(itemLink(id))}</a></p>
    <div class="modal-actions no-print"><button class="btn ghost" id="qClose">${esc(t("rent.close"))}</button><button class="btn" id="qPrint">${esc(t("qr.print"))}</button></div>`;
  $("qClose").onclick = closeModal;
  $("qPrint").onclick = () => window.print();
  $("modal").classList.remove("hidden");
}
// сілтеме ?item=3: каталогта сол жабдықты көрсетіп, әмиян қосулы болса жалдау терезесін ашады
function openFromLink() {
  const id = Number(new URLSearchParams(location.search).get("item"));
  if (!id) return;
  const x = S.items.find((i) => i.id === id);
  if (!x) return toast(t("link.notFound"), "err");
  $("search").value = x.inv;
  renderCatalog();
  if (!S.account) toast(t("wallet.connectFirst"), "info");
  else if (S.chainOk && x.active && x.status === 0) openRent(id).catch((e) => toast(errMsg(e), "err"));
}

/* ── аренда ── */
let R = null; // текущая аренда в окне: { item, days, fee }
async function openRent(id) {
  if (!S.account) return toast(t("wallet.connectFirst"), "err");
  if (!S.chainOk) return toast(t("wallet.wrongNetwork"), "err");
  R = { item: S.items.find((x) => x.id === id), days: 1, fee: await S.c.equip.lateFeePerDay(), working: false };
  $("modalBody").innerHTML = `
    <h2 style="margin-top:0">${esc(t("rent.title"))}: ${esc(R.item.name)}</h2>
    <label>${esc(t("rent.days"))}<input type="number" id="rDays" min="1" max="${CONFIG.maxDays}" value="1"></label>
    <div class="summary" id="rSummary"></div>
    <p class="muted small">${esc(t("rent.note"))}</p>
    <div class="modal-actions"><button class="btn ghost" id="rClose">${esc(t("rent.close"))}</button><button class="btn" id="rConfirm"></button></div>`;
  $("rClose").onclick = closeModal;
  $("rConfirm").onclick = confirmRent;
  $("rDays").oninput = (e) => { R.days = Math.max(1, Math.min(CONFIG.maxDays, parseInt(e.target.value) || 1)); paintRent(); };
  paintRent();
  $("modal").classList.remove("hidden");
}
const closeModal = () => $("modal").classList.add("hidden");
function paintRent() {
  $("rSummary").innerHTML = `
    <div><span>${esc(t("rent.term"))}</span><b>${esc(t("rent.termVal", { n: R.days }))}</b></div>
    <div><span>${esc(t("rent.deposit"))}</span><b>${fmt(R.item.deposit)} ECT</b></div>
    <div><span>${esc(t("rent.late"))}</span><b>${esc(t("rent.lateVal", { n: fmt(R.fee) }))}</b></div>`;
  $("rConfirm").disabled = R.working;
  if (!R.working) $("rConfirm").textContent = t("rent.confirm");
}
async function confirmRent() {
  const { item, days } = R;
  R.working = true; paintRent();
  try {
    if ((await S.c.token.balanceOf(S.account)) < item.deposit) throw { custom: t("rent.noTokens") };
    if ((await S.c.token.allowance(S.account, CONFIG.addresses.equip)) < item.deposit) {
      $("rConfirm").textContent = t("rent.step1");
      await runTx(() => S.c.token.approve(CONFIG.addresses.equip, item.deposit));   // approve()
    }
    $("rConfirm").textContent = t("rent.step2");
    await runTx(() => S.c.equip.rent(item.id, days));                               // transferFrom() внутри контракта
    closeModal(); toast(t("rent.done"), "ok");
    R.working = false; await refreshAll();
  } catch (e) { toast(errMsg(e), "err"); }
  R.working = false;
  if (!$("modal").classList.contains("hidden")) paintRent();
}

/* ── менің жалдауларым ── */
async function loadRentals() {
  const box = $("rentalsList");
  if (!S.account) { $("stats").innerHTML = ""; box.innerHTML = `<p class="empty">${esc(t("rentals.connect"))}</p>`; return; }
  const [good, bad] = await Promise.all([S.c.equip.goodReturns(S.account), S.c.equip.badReturns(S.account)]);
  $("stats").innerHTML = `<div><b>${good}</b><span>${esc(t("stats.good"))}</span></div><div><b>${bad}</b><span>${esc(t("stats.bad"))}</span></div>`;
  const mine = S.items.filter((x) => same(x.renter, S.account));
  const cards = await Promise.all(mine.map(async (x) => {
    const late = x.status === 2 ? await S.c.equip.previewLate(x.id) : null;
    const warn = late && late.lateDays > 0n ? `<div class="warn">${esc(t("r.late", { n: late.lateDays, fee: fmt(late.fine) }))}</div>` : "";
    const badge = x.status === 1 ? ["warn", t("item.reserved")] : ["ok", t("item.rented")];
    return `<article class="card"><div class="card-top"><h3>${esc(x.name)}</h3><span class="badge ${badge[0]}">${esc(badge[1])}</span></div>
      <dl><dt>${esc(t("r.days"))}</dt><dd>${x.days}</dd><dt>${esc(t("item.deposit"))}</dt><dd>${fmt(x.deposit)} ECT</dd>
      ${x.status === 2 ? `<dt>${esc(t("item.until"))}</dt><dd>${timeStr(x.dueAt)}</dd>` : ""}</dl>${warn}
      ${x.status === 1 ? `<div class="actions"><button class="btn danger" data-cancel="${x.id}">${esc(t("r.cancel"))}</button></div>` : ""}</article>`;
  }));
  box.innerHTML = cards.join("") || `<p class="empty">${esc(t("rentals.empty"))}</p>`;
}

/* ── әкімші панелі ── */
async function loadAdmin() {
  const box = $("adminBody");
  $("addForm").classList.toggle("hidden", !S.isOwner);
  $("bulkForm").classList.toggle("hidden", !S.isOwner);
  if (!S.isOwner) { box.innerHTML = `<p class="empty">${esc(t("admin.noAccess"))}</p>`; return; }
  const head = (x) => `<div class="card-top"><h3>${esc(x.name)}</h3><span class="badge mute">${short(x.renter)}</span></div>
    <dl><dt>${esc(t("r.days"))}</dt><dd>${x.days}</dd><dt>${esc(t("item.deposit"))}</dt><dd>${fmt(x.deposit)} ECT</dd>`;
  const issue = S.items.filter((x) => x.status === 1).map((x) => `<article class="card">${head(x)}</dl>
    <div class="actions"><button class="btn" data-issue="${x.id}">${esc(t("admin.issue"))}</button></div></article>`);
  const rented = await Promise.all(S.items.filter((x) => x.status === 2).map(async (x) => {
    const late = await S.c.equip.previewLate(x.id);
    const warn = late.lateDays > 0n ? `<div class="warn">${esc(t("r.late", { n: late.lateDays, fee: fmt(late.fine) }))}</div>` : "";
    return `<article class="card" data-card="${x.id}">${head(x)}<dt>${esc(t("item.until"))}</dt><dd>${timeStr(x.dueAt)}</dd></dl>${warn}
      <div class="qform"><label>${esc(t("admin.damage"))}<input type="number" min="0" step="any" value="0"></label>
      <button class="btn" data-return="${x.id}">${esc(t("admin.returnBtn"))}</button></div></article>`;
  }));
  const section = (title, list) => `<h2>${esc(title)}</h2><div class="grid">${list.join("") || `<p class="empty" style="padding:10px 0">${esc(t("admin.nothing"))}</p>`}</div>`;
  box.innerHTML = section(t("admin.toIssue"), issue) + section(t("admin.toReturn"), rented);
}

/* ── события интерфейса ── */
function bindUI() {
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));

  $("nav").onclick = (e) => { const b = e.target.closest("[data-tab]"); if (b) showTab(b.dataset.tab); };
  $("connectBtn").onclick = () => (S.account ? null : connect());
  $("faucetBtn").onclick = (e) => claimFaucet(e.currentTarget).catch((err) => toast(errMsg(err), "err"));
  $("search").oninput = renderCatalog;
  $("chips").onclick = (e) => { const b = e.target.closest("[data-cat]"); if (b) { S.filter = b.dataset.cat; renderCatalog(); } };
  $("catalogGrid").onclick = (e) => {
    const r = e.target.closest("[data-rent]"), q = e.target.closest("[data-qr]");
    if (r) openRent(Number(r.dataset.rent)).catch((err) => toast(errMsg(err), "err"));
    if (q) openQr(Number(q.dataset.qr));
  };
  $("modal").onclick = (e) => { if (e.target.id === "modal") closeModal(); };

  $("rentalsList").onclick = (e) => {
    const b = e.target.closest("[data-cancel]");
    if (b && confirm(t("confirm.cancel"))) doAct(b, () => runTx(() => S.c.equip.cancel(Number(b.dataset.cancel))), t("toast.cancelled"));
  };
  $("adminBody").onclick = (e) => {
    const issue = e.target.closest("[data-issue]"), ret = e.target.closest("[data-return]");
    if (issue) doAct(issue, () => runTx(() => S.c.equip.confirmIssue(Number(issue.dataset.issue))), t("toast.issued"));
    if (ret) {
      let fine;
      try { fine = ethers.parseUnits(ret.closest("[data-card]").querySelector("input").value || "0", 18); } catch { return toast(t("admin.badNumber"), "err"); }
      doAct(ret, () => runTx(() => S.c.equip.confirmReturn(Number(ret.dataset.return), fine)), t("toast.returned"));
    }
  };
  $("addForm").onsubmit = (e) => {
    e.preventDefault();
    const [name, cat, inv] = ["fName", "fCat", "fInv"].map((i) => $(i).value.trim());
    if (!name || !cat || !inv || $("fDep").value === "") return toast(t("admin.fillAll"), "err");
    const dep = ethers.parseUnits($("fDep").value, 18);
    doAct(e.submitter, () => runTx(() => S.c.equip.addItem(name, cat, inv, dep)), t("admin.added"))
      .then((ok) => ok && ["fName", "fCat", "fInv"].forEach((i) => ($(i).value = "")));
  };
  $("bulkText").value = BULK_DEMO;
  $("bulkForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = e.submitter, have = new Set(S.items.map((x) => x.inv.toLowerCase())), rows = [];
    let skipped = 0;
    for (const line of $("bulkText").value.split("\n")) {
      if (!line.trim()) continue;
      const [name, cat, inv, dep] = line.split(";").map((s) => s.trim());
      let wei = null;
      try { wei = ethers.parseUnits(dep || "", 18); } catch {}
      if (!name || !cat || !inv || wei === null || wei < 0n || have.has(inv.toLowerCase())) { skipped++; continue; }
      have.add(inv.toLowerCase());
      rows.push([name, cat, inv, wei]);
    }
    if (skipped) toast(t("admin.bulkSkip", { n: skipped }), "info");
    if (!rows.length) return toast(t("admin.bulkEmpty"), "err");
    btn.disabled = true;
    let done = 0;
    try {
      for (const r of rows) {
        btn.textContent = t("admin.bulkProgress", { i: done + 1, n: rows.length });
        await runTx(() => S.c.equip.addItem(...r)); // әр жабдық — бөлек транзакция
        done++;
      }
      toast(t("admin.bulkDone", { n: done }), "ok");
    } catch (err) {
      toast(errMsg(err), "err");
      if (done) toast(t("admin.bulkDone", { n: done }), "info");
    } finally {
      btn.disabled = false; btn.textContent = t("admin.bulkBtn");
      await refreshAll();
    }
  };
  if (window.ethereum) {
    window.ethereum.on?.("accountsChanged", () => location.reload());
    window.ethereum.on?.("chainChanged", () => location.reload());
  }
}

(async function init() {
  bindUI();
  S.c = makeContracts(readProvider);
  await refreshAccount();
  if (!hasConfig()) return;
  await fetchItems();
  renderCatalog();
  if (window.ethereum) {
    const accs = await window.ethereum.request({ method: "eth_accounts" }).catch(() => []);
    if (accs.length) await connect();
  }
  openFromLink();
})();
