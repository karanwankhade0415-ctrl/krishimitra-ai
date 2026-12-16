export interface GovScheme {
  id: string;
  name: string;
  nameHi: string;
  shortCode: string;
  category:
    | "Income Support"
    | "Crop Insurance"
    | "Credit & Finance"
    | "Soil & Irrigation"
    | "Market & Infrastructure"
    | "Organic Farming";
  level: "Central" | "State";
  stateScope: string;
  benefitSummary: string;
  benefitSummaryHi: string;
  description: string;
  descriptionHi: string;
  eligibility: string[];
  eligibilityHi: string[];
  documents: string[];
  documentsHi: string[];
  applicationSteps: string[];
  applicationStepsHi: string[];
  officialUrl: string;
  officialPortalLabel: string;
  lastVerifiedDate: string;
}

export const VERIFIED_GOV_SCHEMES: GovScheme[] = [
  {
    id: "pm-kisan",
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    nameHi: "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)",
    shortCode: "PM-KISAN",
    category: "Income Support",
    level: "Central",
    stateScope: "All India",
    benefitSummary: "₹6,000/year in 3 equal ₹2,000 DBT installments",
    benefitSummaryHi: "₹6,000 प्रति वर्ष (₹2,000 की 3 समान किश्तों में डीबीटी)",
    description:
      "Central sector scheme providing direct income support to landholding farmer families to meet agricultural and household input needs.",
    descriptionHi:
      "भूमिधारक किसान परिवारों को खेती और घरेलू जरूरतों को पूरा करने के लिए प्रत्यक्ष आय सहायता प्रदान करने वाली केंद्रीय योजना।",
    eligibility: [
      "All landholding farmer families with cultivable land recorded in state land records.",
      "Excludes institutional landholders, serving/retired higher-income government employees, income tax payers, and pensioners receiving > ₹10,000/month.",
    ],
    eligibilityHi: [
      "राज्य के भूमि रिकॉर्ड में दर्ज कृषि योग्य भूमि वाले सभी किसान परिवार।",
      "संस्थागत भूमिधारक, आयकर दाता, उच्च आय वाले सरकारी कर्मचारी और ₹10,000/माह से अधिक पेंशन पाने वाले अपात्र हैं।",
    ],
    documents: [
      "Aadhaar Card (mandatory for e-KYC)",
      "Land ownership records (Khasra / Khatauni)",
      "Aadhaar-seeded Bank Account Passbook",
      "Active Mobile Number",
    ],
    documentsHi: [
      "आधार कार्ड (ई-केवाईसी अनिवार्य)",
      "भूमि स्वामित्व दस्तावेज़ (खसरा / खतौनी)",
      "आधार से लिंक बैंक पासबुक",
      "सक्रिय मोबाइल नंबर",
    ],
    applicationSteps: [
      "Visit official portal pmkisan.gov.in and open 'Farmers Corner'.",
      "Select 'New Farmer Registration', verify Aadhaar and mobile OTP.",
      "Fill personal, bank, and Khasra/Khatauni land details and submit.",
      "Complete mandatory e-KYC online or via nearest Common Service Centre (CSC).",
    ],
    applicationStepsHi: [
      "आधिकारिक पोर्टल pmkisan.gov.in पर जाएं और 'Farmers Corner' खोलें।",
      "'New Farmer Registration' चुनें और आधार व मोबाइल ओटीपी सत्यापित करें।",
      "व्यक्तिगत, बैंक और खसरा/खतौनी भूमि विवरण भरें और जमा करें।",
      "ऑनलाइन या नजदीकी सीएससी (CSC) से अनिवार्य ई-केवाईसी पूरा करें।",
    ],
    officialUrl: "https://pmkisan.gov.in/",
    officialPortalLabel: "pmkisan.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    nameHi: "प्रधानमंत्री फसल बीमा योजना (PMFBY)",
    shortCode: "PMFBY",
    category: "Crop Insurance",
    level: "Central",
    stateScope: "All Participating States & UTs",
    benefitSummary:
      "Subsidized crop insurance: 2% Kharif, 1.5% Rabi, 5% Commercial/Horticulture",
    benefitSummaryHi:
      "रियायती फसल बीमा: खरीफ 2%, रबी 1.5%, वाणिज्यिक/बागवानी 5% प्रीमियम",
    description:
      "Comprehensive yield-based and weather-indexed crop insurance protecting farmers from pre-sowing failure, standing crop losses, post-harvest losses, and localized calamities.",
    descriptionHi:
      "प्राकृतिक आपदाओं, कीटों और रोगों से होने वाले बुवाई से लेकर कटाई के बाद के नुकसान से सुरक्षा देने वाली राष्ट्रीय फसल बीमा योजना।",
    eligibility: [
      "Both loanee and non-loanee farmers cultivating notified crops in notified areas.",
      "Tenant farmers and sharecroppers with valid tenancy/lease agreements where notified by the state.",
    ],
    eligibilityHi: [
      "अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले ऋणी और गैर-ऋणी किसान।",
      "राज्य नियमों के अनुसार वैध किरायेदारी/बंटाई अनुबंध वाले किसान भी पात्र।",
    ],
    documents: [
      "Aadhaar Card",
      "Land Record (RoR / Khata / Survey No.) or Lease Agreement",
      "Sowing Certificate / Self-Declaration",
      "Bank Passbook linked with Aadhaar",
    ],
    documentsHi: [
      "आधार कार्ड",
      "भूमि रिकॉर्ड (खतौनी/सर्वे नंबर) या किराया अनुबंध",
      "बुवाई प्रमाण पत्र / स्व-घोषणा",
      "आधार लिंक बैंक पासबुक",
    ],
    applicationSteps: [
      "Visit pmfby.gov.in or open the Crop Insurance Mobile App.",
      "Register in 'Farmer Corner' and verify mobile number.",
      "Select season, state, district, crop, and insured area; calculate premium.",
      "Pay farmer premium online or enroll via nearest Bank branch / CSC before cutoff date.",
    ],
    applicationStepsHi: [
      "pmfby.gov.in पोर्टल या Crop Insurance मोबाइल ऐप पर जाएं।",
      "'Farmer Corner' में पंजीकरण कर मोबाइल नंबर सत्यापित करें।",
      "मौसम, राज्य, जिला, फसल और क्षेत्र चुनें; प्रीमियम की गणना करें।",
      "अंतिम तिथि से पहले ऑनलाइन, बैंक या सीएससी के माध्यम से प्रीमियम जमा करें।",
    ],
    officialUrl: "https://pmfby.gov.in/",
    officialPortalLabel: "pmfby.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "kcc",
    name: "Kisan Credit Card (KCC) & Modified Interest Subvention",
    nameHi: "किसान क्रेडिट कार्ड (KCC) एवं ब्याज अनुदान योजना",
    shortCode: "KCC",
    category: "Credit & Finance",
    level: "Central",
    stateScope: "All India",
    benefitSummary:
      "Short-term crop credit effectively @ 4% p.a. on prompt repayment; collateral-free limit up to ₹2 lakh",
    benefitSummaryHi:
      "समय पर भुगतान पर प्रभावी 4% वार्षिक ब्याज पर फसल ऋण; ₹2 लाख तक बिना गारंटी सीमा",
    description:
      "Revolving institutional credit card enabling timely purchase of seeds, fertilizers, pesticides, and meeting post-harvest or allied dairy/fisheries working capital needs.",
    descriptionHi:
      "बीज, उर्वरक, कीटनाशक और पशुपालन/मत्स्य पालन की जरूरतों के लिए समय पर और सस्ता संस्थागत कृषि ऋण।",
    eligibility: [
      "Individual owner-cultivators, tenant farmers, oral lessees, and sharecroppers.",
      "Self-Help Groups (SHGs), Joint Liability Groups (JLGs), and dairy/fisheries farmers.",
    ],
    eligibilityHi: [
      "व्यक्तिगत भूमि मालिक, काश्तकार, बंटाईदार किसान।",
      "स्वयं सहायता समूह (SHG), संयुक्त देयता समूह (JLG) और डेयरी/मत्स्य किसान।",
    ],
    documents: [
      "Filled KCC Application Form",
      "Identity & Address Proof (Aadhaar / Voter ID / PAN)",
      "Land holding documents or tenancy proof",
      "Passport-size photographs",
    ],
    documentsHi: [
      "भरा हुआ केसीसी आवेदन पत्र",
      "पहचान और पता प्रमाण (आधार / मतदाता पहचान पत्र / पैन)",
      "भूमि स्वामित्व या बंटाई दस्तावेज़",
      "पासपोर्ट आकार के फोटो",
    ],
    applicationSteps: [
      "Apply online via Kisan Rin Portal / JanSamarth or download form via PM-KISAN / Bank website.",
      "Submit KYC and land holding papers at a Commercial Bank, RRB, or Cooperative Bank.",
      "Bank verifies land records and sanctions revolving credit limit with RuPay KCC card.",
    ],
    applicationStepsHi: [
      "किसान ऋण पोर्टल / जनसमर्थ पोर्टल से ऑनलाइन आवेदन करें या बैंक फॉर्म प्राप्त करें।",
      "केवाईसी और भूमि दस्तावेज़ नजदीकी वाणिज्यिक, ग्रामीण या सहकारी बैंक में जमा करें।",
      "सत्यापन के बाद बैंक क्रेडिट सीमा और RuPay केसीसी कार्ड जारी करता है।",
    ],
    officialUrl: "https://www.jansamarth.in/",
    officialPortalLabel: "jansamarth.in / kisanrinportal.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "soil-health-card",
    name: "Soil Health Card (SHC) Scheme",
    nameHi: "मृदा स्वास्थ्य कार्ड (Soil Health Card) योजना",
    shortCode: "SHC",
    category: "Soil & Irrigation",
    level: "Central",
    stateScope: "All India",
    benefitSummary:
      "Free soil testing across 12 nutrient parameters & crop-wise fertilizer dosage card",
    benefitSummaryHi:
      "12 पोषक तत्वों की मुफ्त मिट्टी जांच और फसल-वार संतुलित खाद की सिफारिश",
    description:
      "Provides farmers with field-specific soil nutrient status (N, P, K, S, Zn, Fe, B, Mn, Cu, pH, EC, OC) and balanced fertilizer recommendations to cut excess urea/DAP usage.",
    descriptionHi:
      "किसानों को खेत की मिट्टी के 12 मानकों की जांच और संतुलित उर्वरक मात्रा की वैज्ञानिक सलाह प्रदान करने वाली योजना।",
    eligibility: [
      "All farmers across India owning or cultivating agricultural land.",
    ],
    eligibilityHi: [
      "भारत में कृषि भूमि रखने या खेती करने वाले सभी किसान पात्र हैं।",
    ],
    documents: [
      "Aadhaar Card / Farmer ID",
      "Land Survey / Khasra Number",
      "Mobile Number for SMS updates",
    ],
    documentsHi: [
      "आधार कार्ड / किसान आईडी",
      "भूमि सर्वे / खसरा संख्या",
      "मोबाइल नंबर",
    ],
    applicationSteps: [
      "Contact local Agriculture Extension Officer / Krishi Vigyan Kendra (KVK) or Gram Panchayat for soil sample collection.",
      "Collect representative soil sample (15–20 cm depth) from field corners and center.",
      "Track lab status and download your Soil Health Card online at soilhealth.dac.gov.in.",
    ],
    applicationStepsHi: [
      "मिट्टी के नमूने के लिए नजदीकी कृषि अधिकारी, KVK या ग्राम पंचायत से संपर्क करें।",
      "खेत के अलग-अलग कोनों और केंद्र से 15-20 सेमी गहराई का नमूना लें।",
      "soilhealth.dac.gov.in से जांच स्थिति देखें और कार्ड डाउनलोड करें।",
    ],
    officialUrl: "https://soilhealth.dac.gov.in/",
    officialPortalLabel: "soilhealth.dac.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "pmksy",
    name: "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY — Per Drop More Crop)",
    nameHi: "प्रधानमंत्री कृषि सिंचाई योजना (प्रति बूंद अधिक फसल)",
    shortCode: "PMKSY",
    category: "Soil & Irrigation",
    level: "Central",
    stateScope: "All India",
    benefitSummary:
      "Subsidy support for Drip & Sprinkler micro-irrigation installations",
    benefitSummaryHi:
      "ड्रिप और स्प्रिंकलर सूक्ष्म सिंचाई प्रणाली लगाने पर सरकारी सब्सिडी",
    description:
      "Promotes water-use efficiency at farm level through precision micro-irrigation (drip and sprinkler systems), reducing water waste and improving fertilizer uptake.",
    descriptionHi:
      "खेत स्तर पर पानी की बचत और उत्पादकता बढ़ाने के लिए ड्रिप और स्प्रिंकलर सिंचाई को प्रोत्साहन।",
    eligibility: [
      "Farmers, Water User Associations, and FPOs with assured water source (borewell/canal/farm pond).",
      "Higher subsidy slabs apply for small and marginal farmers as per state horticulture/agriculture norms.",
    ],
    eligibilityHi: [
      "सुनिश्चित जल स्रोत (बोरवेल/नहर/तालाब) वाले किसान, जल उपयोगकर्ता संघ और FPO।",
      "लघु एवं सीमांत किसानों के लिए राज्य मानदंडों के अनुसार उच्च सब्सिडी प्रावधान।",
    ],
    documents: [
      "Aadhaar Card",
      "Land Ownership Record (Khatauni)",
      "Bank Passbook",
      "Quotation from registered micro-irrigation vendor",
    ],
    documentsHi: [
      "आधार कार्ड",
      "भूमि स्वामित्व दस्तावेज़ (खतौनी)",
      "बैंक पासबुक",
      "पंजीकृत सूक्ष्म सिंचाई विक्रेता का कोटेशन",
    ],
    applicationSteps: [
      "Apply through your State Agriculture / Horticulture DBT portal or check guidelines on pmksy.gov.in.",
      "Submit land documents and water-source declaration.",
      "Post field verification, install approved drip/sprinkler system and receive DBT subsidy.",
    ],
    applicationStepsHi: [
      "अपने राज्य के कृषि/उद्यानिकी DBT पोर्टल से आवेदन करें या pmksy.gov.in देखें।",
      "भूमि और जल स्रोत दस्तावेज़ अपलोड करें।",
      "सत्यापन के बाद प्रणाली लगवाएं और डीबीटी सब्सिडी प्राप्त करें।",
    ],
    officialUrl: "https://pmksy.gov.in/",
    officialPortalLabel: "pmksy.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "enam",
    name: "e-NAM (National Agriculture Market)",
    nameHi: "ई-नाम (राष्ट्रीय कृषि बाजार)",
    shortCode: "e-NAM",
    category: "Market & Infrastructure",
    level: "Central",
    stateScope: "Integrated APMC Mandis Nationwide",
    benefitSummary:
      "Transparent pan-India electronic bidding, quality assaying & online mandi settlement",
    benefitSummaryHi:
      "पारदर्शी ऑनलाइन नीलामी, गुणवत्ता जांच और सीधे बैंक खाते में भुगतान",
    description:
      "Pan-India electronic trading portal networking existing APMC mandis for transparent price discovery and interstate buyer access.",
    descriptionHi:
      "देश की कृषि उपज मंडियों को जोड़ने वाला एकीकृत ऑनलाइन ट्रेडिंग पोर्टल जिससे किसानों को बेहतर भाव मिले।",
    eligibility: [
      "All farmers selling produce at e-NAM integrated APMC mandis.",
      "FPOs can also register and trade directly via e-NAM FPO module.",
    ],
    eligibilityHi: [
      "ई-नाम से जुड़ी मंडियों में उपज बेचने वाले सभी किसान।",
      "किसान उत्पादक संगठन (FPO) भी सीधे पंजीकरण कर सकते हैं।",
    ],
    documents: [
      "Aadhaar Card / Photo ID",
      "Bank Account details (IFSC & Account No.)",
      "Mobile Number",
    ],
    documentsHi: [
      "आधार कार्ड / पहचान पत्र",
      "बैंक खाता विवरण (IFSC व खाता संख्या)",
      "मोबाइल नंबर",
    ],
    applicationSteps: [
      "Register online at enam.gov.in or at your nearest e-NAM APMC mandi gate.",
      "Link bank account for direct payment settlement.",
      "Bring produce for lot entry and quality assaying, then accept best e-bid.",
    ],
    applicationStepsHi: [
      "enam.gov.in पर या नजदीकी ई-नाम मंडी गेट पर पंजीकरण कराएं।",
      "सीधे भुगतान के लिए बैंक खाता लिंक करें।",
      "गुणवत्ता जांच के बाद ऑनलाइन बोली में बेहतर मूल्य स्वीकार करें।",
    ],
    officialUrl: "https://enam.gov.in/",
    officialPortalLabel: "enam.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "pkvy",
    name: "Paramparagat Krishi Vikas Yojana (PKVY)",
    nameHi: "परंपरागत कृषि विकास योजना (PKVY)",
    shortCode: "PKVY",
    category: "Organic Farming",
    level: "Central",
    stateScope: "All India (Cluster-based)",
    benefitSummary:
      "Financial & certification (PGS-India) support for cluster-based organic farming",
    benefitSummaryHi:
      "क्लस्टर आधारित जैविक खेती और PGS-India प्रमाणन हेतु वित्तीय सहायता",
    description:
      "Supports chemical-free organic farming through farmer clusters, bio-inputs, PGS-India certification, and market linkage.",
    descriptionHi:
      "रसायन-मुक्त जैविक खेती को बढ़ावा देने, जैविक खाद व PGS-India प्रमाणन हेतु सहायता प्रदान करने वाली योजना।",
    eligibility: [
      "Farmers organized in clusters (typically 20 ha or more) adopting organic protocols.",
      "Individual farmers joining certified FPO / local organic groups.",
    ],
    eligibilityHi: [
      "जैविक खेती नियम अपनाने वाले किसान समूह/क्लस्टर (सामान्यतः 20 हेक्टेयर या अधिक)।",
      "FPO या स्थानीय जैविक समूह से जुड़ने वाले व्यक्तिगत किसान।",
    ],
    documents: [
      "Aadhaar Card",
      "Land Holding Record",
      "Bank Account Passbook",
      "Cluster / Group Consent",
    ],
    documentsHi: [
      "आधार कार्ड",
      "भूमि दस्तावेज़",
      "बैंक पासबुक",
      "क्लस्टर/समूह सहमति पत्र",
    ],
    applicationSteps: [
      "Join or form a village-level organic cluster through District Agriculture Office or Regional Council.",
      "Register on PGS-India / State organic portal via local agriculture officer.",
      "Follow 3-year organic conversion practices to receive certification and input assistance.",
    ],
    applicationStepsHi: [
      "जिला कृषि कार्यालय के माध्यम से ग्राम स्तरीय जैविक क्लस्टर से जुड़ें।",
      "कृषि अधिकारी के माध्यम से PGS-India पोर्टल पर पंजीकरण कराएं।",
      "जैविक खेती मानकों का पालन कर प्रमाणन और सहायता प्राप्त करें।",
    ],
    officialUrl: "https://pgsindia-ncof.gov.in/",
    officialPortalLabel: "pgsindia-ncof.gov.in / myscheme.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "aif",
    name: "Agriculture Infrastructure Fund (AIF)",
    nameHi: "कृषि अवसंरचना कोष (AIF)",
    shortCode: "AIF",
    category: "Market & Infrastructure",
    level: "Central",
    stateScope: "All India",
    benefitSummary:
      "3% interest subvention & credit guarantee up to ₹2 Cr for warehouses, cold stores & grading units",
    benefitSummaryHi:
      "गोदाम, कोल्ड स्टोरेज और ग्रेडिंग यूनिट हेतु ₹2 करोड़ तक के ऋण पर 3% ब्याज अनुदान",
    description:
      "Medium-to-long-term debt financing facility for post-harvest management infrastructure and community farming assets.",
    descriptionHi:
      "कटाई के बाद की भंडारण, कोल्ड चेन, प्रसंस्करण और सामुदायिक कृषि संपत्तियों के निर्माण हेतु ऋण सहायता योजना।",
    eligibility: [
      "Farmers, FPOs, PACS, SHGs, JLGs, Agri-entrepreneurs, and Agri-startups.",
    ],
    eligibilityHi: [
      "किसान, FPO, पैक्स (PACS), स्वयं सहायता समूह, कृषि उद्यमी और स्टार्टअप।",
    ],
    documents: [
      "Detailed Project Report (DPR)",
      "KYC & Entity/Farmer Registration",
      "Land / Lease Documents for project site",
      "Bank Sanction / Quotation records",
    ],
    documentsHi: [
      "विस्तृत परियोजना रिपोर्ट (DPR)",
      "केवाईसी एवं पंजीकरण प्रमाण",
      "परियोजना स्थल के भूमि/लीज दस्तावेज़",
      "बैंक और मशीनरी कोटेशन",
    ],
    applicationSteps: [
      "Register as beneficiary at agriinfra.dac.gov.in.",
      "Upload DPR, land details, and select preferred lending bank.",
      "Track bank appraisal and interest subvention approval online.",
    ],
    applicationStepsHi: [
      "agriinfra.dac.gov.in पोर्टल पर लाभार्थी के रूप में पंजीकरण करें।",
      "DPR, भूमि विवरण अपलोड करें और बैंक चुनें।",
      "ऑनलाइन बैंक स्वीकृति और ब्याज अनुदान की स्थिति ट्रैक करें।",
    ],
    officialUrl: "https://agriinfra.dac.gov.in/",
    officialPortalLabel: "agriinfra.dac.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "smam",
    name: "Sub-Mission on Agricultural Mechanization (SMAM)",
    nameHi: "कृषि यंत्रीकरण उप-मिशन (SMAM)",
    shortCode: "SMAM",
    category: "Market & Infrastructure",
    level: "Central",
    stateScope: "All India",
    benefitSummary:
      "Subsidies on tractors, rotavators, seed drills & Custom Hiring Centres",
    benefitSummaryHi:
      "ट्रैक्टर, रोटावेटर, सीड ड्रिल और कस्टम हायरिंग सेंटर पर अनुदान",
    description:
      "Expands access to modern farm machinery for small and marginal farmers via individual equipment subsidies and village Custom Hiring Centres (CHCs).",
    descriptionHi:
      "लघु एवं सीमांत किसानों तक आधुनिक कृषि यंत्र पहुंचाने और कस्टम हायरिंग सेंटर स्थापित करने की योजना।",
    eligibility: [
      "Individual farmers (higher subsidy for SC/ST, women, and small/marginal farmers) and FPOs/Cooperatives for CHCs.",
    ],
    eligibilityHi: [
      "व्यक्तिगत किसान (लघु/सीमांत, महिला व आरक्षित वर्ग को अतिरिक्त छूट) तथा CHC हेतु FPO/सहकारी समितियां।",
    ],
    documents: [
      "Aadhaar Card",
      "Land Record (Khatauni)",
      "Bank Passbook",
      "Caste Certificate (if applicable)",
    ],
    documentsHi: [
      "आधार कार्ड",
      "भूमि दस्तावेज़ (खतौनी)",
      "बैंक पासबुक",
      "जाति प्रमाण पत्र (यदि लागू हो)",
    ],
    applicationSteps: [
      "Visit agrimachinery.nic.in or your state DBT farm mechanization portal.",
      "Select machinery category and approved dealer.",
      "Upload documents and obtain approval before purchasing equipment.",
    ],
    applicationStepsHi: [
      "agrimachinery.nic.in या राज्य कृषि यंत्र DBT पोर्टल पर जाएं।",
      "वांछित कृषि यंत्र और पंजीकृत डीलर का चयन करें।",
      "दस्तावेज़ अपलोड करें और क्रय स्वीकृति प्राप्त करें।",
    ],
    officialUrl: "https://agrimachinery.nic.in/",
    officialPortalLabel: "agrimachinery.nic.in",
    lastVerifiedDate: "2026-12-16",
  },
  {
    id: "mp-kisan-kalyan",
    name: "Mukhyamantri Kisan Kalyan Yojana (Madhya Pradesh)",
    nameHi: "मुख्यमंत्री किसान कल्याण योजना (मध्य प्रदेश)",
    shortCode: "MMKKY",
    category: "Income Support",
    level: "State",
    stateScope: "Madhya Pradesh",
    benefitSummary:
      "Additional ₹6,000/year state top-up for PM-KISAN beneficiaries in MP",
    benefitSummaryHi:
      "मप्र के पीएम-किसान लाभार्थी किसानों को राज्य की ओर से ₹6,000/वर्ष अतिरिक्त सहायता",
    description:
      "State top-up income assistance complementing PM-KISAN for eligible Madhya Pradesh farmer families.",
    descriptionHi:
      "मध्य प्रदेश के पात्र पीएम-किसान लाभार्थी परिवारों को राज्य सरकार की अतिरिक्त आय सहायता योजना।",
    eligibility: [
      "Resident farmer of Madhya Pradesh actively enrolled and verified under PM-KISAN.",
    ],
    eligibilityHi: [
      "मध्य प्रदेश के निवासी किसान जो पीएम-किसान योजना में सक्रिय और सत्यापित हों।",
    ],
    documents: [
      "PM-KISAN Registration / Aadhaar",
      "Samagra ID",
      "MP Land Record (Bhu-Abhilekh)",
    ],
    documentsHi: [
      "पीएम-किसान पंजीकरण / आधार",
      "समग्र आईडी",
      "मध्य प्रदेश भू-अभिलेख रिकॉर्ड",
    ],
    applicationSteps: [
      "Ensure active PM-KISAN e-KYC and Samagra-Aadhaar linking.",
      "Verify beneficiary status via MP SAARA portal (saara.mp.gov.in) or local Patwari.",
    ],
    applicationStepsHi: [
      "पीएम-किसान ई-केवाईसी और समग्र-आधार लिंकिंग सुनिश्चित करें।",
      "MP SAARA पोर्टल (saara.mp.gov.in) या पटवारी के माध्यम से स्थिति जांचें।",
    ],
    officialUrl: "https://saara.mp.gov.in/",
    officialPortalLabel: "saara.mp.gov.in",
    lastVerifiedDate: "2026-12-16",
  },
];
