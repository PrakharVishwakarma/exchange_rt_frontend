// app/trade/[market]/page.tsx

import { Metadata } from "next";
import TradePageClient from "./TradePageClient";

// 1. Update the type definition to wrap params in Promise
type Props = {
    params: Promise<{ market: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    // 2. Await the params before using them
    const { market } = await params;
    
    return {
        title: `Trade ${market} - Binance`,
        description: `Trade page for ${market} on Backpack.`,
    };
}

// 3. Make the component async and await params here too
export default async function MarketTradePage({ params }: Props) {
    const { market } = await params;

    return (
        <div className="flex flex-col min-h-screen bg-black text-white">
            <TradePageClient market={market} />
        </div>
    );
}