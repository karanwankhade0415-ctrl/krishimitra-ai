"use client";

import { useMemo, useState } from "react";
import { Coins, Download, Plus, Trash2 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { formatINR } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/select";

const EXPENSE_CATEGORIES = [
  "Seeds",
  "Fertilizer",
  "Crop Protection",
  "Irrigation & Diesel/Power",
  "Labor & Harvesting",
  "Machinery Rent",
  "Transport & Mandi",
  "Harvest Sale (Income)",
];

export default function ExpensesPage() {
  const { pick, notify } = useApp();
  const { expenses, farms, addExpense, deleteExpense } = useFarmData();

  const [txType, setTxType] = useState<"expense" | "income">("expense");
  const [category, setCategory] = useState("Seeds");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const totals = useMemo(() => {
    const totalExpense = expenses
      .filter((e) => e.transaction_type === "expense")
      .reduce((s, e) => s + Number(e.amount_inr || 0), 0);
    const totalIncome = expenses
      .filter((e) => e.transaction_type === "income")
      .reduce((s, e) => s + Number(e.amount_inr || 0), 0);
    return {
      totalExpense,
      totalIncome,
      net: totalIncome - totalExpense,
    };
  }, [expenses]);

  const categoryChart = useMemo(() => {
    const map = new Map<string, number>();
    expenses
      .filter((e) => e.transaction_type === "expense")
      .forEach((e) => {
        map.set(e.category, (map.get(e.category) || 0) + Number(e.amount_inr));
      });
    return Array.from(map.entries()).map(([cat, value]) => ({
      category: cat,
      amount: value,
    }));
  }, [expenses]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!description.trim() || !Number.isFinite(num) || num <= 0) return;

    await addExpense({
      farm_id: farms[0]?.id || null,
      transaction_type: txType,
      category,
      description: description.trim(),
      amount_inr: num,
      expense_date: date,
    });
    setDescription("");
    setAmount("");
    notify({
      title: pick("Ledger entry saved", "खर्च/आय दर्ज हो गई"),
      variant: "success",
    });
  };

  const exportCsv = () => {
    const header = "Date,Type,Category,Description,AmountINR\n";
    const rows = expenses
      .map(
        (e) =>
          `${e.expense_date},${e.transaction_type},"${e.category}","${e.description.replace(
            /"/g,
            '""'
          )}",${e.amount_inr}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `krishimitra-expenses-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <Coins className="h-7 w-7 text-emerald-600" />
            {pick("Farming Expense & Revenue Tracker", "कृषि खर्च और आय खाता")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {pick(
              "Track input costs, harvest sales, category breakdowns, and export CSV ledgers.",
              "बीज, खाद, सिंचाई व मजदूरी खर्च और उपज बिक्री आय का पूरा हिसाब रखें।"
            )}
          </p>
        </div>
        <Button variant="outline" onClick={exportCsv} className="gap-2 w-fit">
          <Download className="h-4 w-4" />
          {pick("Export CSV", "CSV डाउनलोड")}
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="glass-card">
          <CardContent className="p-5">
            <p className="text-xs text-muted-foreground">
              {pick("Total Farm Expenses", "कुल खेती खर्च")}
            </p>
            <p className="text-2xl font-bold mt-1 text-amber-700 dark:text-amber-300">
              {formatINR(totals.totalExpense)}
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-5">
            <p className="text-xs text-muted-foreground">
              {pick("Recorded Harvest Income", "कुल दर्ज आय")}
            </p>
            <p className="text-2xl font-bold mt-1 text-emerald-700 dark:text-emerald-300">
              {formatINR(totals.totalIncome)}
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-5">
            <p className="text-xs text-muted-foreground">
              {pick("Net Balance", "शुद्ध संतुलन")}
            </p>
            <p className="text-2xl font-bold mt-1">{formatINR(totals.net)}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <Card className="glass-card lg:col-span-4 h-fit">
          <CardHeader>
            <CardTitle>{pick("Add Transaction", "नया लेन-देन जोड़ें")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>{pick("Type", "प्रकार")}</Label>
                  <NativeSelect
                    value={txType}
                    onChange={(e) => {
                      const next = e.target.value as "expense" | "income";
                      setTxType(next);
                      if (next === "income") setCategory("Harvest Sale (Income)");
                      else setCategory("Seeds");
                    }}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </NativeSelect>
                </div>
                <div className="space-y-1.5">
                  <Label>{pick("Date", "तिथि")}</Label>
                  <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>{pick("Category", "श्रेणी")}</Label>
                <NativeSelect
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {EXPENSE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </NativeSelect>
              </div>

              <div className="space-y-1.5">
                <Label>{pick("Description", "विवरण")}</Label>
                <Input
                  required
                  placeholder="e.g. 2 bags DAP + Urea"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label>{pick("Amount (INR ₹)", "राशि (₹)")}</Label>
                <Input
                  type="number"
                  required
                  min="1"
                  placeholder="2500"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full gap-2">
                <Plus className="h-4 w-4" />
                {pick("Add Entry", "लेन-देन जोड़ें")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-8 space-y-5">
          {categoryChart.length > 0 ? (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-base">
                  {pick("Expenses by Category (₹)", "श्रेणी के अनुसार खर्च (₹)")}
                </CardTitle>
              </CardHeader>
              <CardContent className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryChart}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="category" fontSize={10} />
                    <YAxis fontSize={11} />
                    <Tooltip />
                    <Bar
                      dataKey="amount"
                      name="INR ₹"
                      fill="#059669"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          ) : null}

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base">
                {pick("Transaction History", "लेन-देन इतिहास")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {expenses.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  {pick("No transactions recorded yet.", "कोई लेन-देन दर्ज नहीं है।")}
                </p>
              ) : (
                expenses.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            item.transaction_type === "income" ? "default" : "amber"
                          }
                        >
                          {item.category}
                        </Badge>
                        <span className="text-muted-foreground">
                          {item.expense_date}
                        </span>
                      </div>
                      <p className="font-semibold text-sm mt-1 truncate">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`font-mono font-bold text-sm ${
                          item.transaction_type === "income"
                            ? "text-emerald-700 dark:text-emerald-300"
                            : ""
                        }`}
                      >
                        {item.transaction_type === "income" ? "+" : "-"}
                        {formatINR(item.amount_inr)}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteExpense(item.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
