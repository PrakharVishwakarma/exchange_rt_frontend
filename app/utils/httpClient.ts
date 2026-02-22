// app/utils/httpClient.ts

import axios from "axios";
import { Ticker, KLine, Depth, Trade } from "./types";

// Ensure this matches your next.config.ts proxy path
const BASE_URL = "/api";

export async function getTicker(market: string): Promise<Ticker> {
    // Optimization: Fetch only the specific symbol instead of the entire list
    const response = await axios.get<Ticker>(`${BASE_URL}/ticker?symbol=${market}`);

    if (!response.data) {
        throw new Error(`Ticker for market ${market} not found`);
    }

    return response.data;
}

export async function getTickers(): Promise<Ticker[]> {
    const response = await axios.get<Ticker[]>(`${BASE_URL}/tickers`);
    return response.data;
}

export async function getKlines(
    market: string,
    interval: string,
    startTime: number,
    endTime: number
): Promise<KLine[]> {
    const response = await axios.get(`${BASE_URL}/klines?symbol=${market}&interval=${interval}&startTime=${startTime}&endTime=${endTime}`);

    const data: KLine[] = response.data;

    return data.sort((x, y) => (Number(x.end) < Number(y.end) ? -1 : 1));
}

export async function getDepth(market: string): Promise<Depth> {
    const response = await axios.get<Depth>(`${BASE_URL}/depth?symbol=${market}`);
    return response.data;
}

export async function getTrades(market: string): Promise<Trade[]> {
    const response = await axios.get<Trade[]>(`${BASE_URL}/trades?symbol=${market}`);
    return response.data;
}