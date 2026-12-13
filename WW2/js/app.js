(function(){
var A3="ABWAW AFGAF AGOAO AIAAI ALAAX ALBAL ANDAD AREAE ARGAR ARMAM ASMAS ATAAQ ATFTF ATGAG AUSAU AUTAT AZEAZ BDIBI BELBE BENBJ BESBQ BFABF BGDBD BGRBG BHRBH BHSBS BIHBA BLMBL BLRBY BLZBZ BMUBM BOLBO BRABR BRBBB BRNBN BTNBT BVTBV BWABW CAFCF CANCA CCKCC CHECH CHLCL CHNCN CIVCI CMRCM CODCD COGCG COKCK COLCO COMKM CPVCV CRICR CUBCU CUWCW CXRCX CYMKY CYPCY CZECZ DEUDE DJIDJ DMADM DNKDK DOMDO DZADZ ECUEC EGYEG ERIER ESHEH ESPES ESTEE ETHET FINFI FJIFJ FLKFK FRAFR FROFO FSMFM GABGA GBRGB GEOGE GGYGG GHAGH GIBGI GINGN GLPGP GMBGM GNBGW GNQGQ GRCGR GRDGD GRLGL GTMGT GUFGF GUMGU GUYGY HKGHK HMDHM HNDHN HRVHR HTIHT HUNHU IDNID IMNIM INDIN IOTIO IRLIE IRNIR IRQIQ ISLIS ISRIL ITAIT JAMJM JEYJE JORJO JPNJP KAZKZ KENKE KGZKG KHMKH KIRKI KNAKN KORKR KWTKW LAOLA LBNLB LBRLR LBYLY LCALC LIELI LKALK LSOLS LTULT LUXLU LVALV MACMO MAFMF MARMA MCOMC MDAMD MDGMG MDVMV MEXMX MHLMH MKDMK MLIML MLTMT MMRMM MNEME MNGMN MNPMP MOZMZ MRTMR MSRMS MTQMQ MUSMU MWIMW MYSMY MYTYT NAMNA NCLNC NERNE NFKNF NGANG NICNI NIUNU NLDNL NORNO NPLNP NRUNR NZLNZ OMNOM PAKPK PANPA PCNPN PERPE PHLPH PLWPW PNGPG POLPL PRIPR PRKKP PRTPT PRYPY PSEPS PYFPF QATQA REURE ROURO RUSRU RWARW SAUSA SDNSD SENSN SGPSG SGSGS SHNSH SJMSJ SLBSB SLESL SLVSV SMRSM SOMSO SPMPM SRBRS SSDSS STPST SURSR SVKSK SVNSI SWESE SWZSZ SXMSX SYCSC SYRSY TCATC TCDTD TGOTG THATH TJKTJ TKLTK TKMTM TLSTL TONTO TTOTT TUNTN TURTR TUVTV TWNTW TZATZ UGAUG UKRUA UMIUM URYUY USAUS UZBUZ VATVA VCTVC VENVE VGBVG VIRVI VNMVN VUTVU WLFWF WSMWS YEMYE ZAFZA ZMBZM ZWEZW XKXXK",a2={};A3.split(" ").forEach(function(t){a2[t.slice(0,3)]=t.slice(3)});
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

// ---------- Водные территории из локального набора IHO Sea Areas ----------
function buildWater(){
  // Load local GeoJSON from a sibling JavaScript file. This also works when
  // index.html is opened directly from disk (file://), where fetch() is blocked.
  var fc=window.WW2_SEAS;
  if(!fc||!fc.features)throw new Error("Файл data/oceans-seas-data.js не найден. Проверьте, что папка data находится рядом с index.html.");
  var ru={
      "Rio de La Plata":"Ла-Плата","Bass Strait":"Бассов пролив","Great Australian Bight":"Большой Австралийский залив",
      "Tasman Sea":"Тасманово море","Mozambique Channel":"Мозамбикский пролив","Savu Sea":"Море Саву",
      "Timor Sea":"Тиморское море","Bali Sea":"Балийское море","Coral Sea":"Коралловое море","Flores Sea":"Море Флорес",
      "Solomon Sea":"Соломоново море","Arafura Sea":"Арафурское море","Gulf of Boni":"Залив Бони","Java Sea":"Яванское море",
      "Ceram Sea":"Серамское море","Bismarck Sea":"Бисмарково море","Banda Sea":"Бандское море","Gulf of California":"Калифорнийский залив",
      "Bay of Fundy":"Залив Фанди","Strait of Gibraltar":"Гибралтарский пролив","Alboran Sea":"Море Альборан",
      "Caribbean Sea":"Карибское море","Gulf of Alaska":"Залив Аляска","Bering Sea":"Берингово море",
      "Chukchi Sea":"Чукотское море","Beaufort Sea":"Море Бофорта","Labrador Sea":"Лабрадорское море",
      "Hudson Strait":"Гудзонов пролив","Davis Strait":"Девисов пролив","Baffin Bay":"Баффинов залив",
      "Lincoln Sea":"Море Линкольна","Bristol Channel":"Бристольский залив","Irish Sea and St. George's Channel":"Ирландское море",
      "Inner Seas off the West Coast of Scotland":"Внутренние моря у западного побережья Шотландии",
      "Gulf of Aden":"Аденский залив","Gulf of Oman":"Оманский залив","Red Sea":"Красное море",
      "Gulf of Aqaba":"Залив Акаба","Persian Gulf":"Персидский залив","Ionian Sea":"Ионическое море",
      "Tyrrhenian Sea":"Тирренское море","Adriatic Sea":"Адриатическое море","Gulf of Suez":"Суэцкий залив",
      "Mediterranean Sea - Eastern Basin":"Восточная часть Средиземного моря","Aegean Sea":"Эгейское море",
      "Sea of Marmara":"Мраморное море","Singapore Strait":"Сингапурский пролив","Celebes Sea":"Море Сулавеси",
      "Malacca Strait":"Малаккский пролив","Sulu Sea":"Море Сулу","Gulf of Thailand":"Сиамский залив",
      "Eastern China Sea":"Восточно-Китайское море","Seto Naikai or Inland Sea":"Внутреннее Японское море",
      "Philippine Sea":"Филиппинское море","Yellow Sea":"Жёлтое море","Gulf of Riga":"Рижский залив",
      "Baltic Sea":"Балтийское море","Gulf of Finland":"Финский залив","Gulf of Bothnia":"Ботнический залив",
      "White Sea":"Белое море","East Siberian Sea":"Восточно-Сибирское море","South Atlantic Ocean":"Южная Атлантика",
      "Southern Ocean":"Южный океан","South Pacific Ocean":"Южная часть Тихого океана","Gulf of Tomini":"Залив Томини",
      "Makassar Strait":"Макассарский пролив","Halmahera Sea":"Море Хальмахера","Molukka Sea":"Молуккское море",
      "Indian Ocean":"Индийский океан","Bay of Bengal":"Бенгальский залив","South China Sea":"Южно-Китайское море",
      "Arabian Sea":"Аравийское море","North Pacific Ocean":"Северная часть Тихого океана",
      "The Coastal Waters of Southeast Alaska and British Columbia":"Прибрежные воды Аляски и Британской Колумбии",
      "Gulf of Mexico":"Мексиканский залив","North Atlantic Ocean":"Северная Атлантика",
      "Gulf of St. Lawrence":"Залив Святого Лаврентия","Balearic (Iberian Sea)":"Балеарское море",
      "Bay of Biscay":"Бискайский залив","Celtic Sea":"Кельтское море","Mediterranean Sea - Western Basin":"Западная часть Средиземного моря",
      "Hudson Bay":"Гудзонов залив","The Northwestern Passages":"Северо-Западные проходы","Arctic Ocean":"Северный Ледовитый океан",
      "English Channel":"Ла-Манш","Barentsz Sea":"Баренцево море","Greenland Sea":"Гренландское море",
      "North Sea":"Северное море","Andaman or Burma Sea":"Андаманское море","Black Sea":"Чёрное море",
      "Sea of Azov":"Азовское море","Japan Sea":"Японское море","Sea of Okhotsk":"Охотское море",
      "Kara Sea":"Карское море","Laptev Sea":"Море Лаптевых","Kattegat":"Каттегат","Laccadive Sea":"Лаккадивское море",
      "Skagerrak":"Скагеррак","Norwegian Sea":"Норвежское море","Ligurian Sea":"Лигурийское море","Gulf of Guinea":"Гвинейский залив"
    };

  var out="";
  fc.features.forEach(function(ft){
    if(!ft.geometry)return;
    var polys=ft.geometry.type==="Polygon"?[ft.geometry.coordinates]:ft.geometry.coordinates;
    var rings=[];
    polys.forEach(function(poly){
      poly.forEach(function(ring){
        rings180([ring]).forEach(function(x){rings.push(x)});
      });
    });
    if(!rings.length)return;
    var en=ft.properties.NAME||"Unnamed sea",name=ru[en]||en;
    var low=en.toLowerCase(),t=/(ocean)$/.test(low)?"o":/(strait|channel|passage|sound)/.test(low)?"s":"m";
    var id=R.length,slug="sz_"+en.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
    var par=/Atlantic/i.test(en)?"Атлантический океан":/Pacific/i.test(en)?"Тихий океан":/Indian/i.test(en)?"Индийский океан":/Arctic|Barents|Greenland|Kara|Laptev|Chukchi|Beaufort|Baffin|Labrador|Hudson|Lincoln|White Sea/i.test(en)?"Северный Ледовитый океан":/Southern|Scotia|Weddell|Ross/i.test(en)?"Южный океан":"Мировой океан";
    R.push({n:name,t:t,en:en,par:par,id:slug,kind:t==="o"?"Океаническая зона":t==="s"?"Стратегический пролив":/Gulf|Bay/i.test(en)?"Залив":"Море",nb:[]});
    var hash=0;for(var z=0;z<en.length;z++)hash=(hash*31+en.charCodeAt(z))>>>0;
    var hue=190+(hash%8)*5,sat=46+((hash>>>4)%4)*3,delta=(((hash>>>9)%5)-2)*1.2;
    var shapeClass=t==="o"?"ocean":t==="s"?"strait":"sea";
    out+='<path class="r w '+shapeClass+'" data-i="'+id+'" style="--wh:'+hue+';--wsat:'+sat+'%;--wdelta:'+delta+'%" d="'+path(rings)+'"/>';
  });
  document.getElementById("lw").innerHTML=out;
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
