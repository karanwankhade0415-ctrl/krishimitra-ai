"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  MapPin,
  Plus,
  Sprout,
  Tractor,
  Trash2,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import {
  findDistrictCoordinates,
  INDIA_STATES_DISTRICTS,
} from "@/lib/data/india-locations";
import { DynamicFarmMap } from "@/components/maps/dynamic-farm-map";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const SOIL_TYPES = [
  "Alluvial",
  "Black (Regur)",
  "Red & Yellow",
  "Loamy",
  "Sandy Loam",
  "Clayey",
  "Laterite",
];

const IRRIGATION_TYPES = [
  "Drip",
  "Sprinkler",
  "Tube Well",
  "Canal",
  "Rainfed",
];

export default function MyFarmPage() {
  const { language, pick, notify } = useApp();
  const {
    profile,
    farms,
    crops,
    activities,
    savedRecommendations,
    addFarm,
    deleteFarm,
    addCrop,
    updateCrop,
    deleteCrop,
    addActivity,
    deleteActivity,
    deleteRecommendation,
  } = useFarmData();

  // Plot form state
  const [plotName, setPlotName] = useState("");
  const [plotState, setPlotState] = useState(profile.state || "Madhya Pradesh");
  const [plotDistrict, setPlotDistrict] = useState(profile.district || "Indore");
  const [plotVillage, setPlotVillage] = useState("");
  const [plotAcres, setPlotAcres] = useState("2.0");
  const [plotSoil, setPlotSoil] = useState("Black (Regur)");
  const [plotPh, setPlotPh] = useState("7.0");
  const [plotIrrigation, setPlotIrrigation] = useState("Tube Well");

  // Crop form state
  const [cropName, setCropName] = useState("");
  const [cropVariety, setCropVariety] = useState("");
  const [cropFarmId, setCropFarmId] = useState("");
  const [cropSeason, setCropSeason] = useState<"Kharif" | "Rabi" | "Zaid">("Rabi");
  const [cropAcres, setCropAcres] = useState("2.0");
  const [cropSowing, setCropSowing] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [cropHarvest, setCropHarvest] = useState("");
  const [cropNotes, setCropNotes] = useState("");

  // Activity form state
  const [actType, setActType] = useState("irrigation");
  const [actTitle, setActTitle] = useState("");
  const [actDate, setActDate] = useState(new Date().toISOString().slice(0, 10));
  const [actNotes, setActNotes] = useState("");

  const districts = useMemo(
    () =>
      INDIA_STATES_DISTRICTS.find((s) => s.state === plotState)?.districts || [],
    [plotState]
  );

  const mapCenter = useMemo<[number, number]>(() => {
    const firstWithCoords = farms.find((f) => f.latitude && f.longitude);
    if (firstWithCoords) {
      return [Number(firstWithCoords.latitude), Number(firstWithCoords.longitude)];
    }
    const c = findDistrictCoordinates(profile.state, profile.district);
    return [c.lat, c.lon];
  }, [farms, profile.district, profile.state]);

  const mapMarkers = useMemo(
    () =>
      farms.map((f) => {
        const coords =
          f.latitude && f.longitude
            ? { lat: Number(f.latitude), lon: Number(f.longitude) }
            : findDistrictCoordinates(f.state, f.district);
        return {
          id: f.id,
          label: f.name,
          subtitle: `${f.area_acres} acres • ${f.soil_type}`,
          lat: coords.lat,
          lon: coords.lon,
        };
      }),
    [farms]
  );

  const handleAddPlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!plotName.trim()) return;
    const coords = findDistrictCoordinates(plotState, plotDistrict);
    await addFarm({
      name: plotName.trim(),
      state: plotState,
      district: plotDistrict,
      village: plotVillage.trim(),
      area_acres: Number(plotAcres) || 1,
      soil_type: plotSoil,
      soil_ph: Number(plotPh) || 7.0,
      irrigation_type: plotIrrigation,
      latitude: coords.lat,
      longitude: coords.lon,
    });
    setPlotName("");
    setPlotVillage("");
    notify({
      title: pick("Farm plot added", "खेत प्लॉट जोड़ा गया"),
      variant: "success",
    });
  };

  const handleAddCrop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cropName.trim()) return;
    await addCrop({
      farm_id: cropFarmId || farms[0]?.id || null,
      crop_name: cropName.trim(),
      variety: cropVariety.trim(),
      season: cropSeason,
      sowing_date: cropSowing,
      expected_harvest_date: cropHarvest || cropSowing,
      area_acres: Number(cropAcres) || 1,
      status: "active",
      health_status: "good",
      notes: cropNotes.trim(),
    });
    setCropName("");
    setCropVariety("");
    setCropNotes("");
    notify({
      title: pick("Crop added to your farm", "फसल सफलतापूर्वक जोड़ी गई"),
      variant: "success",
    });
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actTitle.trim()) return;
    await addActivity({
      farm_id: farms[0]?.id || null,
      activity_type: actType,
      title: actTitle.trim(),
      activity_date: actDate,
      notes: actNotes.trim(),
    });
    setActTitle("");
    setActNotes("");
    notify({
      title: pick("Activity logged", "गतिविधि दर्ज हो गई"),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
          <Tractor className="h-7 w-7 text-emerald-600" />
          {pick("My Farm & Multi-Plot Manager", "मेरा खेत और प्लॉट प्रबंधन")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {pick(
            "Manage multiple fields, soil metrics, active crops, activity logs, and saved AI plans.",
            "एक से अधिक खेत, मिट्टी विवरण, सक्रिय फसलें, गतिविधि लॉग और सहेजे गए AI सुझाव प्रबंधित करें।"
          )}
        </p>
      </div>

      <Tabs defaultValue="plots" className="space-y-4">
        <TabsList>
          <TabsTrigger value="plots">
            {pick("Farm Plots", "खेत प्लॉट")} ({farms.length})
          </TabsTrigger>
          <TabsTrigger value="crops">
            {pick("Crops & History", "फसलें व इतिहास")} ({crops.length})
          </TabsTrigger>
          <TabsTrigger value="activities">
            {pick("Activity Log", "गतिविधि लॉग")} ({activities.length})
          </TabsTrigger>
          <TabsTrigger value="saved">
            {pick("Saved AI Plans", "सहेजे गए AI सुझाव")} ({savedRecommendations.length})
          </TabsTrigger>
        </TabsList>

        {/* PLOTS TAB */}
        <TabsContent value="plots" className="space-y-6">
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="glass-card lg:col-span-5">
              <CardHeader>
                <CardTitle>{pick("Add New Farm Plot", "नया खेत प्लॉट जोड़ें")}</CardTitle>
                <CardDescription>
                  {pick("Track soil and irrigation per field", "प्रत्येक खेत की मिट्टी व सिंचाई दर्ज करें")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddPlot} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <Label>{pick("Plot Name", "प्लॉट का नाम")}</Label>
                    <Input
                      required
                      placeholder="e.g. East Canal Plot"
                      value={plotName}
                      onChange={(e) => setPlotName(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label>{pick("State", "राज्य")}</Label>
                      <NativeSelect
                        value={plotState}
                        onChange={(e) => {
                          setPlotState(e.target.value);
                          const first =
                            INDIA_STATES_DISTRICTS.find(
                              (s) => s.state === e.target.value
                            )?.districts[0]?.name || "";
                          setPlotDistrict(first);
                        }}
                      >
                        {INDIA_STATES_DISTRICTS.map((s) => (
                          <option key={s.state} value={s.state}>
                            {language === "hi" ? s.stateHi : s.state}
                          </option>
                        ))}
                      </NativeSelect>
                    </div>
                    <div className="space-y-1.5">
                      <Label>{pick("District", "जिला")}</Label>
                      <NativeSelect
                        value={plotDistrict}
                        onChange={(e) => setPlotDistrict(e.target.value)}
                      >
                        {districts.map((d) => (
                          <option key={d.name} value={d.name}>
                            {language === "hi" ? d.nameHi : d.name}
                          </option>
                        ))}
                      </NativeSelect>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label>{pick("Village", "गांव")}</Label>
                      <Input
                        placeholder="Village"
                        value={plotVillage}
                        onChange={(e) => setPlotVillage(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>{pick("Area (Acres)", "क्षेत्रफल (एकड़)")}</Label>
                      <Input
                        type="number"
                        step="0.1"
                        min="0.1"
                        value={plotAcres}
                        onChange={(e) => setPlotAcres(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <Label>{pick("Soil Type", "मिट्टी")}</Label>
                      <NativeSelect
                        value={plotSoil}
                        onChange={(e) => setPlotSoil(e.target.value)}
                      >
                        {SOIL_TYPES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </NativeSelect>
                    </div>
                    <div className="space-y-1.5">
                      <Label>pH</Label>
                      <Input
                        type="number"
                        step="0.1"
                        min="3.5"
                        max="9.5"
                        value={plotPh}
                        onChange={(e) => setPlotPh(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>{pick("Irrigation", "सिंचाई")}</Label>
                      <NativeSelect
                        value={plotIrrigation}
                        onChange={(e) => setPlotIrrigation(e.target.value)}
                      >
                        {IRRIGATION_TYPES.map((i) => (
                          <option key={i} value={i}>
                            {i}
                          </option>
                        ))}
                      </NativeSelect>
                    </div>
                  </div>

                  <Button type="submit" className="w-full gap-2">
                    <Plus className="h-4 w-4" />
                    {pick("Add Plot", "प्लॉट जोड़ें")}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 space-y-4">
              <Card className="glass-card">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <MapPin className="h-4 w-4 text-emerald-600" />
                    {pick("Registered Farm Map", "खेत मानचित्र")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <DynamicFarmMap
                    center={mapCenter}
                    zoom={10}
                    markers={mapMarkers}
                    heightClass="h-64"
                  />
                </CardContent>
              </Card>

              <div className="grid sm:grid-cols-2 gap-4">
                {farms.map((farm) => (
                  <Card key={farm.id} className="glass-card">
                    <CardContent className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-sm">{farm.name}</h3>
                          <p className="text-xs text-muted-foreground">
                            {farm.village ? `${farm.village}, ` : ""}
                            {farm.district}, {farm.state}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteFarm(farm.id)}
                          aria-label="Delete plot"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-[11px]">
                        <Badge>{farm.area_acres} Acres</Badge>
                        <Badge variant="secondary">{farm.soil_type}</Badge>
                        <Badge variant="outline">pH {farm.soil_ph}</Badge>
                        <Badge variant="sky">{farm.irrigation_type}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* CROPS TAB */}
        <TabsContent value="crops" className="space-y-6">
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="glass-card lg:col-span-4">
              <CardHeader>
                <CardTitle>{pick("Add Crop Record", "फसल जोड़ें")}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddCrop} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <Label>{pick("Crop Name", "फसल का नाम")}</Label>
                    <Input
                      required
                      placeholder="e.g. Wheat, Soybean, Gram"
                      value={cropName}
                      onChange={(e) => setCropName(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label>{pick("Variety", "किस्म")}</Label>
                      <Input
                        placeholder="e.g. Lokwan"
                        value={cropVariety}
                        onChange={(e) => setCropVariety(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>{pick("Season", "सीजन")}</Label>
                      <NativeSelect
                        value={cropSeason}
                        onChange={(e) =>
                          setCropSeason(
                            e.target.value as "Kharif" | "Rabi" | "Zaid"
                          )
                        }
                      >
                        <option value="Kharif">Kharif</option>
                        <option value="Rabi">Rabi</option>
                        <option value="Zaid">Zaid</option>
                      </NativeSelect>
                    </div>
                  </div>
                  {farms.length > 0 ? (
                    <div className="space-y-1.5">
                      <Label>{pick("Assign Plot", "प्लॉट चुनें")}</Label>
                      <NativeSelect
                        value={cropFarmId}
                        onChange={(e) => setCropFarmId(e.target.value)}
                      >
                        {farms.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                      </NativeSelect>
                    </div>
                  ) : null}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label>{pick("Sowing Date", "बुवाई तिथि")}</Label>
                      <Input
                        type="date"
                        value={cropSowing}
                        onChange={(e) => setCropSowing(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>{pick("Expected Harvest", "अनुमानित कटाई")}</Label>
                      <Input
                        type="date"
                        value={cropHarvest}
                        onChange={(e) => setCropHarvest(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>{pick("Area (Acres)", "क्षेत्रफल (एकड़)")}</Label>
                    <Input
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={cropAcres}
                      onChange={(e) => setCropAcres(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>{pick("Notes", "टिप्पणी")}</Label>
                    <Textarea
                      rows={2}
                      value={cropNotes}
                      onChange={(e) => setCropNotes(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2">
                    <Sprout className="h-4 w-4" />
                    {pick("Save Crop", "फसल सहेजें")}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-8 space-y-3">
              {crops.length === 0 ? (
                <Card className="glass-card">
                  <CardContent className="p-8 text-center text-sm text-muted-foreground">
                    {pick("No crops recorded yet.", "अभी कोई फसल दर्ज नहीं है।")}
                  </CardContent>
                </Card>
              ) : (
                crops.map((crop) => (
                  <Card key={crop.id} className="glass-card">
                    <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-base">{crop.crop_name}</h3>
                          <Badge>{crop.season}</Badge>
                          <Badge
                            variant={
                              crop.status === "active" ? "sky" : "secondary"
                            }
                          >
                            {crop.status}
                          </Badge>
                          <Badge
                            variant={
                              crop.health_status === "good"
                                ? "default"
                                : crop.health_status === "watch"
                                ? "amber"
                                : "destructive"
                            }
                          >
                            {crop.health_status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {crop.area_acres} Acres • Sown: {crop.sowing_date || "—"} •
                          Est. Harvest: {crop.expected_harvest_date || "—"}
                        </p>
                        {crop.notes ? (
                          <p className="text-xs text-muted-foreground">{crop.notes}</p>
                        ) : null}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <NativeSelect
                          className="h-8 text-xs w-28"
                          value={crop.status}
                          onChange={(e) =>
                            updateCrop(crop.id, {
                              status: e.target.value as
                                | "planned"
                                | "active"
                                | "harvested",
                            })
                          }
                        >
                          <option value="planned">planned</option>
                          <option value="active">active</option>
                          <option value="harvested">harvested</option>
                        </NativeSelect>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteCrop(crop.id)}
                          aria-label="Delete crop"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </TabsContent>

        {/* ACTIVITIES TAB */}
        <TabsContent value="activities" className="space-y-6">
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="glass-card lg:col-span-4">
              <CardHeader>
                <CardTitle>{pick("Log Farming Activity", "गतिविधि दर्ज करें")}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddActivity} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <Label>{pick("Type", "प्रकार")}</Label>
                    <NativeSelect
                      value={actType}
                      onChange={(e) => setActType(e.target.value)}
                    >
                      <option value="sowing">Sowing</option>
                      <option value="irrigation">Irrigation</option>
                      <option value="fertilizer">Fertilizer</option>
                      <option value="scouting">Pest / Disease Scouting</option>
                      <option value="harvest">Harvest</option>
                    </NativeSelect>
                  </div>
                  <div className="space-y-1.5">
                    <Label>{pick("Title", "शीर्षक")}</Label>
                    <Input
                      required
                      placeholder="e.g. Applied foliar neem spray"
                      value={actTitle}
                      onChange={(e) => setActTitle(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>{pick("Date", "तिथि")}</Label>
                    <Input
                      type="date"
                      value={actDate}
                      onChange={(e) => setActDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>{pick("Notes", "विवरण")}</Label>
                    <Textarea
                      rows={2}
                      value={actNotes}
                      onChange={(e) => setActNotes(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2">
                    <Calendar className="h-4 w-4" />
                    {pick("Log Activity", "गतिविधि सहेजें")}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-8 space-y-3">
              {activities.map((a) => (
                <Card key={a.id} className="glass-card">
                  <CardContent className="p-4 flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{a.activity_type}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {a.activity_date}
                        </span>
                      </div>
                      <p className="font-semibold text-sm">{a.title}</p>
                      {a.notes ? (
                        <p className="text-xs text-muted-foreground">{a.notes}</p>
                      ) : null}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteActivity(a.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* SAVED AI PLANS TAB */}
        <TabsContent value="saved" className="space-y-4">
          {savedRecommendations.length === 0 ? (
            <Card className="glass-card">
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                {pick(
                  "No saved AI recommendations yet. Save plans from Crop Advisor, Fertilizer Advisor, or Smart Irrigation.",
                  "अभी कोई सहेजी गई AI सलाह नहीं है।"
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {savedRecommendations.map((rec) => (
                <Card key={rec.id} className="glass-card">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge>{rec.recommendation_type}</Badge>
                        <h3 className="font-bold text-sm mt-1">{rec.title}</h3>
                        <p className="text-[11px] text-muted-foreground">
                          {new Date(rec.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteRecommendation(rec.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                    <pre className="text-[11px] bg-muted/50 rounded-xl p-3 overflow-x-auto max-h-40">
                      {JSON.stringify(rec.result_payload, null, 2)}
                    </pre>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
