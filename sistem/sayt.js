/* Saytın işləmə mexanizmi. Bu faylı dəyişməyə ehtiyac yoxdur. */
{
const $ = id => document.getElementById(id);
const KAT = {
  ev:   { ad: "Kirayə ev və otaq yoldaşı", qisa: "Ev, otaq", sekil: "numune-ev.svg", ipucu: "Otaq sayı, ünvan, şərait və kimin üçün olduğunu yazın." },
  esya: { ad: "Kitab, noutbuk, əşya", qisa: "Əşya", sekil: "numune-kitab.svg", ipucu: "Vəziyyətini, nə qədər işləndiyini və çatışmazlığını yazın." },
  is:   { ad: "Repetitor və yarımştat iş", qisa: "İş, dərs", sekil: "numune-repetitor.svg", ipucu: "Fənn və ya vəzifəni, iş saatlarını və şərtləri yazın." },
  yol:  { ad: "Yol yoldaşı", qisa: "Yol", sekil: "numune-yol.svg", ipucu: "Gün, saat, görüş yeri və boş yer sayını yazın." }
};
const GULUS = '<g fill="#10282c"><circle cx="19" cy="28" r="2.200"/><circle cx="29" cy="28" r="2.200"/></g><path d="M21 32q3 3.500 6 0" fill="none" stroke="#10282c" stroke-width="2" stroke-linecap="round"/>';
const UZ = {
  ev: '<path d="M4 23 24 5l20 18-3 3v17H7V26z" fill="#fff"/><path d="M2 24 24 4l22 20" fill="none" stroke="#d8432f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + GULUS,
  esya: '<rect x="8" y="5" width="32" height="38" rx="5" fill="#fff"/><path d="M8 10a5 5 0 0 1 5-5v38a5 5 0 0 1-5-5z" fill="#0e7c86"/><path d="M19 13h15M19 18h10" stroke="#0e7c86" stroke-width="3" stroke-linecap="round"/><g transform="translate(2)">' + GULUS + '</g>',
  is: '<path d="M17 14V9q0-3 3-3h8q3 0 3 3v5" fill="none" stroke="#10282c" stroke-width="3.500"/><rect x="4" y="13" width="40" height="29" rx="7" fill="#fff"/><path d="M4 21h40v-1q0-7-7-7H11q-7 0-7 7z" fill="#e5a100"/>' + GULUS,
  yol: '<rect x="5" y="7" width="38" height="32" rx="8" fill="#fff"/><rect x="10" y="11" width="28" height="10" rx="3" fill="#0e7c86"/><path d="M10 38h7v6h-7zM31 38h7v6h-7z" fill="#10282c"/>' + GULUS
};
const seherler = typeof SEHERLER !== "undefined" ? SEHERLER : ["Naxçıvan", "Ordubad", "Culfa", "Şərur"];
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const HERF = { "ı":"i", "ə":"e", "ö":"o", "ü":"u", "ç":"c", "ş":"s", "ğ":"g" };
// "Şərur", "ŞƏRUR" və "serur" eyni sayılır
const sade = s => String(s).normalize("NFC").replace(/[İI]/g, "i").toLowerCase().replace(/[ıəöüçşğ]/g, c => HERF[c]);
const nomre = s => {
  let d = String(s || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.length === 10 && d[0] === "0") d = "994" + d.slice(1);
  else if (d.length === 9) d = "994" + d;
  else if (d.startsWith("9940")) d = "994" + d.slice(4);
  return d.startsWith("994") ? (d.length === 12 ? d : "") : (d.length >= 10 && d.length <= 15 ? d : "");
};
const wa = (n, m) => "https://wa.me/" + n + "?text=" + encodeURIComponent(m);
const menim = /x/i.test(typeof WHATSAPP_NOMREM !== "undefined" ? WHATSAPP_NOMREM : "x") ? "" : nomre(WHATSAPP_NOMREM);
const bildir = m => { $("bildirisMetn").textContent = m; $("bildiris").showModal(); };
const YOX = "Saytın WhatsApp nömrəsi hələ yazılmayıb. Sayt sahibi onu ayarlar.js faylında yazmalıdır.";
const WAIKON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.300-4A8.500 8.500 0 1 1 8.300 19zM9 8.500c0 4 2.500 6.500 6.500 6.500l.5-2-2.300-.8-1 1c-1.300-.6-2-1.300-2.600-2.600l1-1L10.500 8z"/></svg>';

/* ---------- elanlar.js mətnini oxumaq ---------- */
const ACAR = { kateqoriya:"kat", basliq:"basliq", qiymet:"qiymet", seher:"seher", tarix:"tarix", whatsapp:"wa", sekil:"sekil", "one cekilib":"on", makler:"mak", reklam:"rek", numune:"num", tesvir:"tesvir" };
const oxu = metn => {
  const hamisi = []; let e = null, son = "";
  const bagla = () => { if (e && e.basliq) hamisi.push(e); e = null; son = ""; };
  for (const xam of metn.split(/\r?\n/)) {
    const s = xam.trim();
    if (/^[-–—_]{3,}$/.test(s)) { bagla(); continue; }
    if (!s || s[0] === "#") continue;
    const i = s.indexOf(":");
    const a = i > 0 && ACAR[sade(s.slice(0, i)).replace(/[*]/g, "").trim()];
    if (a) {
      if (e && a === "kat" && e.kat !== undefined) bagla();
      e = e || {}; e[a] = s.slice(i + 1).trim(); son = a;
    } else if (e && son === "tesvir") e.tesvir += " " + s;
  }
  bagla(); return hamisi;
};
const heMi = v => /^(beli|he|\+|yes)/.test(sade(v || ""));
const katTap = v => { const s = sade(v || "").trim(); return /^(kiraye|ev|otaq)/.test(s) ? "ev" : /^(esya|kitab|noutbuk)/.test(s) ? "esya" : /^(is$|is |repetitor)/.test(s) ? "is" : /^yol/.test(s) ? "yol" : ""; };
const tarixOxu = v => {
  let m = /(\d{1,2})[./-](\d{1,2})[./-](\d{4})/.exec(v || ""), t;
  if (m) t = new Date(+m[3], m[2] - 1, +m[1]);
  else if ((m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(v || ""))) t = new Date(+m[1], m[2] - 1, +m[3]);
  return t || null;
};
const AYLAR = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"];
const tarixYaz = t => {
  if (!t) return "";
  const b = new Date(), f = Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - t) / 864e5);
  return f === 0 ? "bu gün" : f === 1 ? "dünən" : t.getDate() + " " + AYLAR[t.getMonth()] + (t.getFullYear() === b.getFullYear() ? "" : " " + t.getFullYear());
};
const sekilYolu = (v, k) => {
  const ehtiyat = "sekiller/" + (KAT[k] || KAT.esya).sekil;
  if (!v) return ehtiyat;
  if (/^https:\/\//i.test(v)) return v;
  return /\.(jpe?g|png|webp|gif|svg)$/i.test(v) ? "sekiller/" + encodeURIComponent(v.replace(/^sekiller\//, "")) : ehtiyat;
};

// "Şəkil: 1.jpg, 2.jpg" sətrindən ən çox 5 şəkil götürülür
const sekiller = (v, k) => { const l = String(v || "").split(/\s*[,;]\s*/).map(x => x.trim()).filter(x => /^https:\/\//i.test(x) || /\.(jpe?g|png|webp|gif|svg)$/i.test(x)).slice(0, 5).map(x => sekilYolu(x, k)); return l.length ? l : [sekilYolu("", k)]; };

/* ---------- Əsas səhifə ---------- */
if ($("siyahi")) {
  const siyahi = $("siyahi");
  if (typeof ELANLAR === "undefined") {
    siyahi.innerHTML = '<div class="bos"><h2>Elanlar açılmadı</h2><p>elanlar.js faylında səhv var. Faylın ilk sətri (const ELANLAR = String.raw və tərs dırnaq) və son sətri yerində olmalıdır, elanların içində isə tərs dırnaq (&#96;) işarəsi olmamalıdır.</p></div>';
  } else {
    const elanlar = oxu(ELANLAR).map(e => ({ ...e, k: katTap(e.kat), t: tarixOxu(e.tarix), on: heMi(e.on), rek: heMi(e.rek), num: heMi(e.num), mak: heMi(e.mak) }))
      .sort((a, b) => b.on - a.on || (b.t || 0) - (a.t || 0));
    for (const e of elanlar) {
      e.sh = sade(e.seher || "");
      e.axtar = sade([e.basliq, e.tesvir, e.qiymet, e.seher, KAT[e.k] ? KAT[e.k].ad : ""].join(" "));
    }
    let kat = KAT[location.hash.slice(1)] ? location.hash.slice(1) : "", seh = "";
    const uygun = (e, k) => (!yalniz || sevimli.includes(acar(e))) && (!k || e.k === k) && (!seh || e.sh.includes(sade(seh))) &&
      sade($("axtar").value).split(/\s+/).every(s => e.axtar.includes(s));
    // Seçilmişlər yalnız bu telefonun yaddaşında qalır
    let sevimli = []; try { sevimli = JSON.parse(localStorage.getItem("sevimli")) || []; } catch {}
    const acar = e => e.basliq + "|" + (e.tarix || "");
    let yalniz = false;
    const kart = e => {
      const sl = sekiller(e.sekil, e.k), uzun = (e.tesvir || "").length > 75;
      return `<article class="kart k-${e.k}${e.on ? " on" : ""}"><div class="foto"><button type="button" class="bax" data-qal="${esc(JSON.stringify(sl))}" data-ad="${esc(e.basliq)}" data-k="${e.k}" aria-label="Şəkillərə bax: ${esc(e.basliq)}"><img src="${esc(sl[0])}" data-k="${e.k}" alt="" loading="lazy">${sl.length > 1 ? `<span>${sl.length} şəkil</span>` : ""}</button><button type="button" class="urek" data-sev="${esc(acar(e))}" aria-pressed="${sevimli.includes(acar(e))}" aria-label="Seçilmişlərə əlavə et"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7.400 4.200 4.200 0 0 1 20 9.200C20 15 12 20 12 20z"/></svg></button></div>
<div class="esas"><div class="nisanlar">${e.on ? '<span class="nisan">Önə çəkilib</span>' : ""}${e.rek ? '<span class="nisan rek">Reklam</span>' : ""}${e.mak ? '<span class="nisan mak">Makler</span>' : ""}${e.num ? '<span class="nisan num">Nümunə</span>' : ""}</div>
<h3>${esc(e.basliq)}</h3><p class="qiy">${esc(e.qiymet || "Razılaşma ilə")}</p><p class="yer">${[e.seher, tarixYaz(e.t)].filter(Boolean).map(esc).join(", ")}</p></div>
<div class="tes">${e.tesvir ? `<p class="${uzun ? "kisa" : ""}">${esc(e.tesvir)}</p>${uzun ? '<button type="button" data-ac aria-expanded="false">Ardını oxu</button>' : ""}` : ""}</div>
<div class="alt">${nomre(e.wa) && !e.num
  ? `<a class="duyme wa" target="_blank" rel="noopener" href="${esc(wa(nomre(e.wa), "Salam! Naxçıvan Tələbə Elanları saytındakı elanınıza görə yazıram: " + e.basliq))}">${WAIKON}WhatsApp-da yaz</a>`
  : `<button type="button" class="duyme wa" data-yox="${e.num ? "n" : "y"}">${WAIKON}WhatsApp-da yaz</button>`}</div></article>`;
    };
    const ciz = () => {
      $("kateqoriyalar").innerHTML = Object.entries(KAT).map(([k, v]) => `<button type="button" id="k-${k}" data-k="${k}" aria-pressed="${kat === k}" class="k-${k}"><svg viewBox="0 0 48 48" aria-hidden="true">${UZ[k]}</svg><span><i class="uzun">${v.ad}</i><i class="qisa" aria-hidden="true">${v.qisa}</i><small>${elanlar.filter(e => uygun(e, k)).length} elan</small></span></button>`).join("");
      $("seherler").innerHTML = ["", ...seherler].map((s, i) => `<button type="button" id="s-${i}" data-s="${esc(s)}" aria-pressed="${seh === s}">${esc(s || "Hamısı")}</button>`).join("") + `<button type="button" id="s-sev" data-sevimli="1" aria-pressed="${yalniz}">Seçilmişlər${sevimli.length ? " (" + sevimli.length + ")" : ""}</button>`;
      const l = elanlar.filter(e => uygun(e, kat)), filtr = yalniz || kat || seh || $("axtar").value.trim();
      $("say").textContent = l.length + " elan";
      $("temizle").hidden = !filtr;
      siyahi.innerHTML = l.map(kart).join("") || `<div class="bos"><h2>${filtr ? "Uyğun elan tapılmadı" : "Hələ elan yoxdur"}</h2><p>${filtr ? (yalniz && !sevimli.length ? "Bəyəndiyin elanda ürəyə bas, burada qalsın." : "Başqa söz yazın və ya filtri təmizləyin.") : "İlk elanı siz verin."}</p><a class="duyme" href="elan-ver.html">Elan ver</a></div>`;
      olc();
    };
    // "Ardını oxu" yalnız mətn sığmayanda görünür
    function olc() { siyahi.querySelectorAll(".kisa").forEach(p => { p.nextElementSibling.hidden = p.scrollHeight <= p.clientHeight + 1; }); }
    addEventListener("resize", olc);
    if (document.fonts) document.fonts.ready.then(olc);
    const sec = (ev, f) => { const b = ev.target.closest("button"); if (b) { f(b.dataset); ciz(); $(b.id).focus({ preventScroll: true }); } };
    $("kateqoriyalar").addEventListener("click", ev => sec(ev, d => { kat = kat === d.k ? "" : d.k; }));
    $("seherler").addEventListener("click", ev => sec(ev, d => { if (d.sevimli) yalniz = !yalniz; else seh = d.s; }));
    $("axtar").addEventListener("input", ciz);
    $("axtarForm").addEventListener("submit", ev => { ev.preventDefault(); $("axtar").blur(); siyahi.scrollIntoView(); });
    $("temizle").addEventListener("click", () => { yalniz = false; kat = seh = $("axtar").value = ""; ciz(); });
    /* Şəkil qalereyası */
    const qs = $("qalSira"), qi = () => Math.round(qs.scrollLeft / (qs.clientWidth || 1));
    const qYaz = () => { const n = qs.children.length, i = qi(); $("qSay").textContent = n > 1 ? (i + 1) + " / " + n : ""; $("qEvvel").disabled = i <= 0; $("qSonra").disabled = i >= n - 1; };
    const qGet = d => qs.scrollTo({ left: (qi() + d) * qs.clientWidth, behavior: "smooth" });
    const qalAc = d => {
      const l = JSON.parse(d.qal);
      qs.innerHTML = l.map((s, i) => `<img src="${esc(s)}" data-k="${esc(d.k)}" alt="${esc(d.ad)}, şəkil ${i + 1}">`).join("");
      $("qEvvel").hidden = $("qSonra").hidden = l.length < 2;
      $("qalereya").showModal(); qs.scrollLeft = 0; qYaz();
    };
    qs.addEventListener("scroll", qYaz);
    $("qEvvel").addEventListener("click", () => qGet(-1)); $("qSonra").addEventListener("click", () => qGet(1));
    $("qalereya").addEventListener("keydown", ev => { const d = { ArrowLeft: -1, ArrowRight: 1 }[ev.key]; if (d) { ev.preventDefault(); qGet(d); } });
    $("qalereya").addEventListener("click", ev => { if (ev.target === $("qalereya")) $("qalereya").close(); });
    const klik = ev => {
      const b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.qal) qalAc(b.dataset);
      else if (b.dataset.sev !== undefined) {
        const a = b.dataset.sev, var_ = sevimli.includes(a);
        sevimli = var_ ? sevimli.filter(x => x !== a) : [...sevimli, a];
        try { localStorage.setItem("sevimli", JSON.stringify(sevimli)); } catch {}
        b.setAttribute("aria-pressed", !var_);
        if (yalniz || b.closest("dialog")) ciz(); else $("s-sev").textContent = "Seçilmişlər" + (sevimli.length ? " (" + sevimli.length + ")" : "");
      } else if (b.dataset.yox) bildir(b.dataset.yox === "n" ? "Bu, nümunə elandır, ona görə nömrəsi yoxdur. Real elanda bu düymə elan sahibinin WhatsApp-ını açır." : "Bu elanda WhatsApp nömrəsi düzgün yazılmayıb.");
      else { const q = b.previousElementSibling.classList.toggle("kisa"); b.textContent = q ? "Ardını oxu" : "Yığ"; b.setAttribute("aria-expanded", !q); }
    };
    siyahi.addEventListener("click", klik); $("suprizElan").addEventListener("click", klik);
    /* Təsadüfi elan */
    let sonuncu = null;
    const cek = () => {
      const l = elanlar.filter(e => e !== sonuncu || elanlar.length === 1);
      if (!l.length) { bildir("Hələ elan yoxdur."); return; }
      sonuncu = l[Math.floor(Math.random() * l.length)];
      $("suprizElan").innerHTML = kart(sonuncu).replace(' loading="lazy"', "");
      if (!$("suprizPencere").open) $("suprizPencere").showModal();
      const p = $("suprizElan").querySelector(".kisa"); if (p) { p.classList.remove("kisa"); p.nextElementSibling.remove(); }
    };
    $("supriz").addEventListener("click", cek); $("yeneSupriz").addEventListener("click", cek);
    // Şəkil tapılmasa, kateqoriyanın öz şəkli göstərilir
    for (const yer of [siyahi, qs, $("suprizElan")]) yer.addEventListener("error", ev => { const i = ev.target; if (i.tagName === "IMG" && !i.dataset.e) { i.dataset.e = 1; i.src = sekilYolu("", i.dataset.k); } }, true);
    ciz();
  }
}

/* ---------- Elan ver ---------- */
if ($("elanForm")) {
  const f = $("elanForm"), SAHE = ["fBasliq","fSeher","fHaradan","fHaraya","fQiymet","fTesvir","fNomre"];
  $("fKat").innerHTML = Object.entries(KAT).map(([k, v]) => `<label><input type="radio" name="kat" id="fk-${k}" value="${k}">${v.ad}</label>`).join("");
  for (const i of ["fSeher","fHaradan","fHaraya"]) $(i).innerHTML = seherler.map(s => `<option>${esc(s)}</option>`).join("");
  $("fHaraya").selectedIndex = 1;
  const kat = () => (f.querySelector("[name=kat]:checked") || {}).value || "";
  const uygunlas = () => { const y = kat() === "yol"; $("tekSeher").hidden = y; $("yolSeher").hidden = !y; $("maklerSahe").hidden = kat() !== "ev"; $("ipucu").textContent = kat() ? KAT[kat()].ipucu : ""; };
  const saxla = () => { try { sessionStorage.setItem("elan", JSON.stringify([kat(), ...SAHE.map(i => $(i).value)])); } catch {} };
  try { const d = JSON.parse(sessionStorage.getItem("elan")); if (d) { if (KAT[d[0]]) $("fk-" + d[0]).checked = true; SAHE.forEach((i, n) => { $(i).value = d[n + 1]; }); } } catch {}
  uygunlas();
  f.addEventListener("input", () => { uygunlas(); saxla(); });
  // Elan faylını poza biləcək işarələri təmizləyir
  const tem = id => $(id).value.replace(/`/g, "'").replace(/\$\{/g, "$ {").replace(/\s+/g, " ").trim();
  let metn = "";
  f.addEventListener("submit", ev => {
    ev.preventDefault();
    const k = kat(), y = k === "yol"; let ilk = null;
    const yoxla = (duz, x, el) => { $(x).hidden = duz; if (el.type !== "radio") el.setAttribute("aria-invalid", !duz); if (!duz && !ilk) ilk = el; };
    yoxla(!!k, "xKat", $("fk-ev"));
    yoxla(tem("fBasliq").length >= 5, "xBasliq", $("fBasliq"));
    yoxla(!y || $("fHaradan").value !== $("fHaraya").value, "xYol", $("fHaraya"));
    yoxla(!!tem("fQiymet"), "xQiymet", $("fQiymet"));
    yoxla(tem("fTesvir").length >= 10, "xTesvir", $("fTesvir"));
    yoxla(!!nomre($("fNomre").value), "xNomre", $("fNomre"));
    yoxla($("fRazi").checked, "xRazi", $("fRazi"));
    if (ilk) { ilk.focus(); ilk.scrollIntoView({ block: "center" }); return; }
    const b = new Date(), iki = n => String(n).padStart(2, "0");
    metn = ["Kateqoriya: " + { ev: "ev", esya: "əşya", is: "iş", yol: "yol" }[k], "Başlıq: " + tem("fBasliq"), "Qiymət: " + tem("fQiymet"),
      "Şəhər: " + (y ? $("fHaradan").value + " - " + $("fHaraya").value : $("fSeher").value),
      "Tarix: " + [iki(b.getDate()), iki(b.getMonth() + 1), b.getFullYear()].join("."), "WhatsApp: " + nomre($("fNomre").value),
      "Şəkil: " + ($("fSekil").checked ? "ayrıca göndərilir" : "yoxdur"), ...(k === "ev" && $("fMakler").checked ? ["Makler: bəli"] : []), "Təsvir: " + tem("fTesvir")].join("\n");
    $("mesaj").textContent = metn;
    $("neticeMetn").textContent = menim ? "WhatsApp açılanda “Göndər” düyməsini bas." + ($("fSekil").checked ? " Sonra şəkli də həmin söhbətə göndər." : "") + " Açılmayıbsa, aşağıdakı düymə ilə aç." : YOX;
    $("yenidenAc").hidden = !menim;
    $("netice").hidden = false; $("netice").focus({ preventScroll: true }); $("netice").scrollIntoView();
    if (menim) { const u = wa(menim, metn); $("yenidenAc").href = u; if (!window.open(u, "_blank")) location.href = u; }
  });
  $("kopyala").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(metn); $("kopyala").textContent = "Kopyalandı"; setTimeout(() => { $("kopyala").textContent = "Mətni kopyala"; }, 2000); }
    catch { getSelection().selectAllChildren($("mesaj")); bildir("Avtomatik kopyalanmadı. Mətn seçildi, özünüz kopyalayın."); }
  });
  $("yeniElan").addEventListener("click", () => { try { sessionStorage.removeItem("elan"); } catch {} f.reset(); $("fHaraya").selectedIndex = 1; uygunlas(); $("netice").hidden = true; scrollTo(0, 0); });
}

/* ---------- Qiyməti göstər ---------- */
document.querySelectorAll("[data-qiymet]").forEach(b => b.addEventListener("click", () => {
  b.hidden = true; b.nextElementSibling.hidden = false; b.nextElementSibling.focus({ preventScroll: true });
}));

/* ---------- Sizin nömrənizə yazan düymələr ---------- */
document.querySelectorAll("[data-wa]").forEach(a => {
  if (menim) { a.href = wa(menim, a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; }
  else { a.setAttribute("role", "button"); a.tabIndex = 0; a.addEventListener("click", () => bildir(YOX)); a.addEventListener("keydown", e => { if (e.key === "Enter") bildir(YOX); }); }
});
}
