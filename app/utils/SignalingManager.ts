// app/utils/SignalingManager.ts

import { Ticker } from "./types";

export const BASE_URL = "wss://ws.backpack.exchange/";

interface CallbackEntry {
    id: string;
    callback: (data: unknown) => void;
}

interface WebSocketMessage {
    method: string;
    params: string[];
}

export class SignalingManager {
    private ws: WebSocket;
    private static instance: SignalingManager;
    private bufferMessage: Array<WebSocketMessage & { id: number }> = [];
    private callbacks: Record<string, CallbackEntry[]> = {};
    private id: number = 0;
    private initialized: boolean = false;

    private constructor() {
        this.ws = new WebSocket(BASE_URL);
        this.bufferMessage = [];
        this.id = 1;
        this.init()
    }
 
    public static getInstance(): SignalingManager {
        if (!this.instance) {
            this.instance = new SignalingManager();
        }
        return this.instance;
    }

    init() {
        this.ws.onopen = () => {
            this.initialized = true;
            this.bufferMessage.forEach(msg => {
                this.ws?.send(JSON.stringify(msg));
            });
            this.bufferMessage = [];
        }

        this.ws.onmessage = (event) => {
            const message = JSON.parse(event.data);
            const type = message.data.e;
            if (this.callbacks[type]) {
                this.callbacks[type].forEach(({ callback }) => {
                    if (type === 'ticker') {
                        const newTicker: Partial<Ticker> = {
                            firstPrice: message.data.f,
                            high: message.data.h,
                            low: message.data.l,
                            volume: message.data.v,
                            quoteVolume: message.data.q,
                            symbol: message.data.s,
                        };
                        callback(newTicker);
                    }

                    if (type === 'depth') {
                        const updatedBids = message.data.b;
                        const updatedAsks = message.data.a;
                        callback({ bids: updatedBids, asks: updatedAsks });
                    }
                });

            }
        }
    }

    public sendMessage(message: WebSocketMessage) {
        const messageToSend = { id: this.id++, ...message };
        if (this.initialized) {
            this.ws.send(JSON.stringify(messageToSend));
        } else {
            this.bufferMessage.push(messageToSend);
        }
    }

    public async registerCallback(type: string, callback: (data: unknown) => void, id: string) {
        if (!this.callbacks[type]) {
            this.callbacks[type] = [];
        }
        this.callbacks[type].push({ id, callback });
    }

    public async unregisterCallback(type: string, callbackId: string) {
        if (this.callbacks[type]) {
            this.callbacks[type] = this.callbacks[type].filter((cb) => cb.id !== callbackId);
        }
    }
}
