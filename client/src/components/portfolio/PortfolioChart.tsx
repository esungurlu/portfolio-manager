import { usePortfolio } from "@/lib/portfolio-context";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

export default function PortfolioChart() {
  const { portfolioAssets } = usePortfolio();

  // Exchange rate mock for USD -> TRY conversion to normalize pie chart values
  const USD_TRY_RATE = 32.5;

  const data = portfolioAssets.map(asset => {
    // Convert everything to USD for consistent chart distribution
    const valueInUSD = asset.currency === 'TRY' ? asset.currentValue / USD_TRY_RATE : asset.currentValue;
    return {
      name: asset.symbol,
      value: valueInUSD,
      market: asset.market
    };
  }).filter(d => d.value > 0);

  // Colors based on glassmorphism cyberpunk theme
  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#f43f5e'];

  if (data.length === 0) {
    return (
      <div className="h-[300px] flex items-center justify-center text-muted-foreground text-sm">
        Veri bulunamadı
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel p-3 rounded-lg border border-white/10 text-sm">
          <p className="font-semibold text-foreground">{payload[0].name}</p>
          <p className="text-primary">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36} 
            iconType="circle"
            formatter={(value) => <span className="text-foreground/80 text-xs">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
