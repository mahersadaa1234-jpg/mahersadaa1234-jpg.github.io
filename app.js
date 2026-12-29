'use strict';

// ==========================================
// عدّل بيانات موقعك هنا مباشرة (أي حقل فارغ '' يُخفى تلقائياً)
// ==========================================
const PROFILE = {
  nameEn: 'MAHER SADAA',
  nameAr: 'ماهر سعدة',
  tagline: 'أمن سيبراني • دعم تقني وصيانة • تطوير تطبيقات ومواقع',
  location: 'دمشق، سوريا',
  photo: 'maher.jpg',
  phone: '', // ضع رقمك بالصيغة الدولية مثل: +9639xxxxxxxx
  email: 'mahersadaa1234@gmail.com',
  socials: {
    instagram: '',
    facebook: '',
    github: 'https://github.com/mahersadaa1234-jpg',
    linkedin: '',
    telegram: '',
    x: ''
  },
  about: {
    bio: 'شغوف بالأمن السيبراني والصيانة البرمجية والمادية لأجهزة الحاسوب والهواتف الذكية. أعمل في الدعم التقني وتشخيص الأعطال، وأطوّر مهاراتي بشكل مستمر في البرمجة وأدوات الاستخبارات مفتوحة المصدر (OSINT).',
    education: [
      {
        title: 'الثانوية المهنية — اختصاص تقنيات حاسوب',
        note: 'تخرّج 2026'
      },
      {
        title: 'University of the People (UoPeople)',
        note: 'المسار التأسيسي في علوم الحاسوب (2026)'
      },
      {
        title: 'دورات تدريبية متخصصة',
        note: 'صيانة حواسب وهواتف (سوفت وير وهارد وير) • مبادئ C++'
      }
    ],
    skills: [
      'الأمن السيبراني و OSINT',
      'صيانة الحواسيب (سوفت وير / هارد وير)',
      'صيانة الهواتف الذكية',
      'الدعم التقني وتشخيص الأعطال',
      'Linux & Windows',
      'الشبكات و DNS',
      'Python / C# / SQL (مستوى متوسط)',
      'Git & GitHub'
    ]
  },
  projects: [
    {
      title: 'mcsOSINT',
      description: 'تطبيق سطح مكتب بلغة Python مخصّص لجمع وتحليل المعلومات من المصادر المفتوحة (OSINT) وربط الكيانات وإنشاء التقارير.',
      link: ''
    },
    {
      title: 'الدعم التقني وصيانة الأجهزة',
      description: 'تشخيص وإصلاح أعطال الحواسيب والهواتف الذكية (برمجياً ومادياً) وتنفيذ حلول الصيانة والإلكترونيات.',
      link: ''
    },
    {
      title: 'موقعي الشخصي (MAHER SADAA)',
      description: 'صفحة تعريفية شخصية متجاوبة لعرض النبذة والمشاريع والسيرة الذاتية ووسائل التواصل.',
      link: 'https://mahersadaa1234-jpg.github.io'
    }
  ],
  cvUrl: '' // بعد رفع ملف PDF بنفس المجلد اكتب اسمه هنا مثل: Maher-Sadaa-CV.pdf
};

// لا يُستخدم innerHTML إطلاقاً: كل النصوص تُضاف عبر textContent
const $ = (id) => document.getElementById(id);

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}

function icon(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(NS, 'use');
  use.setAttribute('href', `#${name}`);
  svg.append(use);
  return svg;
}

const safeHref = (url) =>
  /^(https:\/\/|mailto:|tel:|\/(?!\/)|\.\/|[\w.-]+\.(?:jpg|jpeg|png|webp|pdf)$)/i.test(url) ? url : '#';

const external = (url, props = {}, ...children) =>
  el('a', { href: safeHref(url), target: '_blank', rel: 'noopener noreferrer', ...props }, ...children);

const NETWORKS = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  telegram: 'Telegram',
  x: 'X'
};

/* ---------- العرض ---------- */
function linkItem(url, iconName, title, subtitle) {
  return el(
    'li',
    {},
    external(
      url,
      {},
      icon(iconName),
      el('span', {}, el('b', { textContent: title }), el('small', { textContent: subtitle }))
    )
  );
}

function renderPhoto(src, alt) {
  const img = $('avatar');
  img.alt = alt;
  if (!src) {
    img.hidden = true;
    return;
  }
  if (img.getAttribute('src') === src) return;
  img.hidden = true;
  img.onload = () => { img.hidden = false; };
  img.onerror = () => { img.hidden = true; }; // يبقى حرف M ظاهراً
  img.src = src;
  if (img.complete && img.naturalWidth > 0) img.hidden = false;
}

function render(p) {
  $('nameEn').textContent = p.nameEn;
  $('nameAr').textContent = p.nameAr;
  $('tagline').textContent = p.tagline;
  $('location').textContent = p.location;
  document.title = `${p.nameEn} | ${p.nameAr}`;
  renderPhoto(p.photo, p.nameAr);

  const socials = Object.entries(NETWORKS).filter(([key]) => p.socials[key]);
  $('socialRow').replaceChildren(...socials.map(([key, label]) => {
    const a = external(p.socials[key], { title: label }, icon(key));
    a.setAttribute('aria-label', label);
    return a;
  }));
  $('accounts').replaceChildren(...socials.map(([key, label]) =>
    linkItem(p.socials[key], key, label, p.socials[key].replace(/^https:\/\/(www\.)?/, '').split('?')[0])));

  const digits = (p.phone || '').replace(/\D/g, '');
  $('contacts').replaceChildren(...[
    p.phone && linkItem(`tel:${p.phone}`, 'phone', 'اتصال هاتفي', p.phone),
    p.phone && linkItem(`https://wa.me/${digits}`, 'whatsapp', 'واتساب', p.phone),
    p.phone && linkItem(`https://t.me/+${digits}`, 'telegram', 'تيليغرام', p.phone),
    p.email && linkItem(`mailto:${p.email}`, 'mail', 'البريد الإلكتروني', p.email)
  ].filter(Boolean));

  $('bio').textContent = p.about.bio;
  const educationItems = () => p.about.education.map((e) =>
    el('li', {}, el('b', { textContent: e.title }), el('small', { textContent: e.note })));
  const skillItems = () => p.about.skills.map((s) => el('li', { textContent: s }));
  const projectItems = () => p.projects.map((x) => el('li', {},
    el('h4', { textContent: x.title }),
    x.description && el('p', { textContent: x.description }),
    x.link && external(x.link, { textContent: 'عرض المشروع' })));
  $('education').replaceChildren(...educationItems());
  $('skills').replaceChildren(...skillItems());
  $('projects').replaceChildren(...projectItems());

  $('cvSheet').replaceChildren(
    el('h2', { textContent: `${p.nameAr} — ${p.nameEn}` }),
    el('p', { textContent: p.tagline }),
    el('p', { className: 'contact-line' },
      ...[p.location, p.phone, p.email].filter(Boolean).flatMap((v, i) => [i ? ' | ' : '', el('bdi', { textContent: v })])),
    el('h3', { textContent: 'نبذة' }), el('p', { className: 'prose', textContent: p.about.bio }),
    el('h3', { textContent: 'المؤهلات' }), el('ul', {}, ...educationItems()),
    el('h3', { textContent: 'الخبرات والمشاريع' }), el('ul', { className: 'cards' }, ...projectItems()),
    el('h3', { textContent: 'المهارات' }), el('ul', { className: 'chips' }, ...skillItems())
  );

  const download = $('cvDownload');
  download.hidden = !p.cvUrl;
  if (p.cvUrl) {
    download.href = safeHref(p.cvUrl);
    if (!/^https:\/\//i.test(p.cvUrl)) {
      download.download = 'Maher-Sadaa-CV.pdf';
      download.removeAttribute('target');
    } else {
      download.removeAttribute('download');
      download.target = '_blank';
    }
  }
  $('printLabel').textContent = p.cvUrl ? 'طباعة' : 'طباعة أو حفظ PDF';
}

/* ---------- النوافذ المنبثقة ---------- */
function openDialog(dialog) { if (!dialog.open) dialog.showModal(); }
function closeDialog(dialog) {
  if (!dialog.open || dialog.classList.contains('closing')) return;
  dialog.classList.add('closing');
  setTimeout(() => { dialog.classList.remove('closing'); dialog.close(); }, 190);
}
document.querySelectorAll('[data-open]').forEach((b) =>
  b.addEventListener('click', () => openDialog($(b.dataset.open))));
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); closeDialog(dialog); });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) closeDialog(dialog);
  });
});
$('printBtn').addEventListener('click', () => window.print());

/* ---------- Spotlight + 3D Tilt ---------- */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.glass').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      if (!reduceMotion && card.hasAttribute('data-tilt')) {
        card.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
        card.style.setProperty('--ry', `${(x - 0.5) * 6}deg`);
      }
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  });
}

/* ---------- خلفية الأرقام الثنائية المتراجعة ---------- */
(function binaryField() {
  const canvas = $('bits');
  const ctx = canvas.getContext('2d');
  const DEPTH = 900, FOCAL = 320, SIZE = 30;
  let w, h, dots = [], last = 0, raf;

  const sprites = ['0', '1'].map((ch) => {
    const c = el('canvas', { width: SIZE * 2, height: SIZE * 2 });
    const g = c.getContext('2d');
    g.font = `500 ${SIZE * 1.5}px ui-monospace, Menlo, Consolas, monospace`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#aeb9c6';
    g.fillText(ch, SIZE, SIZE);
    return c;
  });

  const spawn = (z) => ({
    x: (Math.random() - 0.5) * w * 1.8,
    y: (Math.random() - 0.5) * h * 1.8,
    z,
    speed: 30 + Math.random() * 45,
    sprite: sprites[Math.random() < 0.5 ? 0 : 1]
  });

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(220, Math.round((w * h) / 6500));
    dots = Array.from({ length: count }, () => spawn(Math.random() * DEPTH));
    if (reduceMotion) draw(0);
  }

  function draw(dt) {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.z += d.speed * dt;
      if (d.z >= DEPTH) dots[i] = spawn(0);
      const scale = FOCAL / (FOCAL + d.z);
      const size = SIZE * 1.2 * scale;
      const t = d.z / DEPTH;
      ctx.globalAlpha = 0.3 * Math.min(1, t * 8) * (1 - t);
      ctx.drawImage(d.sprite, w / 2 + d.x * scale - size / 2, h / 2 + d.y * scale - size / 2, size, size);
    }
  }

  function frame(now) {
    draw(Math.min((now - last) / 1000, 0.05));
    last = now;
    raf = requestAnimationFrame(frame);
  }
  const start = () => { last = performance.now(); raf = requestAnimationFrame(frame); };

  addEventListener('resize', resize);
  resize();
  if (!reduceMotion) {
    start();
    document.addEventListener('visibilitychange', () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) start();
    });
  }
})();

/* ---------- التشغيل ---------- */
render(PROFILE);
