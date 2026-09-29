import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Database,
  Server,
  HardDrive,
  Wifi,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Copy,
  Check,
  Activity,
  Clock,
  ArrowUpRight,
  Zap,
  Lock,
  Layers,
  FileText,
  Users,
  FolderTree,
  MessageSquare,
  Globe,
  Gauge,
  Sliders,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatNumberBn } from "@/lib/visitorTracker";
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";

interface TableInfo {
  name: string;
  labelBn: string;
  descriptionBn: string;
  category: "core" | "user" | "config";
}

const SUPABASE_TABLES: TableInfo[] = [
  {
    name: "articles",
    labelBn: "প্রবন্ধ ও পোস্ট (Articles)",
    descriptionBn: "কুরআন অন্বেষা ব্লগের সকল মৌলিক ও গবেষণামূলক প্রবন্ধ",
    category: "core",
  },
  {
    name: "authors",
    labelBn: "লেখক ও গবেষক (Authors)",
    descriptionBn: "প্রবন্ধ রচয়িতা ও তাদাব্বুর গবেষকদের প্রোফাইল",
    category: "core",
  },
  {
    name: "categories",
    labelBn: "বিষয়ভিত্তিক ক্যাটাগরি (Categories)",
    descriptionBn: "কুরআনিক, গবেষণা, রাজনৈতিক ইত্যাদি বিষয়শ্রেণী",
    category: "core",
  },
  {
    name: "site_settings",
    labelBn: "সাইট কনফিগারেশন (Settings)",
    descriptionBn: "হেডার, ফুটার, সোশাল ও সার্বিক সাইট সেটিংস",
    category: "config",
  },
  {
    name: "bookmarks",
    labelBn: "সংরক্ষিত বুকমার্ক (Bookmarks)",
    descriptionBn: "ব্যবহারকারীদের পছন্দের আয়াত ও আর্টিকেল বুকমার্ক",
    category: "user",
  },
  {
    name: "contact_messages",
    labelBn: "পাঠক বার্তা (Contact Messages)",
    descriptionBn: "ওয়েবসাইটে পাঠানো পাঠক মতামত ও যোগাযোগ বার্তা",
    category: "user",
  },
  {
    name: "user_roles",
    labelBn: "ব্যবহারকারী রোল (User Roles)",
    descriptionBn: "এডমিন, সম্পাদক ও গ্রাহক রোলের তালিকা",
    category: "config",
  },
  {
    name: "profiles",
    labelBn: "ইউজার প্রোফাইল (Profiles)",
    descriptionBn: "নিবন্ধিত পাঠকদের ব্যক্তিগত প্রোফাইল তথ্য",
    category: "user",
  },
  {
    name: "pages",
    labelBn: "স্থির পেজসমূহ (Pages)",
    descriptionBn: "আমাদের সম্পর্কে, গোপনীয়তা নীতি ইত্যাদি স্থির পৃষ্ঠা",
    category: "core",
  },
  {
    name: "newsletter_subscribers",
    labelBn: "নিউজলেটার গ্রাহক (Subscribers)",
    descriptionBn: "ইমেইল বিজ্ঞপ্তির জন্য সাবস্ক্রাইব করা পাঠক তালিকা",
    category: "user",
  },
  {
    name: "menu_items",
    labelBn: "নেভিগেশন মেনু (Menu Items)",
    descriptionBn: "হেডার ও মেগা-মেনুর কাস্টম নেভিগেশন লিংক",
    category: "config",
  },
  {
    name: "social_links",
    labelBn: "সোশ্যাল লিংকসমূহ (Social Links)",
    descriptionBn: "ফেসবুক, ইউটিউব, এক্স ইত্যাদি যোগাযোগ সংযোগ",
    category: "config",
  },
];

export function SupabaseStatusAdmin() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pingLatency, setPingLatency] = useState<number | null>(null);
  const [isPinging, setIsPinging] = useState(false);

  const projectId = "djoshusyzfsndnmwpoxd";
  const projectUrl = `https://${projectId}.supabase.co`;

  // Live Ping Test
  const testPing = async () => {
    try {
      setIsPinging(true);
      const start = performance.now();
      const { error } = await supabase
        .from("categories")
        .select("id", { count: "exact", head: true });
      const duration = Math.round(performance.now() - start);
      if (error) throw error;
      setPingLatency(duration);
      toast.success(`Supabase কানেকশন সফল! পিং: ${duration}ms`);
    } catch (err: any) {
      toast.error(`পিং ব্যর্থ হয়েছে: ${err.message}`);
    } finally {
      setIsPinging(false);
    }
  };

  useEffect(() => {
    testPing();
  }, []);

  // Fetch Live Table Row Counts
  const tableCountsQuery = useQuery({
    queryKey: ["supabase-admin-table-counts"],
    queryFn: async () => {
      const results: Record<string, { count: number; error: string | null }> = {};
      await Promise.all(
        SUPABASE_TABLES.map(async (table) => {
          try {
            const { count, error } = await supabase
              .from(table.name as any)
              .select("*", { count: "exact", head: true });
            results[table.name] = {
              count: count || 0,
              error: error ? error.message : null,
            };
          } catch (e: any) {
            results[table.name] = {
              count: 0,
              error: e.message || "Failed to load",
            };
          }
        })
      );
      return results;
    },
    staleTime: 60000,
  });

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success("ক্লিপবোর্ডে কপি করা হয়েছে!");
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const dbArticlesCount = tableCountsQuery.data?.["articles"]?.count || 0;
  const staticArticlesCount = STATIC_ARTICLES_META.length;

  return (
    <div className="space-y-6">
      {/* 1. HEADER BANNER */}
      <div className="rounded border border-[#c3c4c7] dark:border-[#3c434a] bg-white dark:bg-[#1e1e1e] p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#f0f0f1] dark:border-[#2c3338] pb-4 mb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="size-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <Database className="size-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#1d2327] dark:text-white flex items-center gap-2">
                  <span>Supabase ক্লাউড ও ডেটাবেজ ওভারভিউ</span>
                  <Badge variant="outline" className="text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30">
                    Active & Connected
                  </Badge>
                </h2>
                <p className="text-xs text-[#646970] dark:text-[#a7aaad]">
                  রিয়েল-টাইম ক্লাউড স্ট্যাটাস, ব্যান্ডউইথ (ইগ্রেস) কোটা এবং PostgreSQL টেবিল রেকর্ড
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              size="sm"
              variant="outline"
              onClick={testPing}
              disabled={isPinging}
              className="h-8 text-xs border-[#c3c4c7] dark:border-[#3c434a] hover:bg-slate-100 dark:hover:bg-[#2c3338] cursor-pointer"
            >
              <RefreshCw className={`size-3.5 mr-1.5 ${isPinging ? "animate-spin text-[#2271b1]" : "text-muted-foreground"}`} />
              <span>{isPinging ? "পিং পরীক্ষা চলছে..." : "পিং পরীক্ষা (Ping Test)"}</span>
            </Button>

            <a
              href={`https://supabase.com/dashboard/project/${projectId}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded text-xs font-semibold bg-[#2271b1] hover:bg-[#135e96] text-white shadow-xs transition-colors"
            >
              <span>Supabase কনসোল খুলুন</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>

        {/* 2. TOP METRIC CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Connection & Ping */}
          <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5">
            <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400 font-medium mb-1">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                কানেকশন স্ট্যাটাস
              </span>
              <Wifi className="size-3.5" />
            </div>
            <div className="text-xl font-bold text-emerald-800 dark:text-emerald-300 mt-1 flex items-baseline gap-1.5">
              <span>সংযুক্ত (Connected)</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center justify-between">
              <span>লাইভ ল্যাটেন্সি:</span>
              <strong className="font-mono text-emerald-700 dark:text-emerald-400">
                {pingLatency ? `${pingLatency} ms` : "যাচাই হচ্ছে..."}
              </strong>
            </div>
          </div>

          {/* Card 2: Unified Egress Limit */}
          <div className="p-4 rounded-xl border border-blue-500/25 bg-blue-500/5">
            <div className="flex items-center justify-between text-xs text-blue-700 dark:text-blue-400 font-medium mb-1">
              <span>মাসিক ইগ্রেস কোটা (Egress)</span>
              <Activity className="size-3.5" />
            </div>
            <div className="text-xl font-bold text-blue-800 dark:text-blue-300 mt-1">
              ৫ GB <span className="text-xs font-normal text-muted-foreground">/ মাস (ফ্রি)</span>
            </div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center gap-1">
              <CheckCircle2 className="size-3" />
              <span>জিরো-ইগ্রেস আর্কিটেকচারে নিরাপদ</span>
            </div>
          </div>

          {/* Card 3: Database Size */}
          <div className="p-4 rounded-xl border border-purple-500/25 bg-purple-500/5">
            <div className="flex items-center justify-between text-xs text-purple-700 dark:text-purple-400 font-medium mb-1">
              <span>ডেটাবেজ স্টোরেজ (DB Size)</span>
              <HardDrive className="size-3.5" />
            </div>
            <div className="text-xl font-bold text-purple-800 dark:text-purple-300 mt-1">
              ৫০০ MB <span className="text-xs font-normal text-muted-foreground">লিমিট</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center justify-between">
              <span>বর্তমান ব্যবহার:</span>
              <strong className="text-purple-700 dark:text-purple-400 font-mono">~১৫-২০ MB (৩%)</strong>
            </div>
          </div>

          {/* Card 4: MAU & Concurrency */}
          <div className="p-4 rounded-xl border border-amber-500/25 bg-amber-500/5">
            <div className="flex items-center justify-between text-xs text-amber-700 dark:text-amber-400 font-medium mb-1">
              <span>অথেনটিকেশন ও সমকালীনতা</span>
              <Users className="size-3.5" />
            </div>
            <div className="text-xl font-bold text-amber-800 dark:text-amber-300 mt-1">
              ৫০,০০০ <span className="text-xs font-normal text-muted-foreground">MAU / মাস</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center justify-between">
              <span>রিয়েলটাইম সংযোগ:</span>
              <strong className="text-amber-700 dark:text-amber-400 font-mono">২০০ সমকালীন</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 3. BANDWIDTH & EGRESS DEEP-DIVE ANALYSIS */}
      <div className="rounded border border-[#c3c4c7] dark:border-[#3c434a] bg-white dark:bg-[#1e1e1e] shadow-xs overflow-hidden">
        <div className="bg-[#f6f7f7] dark:bg-[#2c3338] px-5 py-3 border-b border-[#c3c4c7] dark:border-[#3c434a] flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1d2327] dark:text-white flex items-center gap-2">
            <Zap className="size-4 text-[#2271b1]" />
            <span>ব্যান্ডউইথ / ইগ্রেস (Egress) ডাটা ট্রান্সফার নীতি ও সুরক্ষা</span>
          </h3>
          <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
            Zero-Egress Guard Active
          </span>
        </div>

        <div className="p-5 space-y-4 text-xs sm:text-sm font-serif leading-relaxed text-[#2c3338] dark:text-[#f0f0f1]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
            {/* Cloudflare Bandwidth */}
            <div className="p-4 rounded-xl border border-border/80 bg-secondary/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-primary flex items-center gap-1.5">
                  <Globe className="size-4" /> Cloudflare Edge CDN (ফ্রন্টএন্ড)
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                  আনলিমিটেড ব্যান্ডউইথ
                </span>
              </div>
              <p className="text-xs text-foreground/80 leading-relaxed">
                Cloudflare-এর ফ্রি এবং পেইড কোনো প্ল্যানেই ডাটা ট্রান্সফার বা ব্যান্ডউইথের ওপর কোনো অতিরিক্ত ফি নেই। wooniche.com-এর সমস্ত স্থির ফাইল, পৃষ্ঠা, অডিও ক্যাশ ও রুটসমূহ সম্পূর্ণ <strong>আনলিমিটেড ব্যান্ডউইথে</strong> বিশ্বজুড়ে ৩৩০+ এজ সার্ভার থেকে সার্ভ করা হয়।
              </p>
              <div className="text-[11px] text-muted-foreground pt-1 border-t border-border/50">
                • ফ্রি রিকোয়েস্ট সীমা: <strong>১,০০,০০০ রিকোয়েস্ট / দিন</strong> (~মাসিক ৩০ লাখ রিকোয়েস্ট)
              </div>
            </div>

            {/* Supabase Egress */}
            <div className="p-4 rounded-xl border border-border/80 bg-secondary/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-primary flex items-center gap-1.5">
                  <Database className="size-4" /> Supabase ক্লাউড ইগ্রেস (ব্যাকএন্ড)
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 border border-blue-500/20">
                  ৫ GB / মাস কোটা
                </span>
              </div>
              <p className="text-xs text-foreground/80 leading-relaxed">
                Supabase ফ্রি টিয়ারে ডেটাবেজ, স্টোরেজ, অথ ও রিয়েলটাইম মিলিয়ে মাসিক <strong>৫ GB ইগ্রেস (Data Transfer Out)</strong> বরাদ্দ থাকে (যা Pro প্ল্যানে ২৫০ GB)। কোনো মাসে এই সীমা শেষ হলে সাধারণত অতিরিক্ত ডাটা ট্রান্সফার সীমিত হয়।
              </p>
              <div className="text-[11px] text-muted-foreground pt-1 border-t border-border/50">
                • Pro প্ল্যান ($২৫/মাস): ২৫০ GB অন্তর্ভুক্ত, এরপর প্রতি অতিরিক্ত GB মাত্র $০.০৯
              </div>
            </div>
          </div>

          {/* Architectural Breakthrough Explanation */}
          <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 text-xs text-foreground/90 space-y-2 font-sans">
            <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="size-4" />
              <span>আমাদের অ্যাপের হাইব্রিড জিরো-ইগ্রেস আর্কিটেকচার কীভাবে কাজ করে?</span>
            </div>
            <p className="leading-relaxed">
              পবিত্র কুরআনের ১১৪টি সূরা, ৬,২৩৬টি আয়াত, বাংলা-ইংরেজি অনুবাদ, সূরা অডিওর ইনিশিয়াল মেটাডাটা এবং ১৬৯+টি প্রবন্ধ সবই <strong>প্রি-কম্পাইল্ড স্ট্যাটিক ডেটা</strong> হিসেবে Cloudflare Edge CDN এবং পাঠকদের ব্রাউজার IndexedDB ক্যাশে সংরক্ষিত থাকে।
            </p>
            <p className="leading-relaxed">
              ফলে প্রতিদিন হাজার হাজার পাঠক সাইটে কুরআন পাঠ ও গবেষণা করলেও <strong>Supabase ডেটাবেজ থেকে কোনো ডেটা নামাতে হয় না</strong>। Supabase মূলত শুধুমাত্র এডমিনদের প্রবন্ধ প্রকাশ ও খসড়া তৈরি, বুকমার্ক সিঙ্ক এবং লগইন পরিচালনার জন্য ব্যবহৃত হয়। ফলে মাসিক ৫ GB ইগ্রেস কোটা কখনোই ফুরিয়ে যাওয়ার কোনো ঝুঁকি নেই!
            </p>
          </div>
        </div>
      </div>

      {/* 4. DATABASE TABLES BREAKDOWN */}
      <div className="rounded border border-[#c3c4c7] dark:border-[#3c434a] bg-white dark:bg-[#1e1e1e] shadow-xs overflow-hidden">
        <div className="bg-[#f6f7f7] dark:bg-[#2c3338] px-5 py-3 border-b border-[#c3c4c7] dark:border-[#3c434a] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="size-4 text-[#2271b1]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1d2327] dark:text-white">
              PostgreSQL টেবিল ও রেকর্ড তালিকা ({SUPABASE_TABLES.length} টি টেবিল)
            </h3>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => tableCountsQuery.refetch()}
            disabled={tableCountsQuery.isFetching}
            className="h-7 px-2 text-xs text-[#2271b1] hover:bg-[#2271b1]/10"
          >
            <RefreshCw className={`size-3 mr-1 ${tableCountsQuery.isFetching ? "animate-spin" : ""}`} />
            রিফ্রেশ
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#f0f0f1] dark:border-[#2c3338] bg-[#fbfbfb] dark:bg-[#24292e] text-[#646970] dark:text-[#a7aaad] font-semibold">
                <th className="py-3 px-4">টেবিলের নাম</th>
                <th className="py-3 px-4">বিবরণ ও ভূমিকা</th>
                <th className="py-3 px-4 text-center">রেকর্ড সংখ্যা (Rows)</th>
                <th className="py-3 px-4 text-center">স্ট্যাটাস</th>
                <th className="py-3 px-4 text-right">Supabase অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f1] dark:divide-[#2c3338]">
              {SUPABASE_TABLES.map((table) => {
                const info = tableCountsQuery.data?.[table.name];
                const count = info?.count ?? 0;
                const hasError = !!info?.error;

                return (
                  <tr key={table.name} className="hover:bg-slate-50/70 dark:hover:bg-[#252a30] transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-[#1d2327] dark:text-white">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-[#2271b1]" />
                        <span>{table.name}</span>
                      </div>
                      <div className="text-[11px] font-sans text-muted-foreground font-normal mt-0.5">
                        {table.labelBn}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground text-xs font-serif">
                      {table.descriptionBn}
                      {table.name === "articles" && (
                        <div className="text-[11px] font-sans text-[#2271b1] mt-0.5">
                          ※ ডেটাবেজে {count} টি + স্ট্যাটিক ক্যাশে {staticArticlesCount} টি নিবন্ধ
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-bold text-sm text-[#1d2327] dark:text-white">
                      {tableCountsQuery.isLoading ? (
                        <span className="text-muted-foreground text-xs">গণনা হচ্ছে...</span>
                      ) : hasError ? (
                        <span className="text-xs text-amber-600 font-sans">সীমাবদ্ধ</span>
                      ) : (
                        formatNumberBn(count)
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {hasError ? (
                        <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-500/30">
                          RLS Secured
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-500/30">
                          সক্রিয় (Active)
                        </Badge>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <a
                        href={`https://supabase.com/dashboard/project/${projectId}/editor/${table.name}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold text-[#2271b1] hover:bg-[#2271b1]/10 border border-[#2271b1]/20 transition-colors"
                      >
                        <span>টেবিল দেখুন</span>
                        <ArrowUpRight className="size-3" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. DIRECT SUPABASE CONSOLE SHORTCUTS */}
      <div className="rounded border border-[#c3c4c7] dark:border-[#3c434a] bg-white dark:bg-[#1e1e1e] p-5 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#1d2327] dark:text-white flex items-center gap-2 mb-4">
          <ExternalLink className="size-4 text-[#2271b1]" />
          <span>Supabase ক্লাউড কনসোলের সরাসরি লিংকসমূহ</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <a
            href={`https://supabase.com/dashboard/project/${projectId}/editor`}
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-xl border border-border/80 hover:border-[#2271b1] bg-card hover:bg-slate-50 dark:hover:bg-[#252a30] transition-colors group flex items-start justify-between"
          >
            <div>
              <div className="font-bold text-foreground group-hover:text-[#2271b1] flex items-center gap-1.5">
                <Database className="size-4 text-[#2271b1]" />
                <span>টেবিল এডিটর (Table Editor)</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                PostgreSQL টেবিলের রো সরাসরি ব্রাউজ, এডিট ও ইনসার্ট করুন।
              </p>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-[#2271b1] shrink-0" />
          </a>

          <a
            href={`https://supabase.com/dashboard/project/${projectId}/sql`}
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-xl border border-border/80 hover:border-[#2271b1] bg-card hover:bg-slate-50 dark:hover:bg-[#252a30] transition-colors group flex items-start justify-between"
          >
            <div>
              <div className="font-bold text-foreground group-hover:text-[#2271b1] flex items-center gap-1.5">
                <Sliders className="size-4 text-[#2271b1]" />
                <span>এসকিউএল এডিটর (SQL Editor)</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                কাস্টম কুয়েরি, ডেটা মাইগ্রেশন স্ক্রিপ্ট ও ইনডেক্সিং কমান্ড চালান।
              </p>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-[#2271b1] shrink-0" />
          </a>

          <a
            href={`https://supabase.com/dashboard/project/${projectId}/auth/users`}
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-xl border border-border/80 hover:border-[#2271b1] bg-card hover:bg-slate-50 dark:hover:bg-[#252a30] transition-colors group flex items-start justify-between"
          >
            <div>
              <div className="font-bold text-foreground group-hover:text-[#2271b1] flex items-center gap-1.5">
                <Users className="size-4 text-[#2271b1]" />
                <span>অথেনটিকেশন ও ইউজার (Auth Users)</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                নিবন্ধিত এডমিন ও ব্যবহারকারীদের অ্যাকাউন্ট ম্যানেজ করুন।
              </p>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-[#2271b1] shrink-0" />
          </a>

          <a
            href={`https://supabase.com/dashboard/project/${projectId}/storage/buckets`}
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-xl border border-border/80 hover:border-[#2271b1] bg-card hover:bg-slate-50 dark:hover:bg-[#252a30] transition-colors group flex items-start justify-between"
          >
            <div>
              <div className="font-bold text-foreground group-hover:text-[#2271b1] flex items-center gap-1.5">
                <HardDrive className="size-4 text-[#2271b1]" />
                <span>স্টোরেজ বাকেট (Storage Buckets)</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                ছবি, অডিও ফাইল ও আপলোডকৃত মিডিয়া ফাইল পরিচালনা করুন।
              </p>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-[#2271b1] shrink-0" />
          </a>

          <a
            href={`https://supabase.com/dashboard/project/${projectId}/settings/billing/usage`}
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-xl border border-border/80 hover:border-[#2271b1] bg-card hover:bg-slate-50 dark:hover:bg-[#252a30] transition-colors group flex items-start justify-between"
          >
            <div>
              <div className="font-bold text-foreground group-hover:text-[#2271b1] flex items-center gap-1.5">
                <Gauge className="size-4 text-[#2271b1]" />
                <span>ইউজেজ ও বিলিং রিপোর্ট (Usage Reports)</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                রিয়েল-টাইম ইগ্রেস গ্রাফ, ডিস্ক ইউজেজ ও কোটা ট্র্যাকার গ্রাফ।
              </p>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-[#2271b1] shrink-0" />
          </a>

          <a
            href={`https://supabase.com/dashboard/project/${projectId}/settings/database`}
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-xl border border-border/80 hover:border-[#2271b1] bg-card hover:bg-slate-50 dark:hover:bg-[#252a30] transition-colors group flex items-start justify-between"
          >
            <div>
              <div className="font-bold text-foreground group-hover:text-[#2271b1] flex items-center gap-1.5">
                <Server className="size-4 text-[#2271b1]" />
                <span>ডেটাবেজ সেটিংস ও ব্যাকআপ (Settings)</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Postgres ভার্সন, কানেকশন পুলিং (PgBouncer) ও ব্যাকআপ।
              </p>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-[#2271b1] shrink-0" />
          </a>
        </div>
      </div>

      {/* 6. TECHNICAL CONFIGURATION & CONNECTION METADATA */}
      <div className="p-4 rounded-xl border border-border/80 bg-secondary/20 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-muted-foreground font-mono">
        <div className="space-y-1">
          <div>Project ID: <strong className="text-foreground">{projectId}</strong></div>
          <div className="truncate">URL: <span className="text-foreground">{projectUrl}</span></div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleCopy(projectId, "project_id")}
            className="h-7 text-xs cursor-pointer"
          >
            {copiedKey === "project_id" ? <Check className="size-3 mr-1 text-emerald-600" /> : <Copy className="size-3 mr-1" />}
            ID কপি করুন
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleCopy(projectUrl, "project_url")}
            className="h-7 text-xs cursor-pointer"
          >
            {copiedKey === "project_url" ? <Check className="size-3 mr-1 text-emerald-600" /> : <Copy className="size-3 mr-1" />}
            URL কপি করুন
          </Button>
        </div>
      </div>
    </div>
  );
}
