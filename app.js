(function(){
"use strict";
const ROOT=document.getElementById('am-app');
if(!ROOT||ROOT.dataset.ready)return;ROOT.dataset.ready='1';
const AR=document.getElementById('allrecords');
const EDIT=!!(AR&&AR.dataset.tildaMode==='edit');
if(EDIT)ROOT.classList.add('am-edit');
/* Telegram Mini App: тема, цвета шапки, вибрация, имя */
const TG=(window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.initData)?window.Telegram.WebApp:null;
function tgTheme(){if(!TG)return;const dark=TG.colorScheme==='dark';ROOT.setAttribute('data-theme',dark?'dark':'light');const c=dark?'#05060A':'#EEF1F7';try{TG.setHeaderColor&&TG.setHeaderColor(c);TG.setBackgroundColor&&TG.setBackgroundColor(c);TG.setBottomBarColor&&TG.setBottomBarColor(c)}catch(e){}}
if(TG){try{TG.ready();TG.expand();TG.disableVerticalSwipes&&TG.disableVerticalSwipes();tgTheme();TG.onEvent&&TG.onEvent('themeChanged',tgTheme)}catch(e){}ROOT.classList.add('am-tg')}

/* ================= ИКОНКИ ================= */
const IC = {
  walk:'<path d="M8.6 3.2c1.7 0 2.6 1.8 2.6 4 0 2-1 3.3-2.6 3.3S6 9.2 6 7.2c0-2.2.9-4 2.6-4z"/><path d="M6.3 13.2h4.4l-.3 1.7a2.1 2.1 0 0 1-3.8 0z"/><path d="M15.4 8c1.7 0 2.6 1.8 2.6 4 0 2-1 3.3-2.6 3.3s-2.6-1.3-2.6-3.3c0-2.2.9-4 2.6-4z"/><path d="M13.1 18h4.4l-.3 1.7a2.1 2.1 0 0 1-3.8 0z"/>',
  sunrise:'<path d="M12 3v3.5M5.3 8.3l1.8 1.8M18.7 8.3l-1.8 1.8M2.5 17.5h19"/><path d="M6.5 17.5a5.5 5.5 0 0 1 11 0"/><path d="M8.5 21h7"/>',
  stretch:'<circle cx="12" cy="4.6" r="2"/><path d="M4.5 8.2 12 10l7.5-1.8"/><path d="M12 10v5"/><path d="m12 15-3.2 6M12 15l3.2 6"/>',
  dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  balance:'<circle cx="12" cy="4.4" r="2"/><path d="M4 10h16"/><path d="M12 7.5V15"/><path d="M12 15v6"/><path d="m12 15 4.2 1.6"/>',
  mountain:'<path d="m2.5 19.5 6-8.5 4 5.5 2.5-3 6.5 6z"/><circle cx="17" cy="6" r="2.2"/>',
  bowl:'<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0z"/><path d="M8.5 8c0-1.6 1.1-2 1.1-3.6M12.5 8c0-1.6 1.1-2 1.1-3.6"/><path d="M16 4.5 13.5 9"/>',
  label:'<path d="M3 12V4.2C3 3.5 3.5 3 4.2 3H12l9 9-9 9z"/><circle cx="7.6" cy="7.6" r="1.6"/><path d="m10.5 13.5 3-3M12.8 15.8l3-3"/>',
  diary:'<rect x="4.5" y="3" width="15" height="18" rx="2.2"/><path d="M8.5 3v18"/><path d="M12.5 7.5v3.2a1.6 1.6 0 0 0 3.2 0V7.5M14.1 10.7v5.8"/>',
  glass:'<path d="M6 3h12l-1.6 16.9a1.2 1.2 0 0 1-1.2 1.1H8.8a1.2 1.2 0 0 1-1.2-1.1z"/><path d="M6.7 10c2-.9 3.5.9 5.3 0s3.3-.9 5.3 0"/>',
  moon:'<path d="M20 14.6A8.2 8.2 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6z"/><path d="M17 3.2v3.6M15.2 5h3.6"/>',
  pause:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M10.4 13.4v3.8M13.6 13.4v3.8"/>',
  sky:'<circle cx="9" cy="8.2" r="3"/><path d="M9 2.4v1.2M3.2 8.2h1.2M5 4.2l.8.8M13 4.2l-.8.8"/><path d="M8.2 20.5h9.6a3.6 3.6 0 0 0 .2-7.2 5 5 0 0 0-9.6 1.4 2.9 2.9 0 0 0-.2 5.8z"/>',
  breath:'<path d="M3 8.5h10.5a3 3 0 1 0-3-3"/><path d="M3 12.5h15a3 3 0 1 1-3 3"/><path d="M3 16.5h7"/>',
  star:'<path d="m12 3 2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 17.06l-5.5 2.9 1.05-6.13L3.1 9.5l6.15-.9z"/>',
  spark:'<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  thought:'<path d="M12 3.8c4.4 0 8 2.9 8 6.6S16.4 17 12 17c-.9 0-1.8-.1-2.6-.3L5 19l1.2-3.5c-1.4-1.2-2.2-3-2.2-5C4 6.7 7.6 3.8 12 3.8z"/><path d="M10 8.9a2 2 0 1 1 2.9 1.8c-.6.3-.9.7-.9 1.3"/><path d="M12 14.3v.01"/>',
  pair:'<circle cx="8.6" cy="8" r="3.1"/><path d="M2.8 20a5.8 5.8 0 0 1 11.6 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.4 14.4A5 5 0 0 1 21.2 19"/>',
  chat:'<path d="M4 4.5h10.5a2 2 0 0 1 2 2V12a2 2 0 0 1-2 2H9l-4 3.2V14H4a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z"/><path d="M19 8.5h1a2 2 0 0 1 2 2V16a2 2 0 0 1-2 2h-1v3l-3.8-3H12"/>',
  group:'<circle cx="12" cy="7.2" r="2.7"/><circle cx="5.3" cy="9.6" r="2"/><circle cx="18.7" cy="9.6" r="2"/><path d="M7.4 19.5a4.6 4.6 0 0 1 9.2 0"/><path d="M1.8 18.2a3.6 3.6 0 0 1 5-3.3M22.2 18.2a3.6 3.6 0 0 0-5-3.3"/>',
  circles:'<circle cx="9" cy="9" r="5"/><circle cx="15" cy="9" r="5"/><circle cx="12" cy="14.6" r="5"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
  book:'<path d="M5 4.6A1.6 1.6 0 0 1 6.6 3H19v15H6.6A1.6 1.6 0 0 0 5 19.6z"/><path d="M5 19.6A1.6 1.6 0 0 0 6.6 21H19v-3"/><path d="M14 3v7l-2-1.5-2 1.5V3"/>',
  today:'<circle cx="12" cy="12" r="8.6"/><path d="m8.2 12.4 2.6 2.6 5-5.4"/>',
  grid:'<rect x="3.5" y="3.5" width="7.2" height="7.2" rx="2"/><rect x="13.3" y="3.5" width="7.2" height="7.2" rx="2"/><rect x="3.5" y="13.3" width="7.2" height="7.2" rx="2"/><rect x="13.3" y="13.3" width="7.2" height="7.2" rx="3.6"/>',
  chart:'<path d="M5 20v-7M10 20V5M15 20v-10M20 20v-4"/>',
  user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  close:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  check:'<path d="m5.5 12.5 4.2 4.2L18.5 7.8"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  chevR:'<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  chevL:'<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  flame:'<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.8 3.4-5.6 3.9-9.8 2.5 1.4 4.2 3.7 4.5 6.2.8-.5 1.4-1.5 1.6-2.7 1.9 1.6 3 3.7 3 6.3 0 3.6-2.6 6.2-6.5 6.2z"/>',
  play:'<path d="M7 5.5v13l11-6.5z"/>',
  link:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l2.6-2.6a4.5 4.5 0 0 0-6.4-6.4L11.5 6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0L5 12.6A4.5 4.5 0 0 0 11.4 19l1.1-1"/>',
  keep:'<path d="M12 21s-7.5-4.6-7.5-10.4A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7.5 2.6C19.5 16.4 12 21 12 21z"/>',
  simplify:'<path d="M4 7h16M7 12h10M10 17h4"/>',
  swap:'<path d="M7 4 3.5 7.5 7 11"/><path d="M3.5 7.5h13a4 4 0 0 1 4 4"/><path d="m17 20 3.5-3.5L17 13"/><path d="M20.5 16.5h-13a4 4 0 0 1-4-4"/>',
  target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".9"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>',
  home:'<path d="M4 11 12 4l8 7v8.5a1 1 0 0 1-1 1h-4.5V15h-5v5.5H5a1 1 0 0 1-1-1z"/>',
  trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
  edit:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>'
};
function svg(n,s,w){s=s||24;w=w||1.9;return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[n]||'')+'</svg>'}

/* ================= ДАННЫЕ ИЗ СБОРНИКА ================= */
const CATS=[
  {id:'move',  name:'Движение и самостоятельность', chip:'Движение', g:['#3CD47A','#0AA59C'], ic:'walk'},
  {id:'food',  name:'Питание, сон и ритм дня',      chip:'Питание и сон', g:['#FFB020','#FF5A36'], ic:'bowl'},
  {id:'mind',  name:'Внимание, настроение и любопытство', chip:'Внимание', g:['#4CC3FF','#5B5BF0'], ic:'sky'},
  {id:'people',name:'Люди, смысл и дела, к которым хочется возвращаться', chip:'Люди и смысл', g:['#FF4D7E','#E0218A'], ic:'pair'},
  {id:'habit', name:'Как закрепить привычку',       chip:'Закрепить', g:['#B967FF','#6B4DFF'], ic:'book'}
];
const R={
  whoPA:{t:'Ориентиры ВОЗ по физической активности',u:'https://www.who.int/europe/news-room/fact-sheets/item/physical-activity'},
  nhsBal:{t:'Упражнения на равновесие с опорой · NHS',u:'https://www.nhs.uk/live-well/exercise/balance-exercises/'},
  whoDiet:{t:'Разнообразие рациона и свободные сахара · ВОЗ',u:'https://www.who.int/news-room/fact-sheets/detail/healthy-diet'},
  cdc:{t:'Регулярный режим и продолжительность сна · CDC',u:'https://www.cdc.gov/sleep/about/'},
  nhsBr:{t:'Как дышать спокойно и без усилия · NHS',u:'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/'},
  nia:{t:'Социальные занятия и здоровое старение · National Institute on Aging',u:'https://www.nia.nih.gov/health/healthy-aging/participating-activities-you-enjoy-you-age'}
};
const DEF_F=['Что делала','Когда легче всего вспомнила','Что мешало'];
const A=[
 {id:1,cat:'move',ic:'walk',n:'Прогулка',t:'Прогулка по привычному маршруту',s:'10 минут после завтрака, обеда или звонка',
  d:'После завтрака, обеда или звонка выйдите на 10 минут в посильном темпе. Если прогулка легко помещается в день, постепенно удлиняйте её. На «Зорьках» звучали и короткий старт, и более длинная прогулка. Выберите свой вариант.',
  r:[R.whoPA],p:['После обеда','гуляю 10 минут','прохожу один круг вокруг дома']},
 {id:2,cat:'move',ic:'sunrise',n:'Зарядка после подъёма',t:'Короткая зарядка после подъёма',s:'3–5 минут знакомых движений',
  d:'Подберите несколько знакомых движений, которые комфортно выполнять. Начните с 3–5 минут. Закрепите время, например после умывания. Отмечайте, в какие дни зарядка действительно поместилась в утро.',
  r:[R.whoPA],p:['После умывания','делаю зарядку 3–5 минут','2–3 знакомых движения']},
 {id:3,cat:'move',ic:'stretch',n:'Перерыв на движение',t:'Перерыв на движение в сидячий день',s:'Встать и пройтись после звонка',
  d:'Закончили звонок или рабочий блок — встаньте, пройдитесь по комнате или сделайте несколько спокойных движений. Это удобный способ добавить активности, когда отдельная тренировка не помещается в день.',
  r:[R.whoPA],p:['После звонка','встаю и прохожу по комнате','встаю и потягиваюсь']},
 {id:4,cat:'move',ic:'dumbbell',n:'Силовые два дня',t:'Два дня для силовых упражнений',s:'Вставания со стула, отжимания от стены',
  d:'Забронируйте в календаре два удобных дня. Начните с доступных движений, например вставания со стула или отжиманий от стены. Если используете резинку или гантели, подбирайте нагрузку, которую контролируете.',
  r:[R.whoPA],p:['Во вторник и пятницу утром','встаю со стула и отжимаюсь от стены','одно упражнение, несколько повторов']},
 {id:5,cat:'move',ic:'balance',n:'Равновесие у опоры',t:'Равновесие у опоры',s:'У стены или устойчивого стула',
  d:'Потренируйтесь рядом со стеной или устойчивым стулом. Переносите вес с ноги на ногу или ненадолго приподнимайте одну стопу, держась за опору. Если были падения или частые головокружения, подберите безопасный вариант со специалистом.',
  r:[R.nhsBal,R.whoPA],p:['Пока закипает чайник','тренирую равновесие у опоры','переношу вес с ноги на ногу']},
 {id:6,cat:'move',ic:'mountain',n:'Подвижность и палки',t:'Мягкая подвижность или ходьба с палками',s:'Спокойное занятие или пробный выход',
  d:'Если хочется разнообразия, попробуйте спокойное занятие на подвижность или пробный выход с инструктором по скандинавской ходьбе. Для начала возьмите один простой вариант. Ходьба без палок тоже подходит.',
  r:[R.whoPA],p:['В субботу утром','выхожу на спокойную ходьбу или подвижность','короткая прогулка без палок']},
 {id:7,cat:'food',ic:'bowl',n:'Удобный приём пищи',t:'Собрать один удобный приём пищи',s:'Завтрак или обед, который легко повторить',
  d:'Выберите завтраки или обеды, которые сможете повторять. Пример — овсянка с натуральным йогуртом и ягодами, яйца с овощами и цельнозерновым тостом или фасоль с овощами и крупой. Подбирайте продукты под свой рацион и привычки.',
  r:[R.whoDiet],p:['Утром','собираю один удобный завтрак','повторяю вчерашний удачный вариант'],
  f:['Что приготовила','Что понравилось и что поменять']},
 {id:8,cat:'food',ic:'label',n:'Сравнить этикетки',t:'Сравнить этикетки двух привычных продуктов',s:'Сахар на 100 г и одна замена',
  d:'В магазине возьмите два йогурта, напитка или соуса. Сравните их состав и содержание сахара на 100 г или 100 мл. Если на этикетке отдельно указаны добавленные сахара, смотрите и на эту строку. Попробуйте одну замену, которая подходит по вкусу и цене.',
  r:[R.whoDiet],p:['В магазине','сравниваю этикетки двух продуктов','смотрю сахар на 100 г у одного продукта'],
  f:['Что сравнила','Сколько сахара на 100 г','Какую замену попробую']},
 {id:9,cat:'food',ic:'diary',n:'Пищевой дневник',t:'Пищевой дневник, если хочется понять закономерность',s:'«Что и когда съела» и «что заметила после»',
  d:'На несколько дней заведите две колонки — «что и когда съела» и «что заметила после». Добавляйте время и повторяемость. Если дискомфорт возвращается, покажите записи врачу.',
  r:[],p:['После еды','записываю, что и когда съела','одна строчка за день'],
  f:['Что и когда съела','Что заметила после']},
 {id:10,cat:'food',ic:'glass',n:'Вода до ленты',t:'Вода до первого просмотра ленты',s:'Стакан воды и несколько минут без новостей',
  d:'Если вам удобно, поставьте стакан воды на видное место с вечера. Утром выпейте воду комфортной температуры и дайте себе несколько минут до новостей и соцсетей. Это простой способ начать день с выбранного действия.',
  r:[],p:['Сразу после подъёма','выпиваю стакан воды до ленты','несколько глотков воды']},
 {id:11,cat:'food',ic:'moon',n:'Режим сна',t:'Свой устойчивый режим сна',s:'Время подъёма и один вечерний сигнал',
  d:'Выберите время подъёма, которое подходит вашему графику. Планируйте отбой с запасом на достаточный сон. Начните с одного вечернего сигнала — приглушить свет или убрать телефон за полчаса до сна. CDC указывает для 65+ обычный ориентир в 7–8 часов.',
  r:[R.cdc],p:['За полчаса до сна','убираю телефон и приглушаю свет','просто приглушаю свет'],
  f:['Во сколько легла и встала','Какой вечерний сигнал сработал','Что мешало']},
 {id:12,cat:'food',ic:'pause',n:'Паузы между делами',t:'Оставить паузы между делами',s:'Не ставить встречи впритык',
  d:'Попробуйте не заполнять календарь встречами впритык. Оставьте короткий промежуток, чтобы пройтись, поесть или просто отдохнуть. На один рабочий блок уберите ненужные уведомления и посмотрите, какое дело успеваете сделать спокойнее.',
  r:[],p:['Когда планирую день','оставляю паузу между делами','одна пауза на 10 минут']},
 {id:13,cat:'mind',ic:'sky',n:'Пять минут на небо',t:'Пять минут на небо',s:'Заметить одну деталь утром',
  d:'Утром подойдите к окну или выйдите на улицу. Заметьте одну деталь — цвет неба, облака, свет на деревьях. В клубе эта практика звучала как доступный способ обратить внимание на обычный день.',
  r:[],p:['Утром','5 минут смотрю на небо','одна деталь из окна'],
  f:['Какую деталь заметила']},
 {id:14,cat:'mind',ic:'breath',n:'Спокойное дыхание',t:'Пауза со спокойным дыханием',s:'Несколько спокойных вдохов и выдохов',
  d:'Сядьте удобно, расслабьте плечи и несколько раз спокойно вдохните и выдохните. Дышите в комфортном темпе, без усилия. Можно использовать паузу перед непростым разговором или после напряжённого дела.',
  r:[R.nhsBr],p:['Перед непростым разговором','делаю паузу со спокойным дыханием','три спокойных вдоха']},
 {id:15,cat:'mind',ic:'star',n:'«Почему я сегодня молодец?»',t:'«Почему я сегодня молодец?»',s:'Вечером — три конкретных действия',
  d:'Вечером назовите три конкретных действия, даже маленьких. Например, вышла на прогулку, спросила о помощи, приготовила обед. Если забываете, поставьте напоминание на удобное время, как предложила Марина.',
  r:[],p:['Вечером перед сном','называю три своих действия','одно действие'],
  f:['Первое','Второе','Третье'],ph:['вышла на прогулку','спросила о помощи','приготовила обед']},
 {id:16,cat:'mind',ic:'spark',n:'Одно желание',t:'Заметить одно желание в течение дня',s:'Записать, что захотелось попробовать',
  d:'Запишите, что вдруг захотелось попробовать. Если проще начать с раздражения, спросите себя: «Как я хотела бы, чтобы это было?» Выберите одно маленькое желание, для которого можно сделать шаг на этой неделе.',
  r:[],p:['В течение дня','записываю одно желание','одно слово в заметках'],
  f:['Что захотелось попробовать','Шаг на этой неделе']},
 {id:17,cat:'mind',ic:'thought',n:'Проверить мысль',t:'Проверить мысль, которая останавливает',s:'Выписать и задать ей вопросы',
  d:'Выпишите её одной фразой. Спросите себя, правда ли это, уверены ли вы, чего стоит верить этой мысли и что попробовали бы без неё. Затем выберите одно небольшое действие по силам.',
  r:[],p:['Когда мысль останавливает','выписываю её и задаю вопросы','один вопрос: это правда?'],
  f:['Мысль одной фразой','Это правда? Я уверена?','Чего мне стоит верить этой мысли','Что попробовала бы без неё','Одно действие по силам']},
 {id:18,cat:'people',ic:'pair',n:'Напарник на семь дней',t:'Напарник на семь дней',s:'Одно сообщение друг другу вечером',
  d:'Договоритесь с одним человеком попробовать по одной привычке. Каждый вечером пишет коротко: «Что получилось? Что облегчит завтрашний шаг?» Достаточно одного сообщения. В клубе пары использовали это для прогулок, зарядки и ежедневного контакта.',
  r:[R.nia],p:['Вечером','пишу напарнику итог дня','одно короткое сообщение'],
  f:['Что получилось?','Что облегчит завтрашний шаг?']},
 {id:19,cat:'people',ic:'chat',n:'Разговор с другом',t:'Запланировать разговор с другом',s:'Звонок, прогулка или тёплое сообщение',
  d:'Заранее предложите удобное время для короткого звонка или прогулки вдвоём. Начните с открытого вопроса, например «Что тебе сейчас интересно?» Если на разговор сегодня нет времени, отправьте короткое сообщение с конкретной благодарностью.',
  r:[R.nia],p:['В воскресенье','звоню другу или гуляю вдвоём','сообщение с конкретной благодарностью'],
  f:['С кем поговорила','Что узнала нового']},
 {id:20,cat:'people',ic:'group',n:'Занятие среди людей',t:'Выбрать одно занятие среди людей',s:'Прогулка, хор, акварель, книжная группа',
  d:'Запишитесь на пробную встречу по интересу — прогулку, хор, акварель, волонтёрство или книжную группу. На встрече задайте один открытый вопрос. После спросите себя, хочется ли вам прийти снова.',
  r:[R.nia],p:['На этой неделе','иду на пробную встречу по интересу','нахожу одну встречу и записываюсь'],
  f:['Куда пошла','Какой вопрос задала','Хочется прийти снова?']},
 {id:21,cat:'people',ic:'circles',n:'Три круга Инны',t:'Нарисовать три круга Инны',s:'Важное → действие → с кем',
  d:'В первом запишите, что для вас важно, во втором — какое действие это выражает, в третьем — с кем этим можно заниматься. Пример: люблю узнавать новое → раз в неделю разбираю книгу → приглашаю знакомых обсудить её. На пересечении кругов выберите одно дело на ближайшую неделю.',
  r:[],p:['В выходной','рисую три круга','заполняю один круг'],
  f:['Что для меня важно','Какое действие это выражает','С кем этим можно заниматься','Дело на ближайшую неделю'],ph:['люблю узнавать новое','раз в неделю разбираю книгу','приглашаю знакомых обсудить её','']},
 {id:22,cat:'people',ic:'compass',n:'Мышление из будущего',t:'«Мышление из будущего»',s:'Обычный день через несколько лет',
  d:'Опишите обычный день, который хотели бы проживать через несколько лет. Включите движение, людей и занятие, которое имеет смысл для вас. Выберите из этого дня один элемент, который можно добавить в расписание уже сейчас.',
  r:[],p:['В воскресенье вечером','описываю свой день через несколько лет','выбираю один элемент'],
  f:['Мой обычный день через несколько лет','Что добавлю в расписание уже сейчас']},
 {id:23,cat:'habit',ic:'book',n:'Тетрадь алгоритмов',t:'Завести тетрадь алгоритмов молодости',s:'Что делала, что помогало, что мешало',
  d:'На каждую привычку отведите несколько строк. Запишите, что делали, когда легче всего вспоминали об этом и что мешало. В конце недели решите, что оставить, упростить или заменить. В тетради постепенно собирается ваш собственный опыт.',
  r:[],p:['В конце дня','делаю запись в тетради','одна строчка']}
];
const AM={};A.forEach(a=>AM[a.id]=a);
const CM={};CATS.forEach(c=>CM[c.id]=c);

/* ================= ДАТЫ ================= */
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=k=>{const p=k.split('-').map(Number);return new Date(p[0],p[1]-1,p[2])};
const addDays=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x};
const today=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const tk=()=>key(today());
const diffDays=(a,b)=>Math.round((b-a)/864e5);
const weekStart=d=>addDays(d,-((d.getDay()+6)%7));
const MG=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const WD=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const WS=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
const fmtLong=d=>WD[d.getDay()]+', '+d.getDate()+' '+MG[d.getMonth()];
const fmtShort=d=>d.getDate()+' '+MG[d.getMonth()];
function dayName(k){const t=tk();if(k===t)return'Сегодня';if(k===key(addDays(today(),-1)))return'Вчера';const d=parse(k);return cap(fmtLong(d))}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function plural(n,a,b,c){const m=Math.abs(n)%100,m1=m%10;if(m>10&&m<20)return c;if(m1>1&&m1<5)return b;if(m1===1)return a;return c}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ================= ХРАНЕНИЕ ================= */
const LS='algoritmy-molodosti-v1';
function blank(){return{name:'',onb:false,order:[],my:{},marks:{},notes:{},rev:{}}}
function load(){try{const r=localStorage.getItem(LS);if(r){const o=JSON.parse(r);return Object.assign(blank(),o)}}catch(e){}return blank()}
let S=load();
if(TG&&!S.name){try{const u=TG.initDataUnsafe&&TG.initDataUnsafe.user;if(u&&u.first_name)S.name=String(u.first_name).slice(0,30)}catch(e){}}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}

const mine=()=>S.order.filter(id=>S.my[id]);
const isM=(id,k)=>!!(S.marks[id]&&S.marks[id][k]);
function setM(id,k,v){S.marks[id]=S.marks[id]||{};if(v)S.marks[id][k]=1;else delete S.marks[id][k];save()}
function streak(id){let d=today();if(!isM(id,key(d)))d=addDays(d,-1);let n=0;while(isM(id,key(d))){n++;d=addDays(d,-1)}return n}
function best(id){const ks=Object.keys(S.marks[id]||{}).sort();let b=0,c=0,prev=null;ks.forEach(k=>{const d=parse(k);c=(prev&&diffDays(prev,d)===1)?c+1:1;if(c>b)b=c;prev=d});return b}
function totalMarks(id){return Object.keys(S.marks[id]||{}).length}
function trial(id){const m=S.my[id];if(!m)return null;const st=parse(m.added);let done=0;for(let i=0;i<7;i++)if(isM(id,key(addDays(st,i))))done++;const day=diffDays(st,today())+1;return{st,done,day:Math.min(Math.max(day,1),7),over:day>7||done>=7}}
function noteGet(id,k){return(S.notes[id]&&S.notes[id][k])||[]}
function noteHas(id,k){return noteGet(id,k).some(x=>x&&x.trim())}
function fieldsOf(a){return a.f||DEF_F}

/* ================= СОСТОЯНИЕ ЭКРАНА ================= */
let tab='segodnya', sel=tk(), weekOff=0, catF='all', query='', nbDay=tk();
const TABS=['segodnya','algoritmy','progress','tetrad'];
const TITLES={segodnya:'Сегодня',algoritmy:'Алгоритмы',progress:'Прогресс',tetrad:'Тетрадь'};

function cvars(a){const c=CM[a.cat];return '--c1:'+c.g[0]+';--c2:'+c.g[1]}
function tile(a,size){const s=size==='xl'?36:size==='l'?30:size==='s'?17:24;return '<span class="tile '+(size||'')+'" style="'+cvars(a)+'">'+svg(a.ic,s,size==='s'?2.1:1.9)+'</span>'}
function catTile(c,size){const s=size==='s'?17:24;return '<span class="tile '+(size||'')+'" style="--c1:'+c.g[0]+';--c2:'+c.g[1]+'">'+svg(c.ic,s,2)+'</span>'}

function ring(done,total,size){size=size||104;const r=40,C=2*Math.PI*r,p=total?done/total:0;
  return '<div class="ring" style="width:'+size+'px;height:'+size+'px"><svg viewBox="0 0 100 100"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-2)"/></linearGradient></defs><circle cx="50" cy="50" r="'+r+'" class="ring-track"/><circle cx="50" cy="50" r="'+r+'" class="ring-val" stroke="url(#rg)" stroke-dasharray="'+C.toFixed(2)+'" stroke-dashoffset="'+C.toFixed(2)+'" data-off="'+(C*(1-p)).toFixed(2)+'"/></svg><div class="ring-c">'+(total?Math.round(p*100)+'%':'<span style="color:var(--accent)">'+svg('spark',28,2)+'</span>')+'</div></div>'}
function animRings(root){requestAnimationFrame(()=>requestAnimationFrame(()=>{root.querySelectorAll('.ring-val[data-off]').forEach(c=>c.setAttribute('stroke-dashoffset',c.dataset.off))}))}

function greet(){const h=new Date().getHours();const g=h<5?'Доброй ночи':h<12?'Доброе утро':h<18?'Добрый день':'Добрый вечер';return g+(S.name?', '+esc(S.name):'')}

function dots(id){const a=AM[id],tr=trial(id);if(!tr)return'';
  if(tr.over){const s=streak(id);return '<div class="dots" style="'+cvars(a)+'"><span class="flame">'+svg('flame',15,2)+s+' '+plural(s,'день','дня','дней')+' подряд</span><em>· всего '+totalMarks(id)+'</em></div>'}
  let h='<div class="dots" style="'+cvars(a)+'">';for(let i=0;i<7;i++){const k=key(addDays(tr.st,i));const now=k===tk();h+='<i class="'+(isM(id,k)?'on ':'')+(now?'now':'')+'"></i>'}
  return h+'<em>день '+tr.day+' из 7</em></div>'}

/* ================= СЕГОДНЯ ================= */
function renderToday(){
  const el=document.getElementById('scr-segodnya');const t=today(),T=key(t);
  if(parse(sel)>t)sel=T;
  const ids=mine();const done=ids.filter(id=>isM(id,sel)).length;
  const left=ids.length-done;
  let msg;
  if(!ids.length)msg='Выберите первый алгоритм — достаточно одного.';
  else if(!left)msg=sel===T?'Всё отмечено. Вы молодец!':'В этот день всё отмечено.';
  else msg=(sel===T?'Осталось ':'Не отмечено ')+left+' '+plural(left,'действие','действия','действий');
  const ws=addDays(weekStart(t),weekOff*7);
  let wk='<div class="week"><button class="wk-nav" data-act="wk" data-d="-1" aria-label="Прошлая неделя">'+svg('chevL',18,2.2)+'</button>';
  for(let i=0;i<7;i++){const d=addDays(ws,i),k=key(d),fut=d>t;const n=ids.filter(id=>isM(id,k)).length;const p=ids.length?n/ids.length:0;
    wk+='<button class="wd'+(k===sel?' sel':'')+(k===T?' today':'')+'" data-act="day" data-k="'+k+'"'+(fut?' disabled':'')+' aria-label="'+fmtLong(d)+'"><span>'+WS[i]+'</span><b>'+d.getDate()+'</b><i style="--p:'+p.toFixed(3)+'"></i></button>'}
  wk+='<button class="wk-nav" data-act="wk" data-d="1"'+(weekOff>=0?' disabled':'')+' aria-label="Следующая неделя">'+svg('chevR',18,2.2)+'</button></div>';

  let h='<header class="hero"><div><div class="eyebrow">'+fmtLong(t)+'</div><h1 class="lt">Сегодня</h1></div><button class="avatar glass" data-act="settings" aria-label="Настройки и помощь">'+(S.name?esc(S.name.trim().charAt(0).toUpperCase()):svg('user',22))+'</button></header>';
  h+='<section class="glass card"><div class="sum-top">'+ring(done,ids.length)+'<div><div class="sum-greet">'+greet()+'</div><div class="sum-big">'+(ids.length?done+' из '+ids.length:'Начнём?')+'</div><div class="sum-sub">'+msg+'</div></div></div>'+wk+'</section>';

  if(!ids.length){
    h+='<section class="glass empty"><span class="appicon" style="width:64px;height:64px;border-radius:19px"><b style="font-size:18px">120+</b></span><h2>Выберите одно действие, которое легко повторить завтра</h2><p>Привяжите его к привычному моменту дня, попробуйте семь дней и посмотрите, подходит ли оно вам.</p><div class="starter">';
    [1,10,15].forEach(id=>{const a=AM[id];h+='<button class="row" data-act="detail" data-id="'+id+'">'+tile(a)+'<span class="row-main"><span class="row-t">'+esc(a.n)+'</span><span class="row-s" style="display:block">'+esc(a.s)+'</span></span><span class="plus" style="'+cvars(a)+'">'+svg('plus',18,2.4)+'</span></button>'});
    h+='</div><button class="btn primary" data-act="tab" data-tab="algoritmy">Все 23 алгоритма'+svg('chevR',18,2.4)+'</button></section>';
  }else{
    h+='<div class="sec-h"><h2>'+(sel===T?'Мои алгоритмы':dayName(sel))+'</h2><button class="link-btn" data-act="tab" data-tab="algoritmy">'+svg('plus',18,2.4)+'Добавить</button></div>';
    h+='<section class="glass group">';
    ids.forEach(id=>{const a=AM[id],m=S.my[id],on=isM(id,sel);
      h+='<div class="row" data-act="detail" data-id="'+id+'" role="button" tabindex="0">'+tile(a)+'<div class="row-main"><div class="row-t">'+esc(a.n)+'</div><div class="row-s">'+esc(m.after||'')+(m.after&&m.will?' · ':'')+esc(m.will||'')+'</div>'+dots(id)+'</div><button class="chk'+(on?' on':'')+'" style="'+cvars(a)+'" data-act="mark" data-id="'+id+'" aria-pressed="'+on+'" aria-label="Отметить: '+esc(a.n)+'">'+svg('check',24,2.8)+'</button></div>'});
    h+='</section>';
    if(ids.length<3)h+='<div class="note glass">Начинайте с одного-двух алгоритмов. Через семь дней решите, что <b>оставить, упростить или заменить</b>, и добавьте следующий.</div>';
  }
  h+='<p class="foot">Клуб НАМ 120+ · Живём долго, со вкусом и со смыслом</p>';
  el.innerHTML=h;animRings(el);
}

/* ================= АЛГОРИТМЫ ================= */
function renderCatalog(){
  const el=document.getElementById('scr-algoritmy');
  let h='<header class="hero"><div><div class="eyebrow">Новые алгоритмы молодости</div><h1 class="lt">Алгоритмы</h1></div><button class="avatar glass" data-act="settings" aria-label="Настройки и помощь">'+svg('user',22)+'</button></header>';
  h+='<p class="lead">23 практики для активной жизни из встреч клуба НАМ 120+. Нажмите на любую — откроется описание и план на семь дней.</p>';
  h+='<label class="search glass">'+svg('search',19,2.2)+'<input id="q" type="search" placeholder="Поиск: прогулка, сон, друг…" value="'+esc(query)+'" autocomplete="off" aria-label="Поиск по алгоритмам"></label>';
  h+='<div class="chips" role="tablist"><button class="chip glass'+(catF==='all'?' on':'')+'" data-act="cat" data-c="all">Все · 23</button>';
  CATS.forEach(c=>{h+='<button class="chip glass'+(catF===c.id?' on':'')+'" style="--c1:'+c.g[0]+';--c2:'+c.g[1]+'" data-act="cat" data-c="'+c.id+'"><span class="cdot"></span>'+c.chip+'</button>'});
  h+='</div><div id="cat-list" style="display:flex;flex-direction:column;gap:14px"></div>';
  el.innerHTML=h;renderCatList();
}
function renderCatList(){
  const box=document.getElementById('cat-list');if(!box)return;
  const q=query.trim().toLowerCase();let h='',any=false;
  CATS.forEach(c=>{
    if(catF!=='all'&&catF!==c.id)return;
    const items=A.filter(a=>a.cat===c.id&&(!q||(a.t+' '+a.s+' '+a.d).toLowerCase().includes(q)));
    if(!items.length)return;any=true;
    h+='<div class="cat-h">'+catTile(c,'s')+'<h3>'+c.name+'</h3><span class="cnt">'+items.length+'</span></div>';
    if(c.id==='move'&&!q)h+='<div class="note glass"><b>Ориентир ВОЗ.</b> Для взрослых — 150–300 минут умеренной аэробной активности в неделю и силовые упражнения минимум два дня. Для людей 65+ рекомендация также включает занятия на силу и равновесие минимум три дня в неделю. Короткий посильный старт подходит для постепенного набора нагрузки.</div>';
    h+='<section class="glass group">';
    items.forEach(a=>{const on=!!S.my[a.id];
      h+='<button class="row" data-act="detail" data-id="'+a.id+'">'+tile(a)+'<span class="row-main"><span class="row-t" style="display:block">'+esc(a.t)+'</span><span class="row-s" style="display:block">'+esc(a.s)+'</span></span>'+(on?'<span class="badge-on" style="'+cvars(a)+'" aria-label="В моих">'+svg('check',16,3)+'</span>':'<span class="chev">'+svg('chevR',18,2.2)+'</span>')+'</button>'});
    h+='</section>';
  });
  if(!any)h='<div class="nores glass" style="border-radius:24px">Ничего не нашлось. Попробуйте другое слово.</div>';
  box.innerHTML=h;
}

/* ================= ПРОГРЕСС ================= */
function renderProgress(){
  const el=document.getElementById('scr-progress');const t=today(),T=key(t);const ids=mine();
  let h='<header class="hero"><div><div class="eyebrow">Ваш опыт по дням</div><h1 class="lt">Прогресс</h1></div><button class="avatar glass" data-act="settings" aria-label="Настройки и помощь">'+svg('user',22)+'</button></header>';
  const ws=weekStart(t);let weekMarks=0,allMarks=0,bestS=0,curS=0;
  ids.forEach(id=>{allMarks+=totalMarks(id);bestS=Math.max(bestS,best(id));curS=Math.max(curS,streak(id));for(let i=0;i<7;i++)if(isM(id,key(addDays(ws,i))))weekMarks++});
  const st=(ic,g,v,k)=>'<div class="stat glass"><div class="si" style="--c1:'+g[0]+';--c2:'+g[1]+'">'+svg(ic,18,2.2)+'</div><div class="v">'+v+'</div><div class="k">'+k+'</div></div>';
  h+='<div class="stats">'+st('check',['#3CD47A','#0AA59C'],weekMarks,plural(weekMarks,'отметка','отметки','отметок')+' на этой неделе')+st('flame',['#FFB020','#FF5A36'],curS,plural(curS,'день','дня','дней')+' подряд сейчас')+st('star',['#FF4D7E','#E0218A'],bestS,plural(bestS,'день','дня','дней')+' — лучшая серия')+st('grid',['#4CC3FF','#5B5BF0'],ids.length,plural(ids.length,'алгоритм','алгоритма','алгоритмов')+' в работе')+'</div>';
  // неделя
  h+='<section class="glass card"><div class="eyebrow">Эта неделя · '+fmtShort(ws)+' — '+fmtShort(addDays(ws,6))+'</div><div class="row-s" style="margin-top:4px">Сколько ваших алгоритмов отмечено в каждый день. Всего отметок: '+allMarks+'</div><div class="bars">';
  for(let i=0;i<7;i++){const d=addDays(ws,i),k=key(d);const n=ids.filter(id=>isM(id,k)).length;const p=ids.length?n/ids.length:0;
    h+='<div class="bar'+(k===T?' now':'')+'" title="'+fmtLong(d)+': '+n+'"><i><b style="height:'+(p*100).toFixed(1)+'%"></b></i><span>'+WS[i]+'</span></div>'}
  h+='</div></section>';
  if(!ids.length){
    h+='<section class="glass empty"><h2>Здесь появятся ваши серии</h2><p>Добавьте алгоритм и отмечайте его каждый день. Через неделю здесь будет видно, сколько раз получилось и что решить дальше.</p><button class="btn primary" data-act="tab" data-tab="algoritmy">Выбрать алгоритм</button></section>';
  }else{
    h+='<div class="sec-h"><h2>По алгоритмам</h2></div>';
    ids.forEach(id=>{const a=AM[id],tr=trial(id),s=streak(id);
      h+='<section class="hcard glass" style="'+cvars(a)+'"><div class="hcard-top">'+tile(a)+'<div class="row-main"><div class="row-t">'+esc(a.n)+'</div><div class="row-s">'+(tr.over?'Неделя проверки пройдена':'Неделя проверки: день '+tr.day+' из 7')+' · отмечено '+tr.done+' из 7</div></div><span class="flame">'+svg('flame',16,2)+s+'</span></div>'+heat(id)+(tr.over?review(id):'')+'</section>'});
  }
  el.innerHTML=h;
}
function heat(id){const t=today(),T=key(t),st=addDays(weekStart(t),-21),m=S.my[id];let h='<div><div class="heat-l">'+WS.map(w=>'<span>'+w+'</span>').join('')+'</div><div class="heat" style="margin-top:6px">';
  for(let i=0;i<28;i++){const d=addDays(st,i),k=key(d);const cls=[isM(id,k)?'on':'',k===T?'now':'',d>t?'fut':'',(m&&k<m.added&&!isM(id,k))?'pre':''].join(' ');h+='<span class="'+cls+'" title="'+fmtLong(d)+'"></span>'}
  return h+'</div></div>'}
function review(id){const v=S.rev[id];return '<div><div class="row-s" style="margin:0 0 8px 2px;color:var(--fg)"><b>Неделя прошла. Что дальше?</b></div><div class="rev"><button class="'+(v==='keep'?'on':'')+'" data-act="rev" data-id="'+id+'" data-v="keep">'+svg('keep',22,2)+'Оставить</button><button class="'+(v==='simple'?'on':'')+'" data-act="rev" data-id="'+id+'" data-v="simple">'+svg('simplify',22,2)+'Упростить</button><button class="'+(v==='replace'?'on':'')+'" data-act="rev" data-id="'+id+'" data-v="replace">'+svg('swap',22,2)+'Заменить</button></div></div>'}

/* ================= ТЕТРАДЬ ================= */
function noteFields(a,k,opts){opts=opts||{};const f=fieldsOf(a),v=noteGet(a.id,k);let h='';
  f.forEach((lab,i)=>{const ph=(a.ph&&a.ph[i])||'';const fid='n-'+a.id+'-'+k+'-'+i+(opts.sfx||'');
    const long=f.length<=2||lab.length>26;
    h+='<label class="nf" for="'+fid+'"><span>'+(a.id===15?(i+1)+'. ':'')+esc(lab)+'</span>'+(long?'<textarea class="field" id="'+fid+'" rows="2" data-note="'+a.id+'|'+k+'|'+i+'" placeholder="'+esc(ph)+'">'+esc(v[i]||'')+'</textarea>':'<input class="field" id="'+fid+'" data-note="'+a.id+'|'+k+'|'+i+'" placeholder="'+esc(ph)+'" value="'+esc(v[i]||'')+'">')+'</label>'});
  return h}
function renderNotebook(){
  const el=document.getElementById('scr-tetrad');const t=today();if(parse(nbDay)>t)nbDay=key(t);
  const d=parse(nbDay);const ids=mine();
  let h='<header class="hero"><div><div class="eyebrow">Ваш собственный опыт</div><h1 class="lt">Тетрадь</h1></div><button class="avatar glass" data-act="settings" aria-label="Настройки и помощь">'+svg('user',22)+'</button></header>';
  h+='<p class="lead">Запишите, что делали, когда легче всего вспоминали и что мешало. Всё сохраняется само.</p>';
  h+='<div class="daypick glass"><button data-act="nb" data-d="-1" aria-label="Предыдущий день">'+svg('chevL',20,2.2)+'</button><b>'+dayName(nbDay)+(nbDay===key(t)?', '+fmtShort(d):'')+'</b><button data-act="nb" data-d="1"'+(nbDay===key(t)?' disabled':'')+' aria-label="Следующий день">'+svg('chevR',20,2.2)+'</button></div>';
  const a15=AM[15];
  h+='<section class="ncard glass" style="'+cvars(a15)+'"><div class="ncard-h">'+tile(a15)+'<div class="t">Почему я сегодня молодец?<div class="row-s" style="font-weight:500">Три конкретных действия, даже маленьких</div></div><span class="saved" data-saved="15">Сохранено</span></div>'+noteFields(a15,nbDay)+'</section>';
  ids.filter(id=>id!==15).forEach(id=>{const a=AM[id];const on=isM(id,nbDay);
    h+='<section class="ncard glass" style="'+cvars(a)+'"><div class="ncard-h">'+tile(a)+'<div class="t">'+esc(a.n)+'</div><span class="saved" data-saved="'+id+'">Сохранено</span><button class="chk'+(on?' on':'')+'" style="'+cvars(a)+';width:38px;height:38px" data-act="mark-nb" data-id="'+id+'" aria-pressed="'+on+'" aria-label="Отметить: '+esc(a.n)+'">'+svg('check',20,2.8)+'</button></div>'+noteFields(a,nbDay)+'</section>'});
  if(!ids.length)h+='<div class="note glass">Когда вы добавите алгоритмы, здесь появятся строки для каждого из них.</div>';
  h+='<section class="glass card" style="display:flex;flex-direction:column;gap:10px"><div class="eyebrow">Первая неделя</div><div class="formula">После <u>&nbsp;обеда&nbsp;</u> я буду <u>&nbsp;гулять 10 минут&nbsp;</u>. Если день сложный, мой короткий вариант — <u>&nbsp;один круг вокруг дома&nbsp;</u>. В конце недели я посмотрю, <u>&nbsp;сколько раз получилось и хочется ли продолжать&nbsp;</u>.</div><div class="row-s">Такой план собирается у каждого алгоритма, когда вы его добавляете.</div></section>';
  // история
  const ent=[];Object.keys(S.notes).forEach(id=>{Object.keys(S.notes[id]).forEach(k=>{const v=S.notes[id][k].filter(x=>x&&x.trim());if(v.length)ent.push({id:+id,k,txt:v.join(' · ')})})});
  ent.sort((x,y)=>x.k<y.k?1:x.k>y.k?-1:x.id-y.id);
  if(ent.length){h+='<div class="sec-h"><h2>Все записи</h2></div><section class="glass group hist">';
    ent.slice(0,40).forEach(e=>{const a=AM[e.id];if(!a)return;h+='<button data-act="nbgo" data-k="'+e.k+'">'+tile(a,'s')+'<span class="row-main"><span class="hd" style="display:block">'+dayName(e.k)+' · '+esc(a.n)+'</span><span class="ht">'+esc(e.txt)+'</span></span></button>'});
    h+='</section>'}
  el.innerHTML=h;
}

/* ================= ЛИСТ ================= */
const sheet=document.getElementById('sheet'),bd=document.getElementById('sheet-bd'),body=document.getElementById('sheet-body');
let sheetCtx=null,lastFocus=null;
function openSheet(html,ctx){sheetCtx=ctx||null;body.innerHTML=html;body.scrollTop=0;
  if(sheet.hidden){lastFocus=document.activeElement;sheet.hidden=false;bd.hidden=false;sheet.style.transform='';requestAnimationFrame(()=>{sheet.classList.add('open');bd.classList.add('open')});document.documentElement.style.overflow='hidden'}
  animRings(body)}
function closeSheet(){sheet.classList.remove('open');bd.classList.remove('open');sheet.style.transform='';document.documentElement.style.overflow='';sheetCtx=null;
  setTimeout(()=>{if(!sheet.classList.contains('open')){sheet.hidden=true;bd.hidden=true;body.innerHTML=''}},420);
  renderAll();if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}}

function planBuilder(a,m){const p=a.p;const v=m||{after:'',will:'',short:''};
  const chips=['После завтрака','После обеда','После умывания','Вечером','После звонка'];
  return '<div class="panel"><h4>Мой план на семь дней</h4><p class="muted">Привяжите действие к привычному моменту дня. Можно оставить подсказки как есть и просто нажать кнопку ниже.</p>'+
  '<div><label class="lbl" for="pl-after">Когда</label><input class="field" id="pl-after" value="'+esc(v.after)+'" placeholder="'+esc(p[0])+'"><div class="mini-chips">'+chips.map(c=>'<button data-act="chipset" data-v="'+c+'">'+c+'</button>').join('')+'</div></div>'+
  '<div><label class="lbl" for="pl-will">Что делаю</label><input class="field" id="pl-will" value="'+esc(v.will)+'" placeholder="'+esc(p[1])+'"></div>'+
  '<div><label class="lbl" for="pl-short">Короткий вариант на сложный день</label><input class="field" id="pl-short" value="'+esc(v.short)+'" placeholder="'+esc(p[2])+'"></div></div>'}

function detailHTML(id,mode){const a=AM[id],c=CM[a.cat],m=S.my[id],T=tk();
  let h='<div style="'+cvars(a)+';display:flex;flex-direction:column;gap:18px">';
  h+='<div class="d-head">'+tile(a,'xl')+'<div><div class="d-cat">'+c.name+' · №'+a.id+'</div><h2 class="d-title">'+esc(a.t)+'</h2></div></div>';
  h+='<p class="d-text">'+esc(a.d)+'</p>';
  if(!m||mode==='edit'){
    h+=planBuilder(a,m);
    h+=m?'<div class="btns"><button class="btn soft" data-act="detail" data-id="'+id+'">Отмена</button><button class="btn tint" data-act="saveplan" data-id="'+id+'">Сохранить план</button></div>':'<button class="btn tint" data-act="start" data-id="'+id+'">'+svg('plus',20,2.6)+'Начать 7 дней</button>';
  }else{
    const tr=trial(id),on=isM(id,T),s=streak(id);
    h+='<div class="panel"><div class="status"><div><div class="big">'+(tr.over?s+' '+plural(s,'день','дня','дней')+' подряд':'День '+tr.day+' из 7')+'</div><div class="muted">'+(tr.over?'Всего отметок: '+totalMarks(id)+' · лучшая серия: '+best(id):'Неделя проверки · отмечено '+tr.done+' из 7')+'</div></div><span class="flame">'+svg('flame',18,2)+s+'</span></div>'+(tr.over?'':dots(id).replace(/<em>день [^<]*<\/em>/,''))+
      '<button class="btn '+(on?'soft':'tint')+'" data-act="mark-d" data-id="'+id+'" aria-pressed="'+on+'">'+svg('check',20,2.6)+(on?'Сделано сегодня':'Отметить сегодня')+'</button></div>';
    h+='<div class="panel"><div class="status"><h4>Мой план</h4><button class="link-btn" data-act="editplan" data-id="'+id+'">'+svg('edit',16,2.2)+'Изменить</button></div><p class="plan-txt"><b>'+esc(cap(m.after||a.p[0]))+'</b> — '+esc(m.will||a.p[1])+'.<br>В сложный день — '+esc(m.short||a.p[2])+'.</p><p class="muted">Начато '+fmtShort(parse(m.added))+'.</p></div>';
    if(tr.over)h+='<div class="panel">'+review(id)+'</div>';
    h+='<div class="panel"><div class="status"><h4>Запись в тетрадь · сегодня</h4><span class="saved" data-saved="'+id+'">Сохранено</span></div>'+noteFields(a,T,{sfx:'-d'})+'</div>';
    h+='<div class="panel"><h4>Последние четыре недели</h4>'+heat(id)+'</div>';
  }
  if(a.r.length)h+='<div class="panel"><h4>Почитать</h4><div class="src">'+a.r.map(r=>'<a href="'+r.u+'" target="_blank" rel="noopener"><span class="ico">'+svg('link',15,2.2)+'</span><span class="what">'+esc(r.t)+'</span></a>').join('')+'</div></div>';
  if(m&&mode!=='edit')h+='<div id="rm-box"><button class="btn danger" data-act="rmask" data-id="'+id+'">'+svg('trash',18,2)+'Убрать из моих алгоритмов</button></div>';
  return h+'</div>'}
function openDetail(id,mode){openSheet(detailHTML(id,mode),{type:'detail',id:id,mode:mode||''})}
function refreshDetail(){if(sheetCtx&&sheetCtx.type==='detail'){const st=body.scrollTop;body.innerHTML=detailHTML(sheetCtx.id,sheetCtx.mode);body.scrollTop=st}}

function readPlan(a){const g=id=>{const e=document.getElementById(id);return e?e.value.trim():''};return{after:g('pl-after')||a.p[0],will:g('pl-will')||a.p[1],short:g('pl-short')||a.p[2]}}

function settingsHTML(){
  return '<div style="display:flex;flex-direction:column;gap:18px"><div class="d-head"><span class="appicon"><b>120+</b></span><div><div class="eyebrow">Клуб НАМ 120+</div><h2 class="d-title">Алгоритмы молодости</h2></div></div>'+
  '<div class="panel"><label class="lbl" for="set-name" style="margin:0">Как к вам обращаться?</label><input class="field" id="set-name" data-set="name" value="'+esc(S.name)+'" placeholder="Например, Марина" autocomplete="given-name"></div>'+
  '<div class="panel"><h4>Как пользоваться</h4>'+
   step('target','Выберите одно действие','которое легко повторить завтра. Привяжите его к привычному моменту дня.')+
   step('cal','Семь дней — проверка','Отмечайте каждый день на экране «Сегодня». Забыли — отметьте вчерашний день в календаре недели.')+
   step('book','Через неделю — решение','Оставить, упростить или заменить. Записи в «Тетради» помогут понять, что сработало.')+'</div>'+
  (TG?'':'<div class="panel"><h4>Приложение на экране телефона</h4>'+
   step('home','iPhone','Откройте страницу в Safari → кнопка «Поделиться» → «На экран „Домой“».')+
   step('home','Android','В Chrome нажмите ⋮ → «Добавить на главный экран».')+'</div>')+
  '<div class="panel"><h4>Где хранятся отметки</h4><p class="muted">Только в этом браузере на этом устройстве. Никто, кроме вас, их не видит. Если очистить данные браузера или открыть страницу на другом телефоне, отметки начнутся заново.</p></div>'+
  '<div id="reset-box"><button class="btn danger" data-act="resetask">'+svg('trash',18,2)+'Стереть все отметки и записи</button></div>'+
  '<p class="foot">Практики не заменяют консультацию врача. Если есть ограничения по здоровью, подберите безопасный вариант со специалистом.<br>Клуб НАМ 120+ · Живём долго, со вкусом и со смыслом</p></div>'}
function step(ic,t,d){return '<div style="display:flex;gap:12px;align-items:flex-start"><span class="ico" style="flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--accent),var(--accent-2))">'+svg(ic,18,2.2)+'</span><div><div style="font-weight:650">'+t+'</div><div class="muted" style="color:var(--fg2);font-size:15px">'+d+'</div></div></div>'}

/* ================= ПРИВЕТСТВИЕ ================= */
let onbStep=0;
function renderOnb(){const root=document.getElementById('onb-root');if(S.onb||EDIT){root.innerHTML='';return}
  const steps=[
    '<span class="appicon"><b>120+</b></span><h2>Алгоритмы молодости</h2><p>23 практики для активной жизни из встреч клуба НАМ 120+. Простые действия, которые помещаются в обычный день.</p>',
    '<span class="tile xl" style="--c1:#3CD47A;--c2:#0AA59C">'+svg('target',36)+'</span><h2>Выберите одно действие</h2><p>Которое легко повторить завтра. Привяжите его к привычному моменту дня: после завтрака, звонка или умывания.</p>',
    '<span class="tile xl" style="--c1:#FF4D7E;--c2:#E0218A">'+svg('cal',36)+'</span><h2>Семь дней — и решение</h2><p>Отмечайте каждый день. Через неделю посмотрите, подходит ли оно вам: оставить, упростить или заменить.</p><label class="nf" style="width:100%" for="onb-name"><span>Как к вам обращаться? (можно пропустить)</span><input class="field" id="onb-name" placeholder="Ваше имя" value="'+esc(S.name)+'" autocomplete="given-name"></label>'
  ];
  root.innerHTML='<div class="onb"><div class="onb-card glass"><div class="onb-step">'+steps[onbStep]+'</div><div class="onb-dots">'+steps.map((_,i)=>'<i class="'+(i===onbStep?'on':'')+'"></i>').join('')+'</div><button class="btn primary" data-act="onb-next">'+(onbStep<2?'Дальше':'Начать')+'</button>'+(onbStep<2?'<button class="btn danger" style="color:var(--fg2)" data-act="onb-skip">Пропустить</button>':'')+'</div></div>';
}

/* ================= ОБЩЕЕ ================= */
function renderAll(){renderToday();if(tab==='algoritmy')renderCatalog();if(tab==='progress')renderProgress();if(tab==='tetrad')renderNotebook()}
function renderTab(){if(tab==='segodnya')renderToday();else if(tab==='algoritmy')renderCatalog();else if(tab==='progress')renderProgress();else renderNotebook()}
function setTab(t,push){if(!TABS.includes(t))t='segodnya';tab=t;
  TABS.forEach(x=>{document.getElementById('scr-'+x).hidden=x!==t;const b=document.getElementById('tab-'+x);b.classList.toggle('on',x===t);b.setAttribute('aria-current',x===t?'page':'false')});
  document.getElementById('tab-ind').style.transform='translateX('+(TABS.indexOf(t)*100)+'%)';
  document.getElementById('topbar-t').textContent=TITLES[t];
  renderTab();window.scrollTo(0,0);onScroll();
  if(push!==false){try{history.replaceState(null,'','#'+t)}catch(e){location.hash=t}}}

let toastT;function toast(msg,ic){const el=document.getElementById('toast');el.innerHTML='<span class="ti">'+svg(ic||'check',15,2.8)+'</span>'+msg;el.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('show'),2400)}
function buzz(){try{if(TG&&TG.HapticFeedback){TG.HapticFeedback.impactOccurred('light');return}navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
function confetti(x,y){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cols=['#FF2D6F','#FF7A45','#FFC24B','#3DDC97','#40B4FF','#7D5CFF'];
  for(let i=0;i<26;i++){const s=document.createElement('i');s.className='confetti';const ang=Math.random()*Math.PI*2,dist=70+Math.random()*120;
    s.style.cssText='left:'+x+'px;top:'+y+'px;background:'+cols[i%cols.length]+';--dx:'+(Math.cos(ang)*dist).toFixed(0)+'px;--dy:'+(Math.sin(ang)*dist-40).toFixed(0)+'px;--r:'+(Math.random()*540).toFixed(0)+'deg';
    ROOT.appendChild(s);setTimeout(()=>s.remove(),1200)}}

function toggleMark(id,k,srcEl){const ids=mine();const wasAll=ids.length&&ids.every(x=>isM(x,k));const on=!isM(id,k);setM(id,k,on);buzz();
  const nowAll=ids.length&&ids.every(x=>isM(x,k));
  if(on){const tr=trial(id);
    if(nowAll&&!wasAll&&k===tk()&&ids.length>1){const r=(srcEl||document.body).getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2);toast('Все алгоритмы на сегодня отмечены!','star')}
    else if(tr&&tr.done===7&&diffDays(tr.st,today())<=6){const r=(srcEl||document.body).getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2);toast('Семь из семи! Время решить, что дальше','star')}
    else if(srcEl&&ids.length===1&&k===tk()){const r=srcEl.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2)}
  }
  return on}

/* ---------- клики ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||!ROOT.contains(b))return;const act=b.dataset.act,id=+b.dataset.id;
  switch(act){
    case 'tab':if(!sheet.hidden)closeSheet();setTab(b.dataset.tab);break;
    case 'settings':openSheet(settingsHTML(),{type:'settings'});break;
    case 'close':closeSheet();break;
    case 'detail':openDetail(id);break;
    case 'mark':{e.stopPropagation();toggleMark(id,sel,b);renderToday();break}
    case 'mark-nb':{toggleMark(id,nbDay,b);renderNotebook();break}
    case 'mark-d':{const on=toggleMark(id,tk(),b);if(on)toast('Отмечено. Так держать!');refreshDetail();break}
    case 'day':sel=b.dataset.k;renderToday();break;
    case 'wk':weekOff=Math.min(0,weekOff+(+b.dataset.d));const ws=addDays(weekStart(today()),weekOff*7);sel=weekOff===0?tk():key(addDays(ws,6));renderToday();break;
    case 'cat':catF=b.dataset.c;document.querySelectorAll('[data-act="cat"]').forEach(x=>x.classList.toggle('on',x.dataset.c===catF));renderCatList();break;
    case 'chipset':{const f=document.getElementById('pl-after');if(f){f.value=b.dataset.v;f.focus()}break}
    case 'start':{const a=AM[id];S.my[id]=Object.assign(readPlan(a),{added:tk()});if(!S.order.includes(id))S.order.push(id);save();buzz();toast('«'+a.n+'» — в ваших алгоритмах');sheetCtx.mode='';refreshDetail();body.scrollTop=0;break}
    case 'editplan':sheetCtx.mode='edit';refreshDetail();break;
    case 'saveplan':{const a=AM[id];Object.assign(S.my[id],readPlan(a));save();toast('План сохранён');sheetCtx.mode='';refreshDetail();break}
    case 'rmask':{const box=document.getElementById('rm-box');box.innerHTML='<div class="confirm"><p>Убрать «'+esc(AM[id].n)+'» из ваших алгоритмов? Отметки и записи по нему сотрутся.</p><div class="btns"><button class="btn soft small" data-act="rmno">Оставить</button><button class="btn small" style="background:var(--danger);color:#fff" data-act="rmyes" data-id="'+id+'">Убрать</button></div></div>';break}
    case 'rmno':refreshDetail();break;
    case 'rmyes':{delete S.my[id];S.order=S.order.filter(x=>x!==id);delete S.marks[id];delete S.rev[id];if(id!==15)delete S.notes[id];save();toast('Алгоритм убран','close');closeSheet();break}
    case 'rev':{const v=b.dataset.v;S.rev[id]=v;save();
      if(v==='keep'){toast('Оставляем. Продолжайте отмечать!','keep');if(sheetCtx)refreshDetail();else renderProgress()}
      else if(v==='simple'){toast('Сделайте шаг меньше — поправьте план','simplify');openDetail(id,'edit')}
      else{openDetail(id);setTimeout(()=>{const r=document.querySelector('[data-act="rmask"]');if(r){r.click();r.scrollIntoView&&document.getElementById('rm-box').scrollIntoView({block:'center',behavior:'smooth'})}},60)}
      break}
    case 'nb':{const d=addDays(parse(nbDay),+b.dataset.d);if(d<=today()){nbDay=key(d);renderNotebook()}break}
    case 'nbgo':nbDay=b.dataset.k;renderNotebook();window.scrollTo({top:0,behavior:'smooth'});break;
    case 'resetask':document.getElementById('reset-box').innerHTML='<div class="confirm"><p>Стереть все алгоритмы, отметки и записи на этом устройстве? Вернуть их будет нельзя.</p><div class="btns"><button class="btn soft small" data-act="resetno">Отмена</button><button class="btn small" style="background:var(--danger);color:#fff" data-act="resetyes">Стереть</button></div></div>';break;
    case 'resetno':openSheet(settingsHTML(),{type:'settings'});break;
    case 'resetyes':{const n=S.name;S=blank();S.name=n;S.onb=true;save();toast('Всё стёрто. Можно начать заново','close');closeSheet();break}
    case 'onb-next':{if(onbStep<2){onbStep++;renderOnb()}else{const n=document.getElementById('onb-name');if(n)S.name=n.value.trim().slice(0,30);S.onb=true;save();renderOnb();renderAll()}break}
    case 'onb-skip':S.onb=true;save();renderOnb();break;
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!sheet.hidden)closeSheet();
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('.row[role="button"]')){e.preventDefault();openDetail(+e.target.dataset.id)}
});
bd.addEventListener('click',closeSheet);

/* ---------- ввод ---------- */
const savedT={};
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='q'){query=t.value;renderCatList();return}
  if(t.dataset.set==='name'){S.name=t.value.slice(0,30);save();return}
  if(t.dataset.note){const p=t.dataset.note.split('|');const id=+p[0],k=p[1],i=+p[2];
    S.notes[id]=S.notes[id]||{};const arr=(S.notes[id][k]||[]).slice();arr[i]=t.value;
    if(arr.some(x=>x&&x.trim()))S.notes[id][k]=arr;else delete S.notes[id][k];
    // «Молодец»: три пункта заполнены — отметка ставится сама
    if(id===15&&S.my[15]){const full=fieldsOf(AM[15]).every((_,j)=>arr[j]&&arr[j].trim());if(full&&!isM(15,k)){setM(15,k,true);toast('Три действия записаны — отмечено!','star')}}
    save();
    document.querySelectorAll('[data-saved="'+id+'"]').forEach(s=>{s.classList.add('show');clearTimeout(savedT[id]);savedT[id]=setTimeout(()=>s.classList.remove('show'),1300)});
  }
});

/* ---------- свайп листа вниз ---------- */
(function(){const g=document.getElementById('sheet-grab');let y0=null,dy=0;
  const start=y=>{y0=y;dy=0;sheet.style.transition='none'};
  const move=y=>{if(y0==null)return;dy=Math.max(0,y-y0);sheet.style.transform='translate(-50%,'+dy+'px)'};
  const end=()=>{if(y0==null)return;sheet.style.transition='';if(dy>110)closeSheet();else sheet.style.transform='';y0=null};
  g.addEventListener('touchstart',e=>start(e.touches[0].clientY),{passive:true});
  g.addEventListener('touchmove',e=>move(e.touches[0].clientY),{passive:true});
  g.addEventListener('touchend',end);
  g.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){start(e.clientY);const mm=ev=>move(ev.clientY),mu=()=>{end();removeEventListener('pointermove',mm);removeEventListener('pointerup',mu)};addEventListener('pointermove',mm);addEventListener('pointerup',mu)}});
})();

/* ---------- верхняя плашка при прокрутке ---------- */
function onScroll(){document.getElementById('topbar').classList.toggle('show',window.scrollY>64)}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(TABS.includes(h)&&h!==tab)setTab(h,false)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){const T=tk();if(sel>T)sel=T;renderAll()}});

/* ---------- иконки в статичной разметке ---------- */
ROOT.querySelectorAll('[data-ic]').forEach(s=>{const n=s.dataset.ic;s.outerHTML=n==='close'?svg(n,18,2.4):svg(n,26,1.9)});

const h0=location.hash.slice(1);
setTab(TABS.includes(h0)?h0:'segodnya',false);
renderOnb();
})();
