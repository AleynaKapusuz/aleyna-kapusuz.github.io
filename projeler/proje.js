/* Proje sayfasını projeler.js'teki bilgiden kurar. Sayfa: <body data-proje="oee"> */
(function () {
  try { sessionStorage.setItem("acildi", "1"); } catch (e) {}   // ana sayfaya dönünce açılış ekranı çıkmasın
  const L = window.PROJELER || [];
  const i = L.findIndex(p => p.id === document.body.dataset.proje);
  const p = L[i];
  const e = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const yer = document.getElementById("sayfa");
  if (!p) { yer.innerHTML = '<p style="padding:40px">Proje bulunamadı. <a href="../index.html#projects">Projelere dön</a></p>'; return; }
  document.title = p.baslik + " — Aleyna Kapusuz";

  // Başlığın son kelimesi alt satırda, gold italik
  const kelimeler = p.baslik.trim().split(/\s+/);
  const son = kelimeler.length > 1 ? kelimeler.pop() : "";
  const bas = kelimeler.join(" ");

  const onceki = L[(i - 1 + L.length) % L.length], sonraki = L[(i + 1) % L.length];
  // Açıklama "; " ve cümle sonlarından maddelere bölünür
  const maddeler = s => String(s || "").split(/;\s+|\.\s+(?=[A-ZÇĞİÖŞÜ])/).map(x => x.trim().replace(/\.$/, "")).filter(Boolean)
    .map(x => x.charAt(0).toLocaleUpperCase("tr") + x.slice(1));
  const toplam = String((p.adimlar || []).length).padStart(2, "0");
  const adim = (a, n) => {
    const m = a.cozum && a.cozum.length ? a.cozum : maddeler(a.aciklama);
    return `
    <article class="adim">
      <div class="foto" data-resim="${e(a.resim)}" data-no="${n + 1}"></div>
      <div class="metin">
        <div class="adim-ust">${String(n + 1).padStart(2, "0")} / ${toplam} · ${e(p.kategori)}</div>
        ${a.baslik ? `<h3>${e(a.baslik)}</h3>` : ""}
        ${a.alt ? `<p class="alt-yazi">${e(a.alt)}</p>` : ""}
        ${a.soru ? `<div class="soru"><b>Sorun</b><p>${e(a.soru)}</p></div>` : ""}
        ${m.length ? `${a.soru ? '<b class="etk-baslik">Ne yaptım</b>' : ""}<ul class="tik">${m.map(x => `<li>${e(x)}</li>`).join("")}</ul>` : `<p class="yer">Açıklama yakında eklenecek.</p>`}
        ${a.sonuc ? `<div class="sonuc"><span>Sonuç</span><p>${e(a.sonuc)}</p></div>` : ""}
      </div>
    </article>`;
  };

  // Asistan sayfası: kapaktaki görsel destesi yerine el sallayan, soru cevaplayan robot
  const robot = p.robot ? `
    <div class="sahne robot-sahne">
      <div class="balonlar" aria-live="off"><div class="balon soran"></div><div class="balon veren"></div></div>
      <svg class="robot" viewBox="0 0 400 470" role="img" aria-label="El sallayan yapay zekâ asistanı">
        <defs>
          <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#dfe3ee"/><stop offset="1" stop-color="#959db6"/></linearGradient>
          <linearGradient id="ra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e6ba"/><stop offset="1" stop-color="#c0924a"/></linearGradient>
          <linearGradient id="rv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#262b3a"/><stop offset=".5" stop-color="#0b0d14"/><stop offset="1" stop-color="#05060a"/></linearGradient>
          <filter id="rp" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse class="r-golge" cx="200" cy="452" rx="92" ry="11" fill="#000" opacity=".55"/>
        <g class="r-govde">
          <g class="r-el">
            <path d="M118 296 Q66 300 62 240" fill="none" stroke="#1a1d28" stroke-width="22" stroke-linecap="round"/>
            <path d="M64 262 L60 208" stroke="url(#rg)" stroke-width="36" stroke-linecap="round"/>
            <path d="M44 188 H78" stroke="url(#ra)" stroke-width="9" stroke-linecap="round"/>
            <g stroke="#e6e9f2" stroke-width="13" stroke-linecap="round"><path d="M46 166 L36 132"/><path d="M58 162 L56 122"/><path d="M71 163 L76 126"/><path d="M80 174 L98 154"/></g>
            <rect x="38" y="152" width="46" height="36" rx="16" fill="url(#rg)"/>
          </g>
          <path d="M282 292 Q330 306 322 356" fill="none" stroke="#1a1d28" stroke-width="22" stroke-linecap="round"/>
          <path d="M325 332 L318 376" stroke="url(#rg)" stroke-width="36" stroke-linecap="round"/>
          <path d="M301 392 H335" stroke="url(#ra)" stroke-width="9" stroke-linecap="round"/>
          <rect x="296" y="394" width="42" height="34" rx="16" fill="url(#rg)"/>
          <rect x="176" y="238" width="48" height="36" rx="10" fill="#1a1d28"/>
          <path d="M120 292 Q120 262 152 262 H248 Q280 262 280 292 V350 Q280 428 200 428 Q120 428 120 350 Z" fill="url(#rg)"/>
          <path d="M128 366 Q200 398 272 366" fill="none" stroke="#7e869e" stroke-width="3" opacity=".6"/>
          <circle cx="200" cy="322" r="25" fill="#10131c" stroke="url(#ra)" stroke-width="5"/>
          <path class="r-kalp" d="M189 322 h6 l4 -10 l6 20 l4 -10 h5" fill="none" stroke="#7fe9ff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#rp)"/>
          <g class="r-bas">
            <path d="M200 62 V34" stroke="#aeb5c8" stroke-width="7" stroke-linecap="round"/><circle class="r-isik" cx="200" cy="26" r="12" fill="url(#ra)" filter="url(#rp)"/>
            <rect x="60" y="116" width="40" height="78" rx="19" fill="url(#ra)"/><rect x="300" y="116" width="40" height="78" rx="19" fill="url(#ra)"/>
            <rect x="76" y="58" width="248" height="190" rx="78" fill="url(#rg)"/>
            <rect x="102" y="88" width="196" height="132" rx="52" fill="url(#rv)"/>
            <path d="M126 116 Q142 99 176 99" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".22"/>
            <g class="r-goz" fill="#7fe9ff" filter="url(#rp)"><ellipse class="r-kirp" cx="156" cy="146" rx="17" ry="20"/><ellipse class="r-kirp" cx="244" cy="146" rx="17" ry="20"/><path class="r-agiz" d="M180 178 Q200 200 220 178 Z" stroke="#7fe9ff" stroke-width="5" stroke-linejoin="round"/></g>
            <path d="M322 186 Q318 236 262 238" fill="none" stroke="#1a1d28" stroke-width="7" stroke-linecap="round"/><rect x="240" y="229" width="32" height="17" rx="8" fill="#1a1d28"/>
          </g>
        </g>
      </svg>
    </div>` : "";

  yer.outerHTML = `
  <section class="giris"><div class="kap">
    <div>
      <a class="geri" href="../index.html#projects"><span aria-hidden="true">←</span> Tüm projeler</a>
      <div class="ust-bilgi"><span>Proje ${e(p.no)}</span><span class="ayr">/</span><span>${e(p.kategori)}</span>${p.canli ? '<span class="canli"><i></i>Canlıda</span>' : ""}</div>
      <h1>${e(bas)}${son ? ` <em>${e(son)}</em>` : ""}</h1>
      <p class="ozet">${e(p.ozet)}</p>
      <a class="incele" href="#icerik">Projeyi incele <span aria-hidden="true">↓</span></a>
    </div>
    ${robot || `<div class="sahne">
      <div class="deste" title="Sonraki görsel"></div>
      <div class="kumanda">
        <button class="ok" type="button" aria-label="Önceki görsel">←</button>
        <span class="sayac">01 / 01</span>
        <button class="ok" type="button" aria-label="Sonraki görsel">→</button>
        <button class="dur" type="button">Ⅱ Durdur</button>
      </div>
    </div>`}
  </div></section>
  <section class="bilgi"><div class="kap">
    ${p.sorun ? `<div class="zorluk"><b>Zorluk</b><p>${e(p.sorun)}</p></div>` : ""}
    ${p.etki ? `<div class="etki"><span>Etki</span><p>${e(p.etki)}</p></div>` : ""}
    <div class="etiketler">${(p.etiketler || []).map(t => `<span>${e(t)}</span>`).join("")}</div>
  </div></section>
  <main class="adimlar" id="icerik"><div class="kap">
    <p class="bolum-bas">Proje içeriği</p>
    <h2 class="bolum-baslik">Adım adım</h2>
    <div class="liste">${(p.adimlar || []).map(adim).join("")}</div>
    <nav class="gezinti">
      <a href="${onceki.id}.html"><small>← Önceki proje</small><strong>${e(onceki.baslik)}</strong></a>
      <a href="${sonraki.id}.html"><small>Sonraki proje →</small><strong>${e(sonraki.baslik)}</strong></a>
    </nav>
  </div></main>
  <footer class="alt"><div class="kap">© ${new Date().getFullYear()} Aleyna Kapusuz · Yapay Zekâ &amp; Yazılım Mühendisi</div></footer>
  <div class="buyut" id="buyut"><img alt=""></div>`;

  // Fotoğraf yoksa yerine "buraya fotoğraf gelecek" kutusu
  document.querySelectorAll(".foto").forEach(f => {
    const img = new Image();
    img.alt = (p.adimlar[f.dataset.no - 1] || {}).baslik || p.baslik;
    img.onload = () => { f.innerHTML = ""; f.appendChild(img); };
    img.onerror = () => { f.classList.add("bos"); f.innerHTML = `<b>Fotoğraf ${f.dataset.no}</b><span>Bu dosyayı ekleyin:</span><code>projeler/${e(f.dataset.resim)}</code>`; };
    img.src = f.dataset.resim;
  });

  if (robot) robotuKonustur(); else desteyiKur();

  // Robot: soru yazılır, düşünür, cevap yazılır; gözler fareyi izler
  function robotuKonustur() {
    const s = document.querySelector(".soran"), c = document.querySelector(".veren"), r = document.querySelector(".robot"), goz = r.querySelector(".r-goz");
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) { s.textContent = p.robot[0].s; c.textContent = p.robot[0].c; s.classList.add("ac"); c.classList.add("ac"); return; }
    const bekle = ms => new Promise(ok => setTimeout(ok, ms));
    const yazdir = async (el, metin, hiz) => { el.textContent = ""; el.classList.add("ac"); for (const h of metin) { el.textContent += h; await bekle(hiz); } };
    addEventListener("mousemove", ev => { const k = r.getBoundingClientRect(), x = ev.clientX - k.left - k.width / 2, y = ev.clientY - k.top - k.height * .3, u = Math.hypot(x, y) || 1, g = Math.min(9, u / 40); goz.style.transform = `translate(${x / u * g}px,${y / u * g}px)`; });
    (async () => {
      await yazdir(c, "Merhaba! Makinelerle ilgili aklına takılanı bana sorabilirsin.", 24);
      await bekle(2200);
      for (let n = 0; ; n = (n + 1) % p.robot.length) {
        s.classList.remove("ac"); c.classList.remove("ac"); await bekle(450);
        await yazdir(s, p.robot[n].s, 32); await bekle(350);
        c.innerHTML = '<span class="dusun"><i></i><i></i><i></i></span>'; c.classList.add("ac"); await bekle(1100);
        r.classList.add("konusuyor"); await yazdir(c, p.robot[n].c, 20); r.classList.remove("konusuyor");
        await bekle(4200);
      }
    })();
  }

  function desteyiKur() {
  // Giriş: adım fotoğrafları üst üste, sırayla döner (yüklenemeyenler atlanır, hiçbiri yoksa kapak)
  const giris = document.querySelector(".giris"), deste = giris.querySelector(".deste"), sayac = giris.querySelector(".sayac"), dur = giris.querySelector(".dur");
  const azalt = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let gorseller = [], at = 0, durdu = azalt, ustte = false;
  const kaynaklar = (p.adimlar || []).map(a => a.resim).filter(Boolean);
  const yukle = src => new Promise(ok => { const im = new Image(); im.onload = () => ok(src); im.onerror = () => ok(null); im.src = src; });
  Promise.all(kaynaklar.map(yukle)).then(liste => {
    liste = liste.filter(Boolean);
    if (!liste.length && p.kapak) liste = [p.kapak];
    deste.innerHTML = liste.map((s, n) => `<img src="${e(s)}" alt="${e(p.baslik)} — görsel ${n + 1}">`).join("");
    gorseller = [...deste.children];
    giris.querySelector(".kumanda").hidden = gorseller.length < 2;
    goster(0);
  });
  function goster(n) {
    if (!gorseller.length) return;
    at = (n + gorseller.length) % gorseller.length;
    gorseller.forEach((g, j) => { const d = (j - at + gorseller.length) % gorseller.length; g.dataset.pos = d === gorseller.length - 1 && gorseller.length > 3 ? "out" : d; });
    const t = String(gorseller.length).padStart(2, "0");
    sayac.textContent = String(at + 1).padStart(2, "0") + " / " + t;
  }
  const oklar = giris.querySelectorAll(".ok");
  oklar[0].onclick = () => goster(at - 1);
  oklar[1].onclick = () => goster(at + 1);
  deste.onclick = () => goster(at + 1);
  const yaz = () => { giris.classList.toggle("durdu", durdu); dur.textContent = durdu ? "▷ Oynat" : "Ⅱ Durdur"; };
  dur.onclick = () => { durdu = !durdu; yaz(); };
  deste.onmouseenter = () => ustte = true; deste.onmouseleave = () => ustte = false;
  let sx = null;
  deste.addEventListener("touchstart", ev => sx = ev.touches[0].clientX, { passive: true });
  deste.addEventListener("touchend", ev => { if (sx === null) return; const d = sx - ev.changedTouches[0].clientX; if (Math.abs(d) > 45) goster(at + Math.sign(d)); sx = null; });
  setInterval(() => { const r = giris.getBoundingClientRect(); if (!durdu && !ustte && !document.hidden && r.bottom > 0 && r.top < innerHeight) goster(at + 1); }, 3800);
  yaz();
  document.addEventListener("keydown", ev => {
    if ((ev.key === "ArrowRight" || ev.key === "ArrowLeft") && giris.getBoundingClientRect().bottom > 120) goster(at + (ev.key === "ArrowRight" ? 1 : -1));
  });
  }

  // Fotoğrafa tıklayınca büyüt
  const b = document.getElementById("buyut");
  document.addEventListener("click", ev => {
    const f = ev.target.closest(".foto:not(.bos)");
    if (f && f.querySelector("img")) { b.querySelector("img").src = f.querySelector("img").src; b.classList.add("acik"); }
    else if (ev.target.closest("#buyut")) b.classList.remove("acik");
  });
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape") b.classList.remove("acik");
  });

  // Adımlar ekrana girince yumuşakça belirsin
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("gorundu"); io.unobserve(x.target); } }), { threshold: .15 });
  document.querySelectorAll(".adim").forEach(a => io.observe(a));
})();

/* Üst menü: ana sayfadakiyle aynı, her proje sayfasında */
(function () {
  const bolum = [["about", "Hakkımda"], ["projects", "Projeler"], ["process", "Yaklaşımım"], ["model", "Yapay zekâ"], ["education", "Eğitim"], ["experience", "Deneyim"], ["tech", "Teknolojiler"], ["certificates", "Sertifikalar"], ["contact", "İletişim"]];
  const nav = document.createElement("nav");
  nav.className = "menu";
  nav.innerHTML = `<div class="menu-ic"><a class="menu-ad" href="../index.html">AK<span>.</span></a>
    <div class="menu-baglar">${bolum.map(([id, ad]) => `<a href="../index.html#${id}">${ad}</a>`).join("")}</div>
    <button class="menu-ac" type="button" aria-label="Menüyü aç" aria-expanded="false"><span></span><span></span><span></span></button></div>`;
  document.body.prepend(nav);
  const btn = nav.querySelector(".menu-ac");
  btn.addEventListener("click", () => { const o = nav.classList.toggle("acik"); btn.setAttribute("aria-expanded", o); btn.setAttribute("aria-label", o ? "Menüyü kapat" : "Menüyü aç"); });
  document.addEventListener("click", (ev) => { if (!nav.contains(ev.target)) nav.classList.remove("acik"); });
})();
