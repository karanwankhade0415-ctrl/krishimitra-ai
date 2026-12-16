"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { createClient } from "@/lib/supabase/client";
import {
  DEMO_SESSION_COOKIE,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import {
  createInitialDemoState,
  DemoStoreState,
} from "@/lib/supabase/demo-seed";
import {
  AiConversationRecord,
  CropRecord,
  DiseaseScanRecord,
  FarmerProfile,
  FarmingActivityRecord,
  FarmingExpenseRecord,
  FarmPlot,
  NotificationRecord,
  SavedRecommendationRecord,
} from "@/types/farm";

const DEMO_STORAGE_KEY = "krishimitra_demo_store_v1";

interface FarmDataContextValue {
  loading: boolean;
  isDemoMode: boolean;
  userId: string | null;
  profile: FarmerProfile;
  farms: FarmPlot[];
  crops: CropRecord[];
  diseaseScans: DiseaseScanRecord[];
  conversations: AiConversationRecord[];
  savedRecommendations: SavedRecommendationRecord[];
  activities: FarmingActivityRecord[];
  expenses: FarmingExpenseRecord[];
  notifications: NotificationRecord[];
  refreshAll: () => Promise<void>;
  updateProfile: (patch: Partial<FarmerProfile>) => Promise<void>;
  addFarm: (farm: Omit<FarmPlot, "id">) => Promise<FarmPlot | null>;
  deleteFarm: (id: string) => Promise<void>;
  addCrop: (crop: Omit<CropRecord, "id">) => Promise<CropRecord | null>;
  updateCrop: (id: string, patch: Partial<CropRecord>) => Promise<void>;
  deleteCrop: (id: string) => Promise<void>;
  saveDiseaseScan: (
    scan: Omit<DiseaseScanRecord, "id" | "created_at">
  ) => Promise<DiseaseScanRecord | null>;
  saveRecommendation: (
    rec: Omit<SavedRecommendationRecord, "id" | "created_at">
  ) => Promise<SavedRecommendationRecord | null>;
  deleteRecommendation: (id: string) => Promise<void>;
  addActivity: (
    activity: Omit<FarmingActivityRecord, "id">
  ) => Promise<FarmingActivityRecord | null>;
  deleteActivity: (id: string) => Promise<void>;
  addExpense: (
    expense: Omit<FarmingExpenseRecord, "id">
  ) => Promise<FarmingExpenseRecord | null>;
  deleteExpense: (id: string) => Promise<void>;
  saveConversationTurn: (params: {
    conversationId?: string;
    title: string;
    language: string;
    userMessage: string;
    assistantMessage: string;
  }) => Promise<string>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const FarmDataContext = createContext<FarmDataContextValue | null>(null);

function makeId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function FarmDataProvider({ children }: { children: React.ReactNode }) {
  const initialDemo = createInitialDemoState();
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(!isSupabaseConfigured());
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<FarmerProfile>(initialDemo.profile);
  const [farms, setFarms] = useState<FarmPlot[]>([]);
  const [crops, setCrops] = useState<CropRecord[]>([]);
  const [diseaseScans, setDiseaseScans] = useState<DiseaseScanRecord[]>([]);
  const [conversations, setConversations] = useState<AiConversationRecord[]>(
    []
  );
  const [savedRecommendations, setSavedRecommendations] = useState<
    SavedRecommendationRecord[]
  >([]);
  const [activities, setActivities] = useState<FarmingActivityRecord[]>([]);
  const [expenses, setExpenses] = useState<FarmingExpenseRecord[]>([]);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);

  const persistDemoState = useCallback((next: DemoStoreState) => {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const loadDemoStore = useCallback((): DemoStoreState => {
    try {
      const raw = localStorage.getItem(DEMO_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as DemoStoreState;
      }
    } catch {
      // Ignore
    }
    const seeded = createInitialDemoState();
    persistDemoState(seeded);
    return seeded;
  }, [persistDemoState]);

  const applyStoreSnapshot = useCallback((store: DemoStoreState) => {
    setProfile(store.profile);
    setFarms(store.farms);
    setCrops(store.crops);
    setDiseaseScans(store.diseaseScans);
    setConversations(store.conversations);
    setSavedRecommendations(store.savedRecommendations);
    setActivities(store.activities);
    setExpenses(store.expenses);
    setNotifications(store.notifications);
  }, []);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();

    if (!supabase) {
      setIsDemoMode(true);
      setUserId("demo-farmer");
      applyStoreSnapshot(loadDemoStore());
      setLoading(false);
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setIsDemoMode(true);
      setUserId(null);
      setLoading(false);
      return;
    }

    setIsDemoMode(false);
    setUserId(user.id);

    const [
      profRes,
      farmsRes,
      cropsRes,
      scansRes,
      convRes,
      msgRes,
      recRes,
      actRes,
      expRes,
      notifRes,
    ] = await Promise.all([
      supabase.from("farmer_profiles").select("*").eq("id", user.id).maybeSingle(),
      supabase.from("farms").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("crops").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("disease_scans").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("ai_conversations").select("*").eq("user_id", user.id).order("updated_at", { ascending: false }),
      supabase.from("ai_messages").select("*").eq("user_id", user.id).order("created_at", { ascending: true }),
      supabase.from("saved_recommendations").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("farming_activities").select("*").eq("user_id", user.id).order("activity_date", { ascending: false }),
      supabase.from("farming_expenses").select("*").eq("user_id", user.id).order("expense_date", { ascending: false }),
      supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    ]);

    if (profRes.data) {
      setProfile({
        id: profRes.data.id,
        full_name: profRes.data.full_name || "Farmer",
        email: profRes.data.email || user.email || "",
        phone: profRes.data.phone || "",
        state: profRes.data.state || "Madhya Pradesh",
        district: profRes.data.district || "Indore",
        village: profRes.data.village || "",
        preferred_language:
          profRes.data.preferred_language === "hi" ? "hi" : "en",
        total_land_acres: Number(profRes.data.total_land_acres || 0),
        primary_soil_type: profRes.data.primary_soil_type || "Black (Regur)",
      });
    } else {
      setProfile({
        id: user.id,
        full_name:
          (user.user_metadata?.full_name as string | undefined) || "Farmer",
        email: user.email || "",
        phone: (user.user_metadata?.phone as string | undefined) || "",
        state:
          (user.user_metadata?.state as string | undefined) || "Madhya Pradesh",
        district:
          (user.user_metadata?.district as string | undefined) || "Indore",
        village: (user.user_metadata?.village as string | undefined) || "",
        preferred_language: "en",
        total_land_acres: Number(user.user_metadata?.total_land_acres || 0),
        primary_soil_type: "Black (Regur)",
      });
    }

    setFarms((farmsRes.data as FarmPlot[]) || []);
    setCrops((cropsRes.data as CropRecord[]) || []);
    setDiseaseScans((scansRes.data as DiseaseScanRecord[]) || []);

    const msgList = (msgRes.data || []) as Array<{
      id: string;
      conversation_id: string;
      role: "user" | "assistant";
      content: string;
      created_at: string;
    }>;

    const convRows = (convRes.data || []) as Array<{
      id: string;
      title: string;
      language: string;
      updated_at: string;
    }>;

    setConversations(
      convRows.map((c) => ({
        id: c.id,
        title: c.title,
        language: c.language,
        updated_at: c.updated_at,
        messages: msgList
          .filter((m) => m.conversation_id === c.id)
          .map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            created_at: m.created_at,
          })),
      }))
    );

    setSavedRecommendations(
      (recRes.data as SavedRecommendationRecord[]) || []
    );
    setActivities((actRes.data as FarmingActivityRecord[]) || []);
    setExpenses(
      ((expRes.data || []) as FarmingExpenseRecord[]).map((e) => ({
        ...e,
        amount_inr: Number(e.amount_inr),
      }))
    );
    setNotifications((notifRes.data as NotificationRecord[]) || []);
    setLoading(false);
  }, [applyStoreSnapshot, loadDemoStore]);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  const syncDemo = useCallback(
    (updater: (current: DemoStoreState) => DemoStoreState) => {
      const curr = loadDemoStore();
      const next = updater(curr);
      persistDemoState(next);
      applyStoreSnapshot(next);
    },
    [applyStoreSnapshot, loadDemoStore, persistDemoState]
  );

  const updateProfile = useCallback(
    async (patch: Partial<FarmerProfile>) => {
      if (isDemoMode || !userId) {
        syncDemo((s) => ({ ...s, profile: { ...s.profile, ...patch } }));
        return;
      }
      const supabase = createClient();
      if (!supabase) return;
      const merged = { ...profile, ...patch };
      await supabase.from("farmer_profiles").upsert({
        id: userId,
        full_name: merged.full_name,
        email: merged.email,
        phone: merged.phone,
        state: merged.state,
        district: merged.district,
        village: merged.village,
        preferred_language: merged.preferred_language,
        total_land_acres: merged.total_land_acres,
        primary_soil_type: merged.primary_soil_type,
      });
      setProfile(merged);
    },
    [isDemoMode, profile, syncDemo, userId]
  );

  const addFarm = useCallback(
    async (farm: Omit<FarmPlot, "id">) => {
      if (isDemoMode || !userId) {
        const created: FarmPlot = { ...farm, id: makeId("farm") };
        syncDemo((s) => ({ ...s, farms: [created, ...s.farms] }));
        return created;
      }
      const supabase = createClient();
      if (!supabase) return null;
      const { data, error } = await supabase
        .from("farms")
        .insert({ ...farm, user_id: userId })
        .select()
        .single();
      if (error || !data) return null;
      const created = data as FarmPlot;
      setFarms((prev) => [created, ...prev]);
      return created;
    },
    [isDemoMode, syncDemo, userId]
  );

  const deleteFarm = useCallback(
    async (id: string) => {
      if (isDemoMode || !userId) {
        syncDemo((s) => ({
          ...s,
          farms: s.farms.filter((f) => f.id !== id),
        }));
        return;
      }
      const supabase = createClient();
      if (!supabase) return;
      await supabase.from("farms").delete().eq("id", id).eq("user_id", userId);
      setFarms((prev) => prev.filter((f) => f.id !== id));
    },
    [isDemoMode, syncDemo, userId]
  );

  const addCrop = useCallback(
    async (crop: Omit<CropRecord, "id">) => {
      if (isDemoMode || !userId) {
        const created: CropRecord = { ...crop, id: makeId("crop") };
        syncDemo((s) => ({ ...s, crops: [created, ...s.crops] }));
        return created;
      }
      const supabase = createClient();
      if (!supabase) return null;
      const { data, error } = await supabase
        .from("crops")
        .insert({ ...crop, user_id: userId })
        .select()
        .single();
      if (error || !data) return null;
      const created = data as CropRecord;
      setCrops((prev) => [created, ...prev]);
      return created;
    },
    [isDemoMode, syncDemo, userId]
  );

  const updateCrop = useCallback(
    async (id: string, patch: Partial<CropRecord>) => {
      if (isDemoMode || !userId) {
        syncDemo((s) => ({
          ...s,
          crops: s.crops.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        }));
        return;
      }
      const supabase = createClient();
      if (!supabase) return;
      await supabase
        .from("crops")
        .update(patch)
        .eq("id", id)
        .eq("user_id", userId);
      setCrops((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
      );
    },
    [isDemoMode, syncDemo, userId]
  );

  const deleteCrop = useCallback(
    async (id: string) => {
      if (isDemoMode || !userId) {
        syncDemo((s) => ({
          ...s,
          crops: s.crops.filter((c) => c.id !== id),
        }));
        return;
      }
      const supabase = createClient();
      if (!supabase) return;
      await supabase.from("crops").delete().eq("id", id).eq("user_id", userId);
      setCrops((prev) => prev.filter((c) => c.id !== id));
    },
    [isDemoMode, syncDemo, userId]
  );

  const saveDiseaseScan = useCallback(
    async (scan: Omit<DiseaseScanRecord, "id" | "created_at">) => {
      if (isDemoMode || !userId) {
        const created: DiseaseScanRecord = {
          ...scan,
          id: makeId("scan"),
          created_at: new Date().toISOString(),
        };
        syncDemo((s) => ({
          ...s,
          diseaseScans: [created, ...s.diseaseScans],
        }));
        return created;
      }
      const supabase = createClient();
      if (!supabase) return null;
      const { data, error } = await supabase
        .from("disease_scans")
        .insert({ ...scan, user_id: userId })
        .select()
        .single();
      if (error || !data) return null;
      const created = data as DiseaseScanRecord;
      setDiseaseScans((prev) => [created, ...prev]);
      return created;
    },
    [isDemoMode, syncDemo, userId]
  );

  const saveRecommendation = useCallback(
    async (rec: Omit<SavedRecommendationRecord, "id" | "created_at">) => {
      if (isDemoMode || !userId) {
        const created: SavedRecommendationRecord = {
          ...rec,
          id: makeId("rec"),
          created_at: new Date().toISOString(),
        };
        syncDemo((s) => ({
          ...s,
          savedRecommendations: [created, ...s.savedRecommendations],
        }));
        return created;
      }
      const supabase = createClient();
      if (!supabase) return null;
      const { data, error } = await supabase
        .from("saved_recommendations")
        .insert({ ...rec, user_id: userId })
        .select()
        .single();
      if (error || !data) return null;
      const created = data as SavedRecommendationRecord;
      setSavedRecommendations((prev) => [created, ...prev]);
      return created;
    },
    [isDemoMode, syncDemo, userId]
  );

  const deleteRecommendation = useCallback(
    async (id: string) => {
      if (isDemoMode || !userId) {
        syncDemo((s) => ({
          ...s,
          savedRecommendations: s.savedRecommendations.filter((r) => r.id !== id),
        }));
        return;
      }
      const supabase = createClient();
      if (!supabase) return;
      await supabase
        .from("saved_recommendations")
        .delete()
        .eq("id", id)
        .eq("user_id", userId);
      setSavedRecommendations((prev) => prev.filter((r) => r.id !== id));
    },
    [isDemoMode, syncDemo, userId]
  );

  const addActivity = useCallback(
    async (activity: Omit<FarmingActivityRecord, "id">) => {
      if (isDemoMode || !userId) {
        const created: FarmingActivityRecord = {
          ...activity,
          id: makeId("act"),
        };
        syncDemo((s) => ({ ...s, activities: [created, ...s.activities] }));
        return created;
      }
      const supabase = createClient();
      if (!supabase) return null;
      const { data, error } = await supabase
        .from("farming_activities")
        .insert({ ...activity, user_id: userId })
        .select()
        .single();
      if (error || !data) return null;
      const created = data as FarmingActivityRecord;
      setActivities((prev) => [created, ...prev]);
      return created;
    },
    [isDemoMode, syncDemo, userId]
  );

  const deleteActivity = useCallback(
    async (id: string) => {
      if (isDemoMode || !userId) {
        syncDemo((s) => ({
          ...s,
          activities: s.activities.filter((a) => a.id !== id),
        }));
        return;
      }
      const supabase = createClient();
      if (!supabase) return;
      await supabase
        .from("farming_activities")
        .delete()
        .eq("id", id)
        .eq("user_id", userId);
      setActivities((prev) => prev.filter((a) => a.id !== id));
    },
    [isDemoMode, syncDemo, userId]
  );

  const addExpense = useCallback(
    async (expense: Omit<FarmingExpenseRecord, "id">) => {
      if (isDemoMode || !userId) {
        const created: FarmingExpenseRecord = {
          ...expense,
          id: makeId("exp"),
        };
        syncDemo((s) => ({ ...s, expenses: [created, ...s.expenses] }));
        return created;
      }
      const supabase = createClient();
      if (!supabase) return null;
      const { data, error } = await supabase
        .from("farming_expenses")
        .insert({ ...expense, user_id: userId })
        .select()
        .single();
      if (error || !data) return null;
      const created = {
        ...(data as FarmingExpenseRecord),
        amount_inr: Number((data as FarmingExpenseRecord).amount_inr),
      };
      setExpenses((prev) => [created, ...prev]);
      return created;
    },
    [isDemoMode, syncDemo, userId]
  );

  const deleteExpense = useCallback(
    async (id: string) => {
      if (isDemoMode || !userId) {
        syncDemo((s) => ({
          ...s,
          expenses: s.expenses.filter((e) => e.id !== id),
        }));
        return;
      }
      const supabase = createClient();
      if (!supabase) return;
      await supabase
        .from("farming_expenses")
        .delete()
        .eq("id", id)
        .eq("user_id", userId);
      setExpenses((prev) => prev.filter((e) => e.id !== id));
    },
    [isDemoMode, syncDemo, userId]
  );

  const saveConversationTurn = useCallback(
    async ({
      conversationId,
      title,
      language,
      userMessage,
      assistantMessage,
    }: {
      conversationId?: string;
      title: string;
      language: string;
      userMessage: string;
      assistantMessage: string;
    }) => {
      const now = new Date().toISOString();
      if (isDemoMode || !userId) {
        const targetId = conversationId || makeId("conv");
        syncDemo((s) => {
          const existing = s.conversations.find((c) => c.id === targetId);
          const newMsgs = [
            {
              id: makeId("msg"),
              role: "user" as const,
              content: userMessage,
              created_at: now,
            },
            {
              id: makeId("msg"),
              role: "assistant" as const,
              content: assistantMessage,
              created_at: now,
            },
          ];
          const updatedConvs = existing
            ? s.conversations.map((c) =>
                c.id === targetId
                  ? {
                      ...c,
                      updated_at: now,
                      messages: [...c.messages, ...newMsgs],
                    }
                  : c
              )
            : [
                {
                  id: targetId,
                  title,
                  language,
                  updated_at: now,
                  messages: newMsgs,
                },
                ...s.conversations,
              ];
          return { ...s, conversations: updatedConvs };
        });
        return targetId;
      }

      const supabase = createClient();
      if (!supabase) return conversationId || "";

      let targetId = conversationId;
      if (!targetId) {
        const { data } = await supabase
          .from("ai_conversations")
          .insert({ user_id: userId, title, language })
          .select()
          .single();
        targetId = data?.id || "";
      } else {
        await supabase
          .from("ai_conversations")
          .update({ updated_at: now })
          .eq("id", targetId)
          .eq("user_id", userId);
      }

      if (targetId) {
        await supabase.from("ai_messages").insert([
          {
            conversation_id: targetId,
            user_id: userId,
            role: "user",
            content: userMessage,
          },
          {
            conversation_id: targetId,
            user_id: userId,
            role: "assistant",
            content: assistantMessage,
          },
        ]);
        await refreshAll();
      }
      return targetId || "";
    },
    [isDemoMode, refreshAll, syncDemo, userId]
  );

  const markNotificationRead = useCallback(
    async (id: string) => {
      if (isDemoMode || !userId) {
        syncDemo((s) => ({
          ...s,
          notifications: s.notifications.map((n) =>
            n.id === id ? { ...n, is_read: true } : n
          ),
        }));
        return;
      }
      const supabase = createClient();
      if (!supabase) return;
      await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", id)
        .eq("user_id", userId);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      );
    },
    [isDemoMode, syncDemo, userId]
  );

  const markAllNotificationsRead = useCallback(async () => {
    if (isDemoMode || !userId) {
      syncDemo((s) => ({
        ...s,
        notifications: s.notifications.map((n) => ({ ...n, is_read: true })),
      }));
      return;
    }
    const supabase = createClient();
    if (!supabase) return;
    await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", userId);
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
  }, [isDemoMode, syncDemo, userId]);

  const signOutUser = useCallback(async () => {
    if (typeof document !== "undefined") {
      document.cookie = `${DEMO_SESSION_COOKIE}=; Path=/; Max-Age=0`;
    }
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  }, []);

  return (
    <FarmDataContext.Provider
      value={{
        loading,
        isDemoMode,
        userId,
        profile,
        farms,
        crops,
        diseaseScans,
        conversations,
        savedRecommendations,
        activities,
        expenses,
        notifications,
        refreshAll,
        updateProfile,
        addFarm,
        deleteFarm,
        addCrop,
        updateCrop,
        deleteCrop,
        saveDiseaseScan,
        saveRecommendation,
        deleteRecommendation,
        addActivity,
        deleteActivity,
        addExpense,
        deleteExpense,
        saveConversationTurn,
        markNotificationRead,
        markAllNotificationsRead,
        signOutUser,
      }}
    >
      {children}
    </FarmDataContext.Provider>
  );
}

export function useFarmData() {
  const ctx = useContext(FarmDataContext);
  if (!ctx) {
    throw new Error("useFarmData must be used inside FarmDataProvider");
  }
  return ctx;
}
