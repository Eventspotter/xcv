/**
 * Heart of Languages Animation Engine
 * Inspired by @buildmeri: "I love you" in 75+ languages
 * 
 * Features:
 * 1. 22 Official Indian Languages first, followed by Regional Indian & Global languages.
 * 2. 100% Unique languages - zero duplicate entries (170 languages total).
 * 3. Exact classic heart geometry: two plump top lobes, deep central notch cleft, smooth taper to apex tip.
 * 4. Words themselves form the gorgeous heart silhouette - NO red boundary line or stroke.
 * 5. Enlarged, bold, and clearly readable text scaled perfectly to fit the page symmetrically.
 * 6. Zero text overlap via strict 2D collision protection.
 * 7. Organic cardiac heartbeat pulse in sync with ambient radial aura.
 */

// 22 Official Indian Languages (Eighth Schedule of Constitution of India)
const INDIAN_OFFICIAL = [
  { lang: "Hindi", text: "मैं तुमसे प्यार करता हूँ", label: "Hindi (हिंदी)", cat: "Indian Official" },
  { lang: "Bengali", text: "আমি তোমায় ভালোবাসি", label: "Bengali (বাংলা)", cat: "Indian Official" },
  { lang: "Telugu", text: "నేను నిన్ను ప్రేమిస్తున్నాను", label: "Telugu (తెలుగు)", cat: "Indian Official" },
  { lang: "Marathi", text: "माझे तुझ्यावर प्रेम आहे", label: "Marathi (मराठी)", cat: "Indian Official" },
  { lang: "Tamil", text: "நான் உன்னை காதலிக்கிறேன்", label: "Tamil (தமிழ்)", cat: "Indian Official" },
  { lang: "Urdu", text: "میں آپ سے محبت کرتا ہوں", label: "Urdu (اردو)", cat: "Indian Official" },
  { lang: "Gujarati", text: "હું તને પ્રેમ કરું છું", label: "Gujarati (ગુજરાતી)", cat: "Indian Official" },
  { lang: "Kannada", text: "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ", label: "Kannada (ಕನ್ನಡ)", cat: "Indian Official" },
  { lang: "Malayalam", text: "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", label: "Malayalam (മലയാളം)", cat: "Indian Official" },
  { lang: "Odia", text: "ମୁଁ ତୁମକୁ ଭଲ ପାଏ", label: "Odia (ଓଡ଼ିଆ)", cat: "Indian Official" },
  { lang: "Punjabi", text: "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ", label: "Punjabi (ਪੰਜਾਬੀ)", cat: "Indian Official" },
  { lang: "Assamese", text: "মই তোমাক ভাল পাওঁ", label: "Assamese (অসমীয়া)", cat: "Indian Official" },
  { lang: "Maithili", text: "हम अहाँ सँ प्रेम करैत छी", label: "Maithili (मैथिली)", cat: "Indian Official" },
  { lang: "Santali", text: "ᱤᱧ ᱟᱢᱤᱧ ᱫᱩᱞᱟᱹᱲᱮᱫ ᱢᱮᱭᱟ", label: "Santali (ᱥᱟᱱᱛᱟᱲᱤ)", cat: "Indian Official" },
  { lang: "Kashmiri", text: "مےٚ چھُ چےٚ سٕتۍ محبت", label: "Kashmiri (کٲشُر)", cat: "Indian Official" },
  { lang: "Nepali", text: "म तिमीलाई माया गर्छु", label: "Nepali (नेपाली)", cat: "Indian Official" },
  { lang: "Konkani", text: "हांव तुजो मोग करता", label: "Konkani (कोंकणी)", cat: "Indian Official" },
  { lang: "Sindhi", text: "مان توکي پيار ڪريان ٿو", label: "Sindhi (سنڌي)", cat: "Indian Official" },
  { lang: "Dogri", text: "मिगी तूहंदे कन्नै प्यार ऐ", label: "Dogri (डोगरी)", cat: "Indian Official" },
  { lang: "Manipuri", text: "ꯑꯩꯅꯥ ꯅꯪꯕꯨ ꯅꯨꯡꯁꯤ", label: "Manipuri (মৈতৈ)", cat: "Indian Official" },
  { lang: "Bodo", text: "आं नोंखौ मोजां मोनो", label: "Bodo (बर')", cat: "Indian Official" },
  { lang: "Sanskrit", text: "अहं त्वयि स्निह्यामि", label: "Sanskrit (संस्कृतम्)", cat: "Indian Official" }
];

// 20 Additional Indian Regional & Classical Languages
const INDIAN_REGIONAL = [
  { lang: "Bhojpuri", text: "हम तोहसे प्यार करेली", label: "Bhojpuri (भोजपुरी)", cat: "Indian Regional" },
  { lang: "Rajasthani", text: "म्हैं तनै प्यार करूं", label: "Rajasthani (राजस्थानी)", cat: "Indian Regional" },
  { lang: "Haryanvi", text: "मैं तेरे ते प्यार करूँ", label: "Haryanvi (हरियाणवी)", cat: "Indian Regional" },
  { lang: "Chhattisgarhi", text: "मँय तोर से मया करथंव", label: "Chhattisgarhi (छत्तीसगढ़ी)", cat: "Indian Regional" },
  { lang: "Magahi", text: "हम तोरा से प्यार करै ही", label: "Magahi (मगही)", cat: "Indian Regional" },
  { lang: "Awadhi", text: "हम तोहसे प्रेम करत हन", label: "Awadhi (अवधी)", cat: "Indian Regional" },
  { lang: "Tulu", text: "యాన్ ఈరేన్ ప్రీతి మల్పువే", label: "Tulu (ತುಳು)", cat: "Indian Regional" },
  { lang: "Kodava", text: "ನಾನ್ ನಿನ್ನ ಪ್ರೀತಿಸ್ತಿನೆ", label: "Kodava (ಕೊಡವ)", cat: "Indian Regional" },
  { lang: "Garhwali", text: "मैं तुमु तैं प्यार करदू", label: "Garhwali (गढ़वाली)", cat: "Indian Regional" },
  { lang: "Kumaoni", text: "मैं तुमू लै प्यार करूं", label: "Kumaoni (कुमाऊँनी)", cat: "Indian Regional" },
  { lang: "Ladakhi", text: "ང་ཁྱེད་རང་ལ་དགའ་པོ་ཡོད།", label: "Ladakhi (ལ་དྭགས་སྐད)", cat: "Indian Regional" },
  { lang: "Mizo", text: "Ka hmangaih che", label: "Mizo (Mizo ṭawng)", cat: "Indian Regional" },
  { lang: "Khasi", text: "Nga ieid ia phi", label: "Khasi (Ka Ktien Khasi)", cat: "Indian Regional" },
  { lang: "Garo", text: "Anga nang·ko mikchua", label: "Garo (A·chik)", cat: "Indian Regional" },
  { lang: "Nagamese", text: "Moi apuni ke morom kore", label: "Nagamese", cat: "Indian Regional" },
  { lang: "Kokborok", text: "Ang nwngno hamjakgo", label: "Kokborok (ত্রিপুরী)", cat: "Indian Regional" },
  { lang: "Gondi", text: "नन्ना नीकुन मया कींतोन", label: "Gondi (गोण्डी)", cat: "Indian Regional" },
  { lang: "Kurukh", text: "एंन नींग्है सनेह नंदन", label: "Kurukh (कुड़ुख़)", cat: "Indian Regional" },
  { lang: "Mundari", text: "अंइञ आमके दुलारमेयाञ", label: "Mundari (मुण्डारी)", cat: "Indian Regional" },
  { lang: "Ho", text: "आइं आमके दुलारमेया", label: "Ho (हो भाषा)", cat: "Indian Regional" }
];

// 128 Global / World Languages (Europe, Asia, Americas, Africa, Pacific)
const GLOBAL_LANGUAGES = [
  // European
  { lang: "French", text: "Je t'aime", label: "French", cat: "Global" },
  { lang: "Spanish", text: "Te amo", label: "Spanish", cat: "Global" },
  { lang: "Italian", text: "Ti amo", label: "Italian", cat: "Global" },
  { lang: "German", text: "Ich liebe dich", label: "German", cat: "Global" },
  { lang: "Portuguese", text: "Eu te amo", label: "Portuguese", cat: "Global" },
  { lang: "Russian", text: "Я тебя люблю", label: "Russian", cat: "Global" },
  { lang: "Ukrainian", text: "Я тебе кохаю", label: "Ukrainian", cat: "Global" },
  { lang: "Polish", text: "Kocham cię", label: "Polish", cat: "Global" },
  { lang: "Dutch", text: "Ik hou van jou", label: "Dutch", cat: "Global" },
  { lang: "Greek", text: "Σ' αγαπώ", label: "Greek", cat: "Global" },
  { lang: "Swedish", text: "Jag älskar dig", label: "Swedish", cat: "Global" },
  { lang: "Norwegian", text: "Jeg elsker deg", label: "Norwegian", cat: "Global" },
  { lang: "Danish", text: "Jeg elsker deg", label: "Danish", cat: "Global" },
  { lang: "Finnish", text: "Minä rakastan sinua", label: "Finnish", cat: "Global" },
  { lang: "Czech", text: "Miluji tě", label: "Czech", cat: "Global" },
  { lang: "Romanian", text: "Te iubesc", label: "Romanian", cat: "Global" },
  { lang: "Hungarian", text: "Szeretlek", label: "Hungarian", cat: "Global" },
  { lang: "Turkish", text: "Seni seviyorum", label: "Turkish", cat: "Global" },
  { lang: "Bulgarian", text: "Обичам те", label: "Bulgarian", cat: "Global" },
  { lang: "Croatian", text: "Volim te", label: "Croatian", cat: "Global" },
  { lang: "Serbian", text: "Волим те", label: "Serbian", cat: "Global" },
  { lang: "Slovak", text: "Ľúbim ťa", label: "Slovak", cat: "Global" },
  { lang: "Slovenian", text: "Ljubim te", label: "Slovenian", cat: "Global" },
  { lang: "Lithuanian", text: "Aš tave myliu", label: "Lithuanian", cat: "Global" },
  { lang: "Latvian", text: "Es tevi mīlu", label: "Latvian", cat: "Global" },
  { lang: "Estonian", text: "Ma armastan sind", label: "Estonian", cat: "Global" },
  { lang: "Irish", text: "Tá grá agam duit", label: "Irish", cat: "Global" },
  { lang: "Scottish Gaelic", text: "Tha gaol agam ort", label: "Scottish Gaelic", cat: "Global" },
  { lang: "Welsh", text: "Rwy'n dy garu di", label: "Welsh", cat: "Global" },
  { lang: "Icelandic", text: "Ég elska þig", label: "Icelandic", cat: "Global" },
  { lang: "Faroese", text: "Eg elski teg", label: "Faroese", cat: "Global" },
  { lang: "Albanian", text: "Të dua", label: "Albanian", cat: "Global" },
  { lang: "Macedonian", text: "Те сакам", label: "Macedonian", cat: "Global" },
  { lang: "Belarusian", text: "Я цябе кахаю", label: "Belarusian", cat: "Global" },
  { lang: "Maltese", text: "Inħobbok", label: "Maltese", cat: "Global" },
  { lang: "Basque", text: "Maite zaitut", label: "Basque", cat: "Global" },
  { lang: "Catalan", text: "T'estimo", label: "Catalan", cat: "Global" },
  { lang: "Galician", text: "Ámote", label: "Galician", cat: "Global" },
  { lang: "Luxembourgish", text: "Ech hunn dech gär", label: "Luxembourgish", cat: "Global" },
  { lang: "Corsican", text: "Ti tengu caru", label: "Corsican", cat: "Global" },
  { lang: "Breton", text: "Me az kar", label: "Breton", cat: "Global" },
  { lang: "Occitan", text: "T'aimi", label: "Occitan", cat: "Global" },
  { lang: "Romansh", text: "Jau ta am", label: "Romansh", cat: "Global" },
  { lang: "Latin", text: "Te amo", label: "Latin", cat: "Global" },
  { lang: "Esperanto", text: "Mi amas vin", label: "Esperanto", cat: "Global" },

  // Asian & Middle Eastern
  { lang: "Japanese", text: "愛してる", label: "Japanese", cat: "Global" },
  { lang: "Korean", text: "사랑해", label: "Korean", cat: "Global" },
  { lang: "Mandarin", text: "我爱你", label: "Mandarin", cat: "Global" },
  { lang: "Cantonese", text: "我愛你", label: "Cantonese", cat: "Global" },
  { lang: "Taiwanese Hokkien", text: "哇愛哩", label: "Taiwanese", cat: "Global" },
  { lang: "Vietnamese", text: "Anh yêu em", label: "Vietnamese", cat: "Global" },
  { lang: "Thai", text: "ฉันรักเธอ", label: "Thai", cat: "Global" },
  { lang: "Indonesian", text: "Aku cinta kamu", label: "Indonesian", cat: "Global" },
  { lang: "Malay", text: "Saya cintakan mu", label: "Malay", cat: "Global" },
  { lang: "Tagalog", text: "Mahal kita", label: "Tagalog", cat: "Global" },
  { lang: "Cebuano", text: "Gihigugma tika", label: "Cebuano", cat: "Global" },
  { lang: "Ilocano", text: "Ay-ayaten ka", label: "Ilocano", cat: "Global" },
  { lang: "Burmese", text: "ချစ်တယ်", label: "Burmese", cat: "Global" },
  { lang: "Khmer", text: "បងស្រលាញ់អូន", label: "Khmer", cat: "Global" },
  { lang: "Lao", text: "ຂ້ອຍຮັກເຈົ້າ", label: "Lao", cat: "Global" },
  { lang: "Mongolian", text: "Би чамд хайртай", label: "Mongolian", cat: "Global" },
  { lang: "Kazakh", text: "Мен сені жақсы көремін", label: "Kazakh", cat: "Global" },
  { lang: "Uzbek", text: "Men seni sevaman", label: "Uzbek", cat: "Global" },
  { lang: "Kyrgyz", text: "Мен сени сүйөм", label: "Kyrgyz", cat: "Global" },
  { lang: "Turkmen", text: "Men seni söýýärin", label: "Turkmen", cat: "Global" },
  { lang: "Tajik", text: "Ман туро дӯст медорам", label: "Tajik", cat: "Global" },
  { lang: "Pashto", text: "زه تا سره مینه لرم", label: "Pashto", cat: "Global" },
  { lang: "Persian", text: "عاشقتم", label: "Persian", cat: "Global" },
  { lang: "Kurdish Kurmanji", text: "Ez te hez dikim", label: "Kurdish (Kurmanji)", cat: "Global" },
  { lang: "Kurdish Sorani", text: "خۆشم دەوێیت", label: "Kurdish (Sorani)", cat: "Global" },
  { lang: "Azerbaijani", text: "Mən səni sevirəm", label: "Azerbaijani", cat: "Global" },
  { lang: "Georgian", text: "მიყვარხარ", label: "Georgian", cat: "Global" },
  { lang: "Armenian", text: "Ես քեզ սիրում եմ", label: "Armenian", cat: "Global" },
  { lang: "Sinhala", text: "මම ඔයාට ආදරෙයි", label: "Sinhala", cat: "Global" },
  { lang: "Dhivehi", text: "އަހަރެން ކަލާޔާ ލޯބިވޭ", label: "Dhivehi", cat: "Global" },
  { lang: "Hebrew", text: "אני אוהב אותך", label: "Hebrew", cat: "Global" },
  { lang: "Arabic", text: "أحبك", label: "Arabic (Standard)", cat: "Global" },
  { lang: "Egyptian Arabic", text: "بحبك", label: "Egyptian Arabic", cat: "Global" },
  { lang: "Levantine Arabic", text: "بحبك كتير", label: "Levantine Arabic", cat: "Global" },
  { lang: "Moroccan Arabic", text: "كنبغيك", label: "Moroccan Arabic", cat: "Global" },
  { lang: "Aramaic", text: "ܒܪܚܡܢܐ ܠܟ", label: "Aramaic", cat: "Global" },
  { lang: "Yiddish", text: "איך האָב דיך ליב", label: "Yiddish", cat: "Global" },
  { lang: "Tibetan", text: "ང་ཁྱེད་རང་ལ་དགའ་པོ་ཡོད།", label: "Tibetan", cat: "Global" },
  { lang: "Javanese", text: "Aku tresna sampeyan", label: "Javanese", cat: "Global" },
  { lang: "Sundanese", text: "Abdi bogoh ka anjeun", label: "Sundanese", cat: "Global" },

  // African
  { lang: "Swahili", text: "Nakupenda", label: "Swahili", cat: "Global" },
  { lang: "Amharic", text: "እወድሻለሁ", label: "Amharic", cat: "Global" },
  { lang: "Somali", text: "Waan ku jeclahay", label: "Somali", cat: "Global" },
  { lang: "Yoruba", text: "Mo nifẹẹ rẹ", label: "Yoruba", cat: "Global" },
  { lang: "Igbo", text: "Hụrụ m gị n'anya", label: "Igbo", cat: "Global" },
  { lang: "Hausa", text: "Ina son ku", label: "Hausa", cat: "Global" },
  { lang: "Zulu", text: "Ngiyakuthanda", label: "Zulu", cat: "Global" },
  { lang: "Xhosa", text: "Ndiyakuthanda", label: "Xhosa", cat: "Global" },
  { lang: "Afrikaans", text: "Ek het jou lief", label: "Afrikaans", cat: "Global" },
  { lang: "Malagasy", text: "Tiako ianao", label: "Malagasy", cat: "Global" },
  { lang: "Shona", text: "Ndinokuda", label: "Shona", cat: "Global" },
  { lang: "Chichewa", text: "Ndimakukonda", label: "Chichewa", cat: "Global" },
  { lang: "Sesotho", text: "Ke a o rata", label: "Sesotho", cat: "Global" },
  { lang: "Tswana", text: "Ke a go rata", label: "Tswana", cat: "Global" },
  { lang: "Tigrinya", text: "የፍቅረካ'የ", label: "Tigrinya", cat: "Global" },
  { lang: "Oromo", text: "Sin jaalladha", label: "Oromo", cat: "Global" },
  { lang: "Luganda", text: "Nkwagala nnyo", label: "Luganda", cat: "Global" },
  { lang: "Kinyarwanda", text: "Ndagukunda", label: "Kinyarwanda", cat: "Global" },
  { lang: "Lingala", text: "Nalingi yo", label: "Lingala", cat: "Global" },
  { lang: "Wolof", text: "Dama la bëgg", label: "Wolof", cat: "Global" },
  { lang: "Fulani", text: "Mi yidi ma", label: "Fulani", cat: "Global" },
  { lang: "Bambara", text: "M'bi fe", label: "Bambara", cat: "Global" },
  { lang: "Ewe", text: "Melɔ̃ wo", label: "Ewe", cat: "Global" },
  { lang: "Tsonga", text: "Ndzi rhandza wena", label: "Tsonga", cat: "Global" },
  { lang: "Venda", text: "Ndi a ni funa", label: "Venda", cat: "Global" },

  // Austronesian, Pacific & Indigenous
  { lang: "Hawaiian", text: "Aloha wau iā ʻoe", label: "Hawaiian", cat: "Global" },
  { lang: "Maori", text: "Aroha ahau ki a koe", label: "Maori", cat: "Global" },
  { lang: "Samoan", text: "Ou te alofa ia te oe", label: "Samoan", cat: "Global" },
  { lang: "Tongan", text: "'Ofa 'atu", label: "Tongan", cat: "Global" },
  { lang: "Fijian", text: "Au domoni iko", label: "Fijian", cat: "Global" },
  { lang: "Tahitian", text: "Ua here vau ia oe", label: "Tahitian", cat: "Global" },
  { lang: "Chamorro", text: "Hu guaiya hao", label: "Chamorro", cat: "Global" },
  { lang: "Quechua", text: "Munakuykim", label: "Quechua", cat: "Global" },
  { lang: "Guarani", text: "Rohayhu", label: "Guarani", cat: "Global" },
  { lang: "Nahuatl", text: "Nimitznequi", label: "Nahuatl", cat: "Global" },
  { lang: "Navajo", text: "Ayóóʼ ánííníshʼní", label: "Navajo", cat: "Global" },
  { lang: "Cherokee", text: "ᎬᎨᏳᎢ", label: "Cherokee", cat: "Global" },
  { lang: "Inuktitut", text: "Nagligivagit", label: "Inuktitut", cat: "Global" },
  { lang: "Greenlandic", text: "Asavakkit", label: "Greenlandic", cat: "Global" },
  { lang: "Haitian Creole", text: "Mwen renmen ou", label: "Haitian Creole", cat: "Global" },
  { lang: "Papiamento", text: "Mi ta stima bo", label: "Papiamento", cat: "Global" },
  { lang: "Balinese", text: "Tiang tresna teken adi", label: "Balinese", cat: "Global" },
  { lang: "Tetum", text: "Hau hadomi o", label: "Tetum", cat: "Global" }
];

class HeartAnimationEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Combine: 22 Official Indian (first) + 20 Regional + 128 Global = 170 unique languages
    this.allLanguages = [
      ...INDIAN_OFFICIAL.map(item => ({ ...item, isIndian: true })),
      ...INDIAN_REGIONAL.map(item => ({ ...item, isIndian: true })),
      ...GLOBAL_LANGUAGES.map(item => ({ ...item, isIndian: false }))
    ];

    this.points = [];
    this.visibleCount = 0;
    this.animationTimer = null;
    this.heartbeatPhase = 0;
    this.hoveredItem = null;
    this.soundEnabled = true;
    this.isFormed = false;

    this.initAudio();
    this.handleResize();
    this.bindEvents();
  }

  handleResize() {
    this.dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.layoutHeartWords();
  }

  // Exact parametric heart formula
  // x(t) = 16 * sin^3(t)
  // y(t) = -(13*cos(t) - 5*cos(2t) - 2*cos(3t) - cos(4t))
  getHeartPoint(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x, y };
  }

  /**
   * Precomputes exact heart boundary horizontal spans for any vertical level Y.
   * - Top lobes (Y < notchThreshold): two separate lobe spans creating the upper peaks.
   * - Below notchThreshold (Y >= -7.5): continuous span passing through the center to fill the top-middle void.
   */
  getHeartSpans(targetY, notchThreshold = -7.5) {
    if (targetY < -11.8 || targetY > 16.8) return [];
    if (!this._curvePts) {
      this._curvePts = [];
      for (let i = 0; i <= 2000; i++) {
        const t = (i / 2000) * Math.PI;
        this._curvePts.push({ t, ...this.getHeartPoint(t) });
      }
    }
    const pts = this._curvePts;
    const xs = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i];
      const p2 = pts[i + 1];
      if ((p1.y <= targetY && p2.y >= targetY) || (p2.y <= targetY && p1.y >= targetY)) {
        const frac = (targetY - p1.y) / (p2.y - p1.y);
        const x = p1.x + frac * (p2.x - p1.x);
        xs.push(x);
      }
    }
    xs.sort((a, b) => a - b);
    if (targetY < notchThreshold) {
      if (xs.length >= 2) {
        const xIn = Math.min(xs[0], xs[1]);
        const xOut = Math.max(xs[0], xs[1]);
        return [
          [-xOut, -xIn], // Left lobe
          [xIn, xOut]    // Right lobe
        ];
      }
      return [];
    } else {
      const xOut = xs.length ? xs[xs.length - 1] : 0;
      return [[-xOut, xOut]];
    }
  }

  /**
   * Layout Engine:
   * - Enlarged text sizes (14-17px on desktop, scaling cleanly down to mobile)
   * - Perfectly centered vertically and horizontally to fit the page symmetrically
   * - Outer words trace the exact heart contours (lobes, notch, wide middle, bottom apex)
   * - Zero boundary line or outline stroke needed: the words themselves sculpt the heart
   * - Zero text overlap guaranteed
   * - All 22 Official Indian Languages prioritized and unveiled first
   */
  layoutHeartWords() {
    this.points = [];
    const ctx = this.ctx;
    const dpr = this.dpr;

    const isMobile = this.width < 600;
    const availW = this.width * (isMobile ? 0.94 : 0.92);
    const availH = this.height * (isMobile ? 0.88 : 0.84);

    const scale = Math.min(availW / 33.5, availH / 29.5);
    const cx = this.width / 2;
    // Heart bbox center in Y is at 2.54, so setting cy = height/2 - 2.54 * scale centers it symmetrically!
    const cy = this.height / 2 - 2.54 * scale;
    this.scale = scale;
    this.cx = cx;
    this.cy = cy;

    // Generous, enlarged font size: bold, readable, crisp
    const baseFontSize = isMobile 
      ? Math.max(9.5, Math.min(12.0, scale * 0.70)) 
      : Math.max(13.5, Math.min(16.5, scale * 0.54));

    const rowHeight = baseFontSize * 1.34;
    ctx.font = `600 ${baseFontSize * dpr}px 'Inter', -apple-system, BlinkMacSystemFont, sans-serif`;

    const measureWordWidth = (text) => {
      ctx.font = `600 ${baseFontSize * dpr}px 'Inter', -apple-system, BlinkMacSystemFont, sans-serif`;
      return ctx.measureText(text).width / dpr;
    };

    // Vertical row step
    const rowStepPx = rowHeight + (isMobile ? 4.5 : 6.0);
    const yStep = rowStepPx / scale;

    const yMin = -11.0;
    const yMax = 15.6;
    const nRows = Math.floor((yMax - yMin) / yStep);

    // Prepare language pools
    const pool = this.allLanguages.map(l => ({
      ...l,
      width: measureWordWidth(l.text),
      height: rowHeight,
      placed: false
    }));

    const indianOfficial = pool.filter(p => p.cat === 'Indian Official');
    const indianRegional = pool.filter(p => p.cat === 'Indian Regional');
    const globalLang = pool.filter(p => p.cat === 'Global');

    const minPadX = isMobile ? 8 : 10;
    const rawPlaced = [];
    const placedBoxes = [];

    const canPlaceBox = (bx, by, bw, bh) => {
      const padX = isMobile ? 3 : 5;
      const padY = isMobile ? 1.5 : 2;
      const l = bx - bw / 2 - padX;
      const r = bx + bw / 2 + padX;
      const t = by - bh / 2 - padY;
      const b = by + bh / 2 + padY;
      for (let i = 0; i < placedBoxes.length; i++) {
        const box = placedBoxes[i];
        if (!(r <= box.l || l >= box.r || b <= box.t || t >= box.b)) {
          return false;
        }
      }
      return true;
    };

    const addBox = (bx, by, bw, bh, item) => {
      const padX = isMobile ? 3 : 5;
      const padY = isMobile ? 1.5 : 2;
      placedBoxes.push({
        l: bx - bw / 2 - padX,
        r: bx + bw / 2 + padX,
        t: by - bh / 2 - padY,
        b: by + bh / 2 + padY
      });
      item.placed = true;
      rawPlaced.push({
        ...item,
        x: bx,
        y: by,
        origX: bx,
        origY: by,
        fontSize: baseFontSize,
        alpha: 0,
        targetAlpha: 1
      });
    };

    // Helper to pick next candidate word
    const getNextCandidate = (remainingSpace) => {
      // 1. Prioritize Official Indian languages
      for (const item of indianOfficial) {
        if (!item.placed && item.width + minPadX <= remainingSpace) return item;
      }
      // 2. Then Regional Indian languages
      for (const item of indianRegional) {
        if (!item.placed && item.width + minPadX <= remainingSpace) return item;
      }
      // 3. Then Global languages (shorter words fit remaining gaps seamlessly)
      for (const item of globalLang) {
        if (!item.placed && item.width + minPadX <= remainingSpace) return item;
      }
      return null;
    };

    // Notch threshold: upper peaks have two distinct lobes, while below -7.5 rows flow across center
    const notchThresh = isMobile ? -7.0 : -7.5;

    // Pass 1: Place across all rows, distributing words across each span to sculpt outer contour
    for (let r = 0; r < nRows; r++) {
      const yRel = yMin + r * yStep;
      const py = cy + yRel * scale;
      const spans = this.getHeartSpans(yRel, notchThresh);

      for (const [sMin, sMax] of spans) {
        const leftPx = cx + sMin * scale;
        const rightPx = cx + sMax * scale;
        const spanW = rightPx - leftPx;

        if (spanW < 24) continue;

        const chosen = [];
        let currentW = 0;

        while (true) {
          const remaining = spanW - currentW - (chosen.length > 0 ? minPadX : 0);
          if (remaining < 22) break;
          const cand = getNextCandidate(remaining);
          if (!cand) break;
          cand.placed = true;
          chosen.push(cand);
          currentW += cand.width + (chosen.length > 1 ? minPadX : 0);
        }

        if (chosen.length === 0) continue;

        if (chosen.length === 1) {
          const midX = (leftPx + rightPx) / 2;
          if (canPlaceBox(midX, py, chosen[0].width, rowHeight)) {
            addBox(midX, py, chosen[0].width, rowHeight, chosen[0]);
          } else {
            chosen[0].placed = false; // Put back into pool if collision
          }
        } else {
          // Distribute words smoothly across span so outer words define the silhouette
          const totalWordW = chosen.reduce((acc, c) => acc + c.width, 0);
          const totalSpacing = spanW - totalWordW;
          const gap = Math.max(minPadX, totalSpacing / (chosen.length - 1));

          let curX = leftPx;
          chosen.forEach((c) => {
            const posX = curX + c.width / 2;
            if (canPlaceBox(posX, py, c.width, rowHeight)) {
              addBox(posX, py, c.width, rowHeight, c);
            } else {
              c.placed = false;
            }
            curX += c.width + gap;
          });
        }
      }
    }

    // Sequence sorting:
    // ALL 22 Indian Official languages appear first (indices 0 to 21)!
    // Followed by regional and global languages!
    const officials = rawPlaced.filter(p => p.cat === 'Indian Official');
    const others = rawPlaced.filter(p => p.cat !== 'Indian Official');
    this.points = [...officials, ...others];
  }

  startFillingAnimation() {
    this.visibleCount = 0;
    this.isFormed = false;
    this.points.forEach(p => p.alpha = 0);
    clearInterval(this.animationTimer);

    // Fast, rhythmic unveiling (38ms per word)
    this.animationTimer = setInterval(() => {
      if (this.visibleCount < this.points.length) {
        this.visibleCount++;
        this.playPopSound();
        this.updatePill();
      } else {
        clearInterval(this.animationTimer);
        this.isFormed = true;
      }
    }, 38);
  }

  updatePill() {
    const pill = document.getElementById('heart-count-pill');
    if (!pill) return;
    if (this.visibleCount <= 22) {
      pill.textContent = `🇮🇳 Indian: ${this.visibleCount}/22`;
      pill.style.color = '#ff2a5f';
    } else {
      pill.textContent = `🌍 Total: ${this.visibleCount}/${this.points.length} Languages`;
      pill.style.color = '#ff2a5f';
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.handleResize();
    });

    // Hover detection
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      let found = null;
      for (let i = 0; i < this.visibleCount; i++) {
        const p = this.points[i];
        if (Math.abs(mx - p.x) <= p.width / 2 + 6 && Math.abs(my - p.y) <= p.height / 2 + 4) {
          found = p;
          break;
        }
      }

      this.hoveredItem = found;
      this.updateTooltip(e.clientX, e.clientY, found);
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.hoveredItem = null;
      this.hideTooltip();
    });

    // Replay button
    const replayBtn = document.getElementById('heart-replay-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.startFillingAnimation();
      });
    }
  }

  updateTooltip(clientX, clientY, item) {
    const tooltip = document.getElementById('heart-tooltip');
    if (!tooltip) return;
    if (!item) {
      tooltip.style.opacity = '0';
      return;
    }

    const badgeColor = item.cat === 'Indian Official' ? '#00f090' : (item.cat === 'Indian Regional' ? '#ffaa00' : '#ff7a1a');
    const badgeText = item.cat === 'Indian Official' ? '🇮🇳 Indian Official' : (item.cat === 'Indian Regional' ? '🇮🇳 Indian Regional' : '🌍 Global');

    tooltip.innerHTML = `
      <div style="font-weight:700; color:#ffffff; font-size:0.95rem; letter-spacing:-0.01em;">${item.text}</div>
      <div style="color:${badgeColor}; font-size:0.75rem; font-family:monospace; margin-top:3px;">
        ${badgeText} • ${item.label}
      </div>
    `;
    tooltip.style.left = `${clientX + 16}px`;
    tooltip.style.top = `${clientY + 16}px`;
    tooltip.style.opacity = '1';
  }

  hideTooltip() {
    const tooltip = document.getElementById('heart-tooltip');
    if (tooltip) tooltip.style.opacity = '0';
  }

  initAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) this.audioCtx = new AudioCtx();
  }

  playPopSound() {
    if (!this.soundEnabled || !this.audioCtx) return;
    try {
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      const freq = 420 + (this.visibleCount * 3.5);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.35, this.audioCtx.currentTime + 0.035);

      gain.gain.setValueAtTime(0.025, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.035);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.035);
    } catch (_) {}
  }

  renderLoop() {
    this.heartbeatPhase += 0.035;
    // Rhythmic organic cardiac pulse
    const beat = Math.sin(this.heartbeatPhase);
    const pulse = 1.0 + (this.isFormed ? (Math.pow(Math.max(0, beat), 4) * 0.032 - Math.pow(Math.max(0, -beat), 4) * 0.012) : 0);

    const ctx = this.ctx;
    const dpr = this.dpr;
    const w = this.width;
    const h = this.height;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Pitch Black Background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    const cx = this.cx || (w / 2);
    const cy = this.cy || (h / 2);

    // 1. Ambient Radial Red Aura (gentle glow behind the heart)
    const auraRadius = Math.min(w, h) * 0.44 * pulse;
    const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, auraRadius);
    aura.addColorStop(0, 'rgba(255, 30, 75, 0.16)');
    aura.addColorStop(0.5, 'rgba(255, 10, 50, 0.05)');
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, auraRadius, 0, Math.PI * 2);
    ctx.fill();

    // 2. Render Each Language Word (Enlarged, bold, glowing neon letters forming the heart)
    for (let i = 0; i < this.visibleCount; i++) {
      const p = this.points[i];
      p.alpha += (p.targetAlpha - p.alpha) * 0.18;

      // Organic pulse offset from center
      const dx = (p.origX - cx) * (pulse - 1.0);
      const dy = (p.origY - cy) * (pulse - 1.0);
      const drawX = p.origX + dx;
      const drawY = p.origY + dy;
      p.x = drawX;
      p.y = drawY;

      const isHovered = (this.hoveredItem === p);

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 ${p.fontSize}px 'Inter', -apple-system, BlinkMacSystemFont, sans-serif`;

      if (isHovered) {
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 18;
      } else {
        // Uniform Radiant Red Glow for ALL languages (#ff2a5f)
        ctx.fillStyle = `rgba(255, 42, 95, ${p.alpha})`;
        ctx.shadowColor = 'rgba(255, 42, 95, 0.85)';
        ctx.shadowBlur = 12;
      }

      ctx.fillText(p.text, drawX, drawY);
      ctx.restore();
    }

    if (this.running) {
      requestAnimationFrame(() => this.renderLoop());
    }
  }

  start() {
    this.running = true;
    this.handleResize();
    this.startFillingAnimation();
    this.renderLoop();
  }

  stop() {
    this.running = false;
    clearInterval(this.animationTimer);
  }
}

// Global initialization helper
window.HeartEngine = HeartAnimationEngine;
