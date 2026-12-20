const board = document.querySelector('.board');
const levelMenu = document.querySelector('.menu');
const levelBtn = document.querySelector('.btn-level');
const links = document.querySelectorAll('.list a');

const timerH1 = document.querySelector('.timer h1');
const skill1 = document.querySelector('.skill1');
const skill2 = document.querySelector('.skill2');
const recordTds = document.querySelectorAll('.records td:last-child');

const infoPanel = document.getElementById('infoPanel');
const closePanel = document.getElementById('closePanel');
const panelImg = document.getElementById('panelImg');
const panelTitle = document.getElementById('panelTitle');
const panelDesc = document.getElementById('panelDesc');

const loreData = {
  'assets/8-Bit_Skin-Default.webp': {
    title: '8-БИТ (8-Bit)',
    desc: 'Сверхредкий боец класса «Разрушитель». Игровой автомат на ножках с низкой скоростью, но огромной огневой мощью. Его Супер ставит станцию, усиливающую урон союзников.'
  },
  'assets/Alli_Skin-Default.webp': {
    title: 'Алли (Alli)',
    desc: 'Мифический боец класса «Убийца». Скрытная охотница из болот любви, которая быстрее атакует в кустах и воде, а её Супер даёт маскировку.'
  },
  'assets/Amber_Skin-Default.webp': {
    title: 'Амбер (Amber)',
    desc: 'Легендарный боец класса «Контроль». Укротительница огня, поливающая врагов потоком пламени. Супер разливает лужу горючей жидкости.'
  },
  'assets/Angelo_Skin-Default.webp': {
    title: 'Анджело (Angelo)',
    desc: 'Эпический боец класса «Стрелок». Комар-лучник, летающий над водой и накапливающий мощь выстрела при прицеливании.'
  },
  'assets/Ash_Skin-Default.webp': {
    title: 'Эш (Ash)',
    desc: 'Эпический боец класса «Танк». Рыцарь в мусорном баке, который впадает в ярость по мере получения урона, ускоряясь и усиливая удары.'
  },
  'assets/barli.png': {
    title: 'Барли (Barley)',
    desc: 'Редкий боец класса «Артиллерия». Робот-бармен, бросающий бутылки с горючей смесью, создавая ядовитые лужи.'
  },
  'assets/bayron.png': {
    title: 'Байрон (Byron)',
    desc: 'Мифический боец класса «Поддержка». Продавец эликсиров, чьи дротики со временем ранят врагов и лечат союзников.'
  },
  'assets/Bea_Skin-Default.webp': {
    title: 'Беа (Bea)',
    desc: 'Эпический боец класса «Стрелок». Энтомолог, запускающая механических пчёл. После попадания следующий выстрел становится усиленным.'
  },
  'assets/Berry_Skin-Default.webp': {
    title: 'Берри (Berry)',
    desc: 'Эпический боец класса «Поддержка». Продавец мороженого в костюме единорога, который лечит союзников и ранит врагов тающим мороженым.'
  },
  'assets/Bibi_Skin-Default.webp': {
    title: 'Биби (Bibi)',
    desc: 'Эпический боец класса «Танк». Бунтарка с бейсбольной битой, отбрасывающая врагов при полной шкале хоум-рана.'
  },
  'assets/Bling.webp': {
    title: 'Блинги (Bling)',
    desc: 'Специальная косметическая валюта для покупки скинов, значков, спреев и иконок профиля в каталоге без траты кристаллов.'
  },
  'assets/Bo_Skin-Default.webp': {
    title: 'Бо (Bo)',
    desc: 'Эпический боец класса «Контроль». Опытный лучник, выпускающий три взрывные стрелы и устанавливающий скрытые мины.'
  },
  'assets/Bolt_Skin-Default.webp': {
   title: 'Болт (Bolt)',
  desc: 'Эпический боец класса «Танк». Игрушечный таран, который набирает скорость при движении и наносит сокрушительный урон при столкновении с врагами.'
  },
  'assets/Bonnie_Skin-Default.webp': {
    title: 'Бонни (Bonnie)',
    desc: 'Эпический боец класса «Стрелок». Акробатка в пушке «Клайд», выстреливающая сама собой во врага для ближнего боя.'
  },
  'assets/brawl.webp': {
    title: 'Логотип Brawl Stars',
    desc: 'Фирменный символ арены Brawl Stars — динамичного командного экшена с десятками уникальных бойцов и режимов.'
  },
  'assets/Brawl_Pass.webp': {
    title: 'Brawl Pass',
    desc: 'Боевой пропуск сезона. Выполняя квесты и зарабатывая жетоны, игроки открывают награды: призы Старр, монеты, очки силы, кредиты и эксклюзивные скины.'
  },
  'assets/Brock_Skin-Default.webp': {
    title: 'Брок (Brock)',
    desc: 'Редкий боец класса «Стрелок». Стреляет ракетами на большую дистанцию и обрушивает шквал из девяти ракет Супером.'
  },
  'assets/Buster_Skin-Default.webp': {
    title: 'Бастер (Buster)',
    desc: 'Мифический боец класса «Танк». Киномеханик, разворачивающий энергетический щит, который отражает снаряды.'
  },
  'assets/Carl_Skin-Default.webp': {
    title: 'Карл (Carl)',
    desc: 'Сверхредкий боец класса «Разрушитель». Геолог в вагонетке, бросающий кирку как бумеранг.'
  },
  'assets/Charlie_Skin-Default.webp': {
    title: 'Чарли (Charlie)',
    desc: 'Мифический боец класса «Контроль». Цирковая акробатка с йо-йо, заматывающая врага в кокон своим Супером.'
  },
  'assets/Chuck_Skin-Default.webp': {
    title: 'Чак (Chuck)',
    desc: 'Мифический боец класса «Убийца». Маэстро на паровозе, расставляющий дорожные знаки для скоростных рывков.'
  },
  'assets/Clancy_Skin-Default.webp': {
    title: 'Клэнси (Clancy)',
    desc: 'Мифический боец класса «Разрушитель». Боец в костюме лобстера, прокачивающий свой уровень прямо во время боя.'
  },
  'assets/Classic_Brawl_Mega_Box.webp': {
    title: 'Мегаящик (Mega Box)',
    desc: 'Легендарный классический ящик из ранних версий Brawl Stars, из которого выпадали монеты, очки силы, кристаллы и новые бойцы.'
  },
  'assets/Coins.webp': {
    title: 'Монеты (Coins)',
    desc: 'Основная игровая валюта, необходимая для повышения уровня силы бойцов, а также покупки гаджетов, звёздных сил и гиперзарядов.'
  },
  'assets/Colt.png': {
    title: 'Кольт (Colt)',
    desc: 'Редкий боец класса «Разрушитель». Стреляет очередями из двух револьверов и разрушает укрытия Супером.'
  },
  'assets/Credits.webp': {
    title: 'Кредиты (Credits)',
    desc: 'Валюта Дороги Старр, которая используется для разблокировки новых бойцов любой редкости — от редких до легендарных.'
  },
  'assets/edgar.jpg': {
    title: 'Эдгар (Edgar)',
    desc: 'Эпический боец класса «Убийца». Подросток из сувенирной лавки, атакующий шарфом с вампиризмом.'
  },
  'assets/feng.png': {
    title: 'Фэнг (Fang)',
    desc: 'Мифический боец класса «Убийца». Мастер боевых искусств, атакующий ногами вблизи и запускающий кроссовок вдаль.'
  },
  'assets/frank.png': {
    title: 'Фрэнк (Frank)',
    desc: 'Эпический боец класса «Танк». Силач с молотом, оглушающий всех врагов перед собой ударной волной.'
  },
  'assets/gadget.webp': {
    title: 'Гаджет (Gadget)',
    desc: 'Дополнительная активная способность бойца, открывающаяся на 7-м уровне силы. Даёт тактическое преимущество в бою.'
  },
  'assets/Gems.webp': {
    title: 'Кристаллы (Gems)',
    desc: 'Самая ценная валюта в игре, за которую можно приобрести мифические и легендарные скины, акции и особые предложения в магазине.'
  },
  'assets/geyl.png': {
    title: 'Гэйл (Gale)',
    desc: 'Эпический боец класса «Контроль». Уборщик отеля «Сноутел», отталкивающий противников мощным порывом ветра.'
  },
  'assets/Hypercharge.webp': {
    title: 'Гиперзаряд (Hypercharge)',
    desc: 'Мощнейшее усиление на 11-м уровне силы: временно повышает скорость, урон и щит бойца, а также усиливает его Супер.'
  },
  'assets/kendzi.png': {
    title: 'Кэндзи (Kenji)',
    desc: 'Легендарный боец класса «Убийца». Самурай с катаной, чередующий рывок и рубящий удар с восстановлением здоровья.'
  },
  'assets/kolett.png': {
    title: 'Колетт (Colette)',
    desc: 'Эпический боец класса «Разрушитель». Фанатка бойцов, наносящая урон в процентах от текущего здоровья врага.'
  },
  'assets/leon.png': {
    title: 'Леон (Leon)',
    desc: 'Легендарный боец класса «Убийца». Скрытный ниндзя в худи хамелеона, становящийся невидимым.'
  },
  'assets/Lily_Skin-Default.webp': {
    title: 'Лили (Lily)',
    desc: 'Мифический боец класса «Убийца». Девушка-растение, мгновенно телепортирующаяся за спину врага.'
  },
  'assets/Lola_Skin-Default.webp': {
    title: 'Лола (Lola)',
    desc: 'Эпический боец класса «Разрушитель». Кинозвезда, призывающая двойника, который повторяет её выстрелы.'
  },
  'assets/lou.png': {
    title: 'Лу (Lou)',
    desc: 'Мифический боец класса «Поддержка». Стреляет ледяными рожками, замораживающими и оглушающими врагов.'
  },
  'assets/Lumi_Skin-Default.webp': {
    title: 'Луми (Lumi)',
    desc: 'Мифический боец класса «Разрушитель». Барабанщица, метающая две пылающие палочки и возвращающая их обратно.'
  },
  'assets/olly.png': {
    title: 'Олли (Ollie)',
    desc: 'Мифический боец класса «Танк». Скейтер-музыкант на ховерборде, гипнотизирующий врагов звуковой волной.'
  },
  'assets/pacan.jpg': {
    title: 'Гас (Gus)',
    desc: 'Сверхредкий боец класса «Поддержка». Мальчик с шариками, накладывающий защитный щит и призывающий лечащих призраков.'
  },
  'assets/Power_Points.webp': {
    title: 'Очки силы (Power Points)',
    desc: 'Ресурс, который в паре с монетами используется для прокачки уровня силы любого выбранного бойца.'
  },
  'assets/rank.jpg': {
    title: '20-й Ранг (Rank 20)',
    desc: 'Значок достижения 500 трофеев на одном бойце — важный рубеж мастерства в обычных режимах игры.'
  },
  'assets/Ranked.webp': {
    title: 'Ранговый бой (Ranked)',
    desc: 'Соревновательный режим с драфтом и модификаторами, где игроки поднимаются от Бронзы до Мастера ради ранговых призов.'
  },
  'assets/scuik.png': {
    title: 'Скуик (Squeak)',
    desc: 'Мифический боец класса «Контроль». Бросает липкие бомбы, прилипающие к врагам и стенам.'
  },
  'assets/spraut.png': {
    title: 'Спраут (Sprout)',
    desc: 'Мифический боец класса «Артиллерия». Робот-садовник, выращивающий живую изгородь из кустов.'
  },
  'assets/Starr_Drop.webp': {
    title: 'Приз Старр (Starr Drop)',
    desc: 'Ежедневная награда за победы, редкость которой (от редкой до легендарной) можно улучшить нажатиями перед открытием.'
  },
  'assets/stolk.webp': {
    title: 'Столкновение (Showdown)',
    desc: 'Режим королевской битвы на 10 игроков в одиночку или в парах: собирайте усилители и останьтесь последним выжившим на арене.'
},
    'assets/Trophy.webp': {
    title: 'Трофеи (Кубки)',
    desc: 'Показатель мастерства игрока, зарабатываемый за победы в обычных режимах и продвигающий по Пути славы.'
},
    'assets/zvezdnaya.webp': {
    title: 'Звёздная сила (Star Power)',
    desc: 'Пассивная способность бойца на 9-м уровне силы, постоянно изменяющая или усиливающая его основную атаку или Супер.'
}
};
const icons = new Array(
'assets/8-Bit_Skin-Default.webp',
'assets/Alli_Skin-Default.webp',
'assets/Amber_Skin-Default.webp',
'assets/Angelo_Skin-Default.webp',
'assets/Ash_Skin-Default.webp',
'assets/barli.png',
'assets/bayron.png',
'assets/Bea_Skin-Default.webp',
'assets/Berry_Skin-Default.webp',
'assets/Bibi_Skin-Default.webp',
'assets/Bling.webp',
'assets/Bo_Skin-Default.webp',
'assets/Bolt_Skin-Default.webp',
'assets/Bonnie_Skin-Default.webp',
'assets/brawl.webp',
'assets/Brawl_Pass.webp',
'assets/Brock_Skin-Default.webp',
'assets/Buster_Skin-Default.webp',
'assets/Carl_Skin-Default.webp',
'assets/Charlie_Skin-Default.webp',
'assets/Chuck_Skin-Default.webp',
'assets/Clancy_Skin-Default.webp',
'assets/Classic_Brawl_Mega_Box.webp',
'assets/Coins.webp',
'assets/Colt.png',
'assets/Credits.webp',
'assets/edgar.jpg',
'assets/feng.png',
'assets/frank.png',
'assets/gadget.webp',
'assets/Gems.webp',
'assets/geyl.png',
'assets/Hypercharge.webp',
'assets/kendzi.png',
'assets/kolett.png',
'assets/leon.png',
'assets/Lily_Skin-Default.webp',
'assets/Lola_Skin-Default.webp',
'assets/lou.png',
'assets/Lumi_Skin-Default.webp',
'assets/olly.png',
'assets/pacan.jpg',
'assets/Power_Points.webp',
'assets/rank.jpg',
'assets/Ranked.webp',
'assets/scuik.png',
'assets/spraut.png',
'assets/Starr_Drop.webp',
'assets/stolk.webp',
'assets/Trophy.webp',
'assets/zvezdnaya.webp'
);

const times = { 6: 120, 8: 300, 10: 540 };
let timeLeft = 120;
let totalTime = 120;
let timer = null;
let started = false;
let frozen = false;
let paused = false; 
let lock = false;
let opened = new Array();
let matched = 0;

let savedSkills = JSON.parse(localStorage.getItem('skills'));
let skills = (savedSkills && (savedSkills.freeze > 0 || savedSkills.hint > 0))
  ? savedSkills
  : { freeze: 1, hint: 1 };

let records = JSON.parse(localStorage.getItem('records')) || { 6: null, 8: null, 10: null };

function formatTime(s) {
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

// Открытие правой панели и пауза игры
function openLorePanel(iconPath) {
  const info = loreData[iconPath];
  if (!info || !infoPanel) return;

  paused = true;
  panelImg.src = iconPath;
  panelTitle.textContent = info.title;
  panelDesc.textContent = info.desc;
  infoPanel.classList.add('active');
}

if (closePanel) {
  closePanel.addEventListener('click', () => {
    infoPanel.classList.remove('active');
    paused = false;
  });
}

function showCard(card, bgColor) {
  const val = card.dataset.icon;
  if (val.indexOf('.') !== -1) {
    card.innerHTML = '<img src="' + val + '" style="width:80%; height:80%; object-fit:contain; pointer-events:none;">';
  } else {
    card.textContent = val;
  }
  card.style.background = bgColor;
}

function hideCard(card) {
  card.innerHTML = '';
  card.textContent = '';
  card.style.background = '';
}

function updateUI() {
  skill1.title = 'Подсказка пары (осталось: ' + skills.hint + ')';
  skill2.title = 'Заморозка таймера (осталось: ' + skills.freeze + ')';
  skill1.style.opacity = skills.hint > 0 ? '1' : '0.4';
  skill2.style.opacity = skills.freeze > 0 ? '1' : '0.4';

  const lvls = new Array(6, 8, 10);
  recordTds.forEach((td, i) => {
    const val = records[lvls[i]];
    td.textContent = val ? formatTime(val) : '—';
  });

  localStorage.setItem('skills', JSON.stringify(skills));
  localStorage.setItem('records', JSON.stringify(records));
}

function startTimer() {
  started = true;
  timer = setInterval(() => {
    // Таймер стоит на месте, если активна заморозка ИЛИ открыта панель описания
    if (frozen || paused) return;

    timeLeft--;
    timerH1.textContent = 'Таймер: ' + formatTime(timeLeft);

    if (timeLeft <= 0) {
      clearInterval(timer);
      lock = true;
      timerH1.style.color = '#e53935';
      alert('Время вышло!');
    }
  }, 1000);
}

function changeCards(size, text) {
  clearInterval(timer);
  timeLeft = times[size];
  totalTime = times[size];
  started = false;
  frozen = false;
  paused = false;
  lock = false;
  opened = new Array();
  matched = 0;

  if (infoPanel) infoPanel.classList.remove('active');
  timerH1.style.color = '';
  timerH1.textContent = 'Таймер: ' + formatTime(timeLeft);

  board.className = 'board x' + size;
  board.innerHTML = '';

  const pairs = (size * size) / 2;
  const half = icons.slice(0, pairs);
  const deck = half.concat(half).sort(() => Math.random() - 0.5);

  for (let i = 0; i < size * size; i++) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.icon = deck[i];
    card.style.display = 'flex';
    card.style.alignItems = 'center';
    card.style.justifyContent = 'center';
    card.style.fontSize = size === 6 ? '28px' : size === 8 ? '22px' : '16px';
    card.style.userSelect = 'none';

    card.addEventListener('click', () => {
      // Если пара уже собрана и для неё есть описание — открываем панель повторно по клику
      if (card.dataset.done && loreData[card.dataset.icon]) {
        openLorePanel(card.dataset.icon);
        return;
      }

      if (lock || paused || card.dataset.open || card.dataset.done) return;
      if (!started) startTimer();

      card.dataset.open = '1';
      showCard(card, '#fff');
      opened.push(card);

      if (opened.length === 2) {
        lock = true;
        const c1 = opened[0];
        const c2 = opened[1];

        if (c1.dataset.icon === c2.dataset.icon) {
          c1.dataset.done = '1';
          c2.dataset.done = '1';
          c1.style.background = '#dff7e6';
          c2.style.background = '#dff7e6';
          opened = new Array();
          matched++;
          lock = false;

          // Если для этой карточки есть описание в loreData — открываем панель справа
          if (loreData[c1.dataset.icon]) {
            openLorePanel(c1.dataset.icon);
          }

          if (matched === pairs) {
            clearInterval(timer);
            const spent = totalTime - timeLeft;
            if (!records[size] || spent < records[size]) records[size] = spent;

            skills.hint++;
            skills.freeze++;
            updateUI();

            setTimeout(() => {
              alert('Победа! Время: ' + formatTime(spent) + '\nНаграда: +1 подсказка и +1 заморозка!');
            }, 200);
          }
        } else {
          setTimeout(() => {
            c1.dataset.open = '';
            c2.dataset.open = '';
            hideCard(c1);
            hideCard(c2);
            opened = new Array();
            lock = false;
          }, 700);
        }
      }
    });

    board.appendChild(card);
  }

  levelBtn.textContent = text + ' >';
  levelMenu.open = false;
  updateUI();
}

skill1.addEventListener('click', () => {
  if (skills.hint <= 0 || lock || paused) return;
  const allCards = Array.from(document.querySelectorAll('.card'));
  const closed = allCards.filter(c => !c.dataset.open && !c.dataset.done);
  if (closed.length < 2) return;

  skills.hint--;
  updateUI();

  const pair = closed.filter(c => c.dataset.icon === closed[0].dataset.icon);
  pair.forEach(c => showCard(c, '#fff9db'));

  setTimeout(() => {
    pair.forEach(c => {
      if (!c.dataset.open && !c.dataset.done) {
        hideCard(c);
      }
    });
  }, 1200);
});

skill2.addEventListener('click', () => {
  if (skills.freeze <= 0 || frozen || paused) return;
  if (!started) startTimer();

  skills.freeze--;
  frozen = true;
  timerH1.style.color = '#1e88e5';
  updateUI();

  setTimeout(() => {
    frozen = false;
    timerH1.style.color = '';
  }, 10000);
});

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href');
    if (href === '#easy') changeCards(6, 'Лёгкий');
    if (href === '#medium') changeCards(8, 'Средний');
    if (href === '#hard') changeCards(10, 'Сложный');
  });
});

changeCards(6, 'Лёгкий');
function showCard(card, bgColor) {
  const val = card.dataset.icon;
  if (val.indexOf('.') !== -1) {
    card.innerHTML = '<img src="' + val + '" style="width:80%; height:80%; object-fit:contain; pointer-events:none;">';
  } else {
    card.innerHTML = '<span style="pointer-events:none;">' + val + '</span>';
  }
  card.style.background = bgColor;
}

function hideCard(card) {
  card.classList.remove('shake-anim');
  card.innerHTML = '';
  card.style.background = '';
}

