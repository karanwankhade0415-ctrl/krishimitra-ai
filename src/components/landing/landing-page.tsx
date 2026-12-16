"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronDown,
  CloudSun,
  Coins,
  Droplets,
  FlaskConical,
  Globe,
  Landmark,
  Leaf,
  MapPin,
  Moon,
  ShieldCheck,
  Sparkles,
  Sprout,
  Store,
  Sun,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { HeroIllustration } from "@/components/landing/hero-illustration";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function LandingPage() {
  const { t, language, toggleLanguage, theme, toggleTheme, pick } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const features = [
    {
      icon: Bot,
      title: pick("Multilingual AI Assistant", "बहुभाषी AI कृषि सहायक"),
      desc: pick(
        "Ask farming questions in English, Hindi, or Hinglish with voice input and speech playback.",
        "अंग्रेजी, हिन्दी या हिंग्लिश में वॉइस इनपुट और स्पीच प्लेबैक के साथ सवाल पूछें।"
      ),
      href: "/assistant",
    },
    {
      icon: Camera,
      title: pick("AI Leaf Disease Detection", "AI फसल रोग पहचान"),
      desc: pick(
        "Upload or capture leaf photos with Gemini Vision. Honest uncertainty reporting if image quality is unclear.",
        "पत्तियों की फोटो अपलोड करें या कैमरे से खींचें। अनिश्चित होने पर स्पष्ट चेतावनी के साथ सुरक्षा सलाह।"
      ),
      href: "/disease-detection",
    },
    {
      icon: Sprout,
      title: pick("Smart Crop Advisor", "स्मार्ट फसल सलाहकार"),
      desc: pick(
        "Tailored Kharif, Rabi & Zaid recommendations using soil pH, NPK, irrigation, and district climate.",
        "मिट्टी pH, NPK, सिंचाई और जिले के मौसम के अनुसार खरीफ, रबी व जायद फसल सुझाव।"
      ),
      href: "/crop-recommendation",
    },
    {
      icon: FlaskConical,
      title: pick("Soil & Fertilizer Advisor", "मृदा और उर्वरक सलाहकार"),
      desc: pick(
        "Analyze NPK inputs or upload a soil test report for balanced nutrient guidance and safety notes.",
        "NPK मान दर्ज करें या मृदा जांच रिपोर्ट अपलोड कर संतुलित पोषण और सुरक्षा मार्गदर्शन पाएं।"
      ),
      href: "/fertilizer-advisor",
    },
    {
      icon: CloudSun,
      title: pick("Live Weather & Farm Alerts", "लाइव मौसम और कृषि अलर्ट"),
      desc: pick(
        "7-day Open-Meteo forecast, rain probability, wind spraying windows, heat/frost alerts & interactive map.",
        "7-दिन का लाइव पूर्वानुमान, बारिश संभावना, छिड़काव समय और इंटरैक्टिव मानचित्र।"
      ),
      href: "/weather",
    },
    {
      icon: Store,
      title: pick("Live AGMARKNET Mandi Tracker", "लाइव मंडी भाव ट्रैकर"),
      desc: pick(
        "Search crops and compare minimum, maximum, and modal prices across mandis with transparent source timestamps.",
        "विभिन्न मंडियों में न्यूनतम, अधिकतम और मॉडल भाव की तुलना एवं ताज़ा अपडेट तिथि।"
      ),
      href: "/mandi-prices",
    },
    {
      icon: Landmark,
      title: pick("Verified Govt Schemes", "सत्यापित सरकारी योजनाएं"),
      desc: pick(
        "Search PM-KISAN, PMFBY, KCC, Soil Health Card, PMKSY & e-NAM with checklists and official portal links.",
        "पीएम-किसान, फसल बीमा, केसीसी, मृदा स्वास्थ्य कार्ड और सिंचाई योजनाओं की पात्रता व लिंक।"
      ),
      href: "/schemes",
    },
    {
      icon: Droplets,
      title: pick("Smart Irrigation Scheduler", "स्मार्ट सिंचाई सलाहकार"),
      desc: pick(
        "Crop-stage ET₀ water requirement estimates integrated with 7-day rain probabilities to save water.",
        "आगामी वर्षा संभावना और फसल की अवस्था के आधार पर पानी बचाने वाला सिंचाई शेड्यूल।"
      ),
      href: "/irrigation",
    },
    {
      icon: Coins,
      title: pick("Multi-Plot Farm & Expense Ledger", "खेत प्लॉट एवं खर्च खाता"),
      desc: pick(
        "Manage multiple fields, track active crops, harvest timelines, farm expenses, and download PDF/CSV reports.",
        "एक से अधिक खेतों, सक्रिय फसलों, खर्च-आय और फसल कैलेंडर का पूरा हिसाब रखें।"
      ),
      href: "/my-farm",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      title: pick("Register Your Farm Profile", "अपना खेत प्रोफ़ाइल बनाएं"),
      desc: pick(
        "Sign up securely with Supabase Auth and add your state, district, plots, soil type, and irrigation source.",
        "सुरक्षित लॉगिन करें और राज्य, जिला, खेत क्षेत्रफल, मिट्टी और सिंचाई स्रोत जोड़ें।"
      ),
    },
    {
      step: "02",
      title: pick("Connect Live Local Signals", "लाइव मौसम व डेटा जोड़ें"),
      desc: pick(
        "Open-Meteo live forecasts, ET₀ evapotranspiration, and AGMARKNET mandi feeds sync automatically to your location.",
        "आपके जिले का लाइव मौसम, वर्षा अलर्ट और मंडी भाव स्वतः डैशबोर्ड से जुड़ जाते हैं।"
      ),
    },
    {
      step: "03",
      title: pick("Consult Specialized AI Tools", "AI टूल्स से सटीक सलाह पाएं"),
      desc: pick(
        "Scan leaf photos, compare crop profitability assumptions, ask voice questions in Hindi/Hinglish, or optimize irrigation.",
        "पत्ती स्कैन करें, फसल लाभ अनुमान देखें, या हिन्दी/अंग्रेजी में AI सहायक से पूछें।"
      ),
    },
    {
      step: "04",
      title: pick("Track Harvest & Profitability", "कटाई व मुनाफे का हिसाब रखें"),
      desc: pick(
        "Log activities and input costs, follow your crop calendar, and export clean farm reports anytime.",
        "खेती की गतिविधियां और खर्च दर्ज करें और कभी भी पूरी रिपोर्ट डाउनलोड करें।"
      ),
    },
  ];

  const testimonials = [
    {
      name: "Maheshwar Verma",
      location: "Sehore, Madhya Pradesh",
      crop: "Wheat & Soybean (8 Acres)",
      quote:
        "Having live spraying window alerts alongside Soil Health Card reminders helped us avoid wasting foliar sprays right before unexpected evening showers.",
    },
    {
      name: "Gurpreet Singh Gill",
      location: "Ludhiana, Punjab",
      crop: "Paddy & Wheat (14 Acres)",
      quote:
        "Tracking per-acre fertilizer and diesel expenses across two plots made end-of-season profit analysis clear for our family.",
    },
    {
      name: "Sunita Deshmukh",
      location: "Nashik, Maharashtra",
      crop: "Onion & Tomato (5 Acres)",
      quote:
        "Being able to speak questions in Hindi and inspect leaf spots quickly before consulting our local KVK agronomist saves critical time.",
    },
  ];

  const faqs = [
    {
      q: pick(
        "Are AI diagnoses and crop recommendations guaranteed?",
        "क्या AI रोग पहचान और फसल सलाह 100% गारंटीशुदा होती है?"
      ),
      a: pick(
        "No. KrishiMitra AI is designed as an intelligent decision-support companion. If a leaf photo is unclear, the system explicitly reports uncertainty rather than guessing. Always confirm critical chemical dosages, seed choices, and insurance deadlines with your local Krishi Vigyan Kendra (KVK) or agronomist.",
        "नहीं। कृषिमित्र AI एक निर्णय-सहायक मंच है। यदि फोटो धुंधली हो तो यह गलत अनुमान लगाने के बजाय स्पष्ट रूप से अनिश्चितता बताता है। किसी भी रासायनिक छिड़काव या बड़े निर्णय से पहले नजदीकी KVK या कृषि विशेषज्ञ से पुष्टि जरूर करें।"
      ),
    },
    {
      q: pick(
        "Where do live weather forecasts and mandi prices come from?",
        "लाइव मौसम और मंडी भाव का डेटा कहां से आता है?"
      ),
      a: pick(
        "Live weather and 7-day forecasts come directly from Open-Meteo (requiring no API key). Live mandi prices connect to India's official AGMARKNET dataset via data.gov.in when DATA_GOV_API_KEY is configured—we never display fabricated live mandi rates.",
        "लाइव मौसम डेटा Open-Meteo API से आता है। लाइव मंडी भाव भारत सरकार के आधिकारिक AGMARKNET (data.gov.in) डेटासेट से जुड़ते हैं—हम कभी भी नकली लाइव भाव नहीं दिखाते।"
      ),
    },
    {
      q: pick(
        "Can I try the dashboard before configuring Supabase or API keys?",
        "क्या मैं Supabase या API Key सेटअप करने से पहले प्लेटफ़ॉर्म देख सकता हूं?"
      ),
      a: pick(
        "Yes! On the Sign In page, if Supabase keys are not yet configured, you can enter Demo Preview Mode with clearly labeled sample records while exploring all workflows, live Open-Meteo weather, verified schemes, and farm management tools.",
        "हां! यदि Supabase कॉन्फ़िगर नहीं है तो आप लॉगिन पेज से स्पष्ट रूप से लेबल किए गए डेमो प्रीव्यू मोड में प्रवेश कर सकते हैं।"
      ),
    },
    {
      q: pick(
        "Is my farm data private?",
        "क्या मेरे खेत और खर्च का डेटा निजी रहता है?"
      ),
      a: pick(
        "Yes. Our Supabase PostgreSQL schema enforces strict Row Level Security (RLS) on every farmer table so authenticated farmers can only read and modify their own plots, crops, scans, chats, and expenses.",
        "हां। हमारे Supabase डेटाबेस में हर तालिका पर Row Level Security (RLS) लागू है, जिससे केवल आप ही अपने खेत, फसल और खर्च का डेटा देख सकते हैं।"
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col agri-mesh">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-green-700 text-white shadow-sm group-hover:scale-105 transition-transform">
              <Sprout className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="text-base sm:text-lg font-bold tracking-tight">
                {t.brandName}
              </span>
              <span className="hidden sm:block text-[11px] text-muted-foreground">
                {t.brandTagline}
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">
              {pick("Features", "विशेषताएं")}
            </a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">
              {pick("How It Works", "कैसे काम करता है")}
            </a>
            <a href="#ai-tools" className="hover:text-foreground transition-colors">
              {pick("AI Suite", "AI टूल्स")}
            </a>
            <a href="#faq" className="hover:text-foreground transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className="gap-1.5"
            >
              <Globe className="h-4 w-4" />
              <span>{language === "en" ? "हिन्दी" : "English"}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Link href="/login" className="hidden sm:inline-flex">
              <Button variant="outline" size="sm">
                {t.nav.login}
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">{t.landing.getStarted}</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <Badge className="px-3.5 py-1 text-xs">
                <Sparkles className="h-3.5 w-3.5" />
                {t.landing.badge}
              </Badge>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.12] text-foreground">
                {t.landing.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                {t.landing.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/register">
                  <Button size="lg" className="gap-2 shadow-glow">
                    {t.landing.getStarted}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#features">
                  <Button variant="outline" size="lg">
                    {t.landing.exploreFeatures}
                  </Button>
                </a>
                <Link href="/login">
                  <Button variant="ghost" size="lg">
                    {pick("Farmer Login", "किसान लॉगिन")}
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/70 max-w-lg">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    15+
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {pick("Integrated Modules", "संपूर्ण कृषि मॉड्यूल")}
                  </p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    EN / HI
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {pick("Voice & Text AI", "वॉइस और टेक्स्ट AI")}
                  </p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    RLS
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {pick("Private Farm Data", "सुरक्षित किसान डेटा")}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <HeroIllustration />
            </motion.div>
          </div>
        </section>

        {/* Feature Showcase */}
        <section id="features" className="py-16 sm:py-20 border-t border-border/60 bg-background/50">
          <div className="container mx-auto px-4 sm:px-6 space-y-10">
            <div className="max-w-2xl space-y-2.5">
              <Badge variant="secondary">
                {pick("Complete Smart-Farm Suite", "संपूर्ण स्मार्ट खेती प्लेटफ़ॉर्म")}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                {t.landing.featuresTitle}
              </h2>
              <p className="text-muted-foreground">
                {pick(
                  "Built from the ground up with real-time Open-Meteo weather, official AGMARKNET integration, verified government schemes, and responsible Gemini AI guidance.",
                  "लाइव मौसम, आधिकारिक मंडी डेटा, सरकारी योजनाओं और जिम्मेदार AI मार्गदर्शन के साथ निर्मित।"
                )}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((feat, index) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                  >
                    <Card className="h-full glass-card hover:border-emerald-500/40 hover:-translate-y-0.5">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
                            <Icon className="h-5 w-5" />
                          </span>
                          <Link
                            href={feat.href}
                            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                          >
                            {pick("Open", "खोलें")}
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <CardTitle className="pt-2">{feat.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {feat.desc}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2.5">
              <Badge>{pick("Simple Workflow", "सरल प्रक्रिया")}</Badge>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                {t.landing.howItWorksTitle}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {howItWorks.map((item) => (
                <Card key={item.step} className="glass-card relative overflow-hidden">
                  <CardContent className="p-6 space-y-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-green-700 text-white font-mono text-sm font-bold">
                      {item.step}
                    </span>
                    <h3 className="text-base font-bold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive AI Tools Showcase */}
        <section id="ai-tools" className="py-16 sm:py-20 border-y border-border/60 bg-background/60">
          <div className="container mx-auto px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl space-y-2">
              <Badge variant="amber">
                <Sparkles className="h-3.5 w-3.5" />
                {pick("Powered by Google Gemini API", "Google Gemini API द्वारा संचालित")}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                {t.landing.aiSuiteTitle}
              </h2>
            </div>

            <Tabs defaultValue="assistant" className="w-full">
              <TabsList className="w-full sm:w-auto">
                <TabsTrigger value="assistant">
                  {pick("AI Voice Chat", "AI वॉइस चैट")}
                </TabsTrigger>
                <TabsTrigger value="vision">
                  {pick("Leaf Vision Scan", "पत्ती रोग स्कैन")}
                </TabsTrigger>
                <TabsTrigger value="crop">
                  {pick("Crop & Soil AI", "फसल एवं मृदा AI")}
                </TabsTrigger>
                <TabsTrigger value="irrigation">
                  {pick("Smart Irrigation", "स्मार्ट सिंचाई")}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="assistant">
                <Card className="glass-card">
                  <CardContent className="p-6 grid md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold">
                        {pick(
                          "Conversational Hindi, Hinglish & English Agronomist",
                          "हिन्दी, हिंग्लिश और अंग्रेजी में कृषि संवाद"
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pick(
                          "Maintains conversation history per farmer, understands your district and active crops, supports voice dictation & audio replies, and never disguises uncertain estimates as guarantees.",
                          "किसान के जिले और सक्रिय फसलों के संदर्भ में बातचीत याद रखता है, वॉइस इनपुट व ऑडियो जवाब देता है।"
                        )}
                      </p>
                      <Link href="/assistant" className="inline-flex">
                        <Button className="gap-2">
                          {pick("Launch AI Assistant", "AI सहायक खोलें")}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                    <div className="rounded-2xl border bg-muted/50 p-4 space-y-3 text-sm">
                      <div className="rounded-xl bg-emerald-600 text-white px-3.5 py-2.5 ml-auto max-w-[85%]">
                        &ldquo;Mere gehu me peeli pattiyan dikh rahi hain, CRI ke baad kya check karun?&rdquo;
                      </div>
                      <div className="rounded-xl bg-background border px-3.5 py-2.5 mr-auto max-w-[92%] space-y-1.5">
                        <p className="font-semibold text-emerald-700 dark:text-emerald-300 text-xs">
                          KrishiMitra AI (Hinglish Guidance)
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          1. Check karein ki field me paani jama toh nahi hua (waterlogging yellowing).
                          2. Agar neeche ki pattiyan peeli hain toh Nitrogen deficiency ho sakti hai; agar nayi pattiyan halki hain toh Sulfur/Zinc check karein.
                          3. Exact matra Soil Health Card ke hisab se dein aur KVK se verify karein.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="vision">
                <Card className="glass-card">
                  <CardContent className="p-6 grid md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold">
                        {pick(
                          "Honest Leaf Disease Screening with Camera Support",
                          "कैमरा सपोर्ट के साथ ईमानदार पत्ती रोग जांच"
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pick(
                          "Snap or upload a clear close-up photo. Gemini Vision highlights visible symptoms, preventive steps, IPM guidance, and safety PPE warnings—and explicitly alerts you if an image is too unclear to diagnose.",
                          "साफ फोटो लें या अपलोड करें। AI लक्षण, बचाव, सुरक्षित उपचार और चेतावनी दिखाता है।"
                        )}
                      </p>
                      <Link href="/disease-detection" className="inline-flex">
                        <Button className="gap-2">
                          {pick("Open Disease Scanner", "रोग स्कैनर खोलें")}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                    <div className="rounded-2xl border bg-muted/40 p-4 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">Structured Safety Output</span>
                        <Badge>IPM First</Badge>
                      </div>
                      <ul className="space-y-1.5 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          Explicit confidence & uncertainty check (no fabricated guesses)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          Visible symptom checklist & preventive sanitation
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          PPE safety warnings & pre-harvest interval reminders
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="crop">
                <Card className="glass-card">
                  <CardContent className="p-6 grid md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold">
                        {pick(
                          "Crop & Fertilizer Planning Grounded in Soil Data",
                          "मिट्टी परीक्षण आधारित फसल और खाद सलाह"
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pick(
                          "Enter soil type, pH, optional NPK, irrigation access, and season—or upload a Soil Health Card photo—to view crop choices, risk notes, and transparent profitability assumptions.",
                          "मिट्टी के प्रकार, pH, NPK या मृदा जांच रिपोर्ट से फसल चुनाव, जोखिम और अनुमानित लाभ देखें।"
                        )}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Link href="/crop-recommendation">
                          <Button className="gap-2">
                            {pick("Crop Advisor", "फसल सलाहकार")}
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Link href="/fertilizer-advisor">
                          <Button variant="outline">
                            {pick("Fertilizer Advisor", "उर्वरक सलाहकार")}
                          </Button>
                        </Link>
                      </div>
                    </div>
                    <div className="rounded-2xl border bg-muted/40 p-4 space-y-2 text-xs text-muted-foreground">
                      <p className="font-semibold text-foreground">
                        What every recommendation includes:
                      </p>
                      <p>• Season fit, cultivation duration & water needs</p>
                      <p>• Cost & revenue estimates with explicitly stated assumptions</p>
                      <p>• Weather, pest & market price volatility risk disclosures</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="irrigation">
                <Card className="glass-card">
                  <CardContent className="p-6 grid md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold">
                        {pick(
                          "Rain-Aware 7-Day Irrigation Scheduling",
                          "बारिश पूर्वानुमान आधारित 7-दिन सिंचाई योजना"
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pick(
                          "Combines Open-Meteo FAO reference evapotranspiration (ET₀), crop growth stage coefficients, soil retention, and upcoming rain probability so you irrigate only when needed.",
                          "Open-Meteo ET₀ और आगामी बारिश संभावना के अनुसार पानी और बिजली/डीजल बचाने वाला सिंचाई शेड्यूल।"
                        )}
                      </p>
                      <Link href="/irrigation" className="inline-flex">
                        <Button className="gap-2">
                          {pick("Plan Irrigation", "सिंचाई योजना बनाएं")}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                    <div className="rounded-2xl border bg-muted/40 p-4 space-y-2 text-xs text-muted-foreground">
                      <p className="font-semibold text-foreground">
                        Smart Water Conservation Checks:
                      </p>
                      <p>• Automatically flags days to hold irrigation ahead of rainfall</p>
                      <p>• Adjusts estimates for Drip, Sprinkler & Flood irrigation</p>
                      <p>• Direct link to PMKSY Per Drop More Crop subsidy info</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Farmer Benefits */}
        <section className="py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 space-y-10">
            <div className="max-w-2xl space-y-2">
              <Badge>{pick("Why KrishiMitra AI", "कृषिमित्र AI क्यों चुनें")}</Badge>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                {t.landing.benefitsTitle}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: ShieldCheck,
                  title: pick("Zero Fake Numbers", "सटीक और पारदर्शी डेटा"),
                  desc: pick(
                    "Live Open-Meteo weather, verified government links, and honest AI uncertainty notices—never disguised mock data.",
                    "असली Open-Meteo मौसम, सत्यापित सरकारी लिंक और स्पष्ट AI सीमाएं।"
                  ),
                },
                {
                  icon: TrendingUp,
                  title: pick("Better Input Economics", "बेहतर लागत नियंत्रण"),
                  desc: pick(
                    "Track seed, fertilizer, and labor spend per plot alongside mandi price comparisons.",
                    "प्रति प्लॉट खाद-बीज खर्च और मंडी भाव की सीधी तुलना।"
                  ),
                },
                {
                  icon: MapPin,
                  title: pick("District-Level Context", "स्थानीय कृषि संदर्भ"),
                  desc: pick(
                    "Preloaded with major agricultural districts across 15 Indian states plus global location search.",
                    "भारत के प्रमुख राज्यों व जिलों के निर्देशांक और खोज सुविधा।"
                  ),
                },
                {
                  icon: Calendar,
                  title: pick("Season-Long Planning", "पूरे सीजन की योजना"),
                  desc: pick(
                    "From pre-sowing soil sampling to Kharif/Rabi harvest readiness and printable reports.",
                    "बुवाई से कटाई तक फसल कैलेंडर और डाउनलोड करने योग्य रिपोर्ट।"
                  ),
                },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <Card key={b.title} className="glass-card">
                    <CardContent className="p-6 space-y-3">
                      <Icon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                      <h3 className="font-bold">{b.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {b.desc}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sample Testimonials (Clearly Labelled) */}
        <section className="py-16 sm:py-20 border-t border-border/60 bg-background/50">
          <div className="container mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <Badge variant="amber">
                  {pick("Sample Showcase Content", "नमूना अनुभव")}
                </Badge>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                  {t.landing.testimonialsTitle}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {t.landing.testimonialsDisclaimer}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {testimonials.map((item) => (
                <Card key={item.name} className="glass-card">
                  <CardContent className="p-6 space-y-4">
                    <Badge variant="outline" className="text-[11px]">
                      {pick("Sample Testimonial", "सैंपल अनुभव")}
                    </Badge>
                    <p className="text-sm leading-relaxed text-foreground/90">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="pt-2 border-t border-border/60">
                      <p className="text-sm font-bold">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.location} • {item.crop}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl space-y-8">
            <div className="text-center space-y-2">
              <Badge>{pick("Answers & Transparency", "स्पष्ट जानकारी")}</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {t.landing.faqTitle}
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <Card key={faq.q} className="glass-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-sm sm:text-base hover:bg-secondary/40 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen ? (
                      <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-3">
                        {faq.a}
                      </div>
                    ) : null}
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Professional Footer */}
      <footer className="border-t border-border/80 bg-card/80 py-12">
        <div className="container mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <Leaf className="h-4 w-4" />
                </span>
                <span className="font-bold text-base">{t.brandName}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.common.disclaimer}
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <p className="font-semibold">
                {pick("AI Modules", "AI टूल्स")}
              </p>
              <ul className="space-y-1.5 text-muted-foreground text-xs">
                <li>
                  <Link href="/assistant" className="hover:text-foreground">
                    {t.nav.assistant}
                  </Link>
                </li>
                <li>
                  <Link href="/disease-detection" className="hover:text-foreground">
                    {t.nav.diseaseDetection}
                  </Link>
                </li>
                <li>
                  <Link href="/crop-recommendation" className="hover:text-foreground">
                    {t.nav.cropRecommendation}
                  </Link>
                </li>
                <li>
                  <Link href="/fertilizer-advisor" className="hover:text-foreground">
                    {t.nav.fertilizerAdvisor}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2 text-sm">
              <p className="font-semibold">
                {pick("Live Farm Tools", "लाइव कृषि सेवाएं")}
              </p>
              <ul className="space-y-1.5 text-muted-foreground text-xs">
                <li>
                  <Link href="/weather" className="hover:text-foreground">
                    {t.nav.weather}
                  </Link>
                </li>
                <li>
                  <Link href="/mandi-prices" className="hover:text-foreground">
                    {t.nav.mandiPrices}
                  </Link>
                </li>
                <li>
                  <Link href="/schemes" className="hover:text-foreground">
                    {t.nav.schemes}
                  </Link>
                </li>
                <li>
                  <Link href="/irrigation" className="hover:text-foreground">
                    {t.nav.irrigation}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2 text-sm">
              <p className="font-semibold">{pick("Account", "खाता")}</p>
              <ul className="space-y-1.5 text-muted-foreground text-xs">
                <li>
                  <Link href="/login" className="hover:text-foreground">
                    {t.nav.login}
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-foreground">
                    {t.nav.register}
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-foreground">
                    {t.nav.dashboard}
                  </Link>
                </li>
                <li>
                  <Link href="/knowledge" className="hover:text-foreground">
                    {t.nav.knowledge}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} KrishiMitra AI. Built for Indian Precision Farming.</p>
            <p>Weather: Open-Meteo • Mandi: AGMARKNET (data.gov.in) • AI: Gemini</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
