import { useState, useEffect, useCallback } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Currency, currencies } from "@/data/currencies";
import { CurrencySelect } from "./CurrencySelect";
import { ArrowUpDown } from "lucide-react";

export function CurrencyConverter(){
    const [sourceCurrency, setSourceCurrency] = useState<Currency>(
        currencies.find((c: { code: string; })=>c.code === "USD")!,
    );

    const [targetCurrency, setTargetCurrency] = useState<Currency>(
        currencies.find((c: { code: string; })=> c.code === "BRL")!,
    );

    const [sourceAmount, setSourceAmount] = useState<string>("1");
    const [targetAmount, setTargetAmount] = useState<string>("");
    const [isSwapping, setIsSwapping] = useState<boolean>(false);

    const formatConverted = (value: string) => {
        const numeric = Number(value.replace(/\./g, "").replace(",", "."));
        if (!Number.isFinite(numeric)) return value;
        return numeric.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    };

    const getExchangeRate = useCallback(
        async (from: string, to: string, amount: number): Promise<string> => {
            console.log("getExchangeRate: ", from, to, amount);
            try {
                const result = await invoke<string>("currency_converter", {
                    params: {
                        source_currency: from,
                        target_currency: to,
                        amount,
                    },
                });
                return String(result);
            } catch (error) {
                console.error("Erro ao obter taxa de câmbio", error);
                return "0";
            }
        },
        [],
    );

    useEffect(() => {
        let active = true;
        (async () => {
            const numericSource = Number(
                sourceAmount.replace(/\./g, "").replace(",", "."),
            );
            const converted = await getExchangeRate(
                sourceCurrency.code,
                targetCurrency.code,
                Number.isFinite(numericSource) ? numericSource : 0,
            );
            if (!active) return;
            setTargetAmount(formatConverted(converted));
        })();
        return () => {
            active = false;
        };
    }, [sourceAmount, sourceCurrency, targetCurrency, getExchangeRate]);

    const handleSourceAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSourceAmount(value);
    };

    const handleSwapCurrencies = ()=>{
        setIsSwapping(true);
        setTimeout(()=>{
            const tempCurrency = sourceCurrency;
            setSourceCurrency(targetCurrency);
            setTargetCurrency(tempCurrency);
            setIsSwapping(false);
        }, 150);
    };

    return (
        <div className="w-full max-w-lg mx-auto">

            {/* Converter Card */}
            <div className="bg-card rounded-lg border border-border shadow-card p-3 space-y-3">
                {/* Source Amount */}
                <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Quantia
                    </label>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <input
                                type="text"
                                inputMode="decimal"
                                value={sourceAmount}
                                onChange={handleSourceAmountChange}
                                className="w-full px-3 py-2 bg-secondary border-0 rounded-md text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                                placeholder="0,00"
                            />
                        </div>
                        <div className="w-44">
                            <CurrencySelect
                                value={sourceCurrency}
                                onChange={setSourceCurrency}
                                label=""
                                compact
                                excludeCodes={[targetCurrency.code]}
                            />
                        </div>
                    </div>
                </div>

                {/* Swap Button */}
                <div className="flex justify-center">
                    <button
                        onClick={handleSwapCurrencies}
                        className={`p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-200 group ${
                            isSwapping ? 'animate-spin-slow' : ''
                        }`}
                        aria-label="Trocar moedas"
                    >
                        <ArrowUpDown className="w-4 h-4 text-muted-foreground group-hover:text-primary-foreground transition-colors" />
                    </button>
                </div>

                {/* Target Amount */}
                <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Converter para
                    </label>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <div className="w-full px-3 py-2 bg-primary/10 border border-primary/20 rounded-md text-sm font-semibold text-foreground">
                                {targetAmount || "0,00"}
                            </div>
                        </div>
                        <div className="w-44">
                            <CurrencySelect
                                value={targetCurrency}
                                onChange={setTargetCurrency}
                                label=""
                                compact
                                excludeCodes={[sourceCurrency.code]}
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}