let data = DEFAULT, ed = false;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const url = u => /^(https?:|mailto:|tel:)/i.test(u) ? u : '#';
const T = (tag, p, v, cls = '') => `<${tag} class="${cls}"${ed ? ` contenteditable="true" data-p="${p}"` : ''}>${esc(v)}</${tag}>`;
const L = (p, a) => ed ? `<div contenteditable="true" data-l="${p}" dir="auto">${esc(a.join(', '))}</div>` : `<div class="chips">${a.map(i => `<span class="chip">${esc(i)}</span>`).join('')}</div>`;
const X = (k, i) => ed ? `<button class="x" data-a="del" data-k="${k}" data-i="${i}">حذف</button>` : '';
const THEME0 = {bg:'#090B0E',card:'#121821',card2:'#192231',line:'#222d3d',gold:'#D4AF37',cy:'#00E5FF',gr:'#10B981',txt:'#EEF1F5',mut:'#9AA6B6',on:'#000000'};
const ICONS = {
  BE: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
  DB: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  SEC: '<path d="M12 3l8 3v6c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  UI: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"/>',
  OFC: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  x: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'
};
const ICON = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ICONS.x}</svg>`;
function applyTheme(d) { const t = {...THEME0, ...(d.theme || {})}; for (const k in t) document.documentElement.style.setProperty('--' + k, t[k]); }
const H = (eb, t, sub = '') => `<div class="sh"><span class="eb">${eb}</span><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div>`;

// ---- اللغة (عربي / إنجليزي) ----
const UI = {
  ar: {nav1: 'المشاريع', nav2: 'المهارات', nav3: 'المنهجية', nav4: 'الأسئلة', nav5: 'التواصل', nav6: 'الشهادات', crEb: 'إنجازاتي', crT: 'الشهادات', crS: 'شهادات ودورات معتمدة', crV: 'عرض الشهادة', contactMe: 'تواصل معي', viewProjects: 'شاهد المشاريع',
    pEb: 'أعمالي', pT: 'المشاريع', pS: 'مشاريع Backend حقيقية بكود موثّق', sEb: 'ما أتقنه', sT: 'المهارات التقنية', mEb: 'كيف أعمل', mT: 'منهجية العمل', mS: 'من الفكرة إلى API جاهز وموثّق',
    fEb: 'أسئلة', fT: 'الأسئلة الشائعة', cEb: 'لنبدأ', cT: 'تواصل معي', cS: 'يسعدني تواصلك لمناقشة الفرص والمشاريع',
    cEmail: 'البريد الإلكتروني', cPhone: 'رقم الهاتف', cLi: 'لينكد إن', cGh: 'جيت هب', live: 'عرض مباشر', soon: 'المشاريع قيد التجهيز.', btn: 'EN', title: ''},
  en: {nav1: 'Projects', nav2: 'Skills', nav3: 'Process', nav4: 'FAQ', nav5: 'Contact', nav6: 'Certificates', crEb: 'Credentials', crT: 'Certificates', crS: 'Verified certificates and courses', crV: 'View credential', contactMe: 'Contact me', viewProjects: 'View Projects',
    pEb: 'My work', pT: 'Projects', pS: 'Real backend projects with documented code', sEb: 'What I master', sT: 'Technical Skills', mEb: 'How I work', mT: 'Work Methodology', mS: 'From idea to a ready, documented API',
    fEb: 'Questions', fT: 'Frequently Asked Questions', cEb: 'Let’s start', cT: 'Get in touch', cS: 'Happy to connect and discuss opportunities and projects',
    cEmail: 'Email', cPhone: 'Phone', cLi: 'LinkedIn', cGh: 'GitHub', live: 'Live demo', soon: 'Projects coming soon.', btn: 'عربي', title: 'Basem ELSokary | Backend Developer'}
};
const t = k => UI[lang][k];
const TITLE0 = document.title;
let lang = 'ar';
try { const q = new URLSearchParams(location.search).get('lang'); lang = q === 'en' || q === 'ar' ? q : localStorage.getItem('site-lang') === 'en' ? 'en' : 'ar'; } catch (e) {}
// يدمج النص الإنجليزي (data.en) فوق العربي: ما فيهوش ترجمة → يفضل العربي
function ov(b, o) {
  if (o == null || o === '') return b;
  if (b === undefined) return o;
  if (Array.isArray(b)) {
    if (!Array.isArray(o)) return b;
    if (b.length && typeof b[0] === 'object') return b.map((x, i) => ov(x, o[i]));
    return o.length && o.every(x => x != null && x !== '') ? o : b;
  }
  if (b && typeof b === 'object') { if (typeof o !== 'object') return b; const r = {...b}; for (const k in o) r[k] = ov(b[k], o[k]); return r; }
  return typeof o === typeof b ? o : b;
}
const view = () => lang === 'en' && data.en ? ov(data, data.en) : data;
const getP = (o, p) => p.split('.').reduce((x, k) => x == null ? x : x[k], o);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (!b) return;
  lang = b.dataset.lang === 'en' ? 'en' : 'ar';
  if (!ed) { try { localStorage.setItem('site-lang', lang); } catch (_) {} }
  render(); if (ed && typeof toast === 'function') toast(lang === 'en' ? 'وضع تعديل النسخة الإنجليزية' : 'وضع تعديل النسخة العربية');
});

// ---- أزرار المقدمة (قابلة للتحكم من المحرر) ----
const HB0 = (l = 'ar') => [{label: UI[l].viewProjects, href: '#projects', style: 'gold'}, {label: 'GitHub', href: '@github', style: 'dark'}, {label: 'LinkedIn', href: '@linkedin', style: 'dark'}];
const hcol = v => /^#[0-9a-f]{3,8}$/i.test(v || '') ? v : '';
const hsrc = s => /^\s*(javascript|vbscript):/i.test(s || '') ? '' : (s || '');
function hlink(h) { const c = data.contact || {}; h = h === '@github' ? c.github : h === '@linkedin' ? c.linkedin : h; h = String(h || '').trim(); return !h || /^(javascript|data|vbscript):/i.test(h) ? '#' : h; }
function heroBtns() {
  const L = view().heroBtns || HB0(lang);
  return L.map((b, i) => {
    const bg = hcol(b.bg), tx = hcol(b.color), bd = hcol(b.border) || bg;
    const st = [bg && `background:${bg}`, tx && `color:${tx}`, bd && `border-color:${bd}`].filter(Boolean).join(';');
    const sz = Math.min(80, Math.max(12, +b.imgSize || 22));
    const inner = (b.img ? `<img class="bi" src="${esc(hsrc(b.img))}" alt="" style="height:${sz}px">` : '') + esc(b.label);
    const cls = `btn${b.style === 'gold' ? ' gold' : ''}`, sa = st ? ` style="${st}"` : '';
    if (ed) return `<a class="${cls}" role="button" data-a="hbtn" data-i="${i}"${sa}>${inner || '(فارغ)'}</a>`;
    const h = hlink(b.href), ext = /^https?:/i.test(h);
    return `<a class="${cls}" href="${esc(h)}"${ext ? ' target="_blank" rel="noopener"' : ''}${sa}>${inner}</a>`;
  }).join('') + (ed ? `<button class="btn" data-a="hadd">+ زر جديد</button><button class="btn gold" data-a="hpanel">تحكم بالأزرار</button>` : '');
}

const FB = {badge: 'Backend Developer · Cybersecurity', headline1: 'أبني أنظمة خلفية', headline2: 'آمنة وقابلة للتوسع', tagline: '', role: '', bio: '', quote: '', footer: '', name: 'Basem ELSokary', steps: [], faq: [], skills: [], projects: [], certs: [], contact: {}};
function render() {
  for (const k in FB) if (data[k] == null) data[k] = FB[k];
  const d = view(), c = d.contact, [f, ...r] = d.name.split(' ');
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl'; if (!ed) document.title = lang === 'en' ? t('title') : TITLE0;
  applyTheme(d);
  const pr = d.projects.map((p, i) => {
    const ban = p.banner ? `<div class="banner"><img src="${esc(p.banner)}" alt="${esc(p.title)}" loading="lazy" onerror="this.parentNode.style.display='none'"></div>`
      : ed ? `<div class="banner ph" data-a="banner" data-i="${i}">+ أضف صورة بانر للمشروع</div>` : '';
    return `<article class="card proj${ban ? '' : ' nb'}">${ban}<div class="pb">${X('projects', i)}
      ${T('h3', `projects.${i}.title`, p.title)}${T('p', `projects.${i}.desc`, p.desc)}${L(`projects.${i}.tags`, p.tags)}
      <div class="links">${p.github ? `<a class="btn" href="${esc(url(p.github))}" target="_blank" rel="noopener">GitHub</a>` : ''}${p.demo ? `<a class="btn gold" href="${esc(url(p.demo))}" target="_blank" rel="noopener">${t('live')}</a>` : ''}
      ${ed ? `<button class="btn" data-a="plink" data-i="${i}">الروابط</button><button class="btn" data-a="banner" data-i="${i}">البانر</button>${p.banner ? `<button class="btn" data-a="nobanner" data-i="${i}">إزالة البانر</button>` : ''}` : ''}</div></div></article>`;
  }).join('') || `<div class="empty">${t('soon')}</div>`;
  const sk = d.skills.map((s, i) => `<div class="card">${X('skills', i)}<div class="sk"><div class="simg"${ed ? ` data-a="simg" data-i="${i}" title="اضغط لتغيير الصورة (مربعة 1:1)"` : ''}>${ICON(s.icon)}${s.img ? `<img src="${esc(s.img)}" alt="" loading="lazy" onerror="this.style.display='none'">` : ''}</div>${T('h3', `skills.${i}.title`, s.title)}</div>${L(`skills.${i}.items`, s.items)}</div>`).join('');
  const cr = d.certs.map((x, i) => {
    const im = x.img ? `<img src="${esc(hsrc(x.img))}" alt="${esc(x.title)}" loading="lazy" onerror="this.style.display='none'">` : '';
    const pic = im ? (!ed && x.link ? `<a class="cimg" href="${esc(hlink(x.link))}" target="_blank" rel="noopener">${im}</a>` : `<div class="cimg"${ed ? ` data-a="cimg" data-i="${i}" title="اضغط لتغيير الصورة"` : ''}>${im}</div>`)
      : ed ? `<div class="cimg ph" data-a="cimg" data-i="${i}">+ أضف صورة الشهادة</div>` : '';
    return `<article class="card cert">${X('certs', i)}${pic}${T('h3', `certs.${i}.title`, x.title)}${ed || x.issuer ? T('p', `certs.${i}.issuer`, x.issuer, 'iss') : ''}${ed || x.date ? T('p', `certs.${i}.date`, x.date, 'cd') : ''}
      ${!ed && x.link ? `<a class="btn" href="${esc(hlink(x.link))}" target="_blank" rel="noopener">${t('crV')}</a>` : ''}
      ${ed ? `<div class="links"><button class="btn" data-a="clink" data-i="${i}">رابط التحقق</button><button class="btn" data-a="cimg" data-i="${i}">الصورة</button>${x.img ? `<button class="btn" data-a="cnoimg" data-i="${i}">إزالة الصورة</button>` : ''}</div>` : ''}</article>`;
  }).join('') || `<div class="empty">اضغط "+ شهادة" من الشريط السفلي لإضافة أول شهادة.</div>`;
  const st = d.steps.map((s, i) => `<div class="card step">${X('steps', i)}<div class="n">${i + 1}</div>${T('h3', `steps.${i}.title`, s.title)}${T('p', `steps.${i}.desc`, s.desc)}</div>`).join('');
  const fq = d.faq.map((q, i) => ed
    ? `<div class="card">${X('faq', i)}${T('h3', `faq.${i}.q`, q.q)}${T('p', `faq.${i}.a`, q.a)}</div>`
    : `<details><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('');
  const ct = [['@', t('cEmail'), 'email', 'mailto:' + c.email], ['TEL', t('cPhone'), 'phone', 'tel:' + c.phone], ['in', t('cLi'), 'linkedinLabel', c.linkedin], ['GH', t('cGh'), 'githubLabel', c.github]]
    .map(([ic, lb, k, h]) => `<${ed ? 'div' : 'a'} class="card c"${ed ? '' : ` href="${esc(url(h))}"${k.includes('Label') ? ' target="_blank" rel="noopener"' : ''}`}><span class="ico">${ic}</span><div><small>${lb}</small>${T('strong', 'contact.' + k, c[k], 'ltr')}</div></${ed ? 'div' : 'a'}>`).join('');

  document.getElementById('app').innerHTML = `
<header><div class="wrap bar"><a href="#top" class="logo">${esc(f)} <b>${esc(r.join(' '))}</b></a>
<nav><a href="#projects">${t('nav1')}</a><a href="#skills">${t('nav2')}</a>${d.certs.length || ed ? `<a href="#certs">${t('nav6')}</a>` : ''}<a href="#process">${t('nav3')}</a><a href="#faq">${t('nav4')}</a><a href="#contact">${t('nav5')}</a></nav>
<div class="hr">${data.en || ed ? `<button class="btn lang" data-lang="${lang === 'en' ? 'ar' : 'en'}" aria-label="Language">${t('btn')}</button>` : ''}<a href="#contact" class="btn gold">${t('contactMe')}</a></div></div></header>

<section class="hero" id="top"${d.heroBg ? ` style="--hb:url(&quot;${esc(d.heroBg)}&quot;)"` : ''}><canvas id="net" aria-hidden="true"></canvas><div class="wrap hero-in">
 <div><span class="badge"><i></i>${T('span', 'badge', d.badge)}</span>
  <h1>${T('span', 'headline1', d.headline1)}${T('span', 'headline2', d.headline2, 'gold')}</h1>
  ${T('p', 'tagline', d.tagline, 'tag')}
  <div class="cta">${heroBtns()}</div></div>
 <div class="me"><div class="avatar"${ed ? ' data-a="photo" title="اضغط لتغيير الصورة"' : ''}><img src="${esc(d.photo || 'profile.jpg.jpeg')}" alt="${esc(d.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><b aria-hidden="true">BS</b></div>
  ${T('h3', 'name', d.name)}${T('p', 'role', d.role)}</div>
</div></section>

<section class="s" id="projects"><div class="wrap">${H(t('pEb'), t('pT'), t('pS'))}<div class="projs">${pr}</div></div></section>
<section class="s" id="skills"><div class="wrap">${H(t('sEb'), t('sT'))}<div class="grid">${sk}</div></div></section>
${d.certs.length || ed ? `<section class="s" id="certs"><div class="wrap">${H(t('crEb'), t('crT'), t('crS'))}<div class="grid">${cr}</div></div></section>` : ''}
<section class="s" id="process"><div class="wrap">${H(t('mEb'), t('mT'), t('mS'))}<div class="grid">${st}</div>
 <div class="card about">${T('p', 'bio', d.bio)}</div></div></section>
<section class="s" id="faq"><div class="wrap">${H(t('fEb'), t('fT'))}<div class="faq">${fq}</div></div></section>
<section class="s" id="contact"><div class="wrap"><div class="qb">${T('blockquote', 'quote', d.quote)}</div>${H(t('cEb'), t('cT'), t('cS'))}<div class="grid contact">${ct}</div></div></section>
<footer><div class="wrap">${T('span', 'footer', d.footer)}<span>${esc(d.name)}</span></div></footer>`;
  if (typeof fx === 'function') fx();
}
