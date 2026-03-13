const burger = document.querySelector('.burger');
const nav = document.querySelector('.site-nav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const numbersSection = document.querySelector('#numbers');
const counters = document.querySelectorAll('.num');
let countersAnimated = false;

function animateCounter(counter, target) {
  const duration = 1600;
  const startTime = performance.now();

  function frame(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(target * eased);

    if (target === 98) {
      counter.textContent = `${current}%`;
    } else if (target >= 1000) {
      counter.textContent = `${current}+`;
    } else {
      counter.textContent = `${current}`;
    }

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      if (target === 98) {
        counter.textContent = '98%';
      } else if (target >= 1000) {
        counter.textContent = `${target}+`;
      } else {
        counter.textContent = `${target}`;
      }
    }
  }

  requestAnimationFrame(frame);
}

if (numbersSection) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersAnimated) {
          counters.forEach((counter) => {
            const target = Number(counter.dataset.target || '0');
            animateCounter(counter, target);
          });

          countersAnimated = true;
        }
      });
    },
    { threshold: 0.35 }
  );

  counterObserver.observe(numbersSection);
}

const faqButtons = document.querySelectorAll('.faq-question');

faqButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    const answer = button.nextElementSibling;

    faqButtons.forEach((otherButton) => {
      otherButton.setAttribute('aria-expanded', 'false');
      const panel = otherButton.nextElementSibling;
      if (panel) {
        panel.style.maxHeight = null;
      }
    });

    if (!expanded) {
      button.setAttribute('aria-expanded', 'true');
      if (answer) {
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    }
  });
});

const periodButtons = document.querySelectorAll('.period-btn');
const prices = document.querySelectorAll('.price');

function formatPrice(value) {
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
}

periodButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const period = button.dataset.period;

    periodButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    prices.forEach((price) => {
      if (period === 'year') {
        price.textContent = formatPrice(Number(price.dataset.year || '0'));
      } else {
        price.textContent = formatPrice(Number(price.dataset.month || '0'));
      }
    });
  });
});

const advantageDetails = {
  microscope: {
    title: 'Лечение под микроскопом',
    intro: 'Увеличение в эндодонтии помогает лучше видеть анатомию каналов и выполнять более точные манипуляции.',
    points: [
      'В эндодонтии применяют оптическое увеличение (микроскопы/лупы) для повышения визуального контроля.',
      'Микроподход снижает риск избыточного препарирования и помогает сохранять больше собственных тканей зуба.',
      'Для сложных случаев чаще используется дополнительная 3D-диагностика (CBCT) перед лечением.'
    ],
    source: 'Источник: обзорные данные по Endodontics (Wikipedia), разделы Tools и Procedures.'
  },
  digital: {
    title: 'Цифровые слепки',
    intro: 'Вместо классических оттисков все чаще применяются внутриротовые сканеры и цифровые модели.',
    points: [
      'Цифровой скан формирует 3D-модель, которую можно использовать для CAD/CAM, фрезеровки и 3D-печати.',
      'Такая модель используется в диагностике, ортопедии, ортодонтии и имплантологии.',
      'Цифровой поток обычно сокращает время передачи данных в лабораторию и повышает предсказуемость этапов.'
    ],
    source: 'Источник: Dental impression (Wikipedia), разделы Uses и Digital impressions.'
  },
  esthetic: {
    title: 'Эстетический протокол',
    intro: 'Эстетическая стоматология направлена на гармонию цвета, формы, пропорций зубов и линии улыбки.',
    points: [
      'В клинической практике применяются отбеливание, виниры, композитные реставрации и ортодонтические решения.',
      'Перед финальным этапом нередко выполняют mock-up для оценки эстетики, фонетики и окклюзии.',
      'Современные материалы позволяют подбирать оттенок и текстуру максимально близко к естественным зубам.'
    ],
    source: 'Источник: Cosmetic dentistry (Wikipedia), разделы Types и Materials.'
  },
  sedation: {
    title: 'Седация и комфорт',
    intro: 'Для контроля боли и тревоги в стоматологии используют местную анестезию, седацию и, по показаниям, общую анестезию.',
    points: [
      'Выбор метода зависит от процедуры, медицинского статуса пациента и анамнеза.',
      'Препараты и их длительность действия отличаются, поэтому схема подбирается индивидуально.',
      'Перед лечением оценивают противопоказания и объясняют риски, чтобы повысить безопасность и предсказуемость.'
    ],
    source: 'Источник: Dental anesthesia (Wikipedia), разделы Local anesthetic agents и Contraindications.'
  },
  complex: {
    title: 'Комплексный подход',
    intro: 'Комплексное ведение пациента объединяет диагностику, терапию и реабилитацию в едином междисциплинарном плане.',
    points: [
      'В лечении могут участвовать терапевт, эндодонтист, ортопед, хирург-имплантолог, пародонтолог и ортодонт.',
      'Такой формат помогает согласовать этапы лечения и снизить риск конфликтующих клинических решений.',
      'Регулярные осмотры и профилактика закрепляют результат и поддерживают долгосрочную стабильность.'
    ],
    source: 'Источник: Dentistry (Wikipedia), разделы Dental treatment и Specialties.'
  },
  plan: {
    title: 'Прозрачный план лечения',
    intro: 'План лечения строится на понятном объяснении этапов, альтернатив, ожидаемых результатов и рисков.',
    points: [
      'Информированное согласие включает разбор пользы, рисков, альтернатив и права пациента отказаться.',
      'Клинически корректный план фиксирует последовательность шагов, сроки и ориентировочную стоимость.',
      'Совместное принятие решения повышает приверженность лечению и делает путь пациента более осознанным.'
    ],
    source: 'Источник: Informed consent (Wikipedia), разделы Valid elements и Patient understanding.'
  }
};

const modal = document.querySelector('#adv-modal');
const modalTitle = document.querySelector('#adv-modal-title');
const modalIntro = document.querySelector('#adv-modal-intro');
const modalList = document.querySelector('#adv-modal-list');
const modalSource = document.querySelector('#adv-modal-source');
const advantageButtons = document.querySelectorAll('.adv-more');

function closeModal() {
  if (!modal) {
    return;
  }

  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openModal(topicKey) {
  if (!modal || !modalTitle || !modalIntro || !modalList || !modalSource) {
    return;
  }

  const detail = advantageDetails[topicKey];
  if (!detail) {
    return;
  }

  modalTitle.textContent = detail.title;
  modalIntro.textContent = detail.intro;
  modalList.innerHTML = detail.points.map((point) => `<li>${point}</li>`).join('');
  modalSource.textContent = detail.source;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

advantageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const topic = button.dataset.topic;
    if (topic) {
      openModal(topic);
    }
  });
});

if (modal) {
  modal.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.dataset.closeModal === 'true') {
      closeModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});

const leadForm = document.querySelector('#lead-form');
const emailInput = document.querySelector('#email');
const ctaStatus = document.querySelector('#cta-status');

function setStatus(message, isError = false) {
  if (!ctaStatus) {
    return;
  }

  ctaStatus.textContent = message;
  ctaStatus.classList.toggle('error', isError);
}

if (leadForm && emailInput) {
  leadForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    if (!email) {
      setStatus('Введите корректный email.', true);
      return;
    }

    const config = window.APP_CONFIG || {};
    const supabaseUrl = config.SUPABASE_URL || '';
    const supabaseKey = config.SUPABASE_ANON_KEY || '';

    if (!supabaseUrl || !supabaseKey || !window.supabase) {
      setStatus('Сервер формы еще не настроен. Заполните config.js и подключите Supabase.', true);
      return;
    }

    setStatus('Отправляем заявку...');

    try {
      const client = window.supabase.createClient(supabaseUrl, supabaseKey);
      const { error } = await client
        .from('leads')
        .insert([
          {
            email,
            source: 'aurora-smile-landing',
            created_at: new Date().toISOString()
          }
        ]);

      if (error) {
        throw error;
      }

      leadForm.reset();
      setStatus('Спасибо! Ваша заявка получена, мы свяжемся с вами.');
    } catch (error) {
      setStatus('Не удалось отправить заявку. Проверьте настройки базы и повторите.', true);
    }
  });
}
