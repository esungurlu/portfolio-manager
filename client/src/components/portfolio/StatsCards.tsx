import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, PieChart, AlertCircle } from "lucide-react";
import { usePortfolio } from "@/lib/portfolio-context";

export default function StatsCards() {
  const { totalValueUSD, totalCostUSD, totalPnLUSD } = usePortfolio();
  
  const pnlPercent = totalCostUSD > 0 ? (totalPnLUSD / totalCostUSD) * 100 : 0;
  const isProfit = totalPnLUSD >= 0;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card className="glass-panel border-none bg-card/40 overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-muted-foreground">Toplam Değer</CardTitle>
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <DollarSign className="w-4 h-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold font-display tracking-tight">
            {formatCurrency(totalValueUSD)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Maliyet: {formatCurrency(totalCostUSD)}</p>
        </CardContent>
      </Card>

      <Card className="glass-panel border-none bg-card/40 overflow-hidden relative group">
        <div className={`absolute inset-0 bg-gradient-to-br ${isProfit ? 'from-success/10' : 'from-destructive/10'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-muted-foreground">Toplam Kâr/Zarar</CardTitle>
          <div className={`w-8 h-8 rounded-full ${isProfit ? 'bg-success/20' : 'bg-destructive/20'} flex items-center justify-center`}>
            {isProfit ? <TrendingUp className={`w-4 h-4 text-success`} /> : <AlertCircle className={`w-4 h-4 text-destructive`} />}
          </div>
        </CardHeader>
        <CardContent>
          <div className={`text-3xl font-bold font-display tracking-tight ${isProfit ? 'text-success' : 'text-destructive'}`}>
            {isProfit ? '+' : ''}{formatCurrency(totalPnLUSD)}
          </div>
          <p className={`text-xs mt-1 font-medium ${isProfit ? 'text-success/80' : 'text-destructive/80'}`}>
            {isProfit ? '+' : ''}{pnlPercent.toFixed(2)}% tüm zamanlar
          </p>
        </CardContent>
      </Card>

      <Card className="glass-panel border-none bg-card/40 overflow-hidden relative group hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-muted-foreground">Piyasa Dağılımı</CardTitle>
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
            <PieChart className="w-4 h-4 text-blue-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold font-display tracking-tight text-gradient">
            Çoklu
          </div>
          <p className="text-xs text-muted-foreground mt-1">Kripto, ABD & TR Hisse</p>
        </CardContent>
      </Card>
    </div>
  );
}
