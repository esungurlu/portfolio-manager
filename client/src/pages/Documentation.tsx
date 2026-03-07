import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Database, LayoutTemplate } from "lucide-react";

export default function Documentation() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Dokümantasyon</h1>
        <p className="text-muted-foreground mt-1">Ürün gereksinimleri, teknik mimari ve veritabanı şeması.</p>
      </div>

      <Tabs defaultValue="prd" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-card/40 glass-panel mb-8">
          <TabsTrigger value="prd" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
            <LayoutTemplate className="w-4 h-4 mr-2" />
            Ürün Gereksinimleri
          </TabsTrigger>
          <TabsTrigger value="architecture" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
            <Code className="w-4 h-4 mr-2" />
            Teknik Mimari
          </TabsTrigger>
          <TabsTrigger value="database" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
            <Database className="w-4 h-4 mr-2" />
            Veritabanı Şeması
          </TabsTrigger>
        </TabsList>

        <TabsContent value="prd" className="space-y-6">
          <Card className="glass-panel border-white/10">
            <CardHeader>
              <CardTitle>Ürün Gereksinimleri (PRD)</CardTitle>
              <CardDescription>Portföy Tracker uygulamasının temel özellikleri ve hedefleri.</CardDescription>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">1. Genel Bakış</h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Kullanıcıların kripto paralar, ABD hisse senetleri ve BIST (Türkiye) hisse senetlerini tek bir merkezden manuel olarak ekleyip takip edebileceği bir portföy yönetim aracıdır.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">2. Temel Özellikler</h3>
                  <ul className="list-disc list-inside text-sm text-foreground/80 space-y-2 ml-4">
                    <li><strong>Varlık Yönetimi (CRUD):</strong> Kullanıcılar sembol, piyasa tipi, miktar, alış fiyatı ve para birimi girerek varlık ekleyebilir, güncelleyebilir ve silebilir.</li>
                    <li><strong>Gerçek Zamanlı Fiyat Simülasyonu:</strong> Güncel fiyat verileri alınır, alınamadığı durumlarda kullanıcı alış fiyatı üzerinden sistem çalışmaya devam eder (Hata toleransı).</li>
                    <li><strong>Dashboard Görünümü:</strong> Toplam portföy değeri (USD bazlı konsolide), gerçekleşmemiş kâr/zarar ve maliyet bazı gösterilir.</li>
                    <li><strong>Görselleştirme:</strong> Portföy dağılımını gösteren interaktif grafikler (Pie Chart) içerir.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">3. Kullanıcı Deneyimi (UX) & Tasarım</h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Uygulama modern "Glassmorphism" ve "Dark Mode" odaklı tasarlanmıştır. Veriler açık ve okunabilir olmalı, kâr/zarar durumları renklerle (Yeşil/Kırmızı) anında fark edilmelidir.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="architecture" className="space-y-6">
          <Card className="glass-panel border-white/10">
            <CardHeader>
              <CardTitle>Teknik Mimari</CardTitle>
              <CardDescription>Uygulamanın frontend ve backend bileşenleri.</CardDescription>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">Frontend Stack</h3>
                  <ul className="list-disc list-inside text-sm text-foreground/80 space-y-2 ml-4">
                    <li><strong>Framework:</strong> React (TypeScript ile)</li>
                    <li><strong>Routing:</strong> Wouter</li>
                    <li><strong>State Management:</strong> React Context API (Mockup MVP için), TanStack Query (Gelecekteki API çağrıları için)</li>
                    <li><strong>Styling:</strong> Tailwind CSS v4, Custom CSS (Glassmorphism), Radix UI (Headless Components)</li>
                    <li><strong>Grafikler:</strong> Recharts</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">Backend & API Entegrasyonu (Full-stack aşaması için)</h3>
                  <ul className="list-disc list-inside text-sm text-foreground/80 space-y-2 ml-4">
                    <li><strong>Server:</strong> Node.js / Express</li>
                    <li><strong>Veritabanı:</strong> PostgreSQL (Drizzle ORM)</li>
                    <li><strong>Harici API'ler:</strong> Kripto için Binance/CoinGecko API, Hisse senetleri için Yahoo Finance / Alpha Vantage API.</li>
                    <li><strong>Hata Toleransı:</strong> Dış API'lere erişilemediğinde en son cache'lenen fiyat kullanılır veya fallback olarak kullanıcının alış fiyatı gösterilir.</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="database" className="space-y-6">
          <Card className="glass-panel border-white/10">
            <CardHeader>
              <CardTitle>Veritabanı Şeması (Mockup / Planlanan)</CardTitle>
              <CardDescription>Drizzle ORM ile PostgreSQL üzerinde kurgulanacak veri yapısı.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-black/50 rounded-lg p-4 font-mono text-sm overflow-x-auto text-green-400 border border-white/5">
<pre>{`// Drizzle ORM Schema (shared/schema.ts)

import { pgTable, text, serial, numeric, timestamp, varchar } from "drizzle-orm/pg-core";

export const assets = pgTable("assets", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(), // Multi-tenant için
  symbol: varchar("symbol", { length: 20 }).notNull(),
  market: varchar("market", { length: 20 }).notNull(), // 'CRYPTO', 'US_STOCK', 'TR_STOCK'
  quantity: numeric("quantity").notNull(),
  buyPrice: numeric("buy_price").notNull(),
  currency: varchar("currency", { length: 3 }).notNull(), // 'USD', 'TRY'
  createdAt: timestamp("created_at").defaultNow(),
});

// İlişkiler ve Zod şemaları da buraya eklenecektir.`}</pre>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Not: Mevcut Mockup sürümünde bu şema React state içinde in-memory (bellek içi) olarak simüle edilmektedir. Full-stack geçişinde bu şema veritabanına uygulanacaktır.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
