export interface CropReference {
  id: string;
  name: string;
  nameHi: string;
  season: "Kharif" | "Rabi" | "Zaid";
  sowingMonths: string;
  harvestMonths: string;
  durationDays: string;
  waterMm: number;
  idealPh: string;
  preferredSoils: string[];
  kcStages: {
    initial: number;
    vegetative: number;
    flowering: number;
    maturity: number;
  };
  keyTasks: string[];
}

export const CROP_CALENDAR_DATA: CropReference[] = [
  {
    id: "wheat",
    name: "Wheat (Gehu)",
    nameHi: "गेहूं",
    season: "Rabi",
    sowingMonths: "Nov – Dec",
    harvestMonths: "Mar – Apr",
    durationDays: "120–135 days",
    waterMm: 450,
    idealPh: "6.0 – 7.5",
    preferredSoils: ["Alluvial", "Loamy", "Black (Regur)"],
    kcStages: { initial: 0.4, vegetative: 0.85, flowering: 1.15, maturity: 0.45 },
    keyTasks: [
      "Crown Root Initiation (CRI) irrigation at 21 days after sowing",
      "Split nitrogen top dressing after first and second irrigation",
      "Watch for yellow/brown rust during humid February mornings",
    ],
  },
  {
    id: "rice",
    name: "Paddy / Rice (Dhan)",
    nameHi: "धान",
    season: "Kharif",
    sowingMonths: "Jun – Jul",
    harvestMonths: "Oct – Nov",
    durationDays: "115–140 days",
    waterMm: 1100,
    idealPh: "5.5 – 7.0",
    preferredSoils: ["Alluvial", "Clayey", "Loamy"],
    kcStages: { initial: 1.05, vegetative: 1.15, flowering: 1.2, maturity: 0.7 },
    keyTasks: [
      "Nursery raising 21–25 days before transplanting",
      "Maintain shallow standing water (2–5 cm) at tillering & panicle initiation",
      "Monitor for Brown Planthopper (BPH) and Rice Blast",
    ],
  },
  {
    id: "soybean",
    name: "Soybean",
    nameHi: "सोयाबीन",
    season: "Kharif",
    sowingMonths: "Jun – Jul",
    harvestMonths: "Sep – Oct",
    durationDays: "95–105 days",
    waterMm: 500,
    idealPh: "6.0 – 7.2",
    preferredSoils: ["Black (Regur)", "Loamy"],
    kcStages: { initial: 0.4, vegetative: 0.8, flowering: 1.15, maturity: 0.5 },
    keyTasks: [
      "Ensure good ridge-and-furrow drainage to prevent waterlogging",
      "Seed treatment with Rhizobium & PSB biofertilizer before sowing",
      "Scout for girdle beetle and yellow mosaic virus vectors",
    ],
  },
  {
    id: "chickpea",
    name: "Chickpea / Gram (Chana)",
    nameHi: "चना",
    season: "Rabi",
    sowingMonths: "Oct – Nov",
    harvestMonths: "Feb – Mar",
    durationDays: "105–120 days",
    waterMm: 300,
    idealPh: "6.0 – 7.8",
    preferredSoils: ["Black (Regur)", "Loamy", "Alluvial"],
    kcStages: { initial: 0.4, vegetative: 0.75, flowering: 1.0, maturity: 0.35 },
    keyTasks: [
      "Avoid excess irrigation — light irrigation at branching and pod filling",
      "Install pheromone traps & bird perches for Helicoverpa pod borer",
      "Seed treatment with Trichoderma against wilt",
    ],
  },
  {
    id: "mustard",
    name: "Mustard (Sarson)",
    nameHi: "सरसों",
    season: "Rabi",
    sowingMonths: "Oct – Nov",
    harvestMonths: "Feb – Mar",
    durationDays: "110–130 days",
    waterMm: 320,
    idealPh: "6.0 – 7.5",
    preferredSoils: ["Alluvial", "Sandy Loam", "Loamy"],
    kcStages: { initial: 0.35, vegetative: 0.75, flowering: 1.05, maturity: 0.4 },
    keyTasks: [
      "Sulfur nutrition improves oil percentage significantly",
      "First irrigation 30–35 DAS; second at siliqua (pod) formation",
      "Watch closely for painted bug and mustard aphids in cold cloudy weather",
    ],
  },
  {
    id: "maize",
    name: "Maize (Makka)",
    nameHi: "मक्का",
    season: "Kharif",
    sowingMonths: "Jun – Jul",
    harvestMonths: "Sep – Oct",
    durationDays: "95–110 days",
    waterMm: 550,
    idealPh: "5.8 – 7.2",
    preferredSoils: ["Alluvial", "Red & Yellow", "Loamy"],
    kcStages: { initial: 0.4, vegetative: 0.85, flowering: 1.2, maturity: 0.55 },
    keyTasks: [
      "Critical moisture stage: tasseling & silking (avoid drought stress)",
      "Early scouting for Fall Armyworm in leaf whorls",
      "Ensure well-drained beds during heavy monsoon spells",
    ],
  },
  {
    id: "cotton",
    name: "Cotton (Kapas)",
    nameHi: "कपास",
    season: "Kharif",
    sowingMonths: "May – Jun",
    harvestMonths: "Oct – Jan",
    durationDays: "150–175 days",
    waterMm: 700,
    idealPh: "6.0 – 8.0",
    preferredSoils: ["Black (Regur)", "Alluvial"],
    kcStages: { initial: 0.35, vegetative: 0.75, flowering: 1.15, maturity: 0.65 },
    keyTasks: [
      "Use pheromone traps for Pink Bollworm monitoring",
      "Drip irrigation + fertigation improves boll retention",
      "Pick dry clean bolls during bright morning/afternoon hours",
    ],
  },
  {
    id: "moong",
    name: "Green Gram / Moong",
    nameHi: "मूंग",
    season: "Zaid",
    sowingMonths: "Mar – Apr",
    harvestMonths: "May – Jun",
    durationDays: "60–70 days",
    waterMm: 280,
    idealPh: "6.2 – 7.5",
    preferredSoils: ["Alluvial", "Loamy", "Sandy Loam"],
    kcStages: { initial: 0.4, vegetative: 0.8, flowering: 1.05, maturity: 0.4 },
    keyTasks: [
      "Short-duration summer catch crop that enriches soil nitrogen",
      "Provide light irrigation every 10–12 days during dry April heat",
      "Control whitefly early to prevent Yellow Mosaic Virus",
    ],
  },
];

export interface KnowledgeArticle {
  id: string;
  category: string;
  categoryHi: string;
  title: string;
  titleHi: string;
  readMinutes: number;
  summary: string;
  summaryHi: string;
  bullets: string[];
  bulletsHi: string[];
}

export const KNOWLEDGE_LIBRARY: KnowledgeArticle[] = [
  {
    id: "soil-sampling",
    category: "Soil Health",
    categoryHi: "मृदा स्वास्थ्य",
    title: "How to Collect an Accurate Soil Sample Before Sowing",
    titleHi: "बुवाई से पहले मिट्टी का सही नमूना कैसे लें",
    readMinutes: 4,
    summary:
      "A representative composite soil sample prevents both nutrient deficiency and wasted expenditure on excess urea or DAP.",
    summaryHi:
      "सही मिट्टी जांच से खाद पर अनावश्यक खर्च बचता है और फसल को संतुलित पोषण मिलता है।",
    bullets: [
      "Divide each field by soil color, slope, or cropping history; sample each uniform block separately.",
      "Dig V-shaped cuts 15 cm deep at 8–10 spots in a zig-zag pattern after clearing surface crop residue.",
      "Mix sub-samples thoroughly on a clean cloth, shade-dry (never oven/sun dry), quarter down to ~500g, and label clearly.",
      "Avoid sampling right after fertilizer application, near bunds, dung heaps, or water channels.",
    ],
    bulletsHi: [
      "एक समान रंग, ढलान और फसल वाले खेत के हिस्से से अलग-अलग नमूना लें।",
      "खेत में टेढ़े-मेढ़े रास्ते से 8-10 जगहों पर 15 सेमी गहरा V-आकार का गड्ढा खोदकर मिट्टी लें।",
      "सभी नमूनों को साफ कपड़े पर छांव में सुखाकर अच्छे से मिलाएं और लगभग 500 ग्राम पैकेट पर विवरण लिखें।",
      "मेड़, खाद के ढेर, सिंचाई नाली या हाल ही में खाद डाली गई जगह से नमूना न लें।",
    ],
  },
  {
    id: "ipm-basics",
    category: "Crop Protection",
    categoryHi: "फसल सुरक्षा",
    title: "Integrated Pest Management (IPM): Reducing Chemical Spray Costs",
    titleHi: "एकीकृत कीट प्रबंधन (IPM): रासायनिक छिड़काव का खर्च कम करें",
    readMinutes: 5,
    summary:
      "Combining cultural practices, pheromone traps, biocontrol, and threshold-based spraying protects beneficial insects and farmer margins.",
    summaryHi:
      "फेरोमोन ट्रैप, जैविक नियंत्रण और सही समय पर छिड़काव से मित्र कीट सुरक्षित रहते हैं और लागत घटती है।",
    bullets: [
      "Use deep summer ploughing and certified disease-resistant varieties as first defense.",
      "Install yellow/blue sticky traps (sucking pests) and pheromone traps (lepidopteran borers) for early monitoring.",
      "Conserve natural predators like ladybird beetles and Trichogramma before turning to chemical sprays.",
      "Spray during calm morning/evening hours, wear protective gear (mask, gloves), and observe pre-harvest waiting periods.",
    ],
    bulletsHi: [
      "गर्मियों में गहरी जुताई और रोग-रोधी प्रमाणित बीजों का उपयोग पहली सुरक्षा है।",
      "रस चूसने वाले कीटों के लिए पीले/नीले चिपचिपे कार्ड और इल्ली की निगरानी हेतु फेरोमोन ट्रैप लगाएं।",
      "रासायनिक स्प्रे से पहले लेडीबर्ड बीटल जैसे मित्र कीटों और नीम आधारित अर्क को प्राथमिकता दें।",
      "हवा शांत होने पर सुबह या शाम को मास्क व दस्ताने पहनकर छिड़काव करें।",
    ],
  },
  {
    id: "micro-irrigation",
    category: "Water Efficiency",
    categoryHi: "जल संरक्षण",
    title: "Drip & Sprinkler Scheduling: Crop Stage Precision",
    titleHi: "ड्रिप और स्प्रिंकलर सिंचाई: फसल अवस्था के अनुसार पानी प्रबंधन",
    readMinutes: 4,
    summary:
      "Applying water directly to the root zone according to growth stage can save 30–50% water while lowering weed pressure.",
    summaryHi:
      "फसल की अवस्था और मौसम के अनुसार जड़ों के पास सिंचाई करने से 30-50% तक पानी की बचत संभव है।",
    bullets: [
      "Prioritize moisture during critical sensitive stages (e.g., CRI in wheat, flowering/podding in pulses, tasseling in maize).",
      "Pause scheduled irrigation when 48-hour forecast rain probability exceeds 60% and expected rainfall > 10 mm.",
      "Use organic crop-residue mulching between rows to cut surface evaporation during peak summer/Zaid.",
      "Flush drip laterals regularly and check emitter clogging after fertigation.",
    ],
    bulletsHi: [
      "फसल की संवेदनशील अवस्थाओं (जैसे गेहूं में CRI, मक्का में भुट्टा बनते समय) में नमी बनाए रखें।",
      "यदि अगले 48 घंटों में 60% से अधिक बारिश की संभावना हो तो सिंचाई रोक दें।",
      "कतारों के बीच फसल अवशेष (मल्चिंग) बिछाकर वाष्पीकरण से होने वाली पानी की हानि कम करें।",
      "फर्टिगेशन के बाद ड्रिप पाइप की नियमित सफाई करें ताकि ड्रिपर बंद न हों।",
    ],
  },
  {
    id: "post-harvest-storage",
    category: "Post-Harvest",
    categoryHi: "कटाई उपरांत भंडारण",
    title: "Safe Grain Drying & Moisture Targets Before Storage or Mandi Sale",
    titleHi: "भंडारण या मंडी बिक्री से पहले अनाज सुखाने के सुरक्षित मानक",
    readMinutes: 3,
    summary:
      "Excess moisture in harvested grain invites fungal aflatoxins, storage weevils, and price deductions at APMC mandis.",
    summaryHi:
      "नमी अधिक होने से अनाज में फफूंद व कीड़े लगते हैं और मंडी में भाव कटौती हो सकती है।",
    bullets: [
      "Dry wheat, paddy, and pulses to safe storage moisture (~10–12% for pulses/oilseeds, ~12% for wheat/paddy) before bagging.",
      "Clean storage bins and godowns thoroughly and place gunny bags on wooden dunnage pallets away from damp walls.",
      "Inspect stored grain every 15 days for heating, clumping, or insect webbing.",
    ],
    bulletsHi: [
      "बोरों में भरने से पहले गेहूं/धान को ~12% और दलहन/तिलहन को ~10-12% नमी तक सुखाएं।",
      "गोदाम की सफाई कर बोरों को दीवार से दूर लकड़ी के पटियों (पैलट) पर रखें।",
      "हर 15 दिन में भंडारित अनाज में नमी, गर्माहट या कीटों की जांच करें।",
    ],
  },
];
