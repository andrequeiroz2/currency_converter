export interface Currency {
    code: string;
    name: string;
    symbol: string;
    flag: string;
}

export const currencies: Currency[] = [
    { code: "USD", name: "Dólar Americano", symbol: "$", flag: "🇺🇸" },
    { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
    { code: "GBP", name: "Libra Esterlina", symbol: "£", flag: "🇬🇧" },
    { code: "BRL", name: "Real Brasileiro", symbol: "R$", flag: "🇧🇷" },
    { code: "JPY", name: "Iene Japonês", symbol: "¥", flag: "🇯🇵" },
    { code: "CAD", name: "Dólar Canadense", symbol: "C$", flag: "🇨🇦" },
    { code: "AUD", name: "Dólar Australiano", symbol: "A$", flag: "🇦🇺" },
    { code: "CHF", name: "Franco Suíço", symbol: "CHF", flag: "🇨🇭" },
    { code: "CNY", name: "Yuan Chinês", symbol: "¥", flag: "🇨🇳" },
    { code: "INR", name: "Rúpia Indiana", symbol: "₹", flag: "🇮🇳" },
    { code: "MXN", name: "Peso Mexicano", symbol: "$", flag: "🇲🇽" },
    { code: "ARS", name: "Peso Argentino", symbol: "$", flag: "🇦🇷" },
    { code: "KRW", name: "Won Sul-Coreano", symbol: "₩", flag: "🇰🇷" },
    { code: "SGD", name: "Dólar de Singapura", symbol: "S$", flag: "🇸🇬" },
    { code: "NZD", name: "Dólar Neozelandês", symbol: "NZ$", flag: "🇳🇿" },
    { code: "CZK", name: "Coroa Tcheca", symbol: "Kč", flag: "🇨🇿" },
    { code: "DKK", name: "Coroa Dinamarquesa", symbol: "kr", flag: "🇩🇰" },
    { code: "HKD", name: "Dólar de Hong Kong", symbol: "HK$", flag: "🇭🇰" },
    { code: "HUF", name: "Florim Húngaro", symbol: "Ft", flag: "🇭🇺" },
    { code: "IDR", name: "Rupia Indonésia", symbol: "Rp", flag: "🇮🇩" },
    { code: "ILS", name: "Novo Shekel Israelense", symbol: "₪", flag: "🇮🇱" },
    { code: "ISK", name: "Coroa Islandesa", symbol: "kr", flag: "🇮🇸" },
    { code: "MYR", name: "Ringgit Malaio", symbol: "RM", flag: "🇲🇾" },
    { code: "NOK", name: "Coroa Norueguesa", symbol: "kr", flag: "🇳🇴" },
    { code: "PHP", name: "Peso Filipino", symbol: "₱", flag: "🇵🇭" },
    { code: "PLN", name: "Zlóti Polonês", symbol: "zł", flag: "🇵🇱" },
    { code: "RON", name: "Leu Romeno", symbol: "lei", flag: "🇷🇴" },
    { code: "SEK", name: "Coroa Sueca", symbol: "kr", flag: "🇸🇪" },
    { code: "THB", name: "Baht Tailandês", symbol: "฿", flag: "🇹🇭" },
    { code: "TRY", name: "Lira Turca", symbol: "₺", flag: "🇹🇷" },
    { code: "ZAR", name: "Rand Sul-Africano", symbol: "R", flag: "🇿🇦" },
];
