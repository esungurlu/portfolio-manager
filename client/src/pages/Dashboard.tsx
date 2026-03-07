import { usePortfolio } from "@/lib/portfolio-context";
import StatsCards from "@/components/portfolio/StatsCards";
import AssetList from "@/components/portfolio/AssetList";
import PortfolioChart from "@/components/portfolio/PortfolioChart";
import { Button } from "@/components/ui/button";
import { RefreshCw, Plus } from "lucide-react";
import { useState } from "react";
import AssetFormDialog from "@/components/portfolio/AssetFormDialog";

export default function Dashboard() {
  const { refreshPrices, isFetchingPrices } = usePortfolio();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Genel Bakış</h1>
          <p className="text-muted-foreground mt-1">Portföyünüzün anlık durumu ve varlık dağılımı.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={refreshPrices} 
            disabled={isFetchingPrices}
            className="border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isFetchingPrices ? 'animate-spin' : ''}`} />
            Fiyatları Güncelle
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)} className="shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)]">
            <Plus className="w-4 h-4 mr-2" />
            Varlık Ekle
          </Button>
        </div>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            Varlık Listesi
          </h3>
          <AssetList />
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-6">Dağılım</h3>
          <PortfolioChart />
        </div>
      </div>

      <AssetFormDialog 
        open={isAddDialogOpen} 
        onOpenChange={setIsAddDialogOpen} 
      />
    </div>
  );
}
