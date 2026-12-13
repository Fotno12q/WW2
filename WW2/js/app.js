(function(){
var A3="ABWAW AFGAF AGOAO AIAAI ALAAX ALBAL ANDAD AREAE ARGAR ARMAM ASMAS ATAAQ ATFTF ATGAG AUSAU AUTAT AZEAZ BDIBI BELBE BENBJ BESBQ BFABF BGDBD BGRBG BHRBH BHSBS BIHBA BLMBL BLRBY BLZBZ BMUBM BOLBO BRABR BRBBB BRNBN BTNBT BVTBV BWABW CAFCF CANCA CCKCC CHECH CHLCL CHNCN CIVCI CMRCM CODCD COGCG COKCK COLCO COMKM CPVCV CRICR CUBCU CUWCW CXRCX CYMKY CYPCY CZECZ DEUDE DJIDJ DMADM DNKDK DOMDO DZADZ ECUEC EGYEG ERIER ESHEH ESPES ESTEE ETHET FINFI FJIFJ FLKFK FRAFR FROFO FSMFM GABGA GBRGB GEOGE GGYGG GHAGH GIBGI GINGN GLPGP GMBGM GNBGW GNQGQ GRCGR GRDGD GRLGL GTMGT GUFGF GUMGU GUYGY HKGHK HMDHM HNDHN HRVHR HTIHT HUNHU IDNID IMNIM INDIN IOTIO IRLIE IRNIR IRQIQ ISLIS ISRIL ITAIT JAMJM JEYJE JORJO JPNJP KAZKZ KENKE KGZKG KHMKH KIRKI KNAKN KORKR KWTKW LAOLA LBNLB LBRLR LBYLY LCALC LIELI LKALK LSOLS LTULT LUXLU LVALV MACMO MAFMF MARMA MCOMC MDAMD MDGMG MDVMV MEXMX MHLMH MKDMK MLIML MLTMT MMRMM MNEME MNGMN MNPMP MOZMZ MRTMR MSRMS MTQMQ MUSMU MWIMW MYSMY MYTYT NAMNA NCLNC NERNE NFKNF NGANG NICNI NIUNU NLDNL NORNO NPLNP NRUNR NZLNZ OMNOM PAKPK PANPA PCNPN PERPE PHLPH PLWPW PNGPG POLPL PRIPR PRKKP PRTPT PRYPY PSEPS PYFPF QATQA REURE ROURO RUSRU RWARW SAUSA SDNSD SENSN SGPSG SGSGS SHNSH SJMSJ SLBSB SLESL SLVSV SMRSM SOMSO SPMPM SRBRS SSDSS STPST SURSR SVKSK SVNSI SWESE SWZSZ SXMSX SYCSC SYRSY TCATC TCDTD TGOTG THATH TJKTJ TKLTK TKMTM TLSTL TONTO TTOTT TUNTN TURTR TUVTV TWNTW TZATZ UGAUG UKRUA UMIUM URYUY USAUS UZBUZ VATVA VCTVC VENVE VGBVG VIRVI VNMVN VUTVU WLFWF WSMWS YEMYE ZAFZA ZMBZM ZWEZW XKXXK",a2={};A3.split(" ").forEach(function(t){a2[t.slice(0,3)]=t.slice(3)});
// Водные участки: [название, тип (o океан, m море), опорные точки "lon,lat,..."].
// Территория каждого участка = вода, до которой от его точек ближе всего идти по воде.
var WR=[
["Северо-Западная часть Тихого океана","o","135,22,144,38,150,30,148.6,43.3,153.2,45.2,155.8,47.7,160,20"],
["Северная часть Тихого океана","o","-170,35,-135,48,-130,30,-155,54,-150,57,-140,58,165,53,170,51.5,175,50.5,-180,49.5,-175,50.2,-170,51.5,-165,52.5"],
["Филиппинское море","o","145,10,125,10,128,-3,122,0,140,-5,180,0"],
["Центральная часть Тихого океана","o","-150,0,-160,-15,-110,10,-175,10,-100,-5"],
["Юго-Восточная часть Тихого океана","o","-120,-20,-90,-40,-105,-30,-80,-30,-78,-5"],
["Южная часть Тихого океана","o","-150,-40,-160,-50,-130,-55,-120,-50"],
["Юго-Западная часть Тихого океана","o","155,-15,165,-40,170,-30,170,-50,178,-20"],
["Северная Атлантика","o","-72,38,-60,45,-55,50,-60,30,-70,25,-55,57,-50,60,-62,60"],
["Северо-Восточная Атлантика","o","-8,45,-15,38,-30,55,-10,52,-5,49.5,0.2,50.1,-9,36,-9,53,-7,55.7,-6.5,51.5,-28,63.5,-25,64.5,-30,40,-17,28"],
["Западная тропическая Атлантика","o","-58,15,-58,12,-59,18,-62,19.5,-56,10,-60,10,-35,15,-40,0"],
["Восточная тропическая Атлантика","o","5,3,-10,5,10,-10,-5,-20"],
["Южная Атлантика","o","-45,-25,-60,-50,-60,-55,-45,-58,-40,-45,-20,-30"],
["Юго-Восточная Атлантика","o","0,-35,10,-45"],
["Юго-Западная часть Индийского океана","o","47,-29,35,-30,52,-5,60,-8,57,-35,25,-45"],
["Центральная часть Индийского океана","o","60,-20,70,0,75,-15,80,2,86,0,90,-10,95,-5,92,-3"],
["Южная часть Индийского океана","o","80,-30,80,-45,65,-45,100,-45"],
["Юго-Восточная часть Индийского океана","o","100,-25,110,-20,105,-12,115,-17,100,-8,120,-35,130,-34,135,-37,145,-39.2"],
["Тиморское море","o","125,-14,135,-14,139,-14,134,-9.6"],
["Море Уэдделла","o","0,-70,-50,-65,-45,-72"],
["Море Содружества","o","100,-65,50,-65"],
["Море Росса","o","150,-67,-150,-72,-130,-68,-170,-76,-100,-70"],
["Средиземное море","m","0,38,5,38.5,9,38,-3,36.2,2,39.5,5,36.5,-4.5,36"],["Средиземное море","m","20,34,28,34,34,34.5,16,33,24,33.5,30,33,28,35.5"],
["Адриатическое море","m","15,43,13.5,45,18,41.5,16,42.5,14,44.5"],
["Ионическое море","m","18,37.5,16,38,20,38.5,17.5,36.5,19,39.3"],
["Тирренское море","m","12,40,14,39.5,11.5,41.5,9.8,43.5,13,38.9"],
["Эгейское море","m","25,38,25,39.5,25,36.7,26,40.3,24,40.2,27,37.5,23.5,37.5"],
["Чёрное море","m","34,43,30,44.5,38,44,31,42.3,40,42.5,29,43,35,42.5,36,44.5"],
["Азовское море","m","37,46.3,36.2,45.9,38.3,47"],
["Каспийское море","m","51,41,50,44,52,37.5,49.5,38.5,52,45.5,53,39.5"],
["Красное море","m","38,20,34,27,41,16,36,23,33,28.5,35,28.5,39.5,19,42,14.5,40,18"],
["Аденский залив","m","45,12,48,12.3,50,12.2,43.8,12"],
["Персидский залив","m","51,27,50,28,49,29.5,52,26.5,54,25,55.5,26"],
["Аравийское море","m","65,14,62,20,68,22,70,14,58.5,24.5,58,25.8,61,24.8,55,14,56,10,75,10,73,18,66,20,60,10,54.5,13"],
["Бенгальский залив","m","88,14,85,10,91,18,88,20,82,12.5,84,16,86,6.5"],
["Андаманское море","m","96,12,95,8,97,14,94.5,10,96.5,9.5"],
["Южно-Китайское море","m","113,14,111,8,115,19,118,12,108,10,105,9.5,101,9,102,11.5,103,6,107.5,19.5,111,18,115,22,117,16,112,4,109,6,119,8,99.5,4,100.8,3,102.5,1.8,103.7,1.3,108,3,110,0.5"],
["Яванское море","m","108,-4.5,112,-5.3,115,-5.8,106,-5.2,110,-3"],
["Восточно-Китайское море","m","125,28,123,31,127,26,124,29,129,29.5,121.5,28,129,32.5"],
["Жёлтое море","m","123,36,121,39,124,34.5,122,38,125,37.5,120,36.5"],
["Японское море","m","134,40,135,43,131,39,138,38,133,37,141,48,140,45,137,42,130,37.5,135,45.5,141,50"],
["Охотское море","m","150,55,143,56,155,58,147,53,152,52,141.5,53.8,144.5,48,143.5,46.5,146.4,46.7,151,48.6,153.6,51.1,138,55.2,158,61,150,58.8"],
["Берингово море","m","-175,58,175,58,-168,60,168,59.5,-172,62.5,-160,57.5,178,64,-165,56.5,-170,55.5,-175,54.2,-180,53.5,175,54.5,170,55.5,165,57,164.5,58"],
["Балтийское море","m","19,57,16,55.5,12.5,55,20,60,24,64.5,26,59.8,11,57,12,56.2,22,58,23.5,57.8,17,59,19,62,21,64,25.5,65.2"],
["Северное море","m","3,56,2,53,5,58,0,58,8,56,-1,55,3,59.5,6,54.5,4,52.2"],
["Ирландское море","m","-5.2,53.7,-4.7,54.3,-5.3,52.8"],
["Норвежское море","m","3,68,-3,66.5,8,64,-8,68,12,70,-2,69.5"],
["Гренландское море","m","-8,76,-15,74,0,77,-12,72.5,5,79"],
["Баренцево море","m","35,73,45,75,30,72.5,50,70,40,70.5,25,72.5,20,75,55,78.5,35,78"],
["Белое море","m","38,65.5,36,65.2,40,66,34.5,64.8"],
["Карское море","m","70,75,80,74,85,75.5,95,76,65,72,70,71.5,60.5,72"],
["Море Лаптевых","m","115,75.5,125,74.5,130,73,108,76,120,72.8,135,76"],
["Восточно-Сибирское море","m","160,72,150,73,168,71.5,145,74.5,155,75.5,165,73.5"],
["Чукотское море","m","-170,70,-165,71.5,-175,70.5,177,70.5,-160,71.5,-168,68.5"],
["Море Бофорта","m","-140,72,-150,72,-130,71,-145,73.5,-135,70.5,-127,72.5,-138,74.5"],
["Гудзонов залив","m","-85,60,-88,58,-80,55,-90,61.5,-83,63,-79,52.5,-80,57.5,-92,59.5"],
["Баффинов залив","m","-65,74,-60,76,-72,72,-68,70,-58,73,-56,77"],
["Мексиканский залив","m","-90,25,-95,26,-85,28,-82.5,24.5,-89,29,-91,22,-86,23,-96,22,-84,26,-93,28"],
["Карибское море","m","-75,15,-80,18,-65,15,-70,13,-85,16.5,-79.5,10,-72,12,-63.5,14.5,-63,17,-77,12,-68,17,-75,11"],
["Калифорнийский залив","m","-111,27,-113.5,30,-109.5,25.5,-112,28.5,-110,24.5"],
["Мраморное море","m","28.2,40.75,27,40.7,29.3,40.7"],
 ["Оманский залив","m","58,24.5,57,25.2,59.3,23.2"],
 ["Гвинейский залив","m","2,3,-3,4.2,6,2,-5,4.6,8,1"],
 ["Скагеррак","m","9,57.8,10,58,8.5,58"],
 ["Каттегат","m","11.3,57,11.2,56.4,10.6,56.9"],
["Лабрадорское море","m","-55,57,-50,60,-58,54,-48,55"],
["Саргассово море","m","-62,28,-70,30,-55,27,-65,25"],
["Море Скоша","m","-40,-57,-50,-58,-30,-56"],
["Тасманово море","m","160,-38,155,-36,165,-42,170,-38"],
["Коралловое море","m","152,-16,156,-12,148,-14,160,-18"],
["Финский залив","m","25,60,28,60,22,59.7"],
["Ботнический залив","m","20.5,62,21.5,64,19.5,61"]
];
// Стены: линии, закрывающие проливы и границы океанов (концы уходят в сушу).
var WALLS="59.8,22.5,57.8,25.6;-7.5,4.4,8.7,-0.6;8.6,57.1,7.05,58;10.55,57.72,11.7,57.6;-180,-60,180,-60;-67.3,-53.5,-67.3,-60;20,-33,20,-60;147,-43,147,-60;146.4,-38.5,146.4,-41.5;142.2,-8.8,142.2,-11;9.5,57.6,11.9,58.45;-87.6,21.3,-84.6,22.15;-80.9,25.5,-82.3,22.8;-74.8,20.4,-73,19.9;-68.6,18.7,-67,18.4;18.3,40.05,19.6,40.35;51,11.7,52.1,16;120.9,22.4,121,17.9;117,23.9,121,23.9;-180,66,-160,66;172,66,180,66;-110,23.4,-106,23.5;10.8,36.9,12.7,38;13.4,37.5,13.2,32.7;40,-10.5,49,-12.4;32,-25.4,45.4,-25.4";
var ST=[["Большой Бельт", "10.85,55.55,10.95,55.0", 0.3], ["Малый Бельт", "9.8,55.45,9.85,55.0", 0.2], ["Зондский пролив", "105.85,-5.85,105.8,-6.1", 0.5], ["Ломбокский пролив", "115.7,-8.2,115.75,-8.75", 0.5], ["Гибралтарский пролив", "-6.2,35.95,-5.4,36", 0.7], ["Дарданеллы", "26.75,40.4,26.4,40.2,26.2,40.05", 0.5], ["Босфор", "29.05,41.25,29.05,41", 0.5], ["Керченский пролив", "36.6,45.35,36.6,45.1", 0.5], ["Сицилийский пролив", "11.9,37.3,12.1,35.6,12.4,33.7", 0.8, 1], ["Мессинский пролив", "15.62,38.27,15.65,38", 0.5], ["Ла-Манш", "-5,49.8,-2,50.1,0.5,50.4,1.5,51", 1], ["Эресунн", "12.65,56.05,12.7,55.5", 0.5], ["Ормузский пролив", "56.1,26.65,56.55,26.3,56.9,25.95", 0.8], ["Баб-эль-Мандебский пролив", "43.15,13.1,43.4,12.6,43.6,12.35", 0.7], ["Малаккский пролив", "98,5.6,99.8,3.8,101.5,2.5,103.5,1.35", 0.8], ["Тайваньский пролив", "120.3,25.4,119.7,24.4,119,23.5,118.4,23", 1.3], ["Корейский пролив", "127.5,33.9,129.4,34.2,130.9,34.4", 1], ["Цугару", "140.2,41.5,141.2,41.5", 0.6], ["Лаперуза", "141.9,45.5,142,45.95", 0.6], ["Татарский пролив", "141.5,49.5,141.4,51.8", 0.9], ["Берингов пролив", "-169,65.2,-169,66.4", 1.6], ["Гудзонов пролив", "-78,62.3,-74,62.5,-70,62,-65.5,61.5", 0.9], ["Девисов пролив", "-57.5,64.2,-57.2,68", 2], ["Датский пролив", "-28,67.3,-24.8,66.4", 1.5], ["Магелланов пролив", "-74.7,-52.7,-72,-53.6,-70.9,-53.2,-69.6,-52.65,-68.4,-52.4", 0.5], ["пролив Дрейка", "-67.5,-56.3,-62.5,-62.5", 3], ["Мозамбикский пролив", "43.5,-12.6,42.5,-16,41.5,-20,40.5,-24", 6, 1], ["Торресов пролив", "141.5,-10.3,142.5,-10.1,143.5,-9.9", 1], ["Бассов пролив", "144,-39.8,146,-39.8,148,-40", 1.4]];
var TYPES={o:"Океаническая зона",m:"Море",s:"Стратегический пролив",c:"Страна"},R=[],landD=[],LAND=[],Lc="",Ls="",LAT=90,HB={};
function f(n){return Math.round(n*100)/100}
function pj(a){return 71.6197*Math.log(Math.tan(Math.PI/4+a*0.006981317))}
function path(rings,open,raw){return rings.map(function(r){var s="M",px,py;for(var i=0;i<r.length;i+=2){var x=r[i],y=r[i+1];
  if(!raw&&i){var n=Math.min(80,Math.ceil(Math.abs(y-py)/.4));for(var j=1;j<n;j++)s+="L"+f(px+(x-px)*j/n)+" "+f(-pj(py+(y-py)*j/n))}
  s+=(i?"L":"")+f(x)+" "+f(raw?-y:-pj(y));px=x;py=y}
  if(!open&&!raw&&r.length>3){var x=r[0],y=r[1],n=Math.min(80,Math.ceil(Math.abs(y-py)/.4));for(var j=1;j<n;j++)s+="L"+f(px+(x-px)*j/n)+" "+f(-pj(py+(y-py)*j/n))}
  return s+(open?"":"Z")}).join("")}
function shift(u,dx){var o=u.slice();for(var i=0;i<o.length;i+=2)o[i]+=dx;return o}
// Кольцо, пересекающее линию перемены дат (180°), разворачивается и дублируется на другой край карты.
function rings180(rings){
  var out=[];
  rings.forEach(function(r){
    var n=r.length;if(n<3)return;
    var u=[r[0][0],r[0][1]],prev=r[0][0],sh=0,mn=prev,mx=prev;
    for(var i=1;i<n;i++){var x=r[i][0]+sh;while(x-prev>180){sh-=360;x-=360}while(prev-x>180){sh+=360;x+=360}u.push(x,r[i][1]);prev=x;if(x<mn)mn=x;if(x>mx)mx=x}
    if(Math.abs(prev-r[0][0])<1){out.push(u);if(mx>180)out.push(shift(u,-360));if(mn<-180)out.push(shift(u,360))}
    else{var fl=[];r.forEach(function(p){fl.push(p[0],p[1])});out.push(fl)}
  });
  return out;
}
// ---------- Города: острова = отдельные города, большие земли делятся на равные по площади районы ----------
var TER=[],PID=0,WDM={},CL={};
"RU=Москва,37.6,55.8/Санкт-Петербург,30.3,59.9/Новосибирск,82.9,55/Екатеринбург,60.6,56.8/Казань,49.1,55.8/Красноярск,92.9,56/Иркутск,104.3,52.3/Владивосток,131.9,43.1/Якутск,129.7,62/Хабаровск,135,48.5/Ростов-на-Дону,39.7,47.2/Архангельск,40.5,64.5/Магадан,150.8,59.6/Норильск,88.2,69.3/Анадырь,177.5,64.7/Омск,73.4,55/Калининград,20.5,54.7/Петропавловск-Камчатский,158.6,53/Южно-Сахалинск,142.7,47/Чита,113.5,52/Самара,50.1,53.2/Мурманск,33,69|US=Нью-Йорк,-74,40.7/Лос-Анджелес,-118.2,34/Чикаго,-87.6,41.9/Хьюстон,-95.4,29.8/Финикс,-112,33.4/Майами,-80.2,25.8/Сиэтл,-122.3,47.6/Денвер,-105,39.7/Атланта,-84.4,33.7/Бостон,-71.1,42.4/Сан-Франциско,-122.4,37.8/Миннеаполис,-93.3,45/Анкоридж,-149.9,61.2/Гонолулу,-157.9,21.3/Вашингтон,-77,38.9|CA=Торонто,-79.4,43.7/Монреаль,-73.6,45.5/Ванкувер,-123.1,49.3/Калгари,-114.1,51/Виннипег,-97.1,49.9/Галифакс,-63.6,44.6/Йеллоунайф,-114.4,62.5/Икалуит,-68.5,63.7|BR=Сан-Паулу,-46.6,-23.5/Рио-де-Жанейро,-43.2,-22.9/Бразилиа,-47.9,-15.8/Салвадор,-38.5,-13/Форталеза,-38.5,-3.7/Манаус,-60,-3.1/Белен,-48.5,-1.5/Порту-Алегри,-51.2,-30/Куяба,-56.1,-15.6|CN=Пекин,116.4,39.9/Шанхай,121.5,31.2/Гуанчжоу,113.3,23.1/Чэнду,104.1,30.7/Урумчи,87.6,43.8/Лхаса,91.1,29.7/Харбин,126.6,45.8/Ухань,114.3,30.6/Сиань,108.9,34.3/Кашгар,76,39.5/Куньмин,102.7,25/Ланьчжоу,103.8,36.1/Хух-Хото,111.7,40.8|IN=Дели,77.2,28.6/Мумбаи,72.9,19.1/Колката,88.4,22.6/Ченнаи,80.3,13.1/Бангалор,77.6,13/Ахмедабад,72.6,23/Хайдарабад,78.5,17.4/Гувахати,91.7,26.1/Джайпур,75.8,26.9|AU=Сидней,151.2,-33.9/Мельбурн,145,-37.8/Брисбен,153,-27.5/Аделаида,138.6,-34.9/Перт,115.9,-32/Дарвин,130.8,-12.5/Алис-Спрингс,133.9,-23.7/Кэрнс,145.8,-16.9/Хобарт,147.3,-42.9|AR=Буэнос-Айрес,-58.4,-34.6/Кордова,-64.2,-31.4/Сальта,-65.4,-24.8/Мендоса,-68.8,-32.9/Неукен,-68.1,-38.9/Ушуайя,-68.3,-54.8/Комодоро-Ривадавия,-67.5,-45.9|KZ=Астана,71.4,51.2/Алма-Ата,76.9,43.2/Актобе,57.2,50.3/Атырау,51.9,47.1/Шымкент,69.6,42.3/Костанай,63.6,53.2/Усть-Каменогорск,82.6,49.9|MX=Мехико,-99.1,19.4/Тихуана,-117,32.5/Монтеррей,-100.3,25.7/Мерида,-89.6,21/Гвадалахара,-103.3,20.7/Чиуауа,-106.1,28.6|CL=Сантьяго,-70.7,-33.4/Антофагаста,-70.4,-23.6/Пуэрто-Монт,-72.9,-41.5/Пунта-Аренас,-70.9,-53.2|ID=Джакарта,106.8,-6.2/Сурабая,112.7,-7.3/Медан,98.7,3.6/Макасар,119.4,-5.1/Джаяпура,140.7,-2.5/Баликпапан,116.8,-1.2|JP=Токио,139.7,35.7/Осака,135.5,34.7/Саппоро,141.4,43.1/Фукуока,130.4,33.6/Наха,127.7,26.2|DZ=Алжир,3.06,36.75/Оран,-0.6,35.7/Таманрассет,5.5,22.8/Адрар,-0.3,27.9|SA=Эр-Рияд,46.7,24.7/Джидда,39.2,21.5/Даммам,50.1,26.4/Табук,36.6,28.4|LY=Триполи,13.2,32.9/Бенгази,20.1,32.1/Себха,14.4,27|EG=Каир,31.2,30/Асуан,32.9,24.1/Александрия,29.9,31.2|SD=Хартум,32.5,15.6/Эль-Фашир,25.35,13.6|CD=Киншаса,15.3,-4.3/Лубумбаши,27.5,-11.7/Кисангани,25.2,0.5|AO=Луанда,13.2,-8.8/Уамбо,15.7,-12.8|ZA=Йоханнесбург,28,-26.2/Кейптаун,18.4,-33.9/Дурбан,31,-29.9|NG=Лагос,3.4,6.5/Абуджа,7.5,9.1/Кано,8.5,12|ET=Аддис-Абеба,38.7,9/Мэкэле,39.5,13.5|IR=Тегеран,51.4,35.7/Тебриз,46.3,38.1/Шираз,52.5,29.6/Мешхед,59.6,36.3|PK=Карачи,67,24.9/Лахор,74.3,31.5/Кветта,67,30.2|TR=Стамбул,29,41/Анкара,32.9,39.9/Трабзон,39.7,41/Диярбакыр,40.2,37.9|FR=Париж,2.35,48.85/Марсель,5.4,43.3/Кайенна,-52.3,4.9|GB=Лондон,-0.1,51.5/Эдинбург,-3.2,55.95|DE=Берлин,13.4,52.5/Мюнхен,11.6,48.1|ES=Мадрид,-3.7,40.4/Барселона,2.2,41.4|IT=Рим,12.5,41.9/Милан,9.2,45.5/Палермо,13.4,38.1|UA=Киев,30.5,50.45/Харьков,36.2,50|PE=Лима,-77,-12/Икитос,-73.2,-3.7/Куско,-72,-13.5|CO=Богота,-74.1,4.7/Медельин,-75.6,6.2|VE=Каракас,-66.9,10.5/Сьюдад-Гуаяна,-62.6,8.4|MN=Улан-Батор,106.9,47.9/Ховд,91.6,48|NO=Осло,10.75,59.9/Тромсё,18.95,69.65|SE=Стокгольм,18.1,59.3/Кируна,20.2,67.85|FI=Хельсинки,24.9,60.2/Рованиеми,25.7,66.5|GL=Нуук,-51.7,64.2|NZ=Окленд,174.8,-36.9/Крайстчерч,172.6,-43.5|PH=Манила,121,14.6/Давао,125.6,7.1|TH=Бангкок,100.5,13.75/Чиангмай,99,18.8|VN=Ханой,105.8,21/Хошимин,106.7,10.8|MY=Куала-Лумпур,101.7,3.1/Кучинг,110.3,1.55|MM=Янгон,96.15,16.8/Мандалай,96.1,21.95|BO=Ла-Пас,-68.1,-16.5/Санта-Крус,-63.2,-17.8|KE=Найроби,36.8,-1.3|MG=Антананариву,47.5,-18.9|TZ=Дар-эс-Салам,39.3,-6.8|MZ=Мапуту,32.6,-25.95|ML=Бамако,-8,12.65|NE=Ниамей,2.1,13.5|TD=Нджамена,15.05,12.1|MR=Нуакшот,-15.95,18.1|MA=Рабат,-6.8,34/Касабланка,-7.6,33.6/Эль-Аюн,-13.2,27.1/Агадир,-9.6,30.4|UZ=Ташкент,69.25,41.3|TM=Ашхабад,58.4,37.95|AF=Кабул,69.2,34.5|IQ=Багдад,44.4,33.3|KR=Сеул,127,37.55|PL=Варшава,21,52.2|RO=Бухарест,26.1,44.4".split("|").forEach(function(s){CL[s.slice(0,2)]=s.slice(3).split("/").map(function(x){x=x.split(",");return [+x[1],+x[2],x[0]]})});
"DE=Гамбург,10,53.6/Франкфурт-на-Майне,8.7,50.1/Кёльн,7,50.9/Дрезден,13.7,51/Штутгарт,9.2,48.8|FR=Лион,4.8,45.75/Бордо,-0.6,44.8/Лилль,3.06,50.6/Страсбург,7.75,48.6/Тулуза,1.44,43.6/Нант,-1.55,47.2/Ренн,-1.7,48.1|GB=Манчестер,-2.2,53.5/Глазго,-4.25,55.9/Бермингем,-1.9,52.5/Белфаст,-5.9,54.6/Кардифф,-3.2,51.5/Абердин,-2.1,57.1/Инвернесс,-4.2,57.5|ES=Севилья,-6,37.4/Валенсия,-0.4,39.5/Сарагоса,-0.9,41.65/Бильбао,-2.9,43.3/Виго,-8.7,42.2/Малага,-4.4,36.7/Лас-Пальмас,-15.4,28.1|IT=Неаполь,14.3,40.85/Турин,7.7,45.1/Болонья,11.35,44.5/Бари,16.9,41.1/Флоренция,11.25,43.8/Венеция,12.3,45.4/Кальяри,9.1,39.2|PL=Краков,19.9,50.1/Гданьск,18.65,54.35/Вроцлав,17,51.1/Познань,16.9,52.4/Люблин,22.6,51.25|UA=Львов,24,49.8/Одесса,30.7,46.5/Днепр,35,48.5/Донецк,37.8,48/Запорожье,35.1,47.8/Чернигов,31.3,51.5/Херсон,32.6,46.6|RO=Клуж-Напока,23.6,46.8/Яссы,27.6,47.2/Констанца,28.6,44.2/Тимишоара,21.2,45.75/Брашов,25.6,45.65|SE=Гётеборг,12,57.7/Мальмё,13,55.6/Умео,20.3,63.8/Сундсвалль,17.3,62.4|NO=Берген,5.3,60.4/Тронхейм,10.4,63.4/Ставангер,5.7,58.97/Будё,14.4,67.3/Кристиансанн,8,58.15|FI=Оулу,25.5,65/Тампере,23.8,61.5/Турку,22.3,60.45/Куопио,27.7,62.9/Ивало,27.5,68.7|PT=Лиссабон,-9.1,38.7/Порту,-8.6,41.15/Фару,-7.9,37|GR=Афины,23.7,38/Салоники,22.9,40.6/Ираклион,25.1,35.3/Патры,21.7,38.25|HU=Будапешт,19,47.5/Дебрецен,21.6,47.5/Печ,18.2,46.1|AT=Вена,16.4,48.2/Инсбрук,11.4,47.3/Грац,15.4,47.1|CZ=Прага,14.4,50.1/Брно,16.6,49.2/Острава,18.3,49.8|BG=София,23.3,42.7/Варна,27.9,43.2/Пловдив,24.75,42.15|RS=Белград,20.5,44.8/Ниш,22,43.3/Нови-Сад,19.8,45.25|BY=Минск,27.6,53.9/Брест,23.7,52.1/Гомель,31,52.4/Витебск,30.2,55.2|IE=Дублин,-6.3,53.35/Корк,-8.5,51.9/Голуэй,-9.05,53.3|IS=Рейкьявик,-21.9,64.1/Акюрейри,-18.1,65.7|DK=Копенгаген,12.6,55.7/Орхус,10.2,56.15/Ольборг,9.9,57|LT=Вильнюс,25.3,54.7/Клайпеда,21.1,55.7|LV=Рига,24.1,56.95|EE=Таллин,24.75,59.4|HR=Загреб,16,45.8/Сплит,16.4,43.5".split("|").forEach(function(s){var q=s.slice(0,2);CL[q]=(CL[q]||[]).concat(s.slice(3).split("/").map(function(x){x=x.split(",");return [+x[1],+x[2],x[0]]}))});
function unw(r){var o=[[r[0][0],r[0][1]]],pv=r[0][0],sh=0;for(var i=1;i<r.length;i++){var x=r[i][0]+sh;while(x-pv>180){sh-=360;x-=360}while(pv-x>180){sh+=360;x+=360}o.push([x,r[i][1]]);pv=x}return o}
function pip(x,y,rs){var c=false;rs.forEach(function(r){for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],b=r[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}});return c}
function ar(r){var s=0;for(var i=0,j=r.length-1;i<r.length;j=i++)s+=(r[j][0]+r[i][0])*(r[j][1]-r[i][1]);return s/2}
function km(pts,k){
  var cx=0,cy=0,C=[],b=null,bd=-1,fp,fd,m,d,it,S;
  pts.forEach(function(p){cx+=p[0];cy+=p[1]});cx/=pts.length;cy/=pts.length;
  pts.forEach(function(p){d=Math.pow(p[0]-cx,2)+Math.pow(p[1]-cy,2);if(d>bd){bd=d;b=p}});C.push([b[0],b[1]]);
  while(C.length<k){fd=-1;fp=null;pts.forEach(function(p){m=1e18;C.forEach(function(c){d=Math.pow(p[0]-c[0],2)+Math.pow(p[1]-c[1],2);if(d<m)m=d});if(m>fd){fd=m;fp=p}});C.push([fp[0],fp[1]])}
  for(it=0;it<14;it++){S=C.map(function(){return [0,0,0]});
    pts.forEach(function(p){var bi=0,bm=1e18;C.forEach(function(c,i){var dd=Math.pow(p[0]-c[0],2)+Math.pow(p[1]-c[1],2);if(dd<bm){bm=dd;bi=i}});S[bi][0]+=p[0];S[bi][1]+=p[1];S[bi][2]++});
    S.forEach(function(s,i){if(s[2])C[i]=[s[0]/s[2],s[1]/s[2]]})}
  return C}
function vcell(s,sd,bb){
  var pl=[[bb[0],bb[1]],[bb[2],bb[1]],[bb[2],bb[3]],[bb[0],bb[3]]];
  for(var i=0;i<sd.length&&pl.length;i++){var q=sd[i];if(q===s)continue;
    var mx=(s[0]+q[0])/2,my=(s[1]+q[1])/2,nx=q[0]-s[0],ny=q[1]-s[1],out=[];
    for(var j=0;j<pl.length;j++){var a=pl[j],b=pl[(j+1)%pl.length],da=(a[0]-mx)*nx+(a[1]-my)*ny,db=(b[0]-mx)*nx+(b[1]-my)*ny;
      if(da<=0)out.push(a);
      if((da<=0)!=(db<=0)){var t=da/(da-db);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])}}
    pl=out}
  return pl}
function mkT(polys,name,c,h,k){
  var ps=[],ts=[];
  polys.forEach(function(P){
    if(!P.length||P[0].length<3)return;
    var ur=P.map(unw),o=ur[0],A=Math.abs(ar(o)),i;
    for(i=1;i<ur.length;i++)A-=Math.abs(ar(ur[i]));
    var xs=o.map(function(p){return p[0]}),ys=o.map(function(p){return p[1]});
    var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys),cs=Math.max(.2,Math.cos((y0+y1)*Math.PI/360)),km2=A*12365*cs,fr=[];
    P.forEach(function(r){rings180([r]).forEach(function(z){fr.push(z)})});
    var pp={id:++PID,ur:ur,A:km2,x0:x0,x1:x1,y0:y0,y1:y1,cs:cs,d:path(fr),cx:(x0+x1)/2,cy:(y0+y1)/2,sd:[]};
    var A0=pp.cx>-25&&pp.cx<32&&pp.cy>35&&pp.cy<72?40000:250000,kk=Math.max(1,Math.min(16,Math.round(Math.pow(km2/A0,.8))));
    if(kk>1){
      var g=Math.sqrt((x1-x0)*cs*(y1-y0)/2500)||1,pts=[];
      for(var X=x0*cs+g/2;X<x1*cs;X+=g)for(var Y=y0+g/2;Y<y1;Y+=g)if(pip(X/cs,Y,ur))pts.push([X,Y]);
      if(pts.length>=kk*4){
        var sd=km(pts,kk),bb=[x0*cs-2,y0-2,x1*cs+2,y1+2];
        sd.forEach(function(s){
          var pl=vcell(s,sd,bb);if(pl.length<3)return;
          var fl=[];pl.forEach(function(p){fl.push(p[0]/cs,p[1])});
          var ws=[fl];if(x1>180)ws.push(shift(fl,-360));if(x0<-180)ws.push(shift(fl,360));
          pp.sd.push({x:s[0],y:s[1],wd:path(ws)})})}}
    if(!pp.sd.length)pp.sd.push({x:pp.cx*cs,y:pp.cy,wd:""});
    ps.push(pp)});
  ps.sort(function(a,b){return b.A-a.A});
  ps.forEach(function(pp,pi){pp.rk=pi;pp.sd.forEach(function(s){ts.push({c:c,cn:name,h:h,k:k,pid:pp.id,d:pp.d,wd:s.wd,sx:s.x,sy:s.y,pp:pp,nm:"",ty:"Город"})})});
  if(ts.length==1){ts[0].nm=name;ts[0].ty="Страна"}
  else{
    (CL[c]||[]).forEach(function(cc){
      ps.some(function(pp){
        if(![0,360,-360].some(function(o){return pip(cc[0]+o,cc[1],pp.ur)}))return false;
        var bt=null,bd=1e18;
        ts.forEach(function(t){if(t.pp!==pp)return;var d=Math.pow(cc[0]*pp.cs-t.sx,2)+Math.pow(cc[1]-t.sy,2);if(d<bd){bd=d;bt=t}});
        if(bt&&!bt.nm)bt.nm=cc[2];return true})});
    var D=["Восток","Северо-восток","Север","Северо-запад","Запад","Юго-запад","Юг","Юго-восток"],cnt={};
    ts.forEach(function(t){if(t.nm)return;var pp=t.pp,s;
      if(pp.rk==0){var dx=t.sx-pp.cx*pp.cs,dy=t.sy-pp.cy;s=Math.hypot(dx,dy)<.12*Math.max((pp.x1-pp.x0)*pp.cs,pp.y1-pp.y0)?"Центр":D[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8]}
      else s="Остров "+pp.rk;
      cnt[s]=(cnt[s]||0)+1;t.nm=s+(cnt[s]>1?" "+cnt[s]:"");t.ty="Территория"})}
  ts.forEach(function(t){TER.push(t)})}
function buildK(){
  var Lk="",Lo="",PB={};
  TER.forEach(function(t,i){
    var id=R.length,sty=' style="--h:'+t.h+';--d:'+(((t.k%3)-1)*5+((i%5)-2)*3)+'%"';
    R.push({n:t.nm,t:"k",cn:t.cn,ty:t.ty});
    if(t.wd){
      Lk+='<clipPath id="cc'+id+'"><path d="'+t.wd+'"/></clipPath><path class="r l" data-i="'+id+'" clip-path="url(#cc'+id+')"'+sty+' d="'+t.d+'"/>';
      WDM[id]=[t.wd,t.pid];var b=PB[t.pid]||(PB[t.pid]={d:t.d,w:""});b.w+=t.wd}
    else Lk+='<path class="r l" data-i="'+id+'"'+sty+' d="'+t.d+'"/>'});
  for(var p in PB)Lo+='<clipPath id="ck'+p+'"><path clip-rule="evenodd" d="'+PB[p].d+'"/></clipPath><path class="bd2" clip-path="url(#ck'+p+')" d="'+PB[p].w+'"/>';
  document.getElementById("lk").innerHTML=Lk;document.getElementById("lo").innerHTML=Lo}
function addLand(n,rings,h,k,c){
  var i=R.length,d=path(rings);R.push({n:n,t:"c"});landD.push(path(rings,false,true));LAND.push({n:n,c:c,d:d,h:h,k:k,r:rings});
  Lc+='<path class="r l" data-i="'+i+'" style="--h:'+h+';--d:'+(((k%3)-1)*5)+'%" d="'+d+'"/>';
}
var note=document.getElementById("note"),svg=document.getElementById("map"),vp=document.getElementById("vp");
try{
  var T=Datamap.prototype.worldTopo,obj=T.objects.world||T.objects[Object.keys(T.objects)[0]];
  var fs=topojson.feature(T,obj).features,dn=null;
  try{dn=new Intl.DisplayNames(["ru"],{type:"region"})}catch(e){}
  var mg=null;try{var gs=obj.geometries.filter(function(x){return x.id==="MAR"||x.id==="ESH"});if(gs.length>1)mg=topojson.merge(T,gs)}catch(e){}
  fs.forEach(function(ft,k){
    var g=ft.geometry;if(!g||ft.id==="ATA"||(ft.id==="ESH"&&mg))return;
    if(ft.id==="MAR"&&mg)g=mg;
    var polys=g.type=="Polygon"?[g.coordinates]:g.coordinates,rings=[];
    polys.forEach(function(p){p.forEach(function(r){rings.push(r)})});
    rings.forEach(function(r){r.forEach(function(q){if(q[1]<LAT)LAT=q[1]})});
    if(ft.id==="ATA")rings.forEach(function(r){for(var i=1;i<r.length;i++){var a=r[i-1],b=r[i];if(a[1]<-80&&Math.abs(a[1]-b[1])<1e-4){var kk=a[1].toFixed(3);HB[kk]=(HB[kk]||0)+Math.abs(a[0]-b[0])}}});
    var name=(ft.properties&&ft.properties.name)||"Без названия",c=a2[ft.id];
    if(c&&dn){try{name=dn.of(c)||name}catch(e){}}
    addLand(name,rings180(rings),Math.round((k*137.5)%360),k,c);
    try{mkT(polys,name,c,Math.round((k*137.5)%360),k)}catch(e){}
  });
}catch(e){note.textContent="Страны не загрузились. Проверьте подключение к интернету и обновите страницу.";note.hidden=false}
document.getElementById("lc").innerHTML=Lc;
try{buildK()}catch(e){}
document.getElementById("ls").innerHTML=Ls;
var hk=Object.keys(HB).sort(function(a,b){return HB[b]-HB[a]})[0];if(hk)LAT=+hk;
var BOT=60,TY=pj(90),BY=pj(BOT),cr=document.querySelector("#cp rect");cr.setAttribute("y",-TY);cr.setAttribute("height",TY+BY);

// ---------- Вода: границы по реальному берегу ----------
function dp(p,eps){
  var n=p.length/2;if(n<3)return p;
  var keep=new Uint8Array(n),st=[0,n-1],i;keep[0]=keep[n-1]=1;
  while(st.length){
    var b=st.pop(),a=st.pop(),ax=p[2*a],ay=p[2*a+1],dx=p[2*b]-ax,dy=p[2*b+1]-ay,L=Math.hypot(dx,dy),mx=-1,mi=-1;
    for(i=a+1;i<b;i++){var d=L?Math.abs(dy*(p[2*i]-ax)-dx*(p[2*i+1]-ay))/L:Math.hypot(p[2*i]-ax,p[2*i+1]-ay);if(d>mx){mx=d;mi=i}}
    if(mx>eps){keep[mi]=1;st.push(a,mi,mi,b)}
  }
  var o=[];for(i=0;i<n;i++)if(keep[i])o.push(p[2*i],p[2*i+1]);return o;
}
function simp(r,eps){
  var n=r.length/2;if(n<8)return r;
  var m=0,md=-1,i;for(i=1;i<n;i++){var d=(r[2*i]-r[0])*(r[2*i]-r[0])+(r[2*i+1]-r[1])*(r[2*i+1]-r[1]);if(d>md){md=d;m=i}}
  var sa=dp(r.slice(0,2*m+2),eps),sb=dp(r.slice(2*m).concat([r[0],r[1]]),eps);
  return sa.concat(sb.slice(2,sb.length-2));
}
function chaikin(r){
  var n=r.length/2,o=[];
  for(var i=0;i<n;i++){var j=(i+1)%n,x0=r[2*i],y0=r[2*i+1],x1=r[2*j],y1=r[2*j+1];o.push(.75*x0+.25*x1,.75*y0+.25*y1,.25*x0+.75*x1,.25*y0+.75*y1)}
  return o;
}
function buildWater(){
  var S=5,W=360*S,H=180*S,N=W*H,i,p;
  var cv=document.createElement("canvas");cv.width=W;cv.height=H;
  var cx=cv.getContext("2d",{willReadFrequently:true});
  cx.setTransform(S,0,0,S,180*S,90*S);cx.fillStyle="#000";
  landD.forEach(function(d){cx.fill(new Path2D(d),"evenodd")});
  var im=cx.getImageData(0,0,W,H).data,blk=new Uint8Array(N);
  for(i=0;i<N;i++)if(im[i*4+3]>40)blk[i]=1;
  var lnd=new Uint8Array(blk);
  // участки: океаны (по частям), моря, затем проливы
  var REGS=WR.map(function(w){return {n:w[0],t:w[1],a:w[2].split(",").map(Number),cap:0}});
  var WL=WALLS.split(";"),axes=[];
  ST.forEach(function(s){
    var a=s[1].split(",").map(Number),rad=s[2],P=[],q,L=0,segL=[];
    for(q=0;q<a.length;q+=2)P.push([a[q],a[q+1]]);
    for(q=0;q+1<P.length;q++){var l=Math.hypot(P[q+1][0]-P[q][0],P[q+1][1]-P[q][1]);segL.push(l);L+=l}
    var at=function(t){var acc=0;for(var i=0;i<segL.length;i++){if(t<=acc+segL[i]||i===segL.length-1){var u=segL[i]?(t-acc)/segL[i]:0;return [P[i][0]+(P[i+1][0]-P[i][0])*u,P[i][1]+(P[i+1][1]-P[i][1])*u]}acc+=segL[i]}};
    var pts=[],m;
    if(L<=.9){m=at(L/2);pts.push(m[0],m[1])}else for(var t=.45;t<=L-.45+1e-9;t+=.2){m=at(t);pts.push(m[0],m[1])}
    if(!s[3])[[P[0],P[1]],[P[P.length-1],P[P.length-2]]].forEach(function(e){
      var dx=e[0][0]-e[1][0],dy=e[0][1]-e[1][1],ln=Math.hypot(dx,dy)||1,nx=-dy/ln,ny=dx/ln,hh=rad+.7;
      WL.push([e[0][0]-nx*hh,e[0][1]-ny*hh,e[0][0]+nx*hh,e[0][1]+ny*hh].join(","));
    });
    axes.push({P:P,r:rad+.4});
    REGS.push({n:s[0],t:"s",a:pts,cap:0,P:P,rad:rad});
  });
  function inS(rg,x,y){var lo=(x+.5)/S-180,la=90-(y+.5)/S;for(var j=0;j+1<rg.P.length;j++)if(dseg(lo,la,rg.P[j],rg.P[j+1])<=rg.rad)return true;return false}
  function dseg(x,y,a,b){var vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/(vx*vx+vy*vy||1)));return Math.hypot(x-a[0]-t*vx,y-a[1]-t*vy)}
  REGS.forEach(function(rg){
    if(rg.t==="s")return;var b=[];
    for(var q=0;q<rg.a.length;q+=2){
      var near=axes.some(function(ax){for(var j=0;j+1<ax.P.length;j++)if(dseg(rg.a[q],rg.a[q+1],ax.P[j],ax.P[j+1])<ax.r)return true;return false});
      if(!near)b.push(rg.a[q],rg.a[q+1]);
    }
    rg.a=b;
  });
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,W,H);
  cx.setTransform(S,0,0,S,180*S,90*S);cx.strokeStyle="#000";cx.lineWidth=1.3/S;cx.lineCap="round";
  WL.forEach(function(w){var a=w.split(",").map(Number);cx.beginPath();cx.moveTo(a[0],-a[1]);for(var q=2;q<a.length;q+=2)cx.lineTo(a[q],-a[q+1]);cx.stroke()});
  im=cx.getImageData(0,0,W,H).data;
  for(i=0;i<N;i++)if(im[i*4+3]>30)blk[i]=1;
  var n=REGS.length,cap=new Int32Array(n);
  REGS.forEach(function(r,ri){cap[ri]=r.cap});
  var lab=new Int16Array(N).fill(-1),dist=new Int32Array(N).fill(1e9),bk=[];
  // Ищем ближайший свободный водный пиксель, а не первый попавшийся
  // в квадрате: порядок обхода раньше смещал опорные точки к северо-западу.
  function free(px,py){
    var best=-1,bd=1e9;
    for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){
      var x=px+dx,y=py+dy,d2=dx*dx+dy*dy;
      if(d2>16||d2>=bd||x<0||y<0||x>=W||y>=H)continue;
      if(!blk[y*W+x]){best=y*W+x;bd=d2}
    }
    return best;
  }
  REGS.forEach(function(w,ri){
    var a=w.a;
    for(var q=0;q<a.length;q+=2){var s=free(Math.round((a[q]+180)*S-.5),Math.round((90-a[q+1])*S-.5));if(s>=0&&dist[s]!==0){dist[s]=0;lab[s]=ri;(bk[0]||(bk[0]=[])).push(s)}}
  });
  var DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1];
  for(var d=0;d<bk.length;d++){
    var qd=bk[d];if(!qd)continue;
    for(var qi=0;qi<qd.length;qi++){
      p=qd[qi];if(dist[p]!==d)continue;
      var x=p%W,y=(p/W)|0,l=lab[p],cl=cap[l],rl=REGS[l],hc=Math.max(2,Math.round(10*Math.cos((90-(y+.5)/S)*Math.PI/180)));
      for(var k=0;k<8;k++){
        var nx=x+DX[k],ny=y+DY[k];if(nx<0||ny<0||nx>=W||ny>=H)continue;
        var np=ny*W+nx;if(blk[np])continue;
        if(k>3&&(blk[y*W+nx]||blk[ny*W+x]))continue;
        // Геодезическая поправка: на широтах один градус долготы короче.
        var step=k<2?hc:k<4?10:Math.round(Math.hypot(hc,10));
        var nd=d+step;if(cl&&nd>cl)continue;if(rl.P&&!inS(rl,nx,ny))continue;
        if(nd<dist[np]){dist[np]=nd;lab[np]=l;(bk[nd]||(bk[nd]=[])).push(np)}
      }
    }
    bk[d]=null;
  }
  // подложить воду под всю сушу, стены и узкие щели: каждый пиксель карты получает ближайший участок воды
  var qa=new Int32Array(N),qh=0,qt=0;
  for(p=0;p<N;p++){
    if(lab[p]<0)continue;
    var px=p%W,py=(p/W)|0;
    if((px>0&&lab[p-1]<0)||(px<W-1&&lab[p+1]<0)||(py>0&&lab[p-W]<0)||(py<H-1&&lab[p+W]<0))qa[qt++]=p;
  }
  while(qh<qt){
    p=qa[qh++];var px2=p%W,py2=(p/W)|0,lv=lab[p],np2;
    if(px2>0&&lab[np2=p-1]<0){lab[np2]=lv;qa[qt++]=np2}
    if(px2<W-1&&lab[np2=p+1]<0){lab[np2]=lv;qa[qt++]=np2}
    if(py2>0&&lab[np2=p-W]<0){lab[np2]=lv;qa[qt++]=np2}
    if(py2<H-1&&lab[np2=p+W]<0){lab[np2]=lv;qa[qt++]=np2}
  }
  (function(){var f={};REGS.forEach(function(r,j){if(r.t==="s")return;if(f[r.n]===undefined){f[r.n]=j;return}var b=f[r.n];for(var q=0;q<N;q++)if(lab[q]===j)lab[q]=b})})();
  // контуры: общие цепочки границ; обе соседние области берут одну и ту же геометрию, поэтому щелей нет
  var W1=W+1,cnt=new Int32Array(n),EV=[],ER=[],EL=[],deg=new Map(),CH=[];
  for(i=0;i<N;i++)if(lab[i]>=0)cnt[lab[i]]++;
  function lb2(x,y){return x<0||y<0||x>=W||y>=H?-1:lab[y*W+x]}
  function addE(x0,y0,x1,y1,r,l){
    var u=y0*W1+x0,v=y1*W1+x1,id=ER.length,a,b;
    ER.push(r);EL.push(l);EV.push(u,v);
    a=deg.get(u);if(!a)deg.set(u,a=[]);a.push(id);
    b=deg.get(v);if(!b)deg.set(v,b=[]);b.push(id);
  }
  for(var yy=0;yy<=H;yy++)for(var xx=0;xx<=W;xx++){
    var c0=lb2(xx,yy),ca=lb2(xx,yy-1),cw=lb2(xx-1,yy);
    if(xx<W&&ca!==c0)addE(xx,yy,xx+1,yy,c0,ca);
    if(yy<H&&cw!==c0)addE(xx,yy,xx,yy+1,cw,c0);
  }
  var used=new Uint8Array(ER.length);
  function brk(v){var x=v%W1,y=(v/W1)|0;return deg.get(v).length!==2||((x===0||x===W)&&(y===0||y===H))}
  function walk(e0,v0){
    var vs=[v0],e=e0,v=v0,fw=EV[2*e0]===v0;
    for(;;){
      used[e]=1;
      v=EV[2*e]===v?EV[2*e+1]:EV[2*e];vs.push(v);
      if(brk(v)||v===v0)break;
      var l=deg.get(v);e=l[0]===e?l[1]:l[0];
      if(used[e])break;
    }
    CH.push({vs:vs,R:fw?ER[e0]:EL[e0],L:fw?EL[e0]:ER[e0]});
  }
  deg.forEach(function(l,v){if(brk(v))l.forEach(function(e){if(!used[e])walk(e,v)})});
  for(var e=0;e<ER.length;e++)if(!used[e])walk(e,EV[2*e]);
  function chaikinO(r){
    var nn=r.length/2;if(nn<3)return r;
    var o=[r[0],r[1]];
    for(var i=0;i<nn-1;i++){var x0=r[2*i],y0=r[2*i+1],x1=r[2*i+2],y1=r[2*i+3];o.push(.75*x0+.25*x1,.75*y0+.25*y1,.25*x0+.75*x1,.25*y0+.75*y1)}
    o.push(r[2*nn-2],r[2*nn-1]);return o;
  }
  function rev(p){var o=[];for(var i=p.length-2;i>=0;i-=2)o.push(p[i],p[i+1]);return o}
  function deg2(p){var o=[];for(var z=0;z<p.length;z+=2)o.push(p[z]/S-180,90-p[z+1]/S);return o}
  // каждая цепочка сглаживается один раз; концы (стыки и углы карты) остаются на месте
  CH.forEach(function(c){
    var vs=c.vs,p=[],q;
    c.closed=vs[0]===vs[vs.length-1];
    for(q=0;q<vs.length;q++)p.push(vs[q]%W1,(vs[q]/W1)|0);
    if(c.R<0||c.L<0){c.pts=dp(p,.01);return}
    var st=REGS[c.R].t==="s"||REGS[c.L].t==="s",eps=st?.45:.6,it=1;
    if(c.closed){p=simp(p.slice(0,-2),eps);for(q=0;q<it;q++)p=chaikin(p)}
    else{p=dp(p,eps);for(q=0;q<it;q++)p=chaikinO(p)}
    c.pts=p;
  });
  var RP=[];for(i=0;i<n;i++)RP.push(null);
  CH.forEach(function(c){[c.R,c.L].forEach(function(r){
    if(r<0)return;
    var m=RP[r]||(RP[r]={rings:[],at:new Map(),all:[]});
    if(c.closed){m.rings.push(c.pts);return}
    var pc={s:c.vs[0],t:c.vs[c.vs.length-1],p:c.pts,u:0};
    m.all.push(pc);
    [pc.s,pc.t].forEach(function(v){var l=m.at.get(v);if(l)l.push(pc);else m.at.set(v,[pc])});
  })});
  function trace(m){
    m.all.forEach(function(a){
      if(a.u)return;a.u=1;
      var ring=a.p.slice(),v0=a.s,cur=a.t;
      while(cur!==v0){
        var l=m.at.get(cur),nx=null;
        for(var q=0;q<l.length;q++)if(!l[q].u){nx=l[q];break}
        if(!nx)break;
        nx.u=1;
        var f=nx.s===cur;
        ring=ring.concat((f?nx.p:rev(nx.p)).slice(2));cur=f?nx.t:nx.s;
      }
      m.rings.push(ring);
    });
  }
  var order=[];for(i=0;i<n;i++)if(cnt[i]>0&&RP[i])order.push(i);
  order.sort(function(a,b){return cnt[b]-cnt[a]});
  var out='<rect class="wb" x="-180" y="'+(-pj(90))+'" width="360" height="'+(2*pj(90))+'"/>',rid=new Int32Array(n).fill(-1);
  order.forEach(function(r){
    trace(RP[r]);
    var rings=RP[r].rings.filter(function(x){return x.length>=6}).map(deg2);
    if(!rings.length)return;
    var id=R.length;R.push({n:REGS[r].n,t:REGS[r].t});rid[r]=id;
    out+='<path class="r w" data-i="'+id+'" d="'+path(rings)+'"/>';
  });
  // границы строятся из тех же цепочек: чёрные между разными водоёмами, скрытые между частями одного океана
  var BP={},bout="";
  CH.forEach(function(c){
    if(c.R<0||c.L<0||rid[c.R]<0||rid[c.L]<0)return;
    var lo=Math.min(c.R,c.L),hi=Math.max(c.R,c.L),key=lo*n+hi,o=BP[key]||(BP[key]={a:lo,b:hi,d:""});
    o.d+=path([deg2(c.pts)],!c.closed);
  });
  Object.keys(BP).forEach(function(key){
    var o=BP[key];
    bout+='<path class="'+(REGS[o.a].n===REGS[o.b].n?"ip":"bd")+'" data-a="'+rid[o.a]+'" data-b="'+rid[o.b]+'" d="'+o.d+'"/>';
  });
  document.getElementById("lw").innerHTML=out;
  // ---- данные морских территорий: ID, английское название, родительский океан, тип, соседи ----
  var ZM={};"Северо-Западная часть Тихого океана|Northwest Pacific|Тихий океан;Северная часть Тихого океана|North Pacific|Тихий океан;Филиппинское море|Philippine Sea|Тихий океан;Центральная часть Тихого океана|Central Pacific|Тихий океан;Юго-Восточная часть Тихого океана|Southeast Pacific|Тихий океан;Южная часть Тихого океана|South Pacific|Тихий океан;Юго-Западная часть Тихого океана|Southwest Pacific|Тихий океан;Северная Атлантика|North Atlantic|Атлантический океан;Северо-Восточная Атлантика|Northeast Atlantic|Атлантический океан;Западная тропическая Атлантика|Western Tropical Atlantic|Атлантический океан;Восточная тропическая Атлантика|Eastern Tropical Atlantic|Атлантический океан;Южная Атлантика|South Atlantic|Атлантический океан;Юго-Восточная Атлантика|Southeast Atlantic|Атлантический океан;Юго-Западная часть Индийского океана|Southwest Indian Ocean|Индийский океан;Центральная часть Индийского океана|Central Indian Ocean|Индийский океан;Южная часть Индийского океана|South Indian Ocean|Индийский океан;Юго-Восточная часть Индийского океана|Southeast Indian Ocean|Индийский океан;Тиморское море|Timor Sea|Индийский океан;Море Уэдделла|Weddell Sea|Южный океан;Море Содружества|Cooperation Sea|Южный океан;Море Росса|Ross Sea|Южный океан;Средиземное море|Mediterranean Sea|Атлантический океан;Адриатическое море|Adriatic Sea|Атлантический океан;Ионическое море|Ionian Sea|Атлантический океан;Тирренское море|Tyrrhenian Sea|Атлантический океан;Эгейское море|Aegean Sea|Атлантический океан;Чёрное море|Black Sea|Атлантический океан;Азовское море|Sea of Azov|Атлантический океан;Каспийское море|Caspian Sea|Внутренний водоём;Красное море|Red Sea|Индийский океан;Аденский залив|Gulf of Aden|Индийский океан;Персидский залив|Persian Gulf|Индийский океан;Аравийское море|Arabian Sea|Индийский океан;Бенгальский залив|Bay of Bengal|Индийский океан;Андаманское море|Andaman Sea|Индийский океан;Южно-Китайское море|South China Sea|Тихий океан;Яванское море|Java Sea|Тихий океан;Восточно-Китайское море|East China Sea|Тихий океан;Жёлтое море|Yellow Sea|Тихий океан;Японское море|Sea of Japan|Тихий океан;Охотское море|Sea of Okhotsk|Тихий океан;Берингово море|Bering Sea|Тихий океан;Балтийское море|Baltic Sea|Атлантический океан;Северное море|North Sea|Атлантический океан;Ирландское море|Irish Sea|Атлантический океан;Норвежское море|Norwegian Sea|Атлантический океан;Гренландское море|Greenland Sea|Северный Ледовитый океан;Баренцево море|Barents Sea|Северный Ледовитый океан;Белое море|White Sea|Северный Ледовитый океан;Карское море|Kara Sea|Северный Ледовитый океан;Море Лаптевых|Laptev Sea|Северный Ледовитый океан;Восточно-Сибирское море|East Siberian Sea|Северный Ледовитый океан;Чукотское море|Chukchi Sea|Северный Ледовитый океан;Море Бофорта|Beaufort Sea|Северный Ледовитый океан;Гудзонов залив|Hudson Bay|Северный Ледовитый океан;Баффинов залив|Baffin Bay|Северный Ледовитый океан;Мексиканский залив|Gulf of Mexico|Атлантический океан;Карибское море|Caribbean Sea|Атлантический океан;Калифорнийский залив|Gulf of California|Тихий океан;Лабрадорское море|Labrador Sea|Атлантический океан;Саргассово море|Sargasso Sea|Атлантический океан;Море Скоша|Scotia Sea|Южный океан;Тасманово море|Tasman Sea|Тихий океан;Коралловое море|Coral Sea|Тихий океан;Финский залив|Gulf of Finland|Атлантический океан;Ботнический залив|Gulf of Bothnia|Атлантический океан;Гибралтарский пролив|Strait of Gibraltar|Атлантический океан;Дарданеллы|Dardanelles|Атлантический океан;Босфор|Bosphorus|Атлантический океан;Керченский пролив|Kerch Strait|Атлантический океан;Сицилийский пролив|Strait of Sicily|Атлантический океан;Мессинский пролив|Strait of Messina|Атлантический океан;Ла-Манш|English Channel|Атлантический океан;Эресунн|Oresund|Атлантический океан;Ормузский пролив|Strait of Hormuz|Индийский океан;Баб-эль-Мандебский пролив|Bab-el-Mandeb|Индийский океан;Малаккский пролив|Strait of Malacca|Индийский океан;Тайваньский пролив|Taiwan Strait|Тихий океан;Корейский пролив|Korea Strait|Тихий океан;Цугару|Tsugaru Strait|Тихий океан;Лаперуза|La Perouse Strait|Тихий океан;Татарский пролив|Strait of Tartary|Тихий океан;Берингов пролив|Bering Strait|Северный Ледовитый океан;Гудзонов пролив|Hudson Strait|Северный Ледовитый океан;Девисов пролив|Davis Strait|Северный Ледовитый океан;Датский пролив|Denmark Strait|Атлантический океан;Магелланов пролив|Strait of Magellan|Атлантический океан;пролив Дрейка|Drake Passage|Южный океан;Мозамбикский пролив|Mozambique Channel|Индийский океан;Торресов пролив|Torres Strait|Тихий океан;Бассов пролив|Bass Strait|Тихий океан;Зондский пролив|Sunda Strait|Индийский океан;Ломбокский пролив|Lombok Strait|Индийский океан;Мраморное море|Sea of Marmara|Атлантический океан;Оманский залив|Gulf of Oman|Индийский океан;Гвинейский залив|Gulf of Guinea|Атлантический океан;Скагеррак|Skagerrak|Атлантический океан;Каттегат|Kattegat|Атлантический океан;Большой Бельт|Great Belt|Атлантический океан;Малый Бельт|Little Belt|Атлантический океан".split(";").forEach(function(e){var p=e.split("|");ZM[p[0]]={en:p[1],par:p[2]}});
  R.forEach(function(r){if(r.t==="c"||r.t==="k")return;var z=ZM[r.n];if(!z)return;
    r.en=z.en;r.par=z.par;r.id="sz_"+z.en.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
    r.kind=r.t==="s"?"Стратегический пролив":r.t==="o"?"Океаническая зона":/залив/.test(r.n)?"Залив":r.n==="Каспийское море"?"Внутреннее море":"Море";r.nb=[]});
  (function(){var cn={},key,a,b,i2,x2;
    function add(l1,l2){if(l1<0||l2<0||l1===l2)return;a=rid[l1];b=rid[l2];if(a===undefined||b===undefined)return;key=a<b?a+"_"+b:b+"_"+a;cn[key]=(cn[key]||0)+1}
    for(i2=0;i2<N;i2++){if(blk[i2])continue;x2=i2%W;
      for(var dd=1;dd<=5&&x2+dd<W;dd++){var j3=i2+dd;if(!blk[j3]){add(lab[i2],lab[j3]);break}if(lnd[j3])break}
      for(dd=1;dd<=5&&i2+dd*W<N;dd++){var j4=i2+dd*W;if(!blk[j4]){add(lab[i2],lab[j4]);break}if(lnd[j4])break}}
    Object.keys(cn).forEach(function(k2){if(cn[k2]<3)return;var p=k2.split("_"),u=+p[0],v=+p[1];if(R[u].nb&&R[v].nb){R[u].nb.push(v);R[v].nb.push(u)}})})();
  (function(){var by={};R.forEach(function(r,q){if(r.id)by[r.n]=q});
    "Гибралтарский пролив:Северо-Восточная Атлантика,Средиземное море;Дарданеллы:Эгейское море,Мраморное море;Босфор:Чёрное море,Мраморное море;Ормузский пролив:Персидский залив,Оманский залив;Оманский залив:Аравийское море;Большой Бельт:Каттегат,Балтийское море;Малый Бельт:Каттегат,Балтийское море;Скагеррак:Северное море,Каттегат;Гвинейский залив:Восточная тропическая Атлантика;Керченский пролив:Азовское море,Чёрное море;Сицилийский пролив:Средиземное море,Ионическое море;Мессинский пролив:Тирренское море,Ионическое море;Ла-Манш:Северо-Восточная Атлантика,Северное море;Эресунн:Каттегат,Балтийское море;Баб-эль-Мандебский пролив:Красное море,Аденский залив;Малаккский пролив:Андаманское море,Южно-Китайское море;Тайваньский пролив:Восточно-Китайское море,Южно-Китайское море;Корейский пролив:Японское море,Восточно-Китайское море;Цугару:Японское море,Северо-Западная часть Тихого океана;Лаперуза:Японское море,Охотское море;Татарский пролив:Японское море,Охотское море;Гудзонов пролив:Гудзонов залив,Лабрадорское море;Девисов пролив:Баффинов залив,Лабрадорское море;Датский пролив:Гренландское море,Северная Атлантика;Магелланов пролив:Южная Атлантика,Юго-Восточная часть Тихого океана;пролив Дрейка:Юго-Восточная часть Тихого океана,Море Скоша;Мозамбикский пролив:Юго-Западная часть Индийского океана,Центральная часть Индийского океана;Торресов пролив:Коралловое море,Тиморское море;Бассов пролив:Тасманово море,Юго-Восточная часть Индийского океана;Зондский пролив:Яванское море,Юго-Восточная часть Индийского океана;Ломбокский пролив:Яванское море,Юго-Восточная часть Индийского океана".split(";").forEach(function(e){var p=e.split(":"),a=by[p[0]];if(a===undefined)return;p[1].split(",").forEach(function(n2){var b=by[n2];if(b===undefined)return;if(R[a].nb.indexOf(b)<0)R[a].nb.push(b);if(R[b].nb.indexOf(a)<0)R[b].nb.push(a)})})})();

  document.getElementById("lb").innerHTML=bout;
}
setTimeout(function(){try{buildWater()}catch(e){note.textContent="Не удалось построить моря: "+e.message;note.hidden=false}},30);

// ---------- Масштаб, перемещение, выбор ----------
var hint=document.getElementById("hint"),card=document.getElementById("card");
var k=1,k0=0,tx=0,ty=0,vw=0,vh=0,KMAX=120,YS=1.2,PD=0;
function apply(){
  k=Math.min(k0*KMAX,Math.max(k0,k));
  tx=360*k<=vw?vw/2:Math.min(180*k,Math.max(vw-180*k,tx));
  var ky=k*YS;ty=(TY+BY)*ky<=vh-2*PD?vh/2-ky*(BY-TY)/2:Math.min(TY*ky+PD,Math.max(vh-BY*ky-PD,ty));
  vp.setAttribute("transform","translate("+tx+" "+ty+") scale("+k+" "+(k*YS)+")");
}
function fit(first){
  var r=svg.getBoundingClientRect(),q=k0?k/k0:1;
  vw=r.width;vh=r.height;PD=Math.max(24,vh*.07);k0=Math.min(vw/360,(vh-2*PD)/((TY+BY)*YS));k=k0*q;
  if(first){tx=vw/2;ty=vh/2}
  apply();
}
function zoomAt(cx,cy,fc){var nk=Math.min(k0*KMAX,Math.max(k0,k*fc));fc=nk/k;tx=cx-(cx-tx)*fc;ty=cy-(cy-ty)*fc;k=nk}
new ResizeObserver(function(){fit(!k0)}).observe(svg);
fit(true);

var cur=null;
function select(el){
  if(cur)cur.classList.remove("sel");
  document.querySelectorAll("#lo .oc").forEach(function(x){x.remove()});
  document.querySelectorAll("#lb .hl").forEach(function(x){x.classList.remove("hl")});
  if(!el||el===cur){cur=null;svg.classList.remove("has");card.hidden=true;return}
  cur=el;el.classList.add("sel");svg.classList.add("has");hint.hidden=true;
  var r=R[el.getAttribute("data-i")];el.parentNode.appendChild(el);
  var wm=WDM[el.getAttribute("data-i")];if(wm){var oc=document.createElementNS("http://www.w3.org/2000/svg","path");oc.setAttribute("class","oc");oc.setAttribute("clip-path","url(#ck"+wm[1]+")");oc.setAttribute("d",wm[0]);document.getElementById("lo").appendChild(oc)}
  if(r.t!="c"&&r.t!="k"){var id=el.getAttribute("data-i"),lb=document.getElementById("lb");lb.querySelectorAll('[data-a="'+id+'"],[data-b="'+id+'"]').forEach(function(x){x.classList.add("hl");lb.appendChild(x)})}
  document.getElementById("cn").textContent=r.n;
  document.getElementById("ct").textContent=r.t=="k"?(r.ty=="Страна"?"Страна":r.ty+" · "+r.cn):TYPES[r.t];
  if(r.id){document.getElementById("ct").textContent=r.kind;var cm=document.getElementById("cm"),ct=document.getElementById("ct");if(!cm){cm=document.createElement("div");cm.id="cm";cm.style.cssText="font-size:12px;opacity:.8;margin-top:4px;line-height:1.4";ct.parentNode.insertBefore(cm,ct.nextSibling)}
    cm.textContent="";[["English",r.en],["Регион",r.par],["Соседи",r.nb.map(function(q){return R[q].n}).join(", ")||"—"],["ID",r.id]].forEach(function(f){var d=document.createElement("div");d.textContent=f[0]+": "+f[1];cm.appendChild(d)})}
  else{var cm2=document.getElementById("cm");if(cm2)cm2.textContent=""}
  document.getElementById("sw").style.background=getComputedStyle(el).fill;
  card.hidden=false;
}
document.getElementById("cx").onclick=function(){select(null)};

var mvT=0,raf=0;
function mv(){svg.classList.add("mv");clearTimeout(mvT);mvT=setTimeout(function(){svg.classList.remove("mv")},200)}
function sched(){if(!raf)raf=requestAnimationFrame(function(){raf=0;apply()})}
var P=new Map(),tap=null;
svg.addEventListener("pointerdown",function(e){
  P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  tap=P.size==1?{x:e.clientX,y:e.clientY,t:performance.now(),el:e.target.closest&&e.target.closest("[data-i]")}:null;
  try{svg.setPointerCapture(e.pointerId)}catch(x){}
});
svg.addEventListener("pointermove",function(e){
  var p=P.get(e.pointerId);if(!p)return;
  var r=svg.getBoundingClientRect();
  if(P.size==1){
    tx+=e.clientX-p.x;ty+=e.clientY-p.y;
    if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>8)tap=null;
  }else if(P.size==2){
    var o=null;P.forEach(function(q){if(q!==p)o=q});
    var d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(e.clientX-o.x,e.clientY-o.y);
    var mx0=(p.x+o.x)/2,my0=(p.y+o.y)/2,mx1=(e.clientX+o.x)/2,my1=(e.clientY+o.y)/2;
    tx+=mx1-mx0;ty+=my1-my0;
    zoomAt(mx1-r.left,my1-r.top,d1/(d0||1));
  }
  p.x=e.clientX;p.y=e.clientY;mv();sched();
});
function up(e,ok){
  if(!P.has(e.pointerId))return;
  var single=P.size==1;P.delete(e.pointerId);
  if(ok&&single&&tap&&performance.now()-tap.t<700)select(tap.el);
  if(!single)tap=null;
}
svg.addEventListener("pointerup",function(e){up(e,true)});
svg.addEventListener("pointercancel",function(e){up(e,false)});
svg.addEventListener("wheel",function(e){
  e.preventDefault();var r=svg.getBoundingClientRect();
  zoomAt(e.clientX-r.left,e.clientY-r.top,Math.exp(-e.deltaY*0.0015));mv();sched();
},{passive:false});
function btn(id,fn){document.getElementById(id).onclick=function(){mv();fn();apply()}}
btn("zi",function(){zoomAt(vw/2,vh/2,1.7)});
btn("zo",function(){zoomAt(vw/2,vh/2,1/1.7)});
btn("zr",function(){k=k0;tx=vw/2;ty=vh/2});

var mb=document.querySelectorAll("#mode button");
mb.forEach(function(b){b.onclick=function(){
  var m=b.getAttribute("data-m");select(null);
  document.getElementById("lc").style.display=(m=="c"||m=="w")?"":"none";
  document.getElementById("lk").style.display=m=="k"?"":"none";
  document.getElementById("lo").style.display=m=="k"?"":"none";
  svg.classList.toggle("water-mode",m=="w");
  mb.forEach(function(x){x.setAttribute("aria-pressed",x===b)});
}});

})();
