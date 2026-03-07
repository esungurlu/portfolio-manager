import { usePortfolio } from "@/lib/portfolio-context";
import { PortfolioAsset } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";
import AssetFormDialog from "./AssetFormDialog";

export default function AssetList() {
  const { portfolioAssets, deleteAsset } = usePortfolio();
  const [editingAsset, setEditingAsset] = useState<PortfolioAsset | null>(null);

  const getMarketBadge = (market: string) => {
    switch (market) {
      case 'CRYPTO': return <Badge variant="outline" className="border-orange-500/30 text-orange-400 bg-orange-500/10">Kripto</Badge>;
      case 'US_STOCK': return <Badge variant="outline" className="border-blue-500/30 text-blue-400 bg-blue-500/10">ABD Hisse</Badge>;
      case 'TR_STOCK': return <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/10">BIST</Badge>;
      default: return null;
    }
  };

  const formatCurrency = (val: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(val);
  };

  if (portfolioAssets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
          <Trash2 className="w-6 h-6 opacity-50" />
        </div>
        <p>Henüz portföyünüze varlık eklemediniz.</p>
        <p className="text-sm mt-1">Yukarıdaki "Varlık Ekle" butonunu kullanarak başlayabilirsiniz.</p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-xl border border-white/10 overflow-hidden bg-card/20">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="w-[100px]">Sembol</TableHead>
              <TableHead>Piyasa</TableHead>
              <TableHead className="text-right">Miktar</TableHead>
              <TableHead className="text-right">Alış</TableHead>
              <TableHead className="text-right">Güncel</TableHead>
              <TableHead className="text-right">Kâr/Zarar</TableHead>
              <TableHead className="w-[100px] text-right">İşlem</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {portfolioAssets.map((asset) => (
              <TableRow key={asset.id} className="border-white/10 hover:bg-white/5 transition-colors">
                <TableCell className="font-display font-semibold">{asset.symbol}</TableCell>
                <TableCell>{getMarketBadge(asset.market)}</TableCell>
                <TableCell className="text-right font-medium">{asset.quantity.toLocaleString()}</TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {formatCurrency(asset.buyPrice, asset.currency)}
                </TableCell>
                <TableCell className="text-right font-medium">
                  {formatCurrency(asset.currentPrice, asset.currency)}
                </TableCell>
                <TableCell className="text-right">
                  <div className={`flex items-center justify-end gap-1 ${asset.unrealizedPnL >= 0 ? 'text-success' : 'text-destructive'}`}>
                    {asset.unrealizedPnL >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    <span>{formatCurrency(Math.abs(asset.unrealizedPnL), asset.currency)}</span>
                  </div>
                  <div className={`text-xs ${asset.unrealizedPnL >= 0 ? 'text-success/70' : 'text-destructive/70'}`}>
                    {asset.unrealizedPnLPercent >= 0 ? '+' : ''}{asset.unrealizedPnLPercent.toFixed(2)}%
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 text-muted-foreground hover:text-foreground" onClick={() => setEditingAsset(asset)}>
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive/20 text-muted-foreground hover:text-destructive" onClick={() => deleteAsset(asset.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {editingAsset && (
        <AssetFormDialog 
          open={!!editingAsset} 
          onOpenChange={(open) => !open && setEditingAsset(null)}
          assetToEdit={editingAsset}
        />
      )}
    </>
  );
}
