// app/components/trade/MarketBar.tsx

"use client";
import { useEffect, useState } from "react";
import type { Ticker } from "@/app/utils/types";
import { getTicker } from "@/app/utils/httpClient";

import { SignalingManager } from "@/app/utils/SignalingManager";

export const MarketBar = ({ market }: { market: string }) => {
    const [ticker, setTicker] = useState<Ticker | null>(null);

    useEffect(() => {
        getTicker(market).then(setTicker);
        SignalingManager.getInstance().registerCallback("ticker", (data: unknown) => {
            const tickerData = data as Partial<Ticker>;
            setTicker(prevTicker => ({
                firstPrice: tickerData?.firstPrice ?? prevTicker?.firstPrice ?? '',
                high: tickerData?.high ?? prevTicker?.high ?? '',
                lastPrice: tickerData?.lastPrice ?? prevTicker?.lastPrice ?? '',
                low: tickerData?.low ?? prevTicker?.low ?? '',
                priceChange: tickerData?.priceChange ?? prevTicker?.priceChange ?? '',
                priceChangePercent: tickerData?.priceChangePercent ?? prevTicker?.priceChangePercent ?? '',
                quoteVolume: tickerData?.quoteVolume ?? prevTicker?.quoteVolume ?? '',
                symbol: tickerData?.symbol ?? prevTicker?.symbol ?? '',
                trades: tickerData?.trades ?? prevTicker?.trades ?? '',
                volume: tickerData?.volume ?? prevTicker?.volume ?? '',
            }));
        }, `TICKER-${market}`);
        SignalingManager.getInstance().sendMessage({ "method": "SUBSCRIBE", "params": [`ticker.${market}`] });

        return () => {
            SignalingManager.getInstance().unregisterCallback("ticker", `TICKER-${market}`);
            SignalingManager.getInstance().sendMessage({ "method": "UNSUBSCRIBE", "params": [`ticker.${market}`] });
        }
    }, [market])
    // 

    return <div>
        <div className="flex items-center flex-row relative w-full overflow-hidden border-b border-slate-800">
            <div className="flex items-center justify-between flex-row no-scrollbar overflow-auto pr-4">
                <Ticker market={market} />
                <div className="flex items-center flex-row space-x-8 pl-4">
                    <div className="flex flex-col h-full justify-center">
                        <p className={`font-medium tabular-nums text-greenText text-md text-green-500`}>${ticker?.lastPrice}</p>
                        <p className="font-medium text-sm tabular-nums">${ticker?.lastPrice}</p>
                    </div>
                    <div className="flex flex-col">
                        <p className="font-medium text-xs text-slate-400">24H Change</p>
                        <p className={`text-xs font-medium tabular-nums leading-5 ${Number(ticker?.priceChange) > 0 ? "text-green-500" : "text-red-500"}`}>{Number(ticker?.priceChange) > 0 ? "+" : ""} {ticker?.priceChange} {Number(ticker?.priceChangePercent)?.toFixed(2)}%</p></div><div className="flex flex-col">
                        <p className="font-medium text-xs text-slate-400">24H High</p>
                        <p className="text-sm font-medium tabular-nums leading-5">{ticker?.high}</p>
                    </div>
                    <div className="flex flex-col">
                        <p className="font-medium text-xs text-slate-400">24H Low</p>
                        <p className="text-sm font-medium tabular-nums leading-5">{ticker?.low}</p>
                    </div>
                    <button type="button" className="font-medium transition-opacity hover:opacity-80 hover:cursor-pointer text-base text-left" data-rac="">
                        <div className="flex flex-col">
                            <p className="font-medium text-xs text-slate-400">24H Volume</p>
                            <p className="mt-1 text-sm font-medium tabular-nums leading-5">{ticker?.volume}
                            </p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    </div>

}

function Ticker({ market }: { market: string }) {
    return <div className="flex h-14 shrink-0 space-x-4">
        <button type="button" className="react-aria-Button" data-rac="">
            <div className="flex items-center justify-between flex-row cursor-pointer rounded-lg p-3 hover:opacity-80">
                <div className="flex items-center flex-row gap-2 undefined">
                    <div className="flex flex-row relative">
                        <p className="font-medium text-sm undefined">{market.replace("_", " / ")}</p>
                    </div>
                </div>
            </div>
        </button>
    </div>
}