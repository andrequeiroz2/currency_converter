import { CurrencyConverter } from "@/components/CurrencyConverter";
import { ThemeToggle } from "@/components/ThemeToggle";

const Index = () => {
    return (
        <div className="min-h-screen bg-background py-6 px-3">
            <div className="max-w-lg mx-auto">
                {/* Header */}
                <header className="flex items-center justify-between mb-4">
                    <h1 className="text-xl md:text-2xl font-semibold text-muted-foreground tracking-tight">
                        Currency Converter
                    </h1>
                    <ThemeToggle />
                </header>

                {/* Converter */}
                <CurrencyConverter />
            </div>
        </div>
    );
};

export default Index;