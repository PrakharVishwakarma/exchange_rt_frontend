// app/utils/ChartManager.ts

import {
    ColorType,
    createChart as createLightWeightChart,
    CrosshairMode,
    IChartApi,
    ISeriesApi,
    UTCTimestamp,
    CandlestickSeries,
} from "lightweight-charts";

interface CandleData {
    open: number;
    high: number;
    low: number;
    close: number;
    timestamp: Date;
}

export class ChartManager {
    private candleSeries: ISeriesApi<"Candlestick">;
    private lastUpdateTime: number = 0;
    private chart: IChartApi;
    private currentBar: {
        open: number | null;
        high: number | null;
        low: number | null;
        close: number | null;
    } = {
            open: null,
            high: null,
            low: null,
            close: null,
        };

    constructor(
        ref: HTMLDivElement,
        initialData: CandleData[],
        layout: { background: string; color: string }
    ) {
        const chart = createLightWeightChart(ref, {
            autoSize: true,
            overlayPriceScales: {
                ticksVisible: true,
                borderVisible: true,
            },
            crosshair: {
                mode: CrosshairMode.Normal,
            },
            rightPriceScale: {
                visible: true,
                ticksVisible: true,
                entireTextOnly: true,
            },
            grid: {
                horzLines: {
                    visible: false,
                },
                vertLines: {
                    visible: false,
                },
            },
            layout: {
                background: {
                    type: ColorType.Solid,
                    color: layout.background,
                },
                textColor: "white",
            },
        });
        this.chart = chart;
        // v5.x API: Use addSeries with CandlestickSeries type
        this.candleSeries = chart.addSeries(CandlestickSeries, {
            upColor: '#26a69a',
            downColor: '#ef5350',
            borderVisible: false,
            wickUpColor: '#26a69a',
            wickDownColor: '#ef5350'
        });

        this.candleSeries.setData(
            initialData.map((data) => ({
                open: data.open,
                high: data.high,
                low: data.low,
                close: data.close,
                time: (data.timestamp.getTime() / 1000) as UTCTimestamp,
            }))
        );
    }
    
    public update(updatedPrice: {
        open: number;
        high: number;
        low: number;
        close: number;
        time?: number;
        newCandleInitiated?: boolean;
    }) {
        if (!this.lastUpdateTime) {
            this.lastUpdateTime = new Date().getTime();
        }

        this.candleSeries.update({
            time: (this.lastUpdateTime / 1000) as UTCTimestamp,
            close: updatedPrice.close,
            low: updatedPrice.low,
            high: updatedPrice.high,
            open: updatedPrice.open,
        });

        if (updatedPrice.newCandleInitiated && updatedPrice.time) {
            this.lastUpdateTime = updatedPrice.time;
        }
    }
    public destroy() {
        this.chart.remove();
    }
}
