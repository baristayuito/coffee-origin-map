// 国ごとの暦・根拠・話題。日付はMM-DD。推定の計算は calc.js
const SRC={
 bbch:['León-Burgosほか「Flowering and Fruiting of Coffea arabica L.」Plants, 2025','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12608170/'],
 pow:['NASA POWER（気温T2M、衛星雨量IMERG）','https://power.larc.nasa.gov/'],
 met:['ノルウェー気象局 MET Norway（CC BY 4.0）','https://api.met.no/'],
 mof:['財務省貿易統計 品目0901.11-000（加工して作成）','https://www.customs.go.jp/toukei/info/'],
 dry:['Perfect Daily Grind「A Guide To Coffee Drying」','https://perfectdailygrind.com/2020/11/a-guide-to-coffee-drying/'],
 rest:['Cafe Imports「Harvest」','https://www.cafeimports.com/europe/harvest'],
 pace:['Home Grounds「Coffee Harvest Calendar」','https://www.homegrounds.co/coffee-harvest-calendar/'],
 suc:['Sucafina（2026年1月28日）','https://sucafina.com/apac/news/cam-crop-progression-update-2025-26'],
 ne:['Natural Earth（国境・海岸線）','https://www.naturalearthdata.com/'],
 merc:['Mercanta「Coffee Seasonality」','https://coffeehunter.com/coffee-seasonality/'],
 cnn:['CNN Brasil（2026年9月22日）','https://www.cnnbrasil.com.br/agro/cafe-do-brasil-apresenta/'],
 sen:['ペルー気象水文局SENAMHI（2025年9月）','https://www.senamhi.gob.pe/load/file/02952SENA-179.pdf'],
 naeb:['ルワンダ国家農業輸出開発庁NAEB','https://www.naeb.gov.rw/rwanda-coffee/about-rwanda-coffee'],
 kili:['キリマンジャロの研究（Agriculture, 2021）','https://www.mdpi.com/2077-0472/11/1/53/htm'],
 simex:['Simexco Daklak（2026年12月）','https://simexcodl.com.vn/en/simexco-vietnam-coffee-report-dec-2026/'],
 reut:['ロイター／CNBC Africa（2026年12月10日）','https://www.cnbcafrica.com/2026/ethiopia-coffee-output-seen-slightly-lower-in-2026-27-on-dry-weather-sucafina-says'],
 lafm:['La FM（2026年11月分）','https://www.lafm.com.co/economia/produccion-de-cafe-en-colombia-noviembre-2026-419257'],
 cam:['Diário do Comércio（2026年11月5日）','https://diariodocomercio.com.br/agronegocio/queda-producao-cafe-america-central-brasil/'],
 usda:['米農務省の見通し（Comunicaffe）','https://www.comunicaffe.com/usda-world-coffee-production-6-exports-9-and-global-consumption-3-6-set-to-reach-record-levels-in-2026-27/'],
 ind:['Commodity Today（2026年9月25日）','https://commoditytoday.com/arabica-harvest-starts-early-amid-dry-weather-in-india/'],
 nce:['Business Today（2026年10月9日）','https://businesstoday.co.ke/nce-first-auction-season-worth-ksh-801-million/'],
 rf:['Red Fox Coffee Merchants（2026年10〜12月期）','https://redfoxcoffeemerchants.com/q4-2026/'],
 ef:['EFICO（2026/27年度の産地訪問）','https://efico.com/press-cuprima/two-neighbours-two-crop-stories/']
};
const CAM='中米とメキシコの今季の生産は、米農務省も商社のSucafinaも1,800万袋弱（1袋60kg）とみています。前の年より増えるか減るかは、見方が分かれています。';
// h:収穫の期間 f:開花の期間 back:開花の出典がない時に、熟すまでの月数から逆算 [短い,長い]
const C={
 mx:{n:'メキシコ',p:'チアパス',lang:'es',ln:'México',h:[['11-01','03-15']],hs:'merc',news:[CAM,'usda','cam']},
 gt:{n:'グアテマラ',p:'アンティグア',lang:'es',ln:'Guatemala',h:[['11-01','04-30']],hs:'merc',news:[CAM,'usda','cam']},
 sv:{n:'エルサルバドル',p:'アパネカ',lang:'es',ln:'El Salvador',h:[['11-01','03-31']],hs:'merc',news:[CAM,'usda','cam']},
 hn:{n:'ホンジュラス',p:'西部の高地',lang:'es',ln:'Honduras',h:[['11-01','03-31']],hs:'merc',news:[CAM,'usda','cam']},
 ni:{n:'ニカラグア',p:'北部の高地',lang:'es',ln:'Nicaragua',h:[['11-01','03-31']],hs:'merc',news:[CAM,'usda','cam']},
 cr:{n:'コスタリカ',p:'タラス',lang:'es',ln:'Costa Rica',h:[['11-01','03-10']],hs:'merc',news:[CAM,'usda','cam']},
 pa:{n:'パナマ',p:'ボケテ',lang:'es',ln:'Panamá',h:[['11-01','03-10']],hs:'merc'},
 co:{n:'コロンビア',p:'中部',lang:'es',ln:'Colombia',h:[['09-01','01-15'],['04-01','06-30',1]],hs:'merc',note:'中部の産地の目安です。南部のウイラやナリーニョでは、主な収穫と小さな収穫の時期が入れ替わります。',news:['2026年11月の生産は約109万袋（1袋60kg）で、前の年の同じ月より13%少なくなりました。','lafm']},
 ec:{n:'エクアドル',p:'ロハ',lang:'es',ln:'Ecuador',h:[['05-01','09-30']],hs:'merc',back:[6,8]},
 pe:{n:'ペルー',p:'カハマルカ',lang:'es',ln:'Perú',h:[['05-01','09-05']],f:['09-15','10-31'],hs:'merc',fs:'sen',news:['2026年の生産は、地域によって10〜30%減りました。季節外れの雨と暑さが各地で見られたとされています。','rf']},
 bo:{n:'ボリビア',p:'カラナビ',lang:'es',ln:'Bolivia',h:[['05-01','09-30']],hs:'merc',back:[6,8]},
 br:{n:'ブラジル',p:'ヴァルジーニャ',lang:'pt',ln:'Brasil',h:[['05-01','08-31']],f:['09-15','10-31'],hs:'merc',fs:'cnn',news:['いまの実になった花は、いつもの10月より早く、9月に大きく咲きました。次の収穫は5月ごろに早まる可能性があります。','cnn']},
 cd:{n:'コンゴ民主共和国',p:'キブ湖のまわり',lang:'fr',ln:'République démocratique du Congo',h:[['04-01','08-15']],hs:'merc',back:[6,8]},
 rw:{n:'ルワンダ',p:'フイエ',lang:'rw',ln:'U Rwanda',h:[['03-01','07-31']],f:['09-10','10-31'],hs:'naeb',fs:'naeb',news:['2026/27年度は安定した収穫で、精製の方法も広がっていると、訪れた商社が伝えています。減るとみる資料もあり、見方は分かれています。','ef']},
 bi:{n:'ブルンジ',p:'カヤンザ',lang:'rn',ln:'Uburundi',h:[['03-01','07-31']],f:['09-10','10-31'],hs:'merc',fs:'naeb',near:'ルワンダ',news:['2026/27年度の生産は約1.6万〜2.4万トンの見込みで、前の年度の約0.8万〜1.2万トンから大きく回復しています。','ef']},
 et:{n:'エチオピア',p:'シダマ',lang:'am',ln:'ኢትዮጵያ',h:[['10-01','01-31']],hs:'merc',news:['雨が少なく、多くの産地で実が早く熟しました。12月までに大半が摘まれ、いちばん標高の高い産地では1月も収穫が続く見込みです。','reut']},
 ke:{n:'ケニア',p:'ニエリ',lang:'sw',ln:'Kenya',h:[['10-01','01-31'],['05-01','07-31',1]],hs:'merc',news:['2026/27年度の競りが10月に始まり、初回は約1.7万袋が売れました。','nce']},
 tz:{n:'タンザニア',p:'キリマンジャロ',lang:'sw',ln:'Tanzania',h:[['07-01','12-31']],f:['10-01','12-31'],hs:'merc',fs:'kili',note:'北部と南部の目安です。西部は5〜10月に収穫します。'},
 in:{n:'インド',p:'チクマガルール',lang:'hi',ln:'भारत',h:[['11-01','02-28']],hs:'merc',news:['雨が少なく晴れの日が多かったため、コダグやチクマガルールの一部で、アラビカの収穫がいつもより早く始まりました。','ind']},
 vn:{n:'ベトナム',p:'中部高原',lang:'vi',ln:'Việt Nam',h:[['10-01','01-31']],hs:'merc',
   obs:{s:'simex',asof:'2026年12月6日',pts:[['2026-11-08',5],['2026-11-15',8.5],['2026-11-22',15.5],['2026-11-30',35.5],['2026-12-06',47.5],['2027-01-15',98]]},
   news:['中部高原では12月6日までに47〜48%を摘み終えました。乾いた晴れの日が続き、天日干しの仕上がりも良いと伝えられています。','simex']},
 id:{n:'インドネシア',p:'ランプン',lang:'id',ln:'Indonesia',h:[['05-01','08-31']],hs:'merc',back:[9,11],note:'スマトラ島南部のロブスタの目安です。島によって時期が大きく違い、北スマトラのアラビカは10〜3月ごろに収穫するとした資料が多くあります。'},
 pg:{n:'パプアニューギニア',p:'高地',lang:'tpi',ln:'Papua Niugini',h:[['06-01','09-30'],['01-01','03-31',1]],hs:'merc',back:[6,8]}
};
const POS={mx:[16.5,-92.5],gt:[15,-90.9],sv:[13.8,-89.2],hn:[14.8,-87.4],ni:[13,-85.6],cr:[9.9,-84],pa:[8.7,-81.6],co:[5,-75.4],ec:[-2.5,-79],pe:[-7.5,-77.5],bo:[-16,-66.5],br:[-20.5,-46],cd:[-1.8,26.5],rw:[-1.2,30.2],bi:[-3.8,29.4],et:[7.2,38.5],ke:[.2,37.4],tz:[-5.5,36],in:[13.6,76],vn:[13,108.2],id:[-4.5,104],pg:[-6,144.5]};
// 現地の言葉。{p}=％ {x}=mm
const L={
 es:{a:'Español',j:'スペイン語',t:'es',grow:'Las cerezas de café están creciendo. Llevan cerca del {p} % del camino hasta la cosecha.',harv:'Es época de cosecha. Ya se ha recogido cerca del {p} % del café.',b:['Recogido','Seco','Listo para embarcar'],rain:'Lluvia en 7 días: {x} mm',jp:'Cuándo llega más café a Japón',est:'Estimación'},
 pt:{a:'Português',j:'ポルトガル語',t:'pt-BR',grow:'Os frutos do café estão crescendo. Já percorreram cerca de {p}% do caminho até a colheita.',harv:'É época de colheita. Cerca de {p}% do café já foi colhido.',b:['Colhido','Seco','Pronto para embarque'],rain:'Chuva em 7 dias: {x} mm',jp:'Quando chega mais café ao Japão',est:'Estimativa'},
 fr:{a:'Français',j:'フランス語',t:'fr',grow:'Les cerises de café grandissent. Elles ont fait environ {p} % du chemin jusqu’à la récolte.',harv:'C’est la saison de la récolte. Environ {p} % du café est déjà cueilli.',b:['Cueilli','Séché','Prêt à expédier'],rain:'Pluie sur 7 jours : {x} mm',jp:'Quand le café arrive le plus au Japon',est:'Estimation'},
 rw:{a:'Ikinyarwanda',j:'ルワンダ語',t:'rw',grow:'Ikawa irimo gukura. Igeze hafi kuri {p}% mbere y’isarura.',harv:'Ni igihe cy’isarura. Hamaze gusarurwa hafi {p}% by’ikawa.',b:['Yasaruwe','Yumye','Yiteguye koherezwa'],rain:'Imvura mu minsi 7: mm {x}',jp:'Igihe ikawa nyinshi igera mu Buyapani',est:'Ikigereranyo'},
 rn:{a:'Ikirundi',j:'ルンディ語',t:'rn',grow:'Ikawa iriko irakura. Igeze hafi kuri {p}% imbere y’iyimbura.',harv:'Ni igihe c’iyimbura. Hamaze kwimburwa hafi {p}% y’ikawa.',b:['Yarimbuwe','Yumye','Yiteguriwe kurungikwa'],rain:'Imvura mu misi 7: mm {x}',jp:'Igihe ikawa nyinshi ishika mu Buyapani',est:'Ikigereranyo'},
 am:{a:'አማርኛ',j:'アムハラ語',t:'am',grow:'የቡና ፍሬዎች እያደጉ ነው። እስከ መከር ያለውን መንገድ {p}% ያህል ተጉዘዋል።',harv:'የመከር ወቅት ነው። ከቡናው {p}% ያህሉ ተለቅሟል።',b:['የተለቀመ','የደረቀ','ለመላክ የተዘጋጀ'],rain:'የ7 ቀናት ዝናብ፦ {x} ሚሜ',jp:'ብዙ ቡና ጃፓን የሚደርስበት ጊዜ',est:'ግምት'},
 sw:{a:'Kiswahili',j:'スワヒリ語',t:'sw',grow:'Matunda ya kahawa yanakua. Yamefikia karibu {p}% ya safari hadi mavuno.',harv:'Ni msimu wa mavuno. Karibu {p}% ya kahawa imeshachumwa.',b:['Imechumwa','Imekaushwa','Tayari kusafirishwa'],rain:'Mvua ya siku 7: mm {x}',jp:'Wakati kahawa nyingi hufika Japani',est:'Makadirio'},
 hi:{a:'हिन्दी',j:'ヒンディー語',t:'hi',grow:'कॉफ़ी के फल बढ़ रहे हैं। कटाई तक का लगभग {p}% सफ़र पूरा हो चुका है।',harv:'यह कटाई का मौसम है। लगभग {p}% कॉफ़ी तोड़ी जा चुकी है।',b:['तोड़ी गई','सुखाई गई','भेजने के लिए तैयार'],rain:'7 दिनों की बारिश: {x} मिमी',jp:'जापान में सबसे ज़्यादा कॉफ़ी कब पहुँचती है',est:'अनुमान'},
 vi:{a:'Tiếng Việt',j:'ベトナム語',t:'vi',grow:'Quả cà phê đang lớn. Đã đi được khoảng {p}% chặng đường tới vụ thu hoạch.',harv:'Đang là mùa thu hoạch. Khoảng {p}% cà phê đã được hái.',b:['Đã hái','Đã phơi khô','Sẵn sàng xuất khẩu'],rain:'Mưa trong 7 ngày: {x} mm',jp:'Thời gian cà phê đến Nhật Bản nhiều nhất',est:'Ước tính'},
 id:{a:'Bahasa Indonesia',j:'インドネシア語',t:'id',grow:'Buah kopi sedang tumbuh. Sudah sekitar {p}% perjalanan menuju panen.',harv:'Sekarang musim panen. Sekitar {p}% kopi sudah dipetik.',b:['Sudah dipetik','Sudah kering','Siap dikirim'],rain:'Hujan 7 hari: {x} mm',jp:'Kapan kopi paling banyak tiba di Jepang',est:'Perkiraan'},
 tpi:{a:'Tok Pisin',j:'トク・ピシン',t:'tpi',grow:'Ol pikinini bilong kopi i wok long kamap bikpela. I kamap olsem {p}% long rot i go long taim bilong pikim.',harv:'Nau em i taim bilong pikim kopi. Ol i pikim pinis klostu {p}%.',b:['Pikim pinis','Drai pinis','Redi long salim'],rain:'Ren long 7-pela de: {x} mm',jp:'Taim planti kopi i save kamap long Japan',est:'Tingting tasol'}
};
if(typeof module!=='undefined')module.exports={C,SRC,L,POS};
