import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { usePortfolio } from "@/lib/portfolio-context";
import { Asset, MarketType } from "@/lib/types";
import { useEffect } from "react";

const formSchema = z.object({
  symbol: z.string().min(1, "Sembol zorunludur").toUpperCase(),
  market: z.enum(["CRYPTO", "US_STOCK", "TR_STOCK"] as const),
  quantity: z.number().min(0.000001, "Miktar 0'dan büyük olmalıdır"),
  buyPrice: z.number().min(0.000001, "Fiyat 0'dan büyük olmalıdır"),
  currency: z.enum(["USD", "TRY"] as const),
});

type FormValues = z.infer<typeof formSchema>;

interface AssetFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assetToEdit?: Asset;
}

export default function AssetFormDialog({ open, onOpenChange, assetToEdit }: AssetFormDialogProps) {
  const { addAsset, updateAsset } = usePortfolio();

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symbol: "",
      market: "CRYPTO",
      quantity: 0,
      buyPrice: 0,
      currency: "USD"
    }
  });

  useEffect(() => {
    if (assetToEdit && open) {
      reset({
        symbol: assetToEdit.symbol,
        market: assetToEdit.market as any,
        quantity: assetToEdit.quantity,
        buyPrice: assetToEdit.buyPrice,
        currency: assetToEdit.currency as any
      });
    } else if (!open) {
      reset({
        symbol: "",
        market: "CRYPTO",
        quantity: 0,
        buyPrice: 0,
        currency: "USD"
      });
    }
  }, [assetToEdit, open, reset]);

  const market = watch("market");
  
  // Auto-set currency based on market
  useEffect(() => {
    if (market === "TR_STOCK") {
      setValue("currency", "TRY");
    } else {
      setValue("currency", "USD");
    }
  }, [market, setValue]);

  const onSubmit = (data: FormValues) => {
    if (assetToEdit) {
      updateAsset(assetToEdit.id, data);
    } else {
      addAsset(data);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] glass-panel border-white/10 bg-card/80 backdrop-blur-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">{assetToEdit ? 'Varlığı Düzenle' : 'Yeni Varlık Ekle'}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label htmlFor="market">Piyasa</Label>
              <Select 
                value={watch("market")} 
                onValueChange={(val: any) => setValue("market", val)}
              >
                <SelectTrigger className="bg-white/5 border-white/10">
                  <SelectValue placeholder="Piyasa seçin" />
                </SelectTrigger>
                <SelectContent className="bg-card/90 backdrop-blur-xl border-white/10">
                  <SelectItem value="CRYPTO">Kripto Para</SelectItem>
                  <SelectItem value="US_STOCK">ABD Hisseleri</SelectItem>
                  <SelectItem value="TR_STOCK">BIST (Türkiye)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="symbol">Sembol</Label>
              <Input 
                id="symbol" 
                placeholder="Örn: BTC, AAPL, THYAO" 
                {...register("symbol")}
                className="bg-white/5 border-white/10 uppercase"
              />
              {errors.symbol && <p className="text-xs text-destructive">{errors.symbol.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Para Birimi</Label>
              <Select 
                value={watch("currency")} 
                onValueChange={(val: any) => setValue("currency", val)}
                disabled={market === "TR_STOCK"}
              >
                <SelectTrigger className="bg-white/5 border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card/90 backdrop-blur-xl border-white/10">
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="TRY">TRY (₺)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Miktar (Adet)</Label>
              <Input 
                id="quantity" 
                type="number" 
                step="any"
                {...register("quantity", { valueAsNumber: true })}
                className="bg-white/5 border-white/10"
              />
              {errors.quantity && <p className="text-xs text-destructive">{errors.quantity.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="buyPrice">Birim Alış Fiyatı</Label>
              <Input 
                id="buyPrice" 
                type="number" 
                step="any"
                {...register("buyPrice", { valueAsNumber: true })}
                className="bg-white/5 border-white/10"
              />
              {errors.buyPrice && <p className="text-xs text-destructive">{errors.buyPrice.message}</p>}
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>İptal</Button>
            <Button type="submit" className="shadow-[0_0_15px_-3px_rgba(16,185,129,0.4)]">
              {assetToEdit ? 'Güncelle' : 'Ekle'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
