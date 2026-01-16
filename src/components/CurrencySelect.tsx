import { useState, useRef, useEffect } from "react";
import { Currency, currencies } from "@/data/currencies";
import { ChevronDown, Search } from "lucide-react";

interface CurrencySelectProps {
    value: Currency;
    onChange: (currency: Currency) => void;
    label?: string;
    compact?: boolean;
    excludeCodes?: string[];
}

export function CurrencySelect({ value, onChange, label, compact = false, excludeCodes = [] }: CurrencySelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredCurrencies = currencies.filter(
        (currency: { code: string; name: string; }) =>
            !excludeCodes.includes(currency.code) &&
            (currency.code.toLowerCase().includes(search.toLowerCase()) ||
                currency.name.toLowerCase().includes(search.toLowerCase()))
    );

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setSearch("");
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const buttonClasses = compact
        ? "w-full flex items-center justify-between gap-2.5 px-3 py-2 bg-card border border-border rounded-md shadow-input hover:border-primary/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
        : "w-full flex items-center justify-between gap-3 px-4 py-3 bg-card border border-border rounded-lg shadow-input hover:border-primary/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary";

    const flagClass = compact ? "text-lg" : "text-2xl";
    const codeClass = compact ? "font-semibold text-foreground text-xs" : "font-semibold text-foreground";
    const nameClass = compact ? "text-[11px] text-muted-foreground" : "text-sm text-muted-foreground";
    const chevronClass = compact ? "w-4 h-4 text-muted-foreground transition-transform duration-200" : "w-5 h-5 text-muted-foreground transition-transform duration-200";
    const itemPadding = compact ? "px-3 py-2" : "px-4 py-3";
    const itemFlagClass = compact ? "text-base" : "text-2xl";
    const itemCodeClass = compact ? "font-medium text-foreground text-xs" : "font-medium text-foreground";
    const itemNameClass = compact ? "text-[11px] text-muted-foreground" : "text-sm text-muted-foreground";

    return (
        <div className="relative" ref={dropdownRef}>
            {label ? (
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                    {label}
                </label>
            ) : null}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={buttonClasses}
            >
                <div className="flex items-center gap-3">
                    <span className={flagClass}>{value.flag}</span>
                    <div className="text-left">
                        <div className={codeClass}>{value.code}</div>
                        <div className={nameClass}>{value.name}</div>
                    </div>
                </div>
                <ChevronDown
                    className={`${chevronClass} ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-card border border-border rounded-lg shadow-card-hover overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200">
                    <div className="p-3 border-b border-border">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Buscar moeda..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 bg-secondary border-0 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                        {filteredCurrencies.map((currency: any) => (
                            <button
                                key={currency.code}
                                type="button"
                                onClick={() => {
                                    onChange(currency);
                                    setIsOpen(false);
                                    setSearch("");
                                }}
                                className={`w-full flex items-center gap-3 ${itemPadding} hover:bg-secondary transition-colors ${
                                    value.code === currency.code ? 'bg-primary/10' : ''
                                }`}
                            >
                                <span className={itemFlagClass}>{currency.flag}</span>
                                <div className="text-left">
                                    <div className={itemCodeClass}>{currency.code}</div>
                                    <div className={itemNameClass}>{currency.name}</div>
                                </div>
                                {value.code === currency.code && (
                                    <div className="ml-auto w-2 h-2 rounded-full bg-primary" />
                                )}
                            </button>
                        ))}
                        {filteredCurrencies.length === 0 && (
                            <div className="px-4 py-8 text-center text-muted-foreground">
                                Nenhuma moeda encontrada
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}