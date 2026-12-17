/**
 * Medresa Kviz – Bosnian Question Bank (20 Themes × 5 Tiers × 4 Questions = 400 Questions),
 * Gazi Husrev-begova medresa (Kuršumlija) Tips, Backup Questions, and 12 Power-Ups.
 */
(function () {
  window.GHM_TIPS = [
    "Gazi Husrev-begova medresa osnovana je 8. januara 1537. godine (26. redžeba 943. H.) i najstarija je obrazovna institucija u BiH koja radi u kontinuitetu.",
    "Medresa je prvobitno dobila ime Seldžuklija u čast Gazi Husrev-begove majke Seldžuke, turske princeze.",
    "Narod ju je prozvao Kuršumlija jer su njene kupole bile prekrivene olovom (turski: kuršum = olovo).",
    "Projekat za Kuršumliju izradio je vodeći osmanski carski arhitekta Adžem Esir Ali, a gradili su je domaći i dubrovački majstori.",
    "U čuvenoj Vakufnami Gazi Husrev-beg je zapisao da se u medresi izučava i 'drugo što bude potrebno s obzirom na običaj i mjesto'.",
    "Stara zgrada Kuršumlije imala je veliku centralnu predavaonicu (dershanu) i dvanaest učeničkih soba (kuhti) oko dvorišta sa šadrvanom.",
    "Gazi Husrev-begova biblioteka, osnovana 1537. zajedno s medresom, čuva hiljade rijetkih rukopisa na arapskom, turskom, perzijskom i bosanskom jeziku.",
    "Preko puta Kuršumlije nalazi se Gazi Husrev-begova džamija (Begova džamija), podignuta 1530/1531. godine kao simbol Sarajeva.",
    "U blizini medrese stoji i čuvena Sahat-kula iz 17. vijeka, jedini javni sat na svijetu koji mjeri lunarni (a la turca) vremenski račun po zalasku sunca.",
    "Danas Gazi Husrev-begova medresa djeluje kao četverogodišnja srednja škola čiju diplomu priznaju svi univerziteti u zemlji i svijetu.",
    "Kroz skoro pet stoljeća rada iz Kuršumlije su potekle hiljade alima, hafiza, muftija, književnika, ljekara i naučnika.",
    "Stara zgrada Kuršumlije je proglašena nacionalnim spomenikom Bosne i Hercegovine i nalazi se u srcu Baščaršije."
  ];

  window.POWERUP_POOL = [
    {
      id: "double",
      iconKey: "bolt",
      name: "2x Bodovi",
      label: "2x Bodovi",
      desc: "Duplira osvojene bodove na sljedećem tačnom odgovoru.",
      type: "arm"
    },
    {
      id: "triple_risk",
      iconKey: "flame",
      name: "3x Rizik",
      label: "3x Rizik",
      desc: "Tačan odgovor donosi 3x bodova, ali netačan oduzima vrijednost pitanja!",
      type: "arm"
    },
    {
      id: "steal",
      iconKey: "mask",
      name: "Krađa",
      label: "Krađa",
      desc: "Preuzmi pravo na odgovor drugoj ekipi na otvorenom pitanju.",
      type: "instant"
    },
    {
      id: "shield",
      iconKey: "shield",
      name: "Štit",
      label: "Štit",
      desc: "Štiti od gubitka bodova na Prokletom pitanju ili blokira napad protivnika.",
      type: "arm"
    },
    {
      id: "hint",
      iconKey: "bulb",
      name: "Pomoć",
      label: "Pomoć",
      desc: "Profesor/voditelj daje mali nagovještaj ekipi za tačan odgovor.",
      type: "instant"
    },
    {
      id: "swap",
      iconKey: "swap",
      name: "Zamjena",
      label: "Zamjena",
      desc: "Mijenja trenutno pitanje drugim pitanjem iste teme i vrijednosti.",
      type: "modal"
    },
    {
      id: "block",
      iconKey: "ban",
      name: "Blokada",
      label: "Blokada",
      desc: "Izaberi protivničku ekipu i blokiraj je za sljedeći krug!",
      type: "target"
    },
    {
      id: "curse",
      iconKey: "skull",
      name: "Baci kletvu",
      label: "Baci kletvu",
      desc: "Pretvara trenutno (ili sljedeće) pitanje u PROKLETO pitanje!",
      type: "arm"
    },
    {
      id: "tax",
      iconKey: "coin",
      name: "Porez -100",
      label: "Porez -100",
      desc: "Izaberi protivničku ekipu i oduzmi joj 100 bodova (ako nema Štit).",
      type: "target"
    },
    {
      id: "magnet",
      iconKey: "magnet",
      name: "Magnet",
      label: "Magnet",
      desc: "Privuci 100 bodova od izabrane protivničke ekipe svojoj ekipi!",
      type: "target"
    },
    {
      id: "extra_time",
      iconKey: "clock",
      name: "+20s Vrijeme",
      label: "+20s Vrijeme",
      desc: "Dodaje +20 sekundi na tajmer za trenutno ili sljedeće pitanje.",
      type: "instant"
    },
    {
      id: "second_chance",
      iconKey: "target",
      name: "Druga šansa",
      label: "Druga šansa",
      desc: "Prvi pogrešan odgovor ne poništava pitanje niti skida bodove – ekipa pokušava ponovo!",
      type: "arm"
    }
  ];

  window.CATEGORIES = [
    {
      name: "Gazi Husrev-begova medresa",
      questions: [
        { pts: 100, pool: [
          { q: "U kojem gradu i kojoj čuvenoj četvrti se nalazi historijska zgrada Gazi Husrev-begove medrese?", a: "U Sarajevu, na Baščaršiji" },
          { q: "Pod kojim poznatim nadimkom u narodu je poznata Gazi Husrev-begova medresa zbog svojih olovnih kupola?", a: "Kuršumlija (Kuršumli medresa)" },
          { q: "Ko je osnovao Gazi Husrev-begovu medresu 1537. godine?", a: "Gazi Husrev-beg" },
          { q: "Koja čuvena sarajevska džamija se nalazi odmah preko puta stare zgrade Kuršumlije?", a: "Gazi Husrev-begova (Begova) džamija" }
        ]},
        { pts: 200, pool: [
          { q: "Koje godine je osnovana Gazi Husrev-begova medresa (danas najstarija škola u kontinuitetu u BiH)?", a: "1537. godine (8. januara)" },
          { q: "Šta na turskom jeziku znači riječ 'kuršum', po kojoj je Kuršumlija dobila ime?", a: "Olovo (zbog olovnih kupola)" },
          { q: "Kako se zove poznata biblioteka osnovana iste godine kad i medresa (1537), koja čuva stare rukopise?", a: "Gazi Husrev-begova biblioteka" },
          { q: "Koliko godina traje školovanje u današnjoj Gazi Husrev-begovoj medresi?", a: "4 godine (četverogodišnja srednja škola)" }
        ]},
        { pts: 300, pool: [
          { q: "Kako je glasio prvobitni naziv Gazi Husrev-begove medrese, po Gazi Husrev-begovoj majci?", a: "Seldžuklija (po majci Seldžuki)" },
          { q: "Kako se u tradicionalnoj osmanskoj medresi zvala velika centralna predavaonica?", a: "Dershana" },
          { q: "Koliko učeničkih soba (kuhti) je imala izvorna zgrada Kuršumlije oko dvorišta?", a: "12 soba" },
          { q: "Šta se nalazi u središtu unutrašnjeg dvorišta stare zgrade Kuršumlije?", a: "Šadrvan (vodoskok)" }
        ]},
        { pts: 400, pool: [
          { q: "Kako se zvao glavni osmanski arhitekta (Perzijanac) koji je projektovao zgradu Kuršumlije?", a: "Adžem Esir Ali" },
          { q: "Kako se zove osnivački dokument (pravni akt) u kojem je Gazi Husrev-beg propisao rad medrese?", a: "Vakufnama" },
          { q: "Koja poznata kula sa satom se nalazi u neposrednoj blizini Begove džamije i Kuršumlije?", a: "Sarajevska Sahat-kula" },
          { q: "Kojem osmanskom sultanu je Gazi Husrev-beg bio unuk po majci Seldžuki?", a: "Sultanu Bajazidu II" }
        ]},
        { pts: 500, pool: [
          { q: "Koja čuvena vizionarska rečenica stoji u Vakufnami medrese o nastavnim predmetima pored vjerskih nauka?", a: "'I drugo što bude potrebno s obzirom na običaj i mjesto'" },
          { q: "Koji datum po hidžretskom kalendaru stoji na vakufnami o osnivanju medrese (8. januar 1537.)?", a: "26. redžeb 943. godine po Hidžri" },
          { q: "Majstori iz kojeg primorskog grada su, uz domaće neimare, učestvovali u gradnji Kuršumlije?", a: "Dubrovački majstori (Dubrovnik)" },
          { q: "Na kojem posebnom vremenskom računanju (po zalasku sunca) radi sat na Sahat-kuli pored Begove džamije?", a: "Lunarnom (a la turca) vremenu" }
        ]}
      ]
    },
    {
      name: "Islam",
      questions: [
        { pts: 100, pool: [
          { q: "Koliko ima stubova (šartova) islama i koji je prvi od njih?", a: "5 (Pet) – Šehadet" },
          { q: "Koliko dnevnih namaza muslimani klanjaju svaki dan?", a: "5 (Sabah, podne, ikindija, akšam i jacija)" },
          { q: "Kojim riječima musliman počinje svaki dobar posao i jelo?", a: "Bismillah (U ime Allaha)" },
          { q: "Koji dan u sedmici je poseban za zajednički džuma-namaz?", a: "Petak" }
        ]},
        { pts: 200, pool: [
          { q: "Koliko ima islamskih imanskih šartova (temelja vjerovanja)?", a: "6 (Šest)" },
          { q: "Kako se zvao melek koji je poslaniku Muhammedu, a.s., donosio objavu Kur'ana?", a: "Melek Džibril" },
          { q: "U kojem gradu je rođen poslanik Muhammed, a.s.?", a: "U Mekki" },
          { q: "Kako se zove obavezno pranje određenih dijelova tijela prije namaza?", a: "Abdest" }
        ]},
        { pts: 300, pool: [
          { q: "U kojem mjesecu muslimani poste od zore do zalaska sunca i kako se zove noć bolja od hiljadu mjeseci?", a: "Ramazan, a noć je Lejletul-kadr" },
          { q: "Kako se zove preseljenje poslanika Muhammeda, a.s., i muslimana iz Mekke u Medinu 622. godine?", a: "Hidžra" },
          { q: "Koji je najstariji i najsvetiji mesdžid na svijetu prema kojem se muslimani okreću u namazu?", a: "Mesdžidul-Haram (Kaba u Mekki)" },
          { q: "Kako se zove godišnje izdvajanje dijela imetka (2,5%) za siromašne i potrebite?", a: "Zekat" }
        ]},
        { pts: 400, pool: [
          { q: "Kako se zvala prva supruga poslanika Muhammeda, a.s., koja ga je prva podržala u objavi?", a: "Hatidža, r.a." },
          { q: "Nabroj četvericu velikih pravednih halifa (Hulefai-rašidina) nakon Poslanika, a.s.", a: "Ebu Bekr, Omer, Osman i Alija, r.a." },
          { q: "Koja su tri najsvetija mesdžida u islamu koje je Poslanik, a.s., posebno spomenuo za posjetu?", a: "Mesdžidul-Haram (Mekka), Poslanikova džamija (Medina) i Mesdžidul-Aksa (Kuds)" },
          { q: "Kako se zove najpoznatija zbirka hadisa koju je sakupio imam El-Buhari?", a: "Sahihul-Buhari" }
        ]},
        { pts: 500, pool: [
          { q: "U kojoj pećini na brdu Nur je poslanik Muhammed, a.s., primio prve ajete Kur'ana?", a: "Pećina Hira" },
          { q: "Koji je poznati hadis o djelima i namjerama koji se često nalazi na početku hadiskih zbirki?", a: "'Djela se vrednuju prema namjerama' (Innemel-a'malu bin-nijjat)" },
          { q: "Kako se zove noćno putovanje Poslanika, a.s., iz Mekke u Jerusalim i uzdignuće u nebesa?", a: "Isra i Mi'radž" },
          { q: "Koje godine po gregorijanskom kalendaru se dogodilo oslobođenje Mekke (Fethu Mekke)?", a: "630. godine (8. godine po Hidžri)" }
        ]}
      ]
    },
    {
      name: "Kur'an i Poslanici",
      questions: [
        { pts: 100, pool: [
          { q: "Koliko ukupno sura ima u Kur'anu?", a: "114 sura" },
          { q: "Koji je prvi poslanik na Zemlji, a koji je posljednji poslanik?", a: "Prvi: Adem, a.s., posljednji: Muhammed, a.s." },
          { q: "Kojom surom počinje svaki Mushaf (Kur'an)?", a: "Sura El-Fatiha" },
          { q: "Na kojem jeziku je objavljen Kur'an?", a: "Na arapskom jeziku" }
        ]},
        { pts: 200, pool: [
          { q: "Na koliko džuzeva (dijelova) je podijeljen Kur'an radi lakšeg učenja?", a: "30 džuzeva" },
          { q: "Koji poslanik je prema Kur'anu sagradio lađu da spasi vjernike od velikog potopa?", a: "Nuh, a.s." },
          { q: "Koji poslanik je bio poznat po izuzetnoj ljepoti i tumačenju snova u Egiptu?", a: "Jusuf, a.s." },
          { q: "Kojem poslaniku je objavljena Knjiga Tevrat i razdvojilo mu se more?", a: "Musa, a.s." }
        ]},
        { pts: 300, pool: [
          { q: "Koja sura u Kur'anu je jedina koja ne počinje sa Bismillom?", a: "Sura Et-Tevba" },
          { q: "Koja dvojica poslanika (otac i sin) su podigli temelje Kabe u Mekki?", a: "Ibrahim, a.s., i Ismail, a.s." },
          { q: "Koji poslanik je progutan od strane velike ribe (kita) i učio dovu u tminama?", a: "Junus, a.s." },
          { q: "Kojem poslaniku je objavljen Zebur i imao je prelijep glas kojim su i brda slavila Allaha?", a: "Davud, a.s." }
        ]},
        { pts: 400, pool: [
          { q: "Koja je najduža, a koja najkraća sura u Kur'anu?", a: "Najduža: El-Bekara, najkraća: El-Kevser" },
          { q: "Koja je prva riječ objavljena poslaniku Muhammedu, a.s., iz sure El-Alek?", a: "Ikre' (Čitaj / Uči!)" },
          { q: "Koji poslanik je razumio govor ptica i mrava i bio poznat kao mudri vladar?", a: "Sulejman, a.s." },
          { q: "Koja sura u Kur'anu nosi ime jedine žene spomenute imenom u Kur'anu?", a: "Sura Merjem" }
        ]},
        { pts: 500, pool: [
          { q: "Koji ajet iz sure El-Bekara se smatra najuzvišenijim ajetom u Kur'anu?", a: "Ajetul-Kursijja (255. ajet)" },
          { q: "Koliko godina je ukupno trajala objava Kur'ana poslaniku Muhammedu, a.s.?", a: "23 godine (13 u Mekki i 10 u Medini)" },
          { q: "Koji poslanik je bio poznat po ogromnoj strpljivosti (saburu) tokom dugotrajne bolesti i iskušenja?", a: "Ejub, a.s." },
          { q: "Koja sura u Kur'anu sadrži Bismillu čak dva puta?", a: "Sura En-Neml (na početku i u pismu Sulejmana, a.s.)" }
        ]}
      ]
    },
    {
      name: "Islamska civilizacija",
      questions: [
        { pts: 100, pool: [
          { q: "Kako se zvao grad koji je u Zlatnom dobu islama bio centar znanja s čuvenom Kućom mudrosti?", a: "Bagdad" },
          { q: "Koji naziv nosi visoka kula uz džamiju s koje se uči ezan?", a: "Munara (minaret)" },
          { q: "Koja se umjetnost lijepog pisanja arapskih harfova visoko cijeni u islamskoj kulturi?", a: "Kaligrafija (hatt)" },
          { q: "Iz koje drevne civilizacije su muslimanski učenjaci usvojili i proširili cifre koje danas koristi cijeli svijet?", a: "Indijsko-arapske cifre (iz Indije)" }
        ]},
        { pts: 200, pool: [
          { q: "Koji muslimanski učenjak iz 9. vijeka se smatra 'ocem algebre' (po njegovoj knjizi El-Džebr)?", a: "El-Horezmi (Al-Khwarizmi)" },
          { q: "Koji poznati muslimanski ljekar i filozof je napisao 'Kanon medicine' (El-Kanun fit-tibb)?", a: "Ibn Sina (Avicena)" },
          { q: "Koji je grad u Španiji (Endelusu) bio čuven po velikoj džamiji i bibliotekama tokom islamske vladavine?", a: "Kordoba" },
          { q: "Kako se zvao stari astronomski instrument koji su muslimanski učenjaci usavršili za određivanje vremena i položaja zvijezda?", a: "Astrolab" }
        ]},
        { pts: 300, pool: [
          { q: "Koja muslimanka (Fatima el-Fihri) je 859. godine u Fesu (Maroko) osnovala najstariji aktivni univerzitet na svijetu?", a: "Univerzitet El-Karavijjin (Al-Qarawiyyin)" },
          { q: "Koji čuveni marokanski putnik iz 14. vijeka je proputovao više od 117.000 km kroz Afriku, Aziju i Evropu?", a: "Ibn Batuta" },
          { q: "Koji je muslimanski učenjak (Al-Hazen) napisao 'Knjigu o optici' i postavio temelje moderne kamere (tamne komore)?", a: "Ibnul-Hejsem" },
          { q: "Kako se zove čuveni kompleks crvenih palata i vrtova u Granadi (Španija)?", a: "Alhambra" }
        ]},
        { pts: 400, pool: [
          { q: "Koji učenjak iz 14. vijeka je napisao djelo 'Mukaddima' i smatra se jednim od osnivača sociologije i historije?", a: "Ibn Haldun" },
          { q: "Koji muslimanski inženjer iz 12. vijeka je opisao desetine mehaničkih satova, pumpi i automata (npr. Slonovski sat)?", a: "El-Džezeri (Al-Jazari)" },
          { q: "Kako se zvala poznata akademija i biblioteka u Bagdadu osnovana za vrijeme abasidskog halife El-Me'muna?", a: "Bejtul-hikma (Kuća mudrosti)" },
          { q: "Koji čuveni muslimanski učenjak iz 11. vijeka je u djelu 'Kanun el-Mesudi' s velikom tačnošću izračunao poluprečnik i obim Zemlje?", a: "El-Biruni (Ebu Rejhan El-Biruni)" }
        ]},
        { pts: 500, pool: [
          { q: "Koji čuveni osmanski arhitekta iz 16. vijeka je projektovao Sulejmaniju džamiju u Istanbulu i Selimiju u Edirneu?", a: "Mimar Sinan" },
          { q: "Koji andaluzijski ljekar iz 10. vijeka se smatra 'ocem moderne hirurgije' i izumio je preko 200 hirurških instrumenata?", a: "Ez-Zehravi (Abulcasis)" },
          { q: "Koji učenjak iz Endelusa iz 9. vijeka je izveo jedan od najranijih zabilježenih pokušaja letenja pomoću krila?", a: "Abbas ibn Firnas" },
          { q: "Kako se zove čuvena džamija u Jerusalimu s prepoznatljivom zlatnom kupolom na platou Haremi-šerifa?", a: "Kupola na stijeni (Kubbetus-sahra)" }
        ]}
      ]
    },
    {
      name: "Sarajevo i Baščaršija",
      questions: [
        { pts: 100, pool: [
          { q: "Koja rijeka protiče kroz centar Sarajeva?", a: "Miljacka" },
          { q: "Kako se zove čuvena drvena česma na trgu u centru Baščaršije?", a: "Sebilj" },
          { q: "Koje su ptice najpoznatije po okupljanju na trgu ispred Sebilja?", a: "Golubovi" },
          { q: "Kako se zove poznata sarajevska planina do koje vodi žičara direktno iz grada?", a: "Trebević" }
        ]},
        { pts: 200, pool: [
          { q: "Kako se zove najpoznatija ulica na Baščaršiji gdje majstori tradicionalno kuju bakreno posuđe i džezve?", a: "Kazandžiluk" },
          { q: "Kako se zove prelijepa zgrada u pseudomaurskom stilu pored Miljacke koja je nekad bila gradska vijećnica i biblioteka?", a: "Sarajevska Vijećnica" },
          { q: "Koja ulica je glavna pješačka šetnica u centru Sarajeva od Baščaršije prema Vječnoj vatri?", a: "Ferhadija" },
          { q: "Kako se zove poznati sarajevski park i izvor rijeke Bosne ispod Igmana?", a: "Vrelo Bosne" }
        ]},
        { pts: 300, pool: [
          { q: "Kako se zove historijski kameni most na Miljacki kod kojeg se 1914. godine desio Sarajevski atentat?", a: "Latinska ćuprija" },
          { q: "Kako se zove čuveni historijski karavan-saraj na Baščaršiji iz osmanskog perioda gdje su nekad noćili trgovci?", a: "Morića han" },
          { q: "Koja zgrada na Baščaršiji ima preko 50 malih dućana pod kamenim svodovima (Gazi Husrev-begov natkriveni bazar)?", a: "Brusa bezistan (ili Gazi Husrev-begov bezistan)" },
          { q: "Kako se zove poznati restoran na obali Miljacke koji je prema priči vlasnik prenio kamen po kamen na drugu stranu iz inata?", a: "Inat kuća" }
        ]},
        { pts: 400, pool: [
          { q: "Koja je žuta tvrđava iznad Kovača odakle se tradicionalno oglašava kraj posta topom tokom Ramazana?", a: "Žuta tabija" },
          { q: "Kako se zove poznati spomenik s neprekidnim plamenom u centru Sarajeva, na početku ulice Maršala Tita, podignut 1946. godine?", a: "Vječna vatra" },
          { q: "Koji je poznati muzej u Sarajevu u kojem se čuva čuvena Sarajevska hagada?", a: "Zemaljski muzej Bosne i Hercegovine" },
          { q: "Kako se zove moderni pješački most preko Miljacke ispred Akademije likovnih umjetnosti s prepoznatljivom petljom u sredini?", a: "Most Festina Lente" }
        ]},
        { pts: 500, pool: [
          { q: "Ko se smatra glavnim utemeljiteljem modernog Sarajeva u 15. vijeku (1462. godine), prije Gazi Husrev-bega?", a: "Isa-beg Ishaković" },
          { q: "Kako se zove najstarija džamija u Sarajevu, sagrađena 1457. godine i obnovljena nakon toga?", a: "Careva džamija" },
          { q: "Koje godine je u Sarajevu počeo s radom prvi električni tramvaj (među prvim u Evropi)?", a: "1895. godine (konjski 1885.)" },
          { q: "Kako se zove tunel iskopan ispod aerodromske piste koji je spajao Sarajevo sa slobodnom teritorijom tokom opsade 1993–1995?", a: "Tunel spasa (Tunel D-B)" }
        ]}
      ]
    },
    {
      name: "Bosna i Hercegovina",
      questions: [
        { pts: 100, pool: [
          { q: "Koje su dvije boje na zastavi Bosne i Hercegovine (pored bijelih zvjezdica)?", a: "Plava i žuta" },
          { q: "Koji je zvanični naziv valute u Bosni i Hercegovini?", a: "Konvertibilna marka (KM)" },
          { q: "Nabroj najmanje tri velike rijeke koje protiču kroz Bosnu i Hercegovinu.", a: "Bosna, Neretva, Drina, Vrbas, Una, Sava" },
          { q: "Koji je glavni grad Bosne i Hercegovine?", a: "Sarajevo" }
        ]},
        { pts: 200, pool: [
          { q: "Kako se zove čuveni stari most u Mostaru koji je pod zaštitom UNESCO-a?", a: "Stari most" },
          { q: "Koji je jedini bosanskohercegovački grad na Jadranskom moru?", a: "Neum" },
          { q: "Kako se zove grad u Krajini poznat po smaragdnoj rijeci Uni i staroj džamiji Fethiji?", a: "Bihać" },
          { q: "U kojem gradu se nalaze poznata slana jezera Panonika?", a: "Tuzla" }
        ]},
        { pts: 300, pool: [
          { q: "U kojem gradu se nalazi čuveni Most Mehmed-paše Sokolovića (Na Drini ćuprija)?", a: "Višegrad" },
          { q: "Koji grad u srednjoj Bosni je poznat po Šarenoj džamiji (Sulejmaniji), tvrđavi Stari grad i Plavoj vodi?", a: "Travnik" },
          { q: "Kako se zove grad kroz koji protiče rijeka Pliva i u kojem se nalazi čuveni vodopad u samom centru grada?", a: "Jajce" },
          { q: "Koje godine je Bosna i Hercegovina proglasila nezavisnost?", a: "1992. godine (1. mart)" }
        ]},
        { pts: 400, pool: [
          { q: "Kako se zove najviša planina u Bosni i Hercegovini?", a: "Maglić (2.386 m)" },
          { q: "Koji bosanskohercegovački pisac je dobio Nobelovu nagradu za književnost 1961. godine?", a: "Ivo Andrić" },
          { q: "Kako se zove najveći srednjovjekovni bosanski nadgrobni spomenik od kamena?", a: "Stećak" },
          { q: "Kako se zove poznata bijela tekija na vrelu rijeke Bune kod Mostara?", a: "Blagajska tekija (Tekija u Blagaju)" }
        ]},
        { pts: 500, pool: [
          { q: "Koje godine su u Sarajevu održane Zimske olimpijske igre i kako se zvala maskota?", a: "1984. godine, maskota Vučko" },
          { q: "Kako se zove jedina prašuma u Bosni i Hercegovini, smještena u Nacionalnom parku Sutjeska?", a: "Perućica" },
          { q: "Kako se zvao bosanski ban koji je napisao čuvenu Povelju Dubrovčanima 1189. godine?", a: "Kulin ban" },
          { q: "Ko je bio prvi kralj Bosne krunisan 1377. godine?", a: "Kralj Tvrtko I Kotromanić" }
        ]}
      ]
    },
    {
      name: "Sport",
      questions: [
        { pts: 100, pool: [
          { q: "Koliko igrača jedne fudbalske ekipe je na terenu tokom utakmice?", a: "11 igrača" },
          { q: "Koliko poena vrijedi slobodno bacanje, a koliko trojka u košarci?", a: "Slobodno bacanje 1, trojka 3 poena" },
          { q: "U kojem sportu se igrači natječu u bazenu i pokušavaju ubaciti loptu u gol?", a: "Vaterpolo" },
          { q: "Koji sport se igra na ledu s pakom i palicama?", a: "Hokej na ledu" }
        ]},
        { pts: 200, pool: [
          { q: "U kojem sportu se koriste reket i žuta loptica preko mreže?", a: "Tenis" },
          { q: "Koliko minuta traje jedna standardna fudbalska utakmica bez produžetaka?", a: "90 minuta (2 × 45 min)" },
          { q: "Koliko igrača jedne odbojkaške ekipe smije biti na terenu u isto vrijeme?", a: "6 igrača" },
          { q: "Koji sport je poznat kao 'kraljica sportova' (trčanje, skokovi, bacanja)?", a: "Atletika" }
        ]},
        { pts: 300, pool: [
          { q: "Na koliko godina se održavaju Ljetne olimpijske igre?", a: "Svake 4 godine" },
          { q: "Kako se zove najpoznatije klupsko fudbalsko takmičenje u Evropi?", a: "UEFA Liga prvaka" },
          { q: "Koji bh. košarkaš nastupa u NBA ligi i poznat je pod nadimkom 'Bosnian Beast'?", a: "Jusuf Nurkić" },
          { q: "Koje tri discipline čine olimpijski triatlon?", a: "Plivanje, biciklizam i trčanje" }
        ]},
        { pts: 400, pool: [
          { q: "Koja država je osvojila najviše svjetskih prvenstava u fudbalu?", a: "Brazil (5 puta)" },
          { q: "Koji legendarni bh. košarkaš je 1979. s KK Bosnom osvojio Kup evropskih šampiona?", a: "Mirza Delibašić" },
          { q: "U kojem borilačkom sportu je Muhammed Ali postao trostruki svjetski prvak teške kategorije?", a: "Boks" },
          { q: "Koja država je bila domaćin Svjetskog prvenstva u fudbalu 2022. godine?", a: "Katar" }
        ]},
        { pts: 500, pool: [
          { q: "Koji je bh. fudbaler najbolji strijelac u historiji reprezentacije BiH?", a: "Edin Džeko" },
          { q: "Koji sprinter sa Jamajke drži svjetski rekord na 100 metara s vremenom 9,58 sekundi?", a: "Usain Bolt" },
          { q: "Koje godine se fudbalska reprezentacija BiH prvi put plasirala na Svjetsko prvenstvo u Brazilu?", a: "2014. godine" },
          { q: "Koja bh. plivačica je osvojila evropsko zlato i medalje na svjetskim prvenstvima u disciplini delfin?", a: "Lana Pudar" }
        ]}
      ]
    },
    {
      name: "Životinje i Priroda",
      questions: [
        { pts: 100, pool: [
          { q: "Koja je najveća kopnena životinja na svijetu?", a: "Afrički slon" },
          { q: "Koja je najviša kopnena životinja na svijetu?", a: "Žirafa" },
          { q: "Koja ptica je poznata kao simbol mudrosti i lovi uglavnom noću?", a: "Sova" },
          { q: "Koja životinja mijenja boju kože da bi se sakrila u okolini?", a: "Kameleon" }
        ]},
        { pts: 200, pool: [
          { q: "Koja ptica ne može letjeti, ali je najbrži trkač među pticama?", a: "Noj" },
          { q: "Kako se zove najbrža kopnena životinja na svijetu na kratke staze?", a: "Gepard" },
          { q: "Koja životinja spava tokom cijele zime (hibernacija) i voli med i bobice?", a: "Medvjed" },
          { q: "Koje je drvo poznato po tome što živi stotinama godina i daje žir kao plod?", a: "Hrast" }
        ]},
        { pts: 300, pool: [
          { q: "Koliko srca ima hobotnica?", a: "3 (Tri srca)" },
          { q: "Koji kukac proizvodi med i igra posebni 'ples' da pokaže drugima gdje je cvijeće?", a: "Pčela" },
          { q: "Kako se zove proces kada se gusjenica pretvori u leptira?", a: "Metamorfoza" },
          { q: "Koja pustinjska životinja može zatvoriti nozdrve tokom pješčane oluje i ima grbe pune masnog tkiva?", a: "Kamila (deva)" }
        ]},
        { pts: 400, pool: [
          { q: "Koji je najveći sisar na svijetu koji živi u okeanima?", a: "Plavi kit" },
          { q: "Koja jedina vrsta sisara može aktivno da leti?", a: "Šišmiš (slijepi miš)" },
          { q: "Kako se zovu životinje koje imaju tobolac za nošenje mladunčadi (poput kengura i koale)?", a: "Torbari" },
          { q: "Koji kontinent je prirodni dom pingvina (osim jednog područja blizu ekvatora)?", a: "Antarktik (Južna polulopta)" }
        ]},
        { pts: 500, pool: [
          { q: "Kako se zove proces kojim biljke koriste sunčevu svjetlost da naprave hranu?", a: "Fotosinteza" },
          { q: "Koja ptica može letjeti unazad i zamahnuti krilima i do 50 puta u sekundi?", a: "Kolibri" },
          { q: "Koje boje je koža polarnog medvjeda ispod njegovog prozirno-bijelog krzna?", a: "Crne boje" },
          { q: "Koja morska životinja ima zube koji stalno rastu i otpadaju tokom cijelog života (hiljade zuba)?", a: "Ajkula (morski pas)" }
        ]}
      ]
    },
    {
      name: "Svemir i Planete",
      questions: [
        { pts: 100, pool: [
          { q: "Koja planeta je najbliža Suncu?", a: "Merkur" },
          { q: "Koja zvijezda se nalazi u centru našeg Sunčevog sistema?", a: "Sunce" },
          { q: "Koliko planeta ima u našem Sunčevom sistemu?", a: "8 planeta" },
          { q: "Koji je jedini prirodni satelit koji kruži oko Zemlje?", a: "Mjesec" }
        ]},
        { pts: 200, pool: [
          { q: "Kako se zove naša galaksija u kojoj se nalazi Sunčev sistem?", a: "Mliječni put" },
          { q: "Koja planeta je poznata po svojim velikim prstenovima od leda i prašine?", a: "Saturn" },
          { q: "Koja planeta je poznata kao 'Plava planeta' zbog velikih okeana?", a: "Zemlja" },
          { q: "Šta nastaje kada se meteoroid zapali pri ulasku u Zemljinu atmosferu (poznato kao 'zvijezda padalica')?", a: "Meteor" }
        ]},
        { pts: 300, pool: [
          { q: "Koja planeta je poznata kao „Crvena planeta“?", a: "Mars" },
          { q: "Koja je najtoplija planeta u Sunčevom sistemu zbog guste atmosfere?", a: "Venera" },
          { q: "Kako se zove pojava kada Zemlja baci svoju sjenku na Mjesec?", a: "Pomračenje Mjeseca" },
          { q: "Koji naziv nosi svemirska stanica na kojoj astronauti žive i rade u orbiti oko Zemlje?", a: "Međunarodna svemirska stanica (ISS)" }
        ]},
        { pts: 400, pool: [
          { q: "Koja je najveća planeta u Sunčevom sistemu?", a: "Jupiter" },
          { q: "Kako se zove pojava kada Mjesec stane tačno između Zemlje i Sunca?", a: "Pomračenje Sunca" },
          { q: "Koja je najudaljenija planeta u Sunčevom sistemu (nakon što je Pluton proglašen patuljastom planetom)?", a: "Neptun" },
          { q: "Kako se zove svemirski teleskop lansiran 1990. godine koji je poslao hiljade slika svemira?", a: "Hubble" }
        ]},
        { pts: 500, pool: [
          { q: "Kako se zvao prvi čovjek koji je kročio na Mjesec 1969. godine?", a: "Neil Armstrong" },
          { q: "Koliko otprilike minuta treba svjetlosti sa Sunca da stigne do Zemlje?", a: "Oko 8 minuta (8 min 20 sek)" },
          { q: "Kako se zvao prvi čovjek koji je 1961. godine poletio u svemir?", a: "Jurij Gagarin" },
          { q: "Kako se zove ogromna oluja na Jupiteru koja traje stotinama godina?", a: "Velika crvena pjega" }
        ]}
      ]
    },
    {
      name: "Geografija i Svijet",
      questions: [
        { pts: 100, pool: [
          { q: "Na kojem kontinentu se nalazi država Egipat?", a: "Afrika" },
          { q: "Koji je glavni grad susjedne Hrvatske?", a: "Zagreb" },
          { q: "Koja država ima oblik čizme na karti Evrope?", a: "Italija" },
          { q: "Koji je glavni grad Francuske?", a: "Pariz" }
        ]},
        { pts: 200, pool: [
          { q: "Koji je najveći i najdublji okean na svijetu?", a: "Tihi okean (Pacifik)" },
          { q: "Koja je najveća država na svijetu po površini?", a: "Rusija" },
          { q: "Koji kontinent je gotovo potpuno prekriven ledom i nema stalnih stanovnika?", a: "Antarktik" },
          { q: "Kako se zove glavni grad Turske?", a: "Ankara" }
        ]},
        { pts: 300, pool: [
          { q: "U kojoj državi se nalaze čuvene piramide u Gizi?", a: "Egipat" },
          { q: "Koji je glavni grad Japana?", a: "Tokio" },
          { q: "Između kojih dvaju kontinenata se nalazi Sredozemno more?", a: "Evrope i Afrike" },
          { q: "U kojoj državi se nalaze gradovi Mekka i Medina?", a: "Saudijska Arabija" }
        ]},
        { pts: 400, pool: [
          { q: "Na kojem kontinentu se nalazi država Brazil i amazonska prašuma?", a: "Južna Amerika" },
          { q: "Kako se zove najviša planina na svijetu?", a: "Mount Everest (Himalaji)" },
          { q: "Kroz koji poznati grad prolazi moreuz Bosfor koji spaja Evropu i Aziju?", a: "Istanbul" },
          { q: "Koja država ima najviše stanovnika na svijetu (preko 1,4 milijarde)?", a: "Indija (ispred Kine)" }
        ]},
        { pts: 500, pool: [
          { q: "Koja je najmanja država na svijetu po površini?", a: "Vatikan" },
          { q: "Koja rijeka se tradicionalno smatra najdužom na svijetu (uz Amazon)?", a: "Nil" },
          { q: "Koji je glavni grad Australije (nije Sydney!)?", a: "Canberra" },
          { q: "Koji je glavni grad Kanade (nije Toronto ni Montreal!)?", a: "Ottawa" }
        ]}
      ]
    },
    {
      name: "Hrana i Kuhinja",
      questions: [
        { pts: 100, pool: [
          { q: "Od kojeg voća se prave grožđice (suho grožđe)?", a: "Od grožđa" },
          { q: "Od čega se tradicionalno pravi puter (maslac)?", a: "Od mlijeka (mliječne masti / vrhnja)" },
          { q: "Koje žuto tropsko voće je bogato kalijem i ima koru koja se lako guli?", a: "Banana" },
          { q: "Od koje biljke se pravi bijeli hljeb (pšenično brašno)?", a: "Pšenica" }
        ]},
        { pts: 200, pool: [
          { q: "U kojem italijanskom gradu je nastala poznata pizza Margherita?", a: "Napulj" },
          { q: "Od koje biljke se dobija čokolada?", a: "Kakaovac (kakao)" },
          { q: "Koje je tradicionalno bosansko slatko jelo od tankih kora, oraha i agde?", a: "Baklava" },
          { q: "Koje suho voće se tradicionalno najviše jede za iftar uz vodu tokom Ramazana?", a: "Hurme (datule)" }
        ]},
        { pts: 300, pool: [
          { q: "Koji je glavni sastojak tradicionalnog humusa?", a: "Leblebija (slanutak)" },
          { q: "Od kojeg povrća se prave pomfrit i čips?", a: "Krompir" },
          { q: "Koja zemlja je poznata po sušiju (sushi) kao nacionalnom jelu?", a: "Japan" },
          { q: "Kako se zove bosanski specijalitet – punjena jabuka s orasima u slatkom šerbetu?", a: "Tufahija" }
        ]},
        { pts: 400, pool: [
          { q: "Koje je najpoznatije tradicionalno bosansko jelo od mljevenog mesa u somunu?", a: "Ćevapi" },
          { q: "Koja vrsta pite u Bosni se pravi isključivo s mesom?", a: "Burek" },
          { q: "Koji je glavni sastojak guacamole umaka iz Meksika?", a: "Avokado" },
          { q: "Koje je poznato jelo iz Bosne od listova vinove loze ili kupusa punjenih rižom i mesom?", a: "Sarma / Japrak" }
        ]},
        { pts: 500, pool: [
          { q: "Koji začin je najskuplji na svijetu po težini, a dobija se iz cvijeta?", a: "Šafran" },
          { q: "Koji vitamin je najpoznatiji u citrusnom voću poput limuna i narandže?", a: "Vitamin C" },
          { q: "Od koje vrste sira se tradicionalno pravi italijanska pizza Napoletana?", a: "Mocarela (Mozzarella)" },
          { q: "Kako se zove tradicionalni topli napitak od prženih i fino mljevenih zrna koji se u Bosni služi iz džezve s fildžanima?", a: "Bosanska kafa (kahva)" }
        ]}
      ]
    },
    {
      name: "Igrice i Tech",
      questions: [
        { pts: 100, pool: [
          { q: "Kako se zove žuti lik iz klasične igrice koji jede tačkice u lavirintu i bježi od duhova?", a: "Pac-Man" },
          { q: "U igrici Minecraft, od kojeg materijala se prave prve daske i prvi alati?", a: "Drvo" },
          { q: "Kako se zove najpoznatija platforma za gledanje videa na internetu?", a: "YouTube" },
          { q: "Koji je najpoznatiji internetski pretraživač na svijetu?", a: "Google" }
        ]},
        { pts: 200, pool: [
          { q: "Šta znači skraćenica „WWW“ na početku web adresa?", a: "World Wide Web" },
          { q: "Koja tipka na tastaturi se koristi za brisanje slova ulijevo?", a: "Backspace" },
          { q: "U kojoj igrici igrači slažu padajuće blokove kako bi popunili vodoravne redove?", a: "Tetris" },
          { q: "Koja kompanija pravi iPhone i iPad uređaje?", a: "Apple" }
        ]},
        { pts: 300, pool: [
          { q: "Koja kompanija proizvodi PlayStation konzolu?", a: "Sony" },
          { q: "Kako se zove poznata 'Battle Royale' igrica kompanije Epic Games u kojoj se može i graditi?", a: "Fortnite" },
          { q: "Šta označava skraćenica „CPU“ u računaru?", a: "Centralni procesor (Central Processing Unit)" },
          { q: "Kako se zove tehnologija bežičnog povezivanja telefona i slušalica na kratku udaljenost (plavi zub)?", a: "Bluetooth" }
        ]},
        { pts: 400, pool: [
          { q: "Kako se zove najpoznatiji vodoinstalater u crvenoj kapi iz Nintendo igrica?", a: "Mario (Super Mario)" },
          { q: "Koji je najpoznatiji operativni sistem za mobilne telefone koji razvija Google?", a: "Android" },
          { q: "Kako se zove zelena, eksplozivna figura u igrici Minecraft koja se tiho prikrada igraču?", a: "Creeper" },
          { q: "Koja kompanija proizvodi konzolu Xbox i operativni sistem Windows?", a: "Microsoft" }
        ]},
        { pts: 500, pool: [
          { q: "Koji programski jezik je dobio ime po britanskoj humorističkoj grupi „Monty Python“?", a: "Python" },
          { q: "Od koliko bitova (0 i 1) se sastoji jedan bajt (byte) u računarstvu?", a: "8 bitova" },
          { q: "Ko je bio jedan od osnivača kompanije Apple poznat po predstavljanju prvog iPhonea 2007. godine?", a: "Steve Jobs" },
          { q: "Šta u računarskim mrežama znači skraćenica 'URL'?", a: "Adresa web stranice (Uniform Resource Locator)" }
        ]}
      ]
    },
    {
      name: "Historija Svijeta",
      questions: [
        { pts: 100, pool: [
          { q: "Kako su se zvali vladari u drevnom Egiptu?", a: "Faraoni" },
          { q: "Koji narod je sagradio čuveni Koloseum u Rimu?", a: "Rimljani (Stari Rim)" },
          { q: "Koje su ogromne životinje izumrle prije oko 66 miliona godina?", a: "Dinosaurusi" },
          { q: "Na kojem materijalu od trske su stari Egipćani pisali hijeroglife?", a: "Papirus" }
        ]},
        { pts: 200, pool: [
          { q: "Ko je 1492. godine doplovio do Amerike ploveći iz Španije?", a: "Kristofor Kolumbo" },
          { q: "Koji izum Johannesa Gutenberga je omogućio brzo štampanje knjiga u 15. vijeku?", a: "Štamparska mašina" },
          { q: "Kako se zvao čuveni drveni konj pomoću kojeg su Grci ušli u grad Troju?", a: "Trojanski konj" },
          { q: "Koji narod iz Skandinavije je bio poznat po dugim brodovima i plovidbi do Sjeverne Amerike?", a: "Vikinzi" }
        ]},
        { pts: 300, pool: [
          { q: "Kako se zvao čuveni putnički brod koji je potonuo 1912. godine nakon udara u santu leda?", a: "Titanic" },
          { q: "Koja ogromna građevina u Kini je građena stoljećima radi odbrane carstva?", a: "Kineski zid" },
          { q: "Koji drevni put je povezivao Kinu sa Sredozemljem za trgovinu svilom i začinima?", a: "Put svile" },
          { q: "Koji čuveni grad u Italiji je 79. godine zatrpala vulkanska erupcija Vezuva?", a: "Pompeji" }
        ]},
        { pts: 400, pool: [
          { q: "Koje godine je završen Drugi svjetski rat?", a: "1945. godine" },
          { q: "Koji je poznati izumitelj napravio prvi funkcionalni telefon?", a: "Alexander Graham Bell" },
          { q: "Koja dvojica braće su 1903. godine izvela prvi uspješan let avionom?", a: "Braća Wright (Orville i Wilbur)" },
          { q: "Kako se zvao drevni kameni grad uklesan u ružičaste stijene u Jordanu?", a: "Petra" }
        ]},
        { pts: 500, pool: [
          { q: "Koje godine je pao Berlinski zid, simbol podjele Evrope?", a: "1989. godine" },
          { q: "Koji osmanski sultan je 1453. godine osvojio Carigrad (Istanbul)?", a: "Sultan Mehmed II Fatih" },
          { q: "Koje godine se dogodio prvi let čovjeka na Mjesec (misija Apollo 11)?", a: "1969. godine" },
          { q: "Koji je najstariji poznati pisani zakonnik iz drevne Mezopotamije?", a: "Hamurabijev zakonik" }
        ]}
      ]
    },
    {
      name: "Nauka i Izumi",
      questions: [
        { pts: 100, pool: [
          { q: "Na koliko stepeni Celzijusa voda ključa, a na koliko se ledi?", a: "Ključa na 100 °C, ledi se na 0 °C" },
          { q: "Koja sila drži ljude na Zemlji i tjera jabuku da padne s drveta?", a: "Gravitacija" },
          { q: "Koliko čula tradicionalno ima čovjek?", a: "5 čula (vid, sluh, miris, okus, dodir)" },
          { q: "Koji instrument pokazuje strane svijeta pomoću magnetne igle?", a: "Kompas" }
        ]},
        { pts: 200, pool: [
          { q: "Koji gas ljudi udišu da bi preživjeli, a proizvode ga biljke?", a: "Kisik" },
          { q: "Koji organ u ljudskom tijelu pumpa krv kroz krvne sudove?", a: "Srce" },
          { q: "Koji metal je tečan na sobnoj temperaturi i nekada se koristio u toplomjerima?", a: "Živa" },
          { q: "Koji prirodni fenomen nastaje kada sunčeva svjetlost prođe kroz kapljice kiše na nebu?", a: "Duga" }
        ]},
        { pts: 300, pool: [
          { q: "Koliko kostiju ima ljudsko tijelo odrasle osobe?", a: "206 kostiju" },
          { q: "Koji gas biljke upijaju iz zraka tokom fotosinteze?", a: "Ugljen-dioksid (CO₂)" },
          { q: "Koji je najtvrđi prirodni mineral na Zemlji?", a: "Dijamant" },
          { q: "Koji organ u tijelu je najveći (štiti cijelo tijelo izvana)?", a: "Koža" }
        ]},
        { pts: 400, pool: [
          { q: "Koji je hemijski simbol za vodu, a koji za kuhinjsku so?", a: "Voda: H₂O, So: NaCl" },
          { q: "Kako se zove najmanja osnovna gradivna jedinica svih živih bića?", a: "Ćelija (stanica)" },
          { q: "Koji poznati naučnik je otkrio penicilin (prvi antibiotik) 1928. godine?", a: "Alexander Fleming" },
          { q: "Koji čuveni naučnik je izumio naizmjeničnu struju i elektromotor bez četkica?", a: "Nikola Tesla" }
        ]},
        { pts: 500, pool: [
          { q: "Šta je brže – svjetlost ili zvuk (i zašto prvo vidimo munju pa čujemo grom)?", a: "Svjetlost je mnogo brža od zvuka" },
          { q: "Koji je hemijski simbol za zlato u periodnom sistemu?", a: "Au" },
          { q: "Kako se zove sloj u atmosferi koji štiti Zemlju od štetnog UV zračenja Sunca?", a: "Ozonski omotač" },
          { q: "Koja je poznata naučnica dobila dvije Nobelove nagrade (za fiziku i hemiju) istražujući radioaktivnost?", a: "Marie Curie" }
        ]}
      ]
    },
    {
      name: "Mozgalice",
      questions: [
        { pts: 100, pool: [
          { q: "Šta ima zube, a ne može da grize?", a: "Češalj (ili pila)" },
          { q: "Šta je uvijek ispred tebe, a nikada ga ne možeš vidjeti?", a: "Budućnost" },
          { q: "Šta ima vrat, a nema glavu?", a: "Flaša (boca)" },
          { q: "Šta postaje sve mokrije što više suši?", a: "Peškir (ručnik)" }
        ]},
        { pts: 200, pool: [
          { q: "Što je više uzimaš, to je veća. Šta je to?", a: "Rupa" },
          { q: "Šta možeš slomiti, a da ga uopšte ne dotakneš?", a: "Obećanje" },
          { q: "Šta putuje oko cijelog svijeta, a uvijek ostaje u jednom uglu?", a: "Poštanska markica" },
          { q: "Ima jedno oko, a ne može ništa da vidi. Šta je to?", a: "Igla" }
        ]},
        { pts: 300, pool: [
          { q: "Ima gradove, ali nema kuća; ima šume, ali nema drveća; ima vodu, ali nema riba. Šta je to?", a: "Karta (mapa)" },
          { q: "Ako imaš jednu šibicu i uđeš u mračnu sobu gdje su svijeća, lampa i peć na drva, šta ćeš prvo zapaliti?", a: "Šibicu" },
          { q: "Šta se poveća kad ga okreneš naopako?", a: "Broj 6 (postane 9)" },
          { q: "Šta pripada tebi, a drugi ljudi to koriste mnogo češće nego ti?", a: "Tvoje ime" }
        ]},
        { pts: 400, pool: [
          { q: "Utrkuješ se i prestigneš osobu na 2. mjestu. Na kojem si ti sada mjestu?", a: "Na 2. mjestu" },
          { q: "Koliko jabuka možeš pojesti na prazan stomak?", a: "Samo jednu (poslije prve stomak više nije prazan)" },
          { q: "Otac i sin su u autu. Otac ima 36 godina, a sin 9. Koliko je otac bio stariji od sina prije 5 godina?", a: "27 godina (razlika se ne mijenja)" },
          { q: "Šta ide gore i dolje, ali se nikada ne pomiče s mjesta?", a: "Stepenice (ili temperatura)" }
        ]},
        { pts: 500, pool: [
          { q: "Otac ima 40 godina, a sin 10. Za koliko godina će otac biti tačno duplo stariji od sina?", a: "Za 20 godina (otac 60, sin 30)" },
          { q: "Šta je teže: kilogram željeza ili kilogram perja?", a: "Isto su teški (oba imaju 1 kg)" },
          { q: "Ima 4 noge ujutro, 2 noge u podne, a 3 noge navečer. Šta je to?", a: "Čovjek (beba puzi, odrastao hoda, starac koristi štap)" },
          { q: "Ako 5 mašina napravi 5 dijelova za 5 minuta, koliko vremena treba da 100 mašina napravi 100 dijelova?", a: "5 minuta" }
        ]}
      ]
    },
    {
      name: "Filmovi i Crtići",
      questions: [
        { pts: 100, pool: [
          { q: "Kako se zove žuta spužva koja živi u ananasu na dnu mora?", a: "Spužva Bob (SpongeBob)" },
          { q: "Koje boje je poznati trkaći automobil Munja McQueen iz crtanog filma 'Auti'?", a: "Crvene boje" },
          { q: "Kako se zove najpoznatiji miš iz Disneyjevih crtanih filmova?", a: "Mickey Mouse" },
          { q: "Kako se zovu dva majstora koja u crtanom filmu stalno popravljaju stvari na smiješan način (A je to!)?", a: "Pat i Mat" }
        ]},
        { pts: 200, pool: [
          { q: "U crtanom filmu „Kralj lavova“, kako se zove mali lavić koji je glavni lik?", a: "Simba" },
          { q: "Kako se zove snjegović iz crtanog filma 'Snježno kraljevstvo' (Frozen) koji voli tople zagrljaje?", a: "Olaf" },
          { q: "Kako se zovu mačka i miš koji se stalno jure po kući u poznatom crtanom filmu?", a: "Tom i Jerry" },
          { q: "Koje boje su koža i kape simpatičnih malih bića Štrumpfova?", a: "Plava koža i bijele kape (Papa Štrumpf ima crvenu)" }
        ]},
        { pts: 300, pool: [
          { q: "Kako se zove zeleni ogar iz poznatog crtanog filma koji živi u močvari s Magarcem?", a: "Shrek" },
          { q: "Koji je najpoznatiji plavi brzi jež iz crtanih filmova i igrica?", a: "Sonic" },
          { q: "U crtanom filmu 'Aladdin', koliko želja može ispuniti Duh iz čarobne lampe?", a: "3 želje" },
          { q: "Kako se zove stariji gospodin koji je u crtanom filmu 'Nebesa' (Up) zavezao hiljade balona za svoju kuću?", a: "Carl Fredricksen" }
        ]},
        { pts: 400, pool: [
          { q: "Koji Pixarov crtani film govori o igračkama (Woody i Buzz) koje ožive kada ljudi nisu u sobi?", a: "Priča o igračkama (Toy Story)" },
          { q: "Kako se zove panda koja uči kung fu i postaje Zmajev ratnik?", a: "Po (Kung Fu Panda)" },
          { q: "U filmu 'Sam u kući', kako se zove dječak koji brani kuću od provalnika?", a: "Kevin McCallister" },
          { q: "Kako se zove simpatični mali robot koji čisti napuštenu Zemlju u istoimenom Pixarovom filmu?", a: "WALL-E" }
        ]},
        { pts: 500, pool: [
          { q: "Kako se zove čarobnjak s ožiljkom u obliku munje na čelu i naočalama?", a: "Harry Potter" },
          { q: "Kako se zove mala ribica klovn koju otac Marlin traži preko cijelog okeana?", a: "Nemo (Potraga za Nemom)" },
          { q: "Koji studio je napravio crtane filmove poput 'Kralja lavova', 'Aladdina' i 'Moane'?", a: "Disney" },
          { q: "Koji poznati bosanskohercegovački film je osvojio Oscara 2002. godine za najbolji strani film?", a: "Ničija zemlja (Danis Tanović)" }
        ]}
      ]
    },
    {
      name: "Automobili",
      questions: [
        { pts: 100, pool: [
          { q: "Koja poznata italijanska marka sportskih automobila ima crnog konja na žutom znaku?", a: "Ferrari" },
          { q: "Koliko točkova ima standardni putnički automobil (ne računajući rezervni)?", a: "4 točka" },
          { q: "Koje boje je na semaforu znak da vozila moraju stati?", a: "Crvena" },
          { q: "Koji dio automobila osvjetljava put ispred vozila noću?", a: "Farovi (prednja svjetla)" }
        ]},
        { pts: 200, pool: [
          { q: "Iz koje države dolaze marke automobila Volkswagen, BMW i Mercedes-Benz?", a: "Njemačka" },
          { q: "Kako se zove najpoznatija američka kompanija za električne automobile koju vodi Elon Musk?", a: "Tesla" },
          { q: "Koji dio automobila služi da se zaustavi kada pritisnemo papučicu?", a: "Kočnice" },
          { q: "Koja poznata marka automobila ima trokraku zvijezdu u krugu kao svoj logo?", a: "Mercedes-Benz" }
        ]},
        { pts: 300, pool: [
          { q: "Kako se zove najpoznatije svjetsko takmičenje u trkama bolida?", a: "Formula 1 (F1)" },
          { q: "Koja japanska marka automobila proizvodi modele Corolla i Land Cruiser?", a: "Toyota" },
          { q: "Koji znak ima četiri spojena kruga na prednjoj maski automobila?", a: "Audi" },
          { q: "Šta na automobilu znači kratica '4x4' ili 'AWD'?", a: "Pogon na sva četiri točka" }
        ]},
        { pts: 400, pool: [
          { q: "Šta mjeri brzinomjer, a šta obrtomjer na kontrolnoj tabli automobila?", a: "Brzinomjer mjeri brzinu (km/h), a obrtomjer obrtaje motora" },
          { q: "Koji je najbrži voz na svijetu koji lebdi iznad šina pomoću magneta?", a: "Maglev voz" },
          { q: "Iz koje države potiče automobilska marka Škoda?", a: "Češka" },
          { q: "Koji je bio kultni model automobila koji se nekada proizvodio u fabrici TAS u Sarajevu (Vogošći)?", a: "Volkswagen Golf (Golf 1 / Golf 2)" }
        ]},
        { pts: 500, pool: [
          { q: "Kako se zove čuveni italijanski proizvođač superautomobila čiji je znak zlatni bik?", a: "Lamborghini" },
          { q: "Koje godine je Henry Ford pokrenuo proizvodnju legendarnog Modela T?", a: "1908. godine" },
          { q: "Kako se zove najpoznatija trka izdržljivosti koja traje 24 sata u Francuskoj?", a: "24 sata Le Mansa" },
          { q: "Koji je legendarni njemački vozač Formule 1 osvojio 7 titula svjetskog prvaka (od kojih 5 s Ferrarijem)?", a: "Michael Schumacher" }
        ]}
      ]
    },
    {
      name: "Superjunaci",
      questions: [
        { pts: 100, pool: [
          { q: "Koji superjunak nosi crveno-plavo odijelo s velikim slovom 'S' na prsima i može letjeti?", a: "Superman" },
          { q: "Kako se zove zeleni superjunak koji postaje ogroman i snažan kada se naljuti?", a: "Hulk" },
          { q: "Koji superjunak ima kostim šišmiša i vozi Batmobil?", a: "Batman" },
          { q: "Koji superjunak puca paukovu mrežu iz zglobova i penje se po zgradama?", a: "Spider-Man" }
        ]},
        { pts: 200, pool: [
          { q: "Kako se zove pravo ime Spider-Mana prije nego što stavi masku?", a: "Peter Parker" },
          { q: "Koji superjunak nosi štit s bijelom zvijezdom u bojama američke zastave?", a: "Captain America" },
          { q: "Kako se zove bog groma iz Marvelovih filmova koji koristi čekić Mjölnir?", a: "Thor" },
          { q: "Kako se zove izmišljeni grad koji štiti Batman?", a: "Gotham City" }
        ]},
        { pts: 300, pool: [
          { q: "Ko je milijarder i genijalni izumitelj koji je napravio leteće odijelo Iron Mana?", a: "Tony Stark" },
          { q: "Kako se zove glavni zlikovac s ljubičastom kožom koji je tražio svih 6 Kamenova beskonačnosti?", a: "Thanos" },
          { q: "Koji superjunak je najbrži čovjek na svijetu u DC stripovima i filmovima?", a: "The Flash" },
          { q: "Kako se zove pravo ime Batmana?", a: "Bruce Wayne" }
        ]},
        { pts: 400, pool: [
          { q: "Kako se zove izmišljena afrička država iz koje dolazi Black Panther?", a: "Wakanda" },
          { q: "Koji je najpoznatiji neprijatelj Batmana sa zelenom kosom i bijelim licem?", a: "Joker" },
          { q: "Kako se zove planeta s koje potiče Superman?", a: "Krypton" },
          { q: "Kako se zove superheroj kralj podvodnog kraljevstva Atlantide?", a: "Aquaman" }
        ]},
        { pts: 500, pool: [
          { q: "Kako se zove metal od kojeg su napravljene kandže Wolverinea?", a: "Adamantijum (Adamantium)" },
          { q: "Koji je legendarni autor stripova koji je stvorio Spider-Mana, Iron Mana i X-Mena?", a: "Stan Lee" },
          { q: "Kako se zove metal od kojeg je napravljen štit Captain Americe?", a: "Vibranijum (Vibranium)" },
          { q: "Kako se zove kamen ili ruda zelene boje koja je jedina slabost Supermana?", a: "Kriptonit" }
        ]}
      ]
    },
    {
      name: "Muzika i Ilahije",
      questions: [
        { pts: 100, pool: [
          { q: "Koliko žica obično ima standardna akustična gitara?", a: "6 žica" },
          { q: "Koji veliki instrument ima crne i bijele tipke koje se sviraju prstima?", a: "Klavir" },
          { q: "Koji instrument se svira udaranjem palicama i drži ritam u bendu?", a: "Bubnjevi" },
          { q: "Koji je naziv za pobožnu islamsku pjesmu kojom se slavi Allah, dž.š.?", a: "Ilahija" }
        ]},
        { pts: 200, pool: [
          { q: "Kako se zove tradicionalna bosanska gradska ljubavna pjesma?", a: "Sevdalinka" },
          { q: "Koji gudački instrument se drži ispod brade i svira gudalom?", a: "Violina" },
          { q: "Koliko ima osnovnih muzičkih nota (do, re, mi, fa, sol, la, si)?", a: "7 nota" },
          { q: "Kako se zove pjesma u islamskoj tradiciji koja govori o Poslaniku, a.s., ili učenjacima?", a: "Kasida" }
        ]},
        { pts: 300, pool: [
          { q: "Koji je tradicionalni bosanski žičani instrument koji se često svira uz sevdalinku?", a: "Saz" },
          { q: "Koji tradicionalni udaraljkaški instrument (obruč s kožom i zvončićima) se često koristi uz ilahije?", a: "Def" },
          { q: "Kako se zove osoba koja stoji ispred hora ili orkestra i daje ritam?", a: "Dirigent" },
          { q: "Koji poznati izvođač sevdalinki iz BiH se često nazivao 'princom sevdaha'?", a: "Safet Isović (ili Himzo Polovina)" }
        ]},
        { pts: 400, pool: [
          { q: "Koji poznati njemački kompozitor je napisao 9. simfoniju iako je bio gotovo potpuno gluh?", a: "Ludwig van Beethoven" },
          { q: "Kako se zove poznati instrument s mijehom i tipkama koji je veoma popularan na Balkanu?", a: "Harmonika" },
          { q: "Koji je najdublji (najniži) muški pjevački glas?", a: "Bas" },
          { q: "Kako se zove čuveni sarajevski hor duhovne muzike nazvan po Poslanikovom amidži, koji izvodi poznate ilahije i kaside?", a: "Hor Hazreti Hamza" }
        ]},
        { pts: 500, pool: [
          { q: "Koji čuveni austrijski kompozitor iz 18. vijeka je počeo komponovati s 5 godina?", a: "Wolfgang Amadeus Mozart" },
          { q: "Šta u muzici znači riječ 'tempo'?", a: "Brzina izvođenja muzike" },
          { q: "Koji je najveći gudački instrument u simfonijskom orkestru?", a: "Kontrabas" },
          { q: "Kako se zove tradicionalni drveni duhački instrument od trske karakterističan za sufijsku muziku?", a: "Nej" }
        ]}
      ]
    },
    {
      name: "Rekordi i Zanimljivosti",
      questions: [
        { pts: 100, pool: [
          { q: "Kako se zove najviša zgrada na svijetu (828 m) koja se nalazi u Dubaiju?", a: "Burj Khalifa" },
          { q: "Koja je jedina hrana koja se praktično nikada ne kvari ako se čuva dobro zatvorena?", a: "Med" },
          { q: "Koliko boja ima duga na nebu?", a: "7 boja" },
          { q: "Koji je najrasprostranjeniji sport na svijetu po broju gledalaca i igrača?", a: "Fudbal (nogomet)" }
        ]},
        { pts: 200, pool: [
          { q: "Kako se zove najveći koraljni greben na svijetu, smješten uz obalu Australije?", a: "Veliki koraljni greben" },
          { q: "Koja dva dijela ljudskog lica nastavljaju mijenjati oblik i rasti čitavog života?", a: "Nos i uši" },
          { q: "Kako se zove najviša poznata planina u Sunčevom sistemu, visoka skoro tri puta više od Mount Everesta?", a: "Olympus Mons (na Marsu)" },
          { q: "Koja vrsta drveta drži rekord kao najviše drvo na svijetu (primjerak Hiperion visok oko 116 metara)?", a: "Sekvoja (obalna sekvoja u Kaliforniji)" }
        ]},
        { pts: 300, pool: [
          { q: "U kojoj državi se govori najviše različitih jezika na svijetu (preko 800)?", a: "Papua Nova Gvineja" },
          { q: "Koja je najdublja tačka u svim svjetskim okeanima?", a: "Marijanska brazda (oko 11 km dubine)" },
          { q: "Koliko je dugačak najduži željeznički tunel na svijetu (Gotthard u Švicarskoj)?", a: "57 kilometara" },
          { q: "Koja je najveća pustinja na svijetu (ako uključimo i polarne pustinje)?", a: "Antarktik (a od toplih Sahara)" }
        ]},
        { pts: 400, pool: [
          { q: "Koja životinja može preživjeti najduže bez vode – čak i duže od kamile?", a: "Klokanski pacov" },
          { q: "Koji kontinent ima najviše država na svijetu?", a: "Afrika (54 države)" },
          { q: "Koji je najbrži morski sisar ili riba (jedna riba dostiže preko 100 km/h)?", a: "Riba jedrilica (Sailfish)" },
          { q: "U kojoj državi ima najviše piramida na svijetu (više nego u Egiptu!)?", a: "Sudan" }
        ]},
        { pts: 500, pool: [
          { q: "Koliko otprilike otkucaja srce odraslog čovjeka napravi u jednom danu?", a: "Oko 100.000 otkucaja" },
          { q: "Koja je jedina država na svijetu koja ima zastavu koja nije pravougaona ni kvadratna?", a: "Nepal" },
          { q: "Koliko je visok najviši vodopad na svijetu – Angelov vodopad u Venecueli?", a: "979 metara" },
          { q: "Koji je najduži planinski lanac na kopnu (proteže se duž cijele Južne Amerike)?", a: "Ande (oko 7.000 km)" }
        ]}
      ]
    }
  ];

  window.BACKUP_QUESTIONS = [
    { q: "Koji je glavni grad Velike Britanije (Ujedinjenog Kraljevstva)?", a: "London" },
    { q: "Kako se zove sjajni plemeniti metal koji u periodnom sistemu ima simbol Ag?", a: "Srebro" },
    { q: "Koliko kontinenata postoji na Zemlji?", a: "7 (Sedam)" },
    { q: "Koji je glavni grad Njemačke?", a: "Berlin" },
    { q: "Koja je najduža rijeka u Evropi (protiče kroz Rusiju)?", a: "Volga" },
    { q: "Koliko minuta ima jedan sat?", a: "60 minuta" },
    { q: "Koja životinja se naziva „kraljem džungle“?", a: "Lav" },
    { q: "Koji je prvi mjesec islamskog (hidžretskog) kalendara?", a: "Muharrem" },
    { q: "Koji mjesec u godini ima najmanje dana?", a: "Februar (28 ili 29 dana)" },
    { q: "Koji bosanskohercegovački pisac je napisao romane 'Derviš i smrt' i 'Tvrđava'?", a: "Meša Selimović" },
    { q: "Koji je najpoznatiji bosanskohercegovački pjesnik, autor zbirke 'Kameni spavač'?", a: "Mak Dizdar" },
    { q: "Koliko stranica ima geometrijski oblik šestougao (heksagon)?", a: "6 stranica" }
  ];
})();