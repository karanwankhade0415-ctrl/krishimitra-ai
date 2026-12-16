export interface DistrictLocation {
  name: string;
  nameHi: string;
  lat: number;
  lon: number;
}

export interface StateLocations {
  state: string;
  stateHi: string;
  districts: DistrictLocation[];
}

export const INDIA_STATES_DISTRICTS: StateLocations[] = [
  {
    state: "Madhya Pradesh",
    stateHi: "मध्य प्रदेश",
    districts: [
      { name: "Indore", nameHi: "इंदौर", lat: 22.7196, lon: 75.8577 },
      { name: "Bhopal", nameHi: "भोपाल", lat: 23.2599, lon: 77.4126 },
      { name: "Sehore", nameHi: "सीहोर", lat: 23.203, lon: 77.0844 },
      { name: "Ujjain", nameHi: "उज्जैन", lat: 23.1765, lon: 75.7885 },
      { name: "Vidisha", nameHi: "विदिशा", lat: 23.5251, lon: 77.8081 },
      { name: "Jabalpur", nameHi: "जबलपुर", lat: 23.1815, lon: 79.9864 },
      { name: "Narmadapuram", nameHi: "नर्मदापुरम", lat: 22.747, lon: 77.727 },
      { name: "Sagar", nameHi: "सागर", lat: 23.8388, lon: 78.7378 },
      { name: "Satna", nameHi: "सतना", lat: 24.6005, lon: 80.8322 },
      { name: "Gwalior", nameHi: "ग्वालियर", lat: 26.2183, lon: 78.1828 },
    ],
  },
  {
    state: "Maharashtra",
    stateHi: "महाराष्ट्र",
    districts: [
      { name: "Nashik", nameHi: "नाशिक", lat: 19.9975, lon: 73.7898 },
      { name: "Pune", nameHi: "पुणे", lat: 18.5204, lon: 73.8567 },
      { name: "Nagpur", nameHi: "नागपुर", lat: 21.1458, lon: 79.0882 },
      { name: "Ahilyanagar", nameHi: "अहिल्यानगर", lat: 19.0948, lon: 74.748 },
      { name: "Chhatrapati Sambhajinagar", nameHi: "छत्रपति संभाजीनगर", lat: 19.8762, lon: 75.3433 },
      { name: "Kolhapur", nameHi: "कोल्हापुर", lat: 16.705, lon: 74.2433 },
      { name: "Solapur", nameHi: "सोलापुर", lat: 17.6599, lon: 75.9064 },
      { name: "Amravati", nameHi: "अमरावती", lat: 20.932, lon: 77.7523 },
    ],
  },
  {
    state: "Punjab",
    stateHi: "पंजाब",
    districts: [
      { name: "Ludhiana", nameHi: "लुधियाना", lat: 30.901, lon: 75.8573 },
      { name: "Amritsar", nameHi: "अमृतसर", lat: 31.634, lon: 74.8723 },
      { name: "Patiala", nameHi: "पटियाला", lat: 30.3398, lon: 76.3869 },
      { name: "Bathinda", nameHi: "बठिंडा", lat: 30.211, lon: 74.9455 },
      { name: "Jalandhar", nameHi: "जालंधर", lat: 31.326, lon: 75.5762 },
      { name: "Sangrur", nameHi: "संगरूर", lat: 30.2458, lon: 75.8421 },
    ],
  },
  {
    state: "Haryana",
    stateHi: "हरियाणा",
    districts: [
      { name: "Karnal", nameHi: "करनाल", lat: 29.6857, lon: 76.9905 },
      { name: "Hisar", nameHi: "हिसार", lat: 29.1492, lon: 75.7217 },
      { name: "Sirsa", nameHi: "सिरसा", lat: 29.5349, lon: 75.0289 },
      { name: "Kurukshetra", nameHi: "कुरुक्षेत्र", lat: 29.9695, lon: 76.8783 },
      { name: "Rohtak", nameHi: "रोहतक", lat: 28.8955, lon: 76.6066 },
    ],
  },
  {
    state: "Uttar Pradesh",
    stateHi: "उत्तर प्रदेश",
    districts: [
      { name: "Lucknow", nameHi: "लखनऊ", lat: 26.8467, lon: 80.9462 },
      { name: "Varanasi", nameHi: "वाराणसी", lat: 25.3176, lon: 82.9739 },
      { name: "Meerut", nameHi: "मेरठ", lat: 28.9845, lon: 77.7064 },
      { name: "Agra", nameHi: "आगरा", lat: 27.1767, lon: 78.0081 },
      { name: "Kanpur Nagar", nameHi: "कानपुर नगर", lat: 26.4499, lon: 80.3319 },
      { name: "Prayagraj", nameHi: "प्रयागराज", lat: 25.4358, lon: 81.8463 },
      { name: "Gorakhpur", nameHi: "गोरखपुर", lat: 26.7606, lon: 83.3732 },
      { name: "Bareilly", nameHi: "बरेली", lat: 28.367, lon: 79.4304 },
    ],
  },
  {
    state: "Rajasthan",
    stateHi: "राजस्थान",
    districts: [
      { name: "Jaipur", nameHi: "जयपुर", lat: 26.9124, lon: 75.7873 },
      { name: "Kota", nameHi: "कोटा", lat: 25.2138, lon: 75.8648 },
      { name: "Sri Ganganagar", nameHi: "श्री गंगानगर", lat: 29.9038, lon: 73.8772 },
      { name: "Jodhpur", nameHi: "जोधपुर", lat: 26.2389, lon: 73.0243 },
      { name: "Udaipur", nameHi: "उदयपुर", lat: 24.5854, lon: 73.7125 },
      { name: "Bikaner", nameHi: "बीकानेर", lat: 28.0229, lon: 73.3119 },
    ],
  },
  {
    state: "Gujarat",
    stateHi: "गुजरात",
    districts: [
      { name: "Ahmedabad", nameHi: "अहमदाबाद", lat: 23.0225, lon: 72.5714 },
      { name: "Rajkot", nameHi: "राजकोट", lat: 22.3039, lon: 70.8022 },
      { name: "Anand", nameHi: "आणंद", lat: 22.5645, lon: 72.9289 },
      { name: "Surat", nameHi: "सूरत", lat: 21.1702, lon: 72.8311 },
      { name: "Junagadh", nameHi: "जूनागढ़", lat: 21.5222, lon: 70.4579 },
      { name: "Banaskantha", nameHi: "बनासकांठा", lat: 24.1724, lon: 72.4346 },
    ],
  },
  {
    state: "Karnataka",
    stateHi: "कर्नाटक",
    districts: [
      { name: "Bengaluru Rural", nameHi: "बेंगलुरु ग्रामीण", lat: 13.2846, lon: 77.6078 },
      { name: "Mysuru", nameHi: "मैसूरु", lat: 12.2958, lon: 76.6394 },
      { name: "Belagavi", nameHi: "बेलगावी", lat: 15.8497, lon: 74.4977 },
      { name: "Dharwad", nameHi: "धारवाड़", lat: 15.4589, lon: 75.0078 },
      { name: "Mandya", nameHi: "मंड्या", lat: 12.5218, lon: 76.8951 },
    ],
  },
  {
    state: "Tamil Nadu",
    stateHi: "तमिलनाडु",
    districts: [
      { name: "Thanjavur", nameHi: "तंजावुर", lat: 10.787, lon: 79.1378 },
      { name: "Coimbatore", nameHi: "कोयंबटूर", lat: 11.0168, lon: 76.9558 },
      { name: "Madurai", nameHi: "मदुरै", lat: 9.9252, lon: 78.1198 },
      { name: "Erode", nameHi: "इरोड", lat: 11.341, lon: 77.7172 },
      { name: "Salem", nameHi: "सेलम", lat: 11.6643, lon: 78.146 },
    ],
  },
  {
    state: "Andhra Pradesh",
    stateHi: "आंध्र प्रदेश",
    districts: [
      { name: "Guntur", nameHi: "गुंटूर", lat: 16.3067, lon: 80.4365 },
      { name: "East Godavari", nameHi: "पूर्वी गोदावरी", lat: 17.0005, lon: 81.804 },
      { name: "Kurnool", nameHi: "कर्नूल", lat: 15.8281, lon: 78.0373 },
      { name: "Krishna", nameHi: "कृष्णा", lat: 16.61, lon: 80.7214 },
    ],
  },
  {
    state: "Telangana",
    stateHi: "तेलंगाना",
    districts: [
      { name: "Warangal", nameHi: "वारंगल", lat: 17.9689, lon: 79.5941 },
      { name: "Nizamabad", nameHi: "निजामाबाद", lat: 18.6725, lon: 78.0941 },
      { name: "Karimnagar", nameHi: "करिमनगर", lat: 18.4386, lon: 79.1288 },
      { name: "Khammam", nameHi: "खम्मम", lat: 17.2473, lon: 80.1514 },
    ],
  },
  {
    state: "Bihar",
    stateHi: "बिहार",
    districts: [
      { name: "Patna", nameHi: "पटना", lat: 25.5941, lon: 85.1376 },
      { name: "Muzaffarpur", nameHi: "मुजफ्फरपुर", lat: 26.1197, lon: 85.391 },
      { name: "Purnia", nameHi: "पूर्णिया", lat: 25.7771, lon: 87.4753 },
      { name: "Bhagalpur", nameHi: "भागलपुर", lat: 25.2425, lon: 86.9842 },
      { name: "Gaya", nameHi: "गया", lat: 24.7914, lon: 85.0002 },
    ],
  },
  {
    state: "West Bengal",
    stateHi: "पश्चिम बंगाल",
    districts: [
      { name: "Purba Bardhaman", nameHi: "पूर्व बर्दवान", lat: 23.2324, lon: 87.8615 },
      { name: "Hooghly", nameHi: "हुगली", lat: 22.8963, lon: 88.2461 },
      { name: "Nadia", nameHi: "नदिया", lat: 23.471, lon: 88.5565 },
      { name: "Murshidabad", nameHi: "मुर्शिदाबाद", lat: 24.1759, lon: 88.2802 },
    ],
  },
  {
    state: "Chhattisgarh",
    stateHi: "छत्तीसगढ़",
    districts: [
      { name: "Raipur", nameHi: "रायपुर", lat: 21.2514, lon: 81.6296 },
      { name: "Bilaspur", nameHi: "बिलासपुर", lat: 22.0797, lon: 82.1409 },
      { name: "Durg", nameHi: "दुर्ग", lat: 21.1904, lon: 81.2849 },
      { name: "Dhamtari", nameHi: "धमतरी", lat: 20.7072, lon: 81.5498 },
    ],
  },
  {
    state: "Odisha",
    stateHi: "ओडिशा",
    districts: [
      { name: "Cuttack", nameHi: "कटक", lat: 20.4625, lon: 85.883 },
      { name: "Sambalpur", nameHi: "संबलपुर", lat: 21.4669, lon: 83.9812 },
      { name: "Bargarh", nameHi: "बरगढ़", lat: 21.335, lon: 83.621 },
    ],
  },
];

export function findDistrictCoordinates(
  stateName: string,
  districtName: string
): { lat: number; lon: number } {
  const st = INDIA_STATES_DISTRICTS.find(
    (s) => s.state.toLowerCase() === stateName.toLowerCase()
  );
  const dist = st?.districts.find(
    (d) => d.name.toLowerCase() === districtName.toLowerCase()
  );
  if (dist) return { lat: dist.lat, lon: dist.lon };
  if (st?.districts[0]) return { lat: st.districts[0].lat, lon: st.districts[0].lon };
  return { lat: 22.7196, lon: 75.8577 };
}
