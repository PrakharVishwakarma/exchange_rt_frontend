// app/trade/[market]/TradePageClient.tsx

"use client";

import { TradeView } from "@/app/components/trade/TradeView";
import { Depth } from "@/app/components/depth/depth";
import { MarketBar } from "@/app/components/trade/MarketBar";
import { SwapUI } from "@/app/components/trade/SwapUI";

export default function TradePageClient({ market }: { market: string }) {
    return (
        <div className="flex flex-row flex-1 overflow-hidden h-screen">
            {/* Left Side: Main Trading Area */}
            <div className="flex flex-col flex-1">
                {/* Market Bar (Header) */}
                <MarketBar market={market} />

                {/* Middle: Chart + Orderbook */}
                <div className="flex flex-row flex-1 border-t border-slate-800">
                    <div className="flex flex-col flex-1 bg-slate-900/50">
                        <TradeView market={market} />
                    </div>
                    {/* Depth - Fixed Width */}
                    <div className="w-75 border-l border-slate-800 overflow-hidden">
                        <Depth market={market} />
                    </div>
                </div>
            </div>

            {/* Right Side: Swap/Order Entry */}
            <div className="w-87 border-l border-slate-800 bg-slate-950 p-4">
                <SwapUI market={market} />
            </div>
        </div>
    );
}