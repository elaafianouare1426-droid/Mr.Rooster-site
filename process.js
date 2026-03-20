/* ══════════════════════════════════════════
   Mr.Rooster — process.js
   Interactive panel logic for process.html
   ══════════════════════════════════════════ */

/* ── Panel content — trilingual ── */
const PANELS = {
  reception: {
    icon: '📦',
    badge: 'Day 0 | اليوم 0',
    en: {
      title: 'Egg Reception & Sorting',
      desc:  'Every egg passes strict criteria: size, shape, shell cleanliness, hen age. Immediate rejection ensures maximum hatch rate.',
      specs: [{ v: '100%', l: 'Sort Rate' }, { v: '0d', l: 'Days Incubated' }],
      p1: { l: 'Selection Accuracy', v: '98%', w: 98 },
      p2: { l: 'Processing Speed',   v: '500/hr', w: 85 },
    },
    ar: {
      title: 'استلام وفرز البيض',
      desc:  'كل بيضة تمر بمعايير صارمة: الحجم، الشكل، نظافة القشرة، عمر الأم. الرفض الفوري لأي بيضة غير مطابقة.',
      specs: [{ v: '100%', l: 'معدل الفرز' }, { v: '0', l: 'أيام في المحضنة' }],
      p1: { l: 'دقة الاختيار',   v: '98%',      w: 98 },
      p2: { l: 'سرعة المعالجة', v: '500/ساعة', w: 85 },
    },
    fr: {
      title: 'Réception & Tri des Œufs',
      desc:  'Chaque œuf passe des critères stricts: taille, forme, propreté, âge de la poule. Rejet immédiat pour tout œuf non conforme.',
      specs: [{ v: '100%', l: 'Taux de Tri' }, { v: '0j', l: 'Jours Incubateur' }],
      p1: { l: 'Précision Sélection', v: '98%',   w: 98 },
      p2: { l: 'Vitesse Traitement',  v: '500/h', w: 85 },
    },
  },

  candling: {
    icon: '🔦',
    badge: 'Day 0 | Candling',
    en: {
      title: 'Digital Inspection — Candling',
      desc:  'UV laser light reveals the interior of each egg. We detect unfertilized eggs and internal cracks before entering the incubator.',
      specs: [{ v: '96%', l: 'Detection Rate' }, { v: '0d', l: 'Days Incubated' }],
      p1: { l: 'Detection Accuracy', v: '96%', w: 96 },
      p2: { l: 'Accepted Eggs',      v: '+94%', w: 94 },
    },
    ar: {
      title: 'الفحص الرقمي Candling',
      desc:  'ضوء الليزر يكشف داخل كل بيضة. نكتشف غير المخصب والمتشقق داخلياً قبل دخول المحضنة.',
      specs: [{ v: '96%', l: 'نسبة الكشف' }, { v: '0', l: 'أيام في المحضنة' }],
      p1: { l: 'دقة الكشف',    v: '96%', w: 96 },
      p2: { l: 'البيض المقبول', v: '+94%', w: 94 },
    },
    fr: {
      title: 'Inspection Numérique — Candling',
      desc:  'La lumière laser UV révèle l\'intérieur de chaque œuf. Nous détectons les œufs non fécondés et fissurés avant l\'incubation.',
      specs: [{ v: '96%', l: 'Taux Détection' }, { v: '0j', l: 'Jours Incubateur' }],
      p1: { l: 'Précision Détection', v: '96%', w: 96 },
      p2: { l: 'Œufs Acceptés',       v: '+94%', w: 94 },
    },
  },

  incubation: {
    icon: '🌡️',
    badge: 'Day 1–18 | التحضين',
    en: {
      title: 'Smart Incubation — ESP32+Azure',
      desc:  'ESP32 sensors measure temperature, humidity and CO₂ every 30 seconds. Azure IoT Hub stores and analyzes data in real-time, auto-correcting any deviation.',
      specs: [{ v: '37.8°C', l: 'Temperature' }, { v: '65%', l: 'Humidity' }],
      p1: { l: 'Control Precision', v: '±0.1°C', w: 99 },
      p2: { l: 'Fertility Rate',    v: '96%+', w: 96 },
    },
    ar: {
      title: 'التحضين الذكي ESP32+Azure',
      desc:  'حساسات ESP32 تقيس الحرارة والرطوبة وCO₂ كل 30 ثانية. Azure IoT Hub يخزن ويحلل البيانات في الوقت الحقيقي.',
      specs: [{ v: '37.8°C', l: 'الحرارة' }, { v: '65%', l: 'الرطوبة' }],
      p1: { l: 'دقة التحكم',    v: '±0.1°C', w: 99 },
      p2: { l: 'نسبة التخصيب', v: '96%+', w: 96 },
    },
    fr: {
      title: 'Incubation Intelligente ESP32+Azure',
      desc:  'Les capteurs ESP32 mesurent toutes les 30 secondes. Azure IoT Hub stocke et analyse les données en temps réel, corrigeant automatiquement.',
      specs: [{ v: '37.8°C', l: 'Température' }, { v: '65%', l: 'Humidité' }],
      p1: { l: 'Précision Contrôle', v: '±0.1°C', w: 99 },
      p2: { l: 'Taux Fertilité',    v: '96%+', w: 96 },
    },
  },

  hatching: {
    icon: '🥚',
    badge: 'Day 19–21 | الفقس',
    en: {
      title: 'Hatching Room',
      desc:  'Eggs transfer to a special hatching room. Humidity rises to 70%, turning stops, temperature drops to 37.5°C. The most critical phase.',
      specs: [{ v: '70%', l: 'Humidity' }, { v: '37.5°C', l: 'Temperature' }],
      p1: { l: 'Hatch Rate',   v: '93%+', w: 93 },
      p2: { l: 'Chick Health', v: '100%', w: 100 },
    },
    ar: {
      title: 'غرفة الفقس',
      desc:  'البيض ينتقل لغرفة فقس خاصة. الرطوبة ترتفع لـ 70% والتقليب يتوقف. المرحلة الأكثر حساسية.',
      specs: [{ v: '70%', l: 'الرطوبة' }, { v: '37.5°C', l: 'الحرارة' }],
      p1: { l: 'نسبة الفقس',      v: '93%+', w: 93 },
      p2: { l: 'صحة الكتاكيت', v: '100%', w: 100 },
    },
    fr: {
      title: 'Salle d\'Éclosion',
      desc:  'Les œufs passent dans une salle spéciale. L\'humidité monte à 70%, le retournement s\'arrête, la température descend à 37.5°C.',
      specs: [{ v: '70%', l: 'Humidité' }, { v: '37.5°C', l: 'Température' }],
      p1: { l: 'Taux Éclosion',  v: '93%+', w: 93 },
      p2: { l: 'Santé Poussins', v: '100%', w: 100 },
    },
  },

  delivery: {
    icon: '🐣',
    badge: 'Day 21 | التسليم',
    en: {
      title: 'Hatch & Delivery',
      desc:  'Within 12 hours of hatching, chicks are delivered with a complete veterinary health certificate. Or transferred for month-old chick production.',
      specs: [{ v: '12h', l: 'Delivery Time' }, { v: '100%', l: 'Health Rate' }],
      p1: { l: 'Customer Satisfaction', v: '99%', w: 99 },
      p2: { l: 'Healthy Chicks',        v: '100%', w: 100 },
    },
    ar: {
      title: 'الفقس والتسليم',
      desc:  'خلال 12 ساعة من الفقس يُسلَّم مع شهادة صحية كاملة. أو ينتقل لقسم التربية لإنتاج كتاكيت عمر شهر.',
      specs: [{ v: '12h', l: 'وقت التسليم' }, { v: '100%', l: 'معدل الصحة' }],
      p1: { l: 'رضا العملاء',      v: '99%', w: 99 },
      p2: { l: 'الكتاكيت السليمة', v: '100%', w: 100 },
    },
    fr: {
      title: 'Éclosion & Livraison',
      desc:  'Dans les 12 heures, les poussins sont livrés avec un certificat vétérinaire complet. Ou transférés pour la production de poussins d\'un mois.',
      specs: [{ v: '12h', l: 'Délai Livraison' }, { v: '100%', l: 'Taux Santé' }],
      p1: { l: 'Satisfaction Client', v: '99%', w: 99 },
      p2: { l: 'Poussins Sains',      v: '100%', w: 100 },
    },
  },
};

/* ── Render panel ── */
let currentLang = localStorage.getItem('mr_lang') || 'en';

function renderPanel(key) {
  const data = PANELS[key];
  if (!data) return;

  const lang = currentLang;
  const d = data[lang] || data.en;

  document.getElementById('p-icon').textContent = data.icon;
  document.getElementById('p-badge').textContent = data.badge;
  document.getElementById('p-title').textContent = d.title;
  document.getElementById('p-desc').textContent  = d.desc;

  document.getElementById('p-specs').innerHTML = d.specs
    .map(s => `<div class="spec-item"><span class="spec-val">${s.v}</span><span class="spec-label">${s.l}</span></div>`)
    .join('');

  document.getElementById('p-progress').innerHTML = `
    <div class="pp-row"><span class="pp-label">${d.p1.l}</span><span class="pp-val">${d.p1.v}</span></div>
    <div class="pp-bar"><div class="pp-fill" style="width:0%"></div></div>
    <div class="pp-row"><span class="pp-label">${d.p2.l}</span><span class="pp-val">${d.p2.v}</span></div>
    <div class="pp-bar"><div class="pp-fill" style="width:0%"></div></div>
  `;

  /* Animate bars */
  setTimeout(() => {
    const fills = document.querySelectorAll('.pp-fill');
    if (fills[0]) fills[0].style.width = d.p1.w + '%';
    if (fills[1]) fills[1].style.width = d.p2.w + '%';
  }, 80);
}

/* ── Step click listeners ── */
document.querySelectorAll('.step-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.step-item').forEach(s => s.classList.remove('active'));
    item.classList.add('active');
    renderPanel(item.dataset.panel);
  });
});

/* ── Called by main.js setLang() when language changes ── */
function updateProcessPanel(lang) {
  currentLang = lang;
  const active = document.querySelector('.step-item.active');
  if (active) renderPanel(active.dataset.panel);
}

/* ── ESP32 live temperature simulation ── */
setInterval(() => {
  const el = document.getElementById('live-temp');
  if (el) el.innerHTML = (37.8 + (Math.random() - 0.5) * 0.2).toFixed(1) + '<span class="u">°C</span>';
}, 3000);

/* ── Init first panel ── */
renderPanel('reception');
