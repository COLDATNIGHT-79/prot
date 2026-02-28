
const MarketIndex = {
    types: {},
    maxHistory: 30,

    init() {
        this.types = {};
        GUN_TYPES.forEach(type => {
            this.types[type] = {
                history: [],
                liveHistory: [],
                current: 0,
                previous: 0,
                volume: 0,
                sold: 0,
                avgPaid: 0,
                totalBought: 0,
                trend: 0,
                volatility: 0,
                hot: false
            };
        });
    },

    updateLive(marketGuns) {
        GUN_TYPES.forEach(type => {
            const idx = this.types[type];
            const ofType = marketGuns.filter(g => g.type === type && (!g.ghost || g.revealed));
            idx.volume = ofType.length;
            if (ofType.length > 0) {
                idx.current = Math.round(ofType.reduce((s, g) => s + g.currentBid, 0) / ofType.length);
            }
            if (idx.previous > 0) {
                const change = (idx.current - idx.previous) / idx.previous;
                idx.trend = change > 0.05 ? 1 : (change < -0.05 ? -1 : 0);
                idx.volatility = Math.abs(change);
                idx.hot = idx.volume >= 3 && idx.trend === 1 && idx.volatility > 0.1;
            }
        });
    },

    snapshotDay() {
        GUN_TYPES.forEach(type => {
            const idx = this.types[type];
            idx.history.push(idx.current || idx.previous || 0);
            if (idx.history.length > this.maxHistory) idx.history.shift();
            idx.previous = idx.current || idx.previous;
            idx.sold = 0;
            idx.liveHistory = [];
        });
    },

    generateFakeHistory() {
        GUN_TYPES.forEach(type => {
            const idx = this.types[type];
            let base = 200 + Math.random() * 800;
            const historyLength = 5 + Math.floor(Math.random() * 10);
            for (let i = 0; i < historyLength; i++) {
                const trend = (Math.random() - 0.45) * 0.1;
                base = base * (1 + trend);
                idx.history.push(Math.max(50, Math.round(base)));
            }
            idx.previous = idx.history[idx.history.length - 1];
        });
    },

    recordTick() {
        GUN_TYPES.forEach(type => {
            const idx = this.types[type];
            if (idx.volume > 0) {
                idx.liveHistory.push(idx.current);
                if (idx.liveHistory.length > 60) idx.liveHistory.shift();
            }
        });
    },

    recordBuy(gun) {
        const idx = this.types[gun.type];
        if (!idx) return;
        const oldTotal = idx.avgPaid * idx.totalBought;
        idx.totalBought++;
        idx.avgPaid = Math.round((oldTotal + gun.currentBid) / idx.totalBought);
    },

    recordSale(gunType, price) {
        const idx = this.types[gunType];
        if (!idx) return;
        idx.sold++;
    },

    getTypeData(type) {
        return this.types[type] || null;
    },

    getOverallTrend() {
        let up = 0, down = 0, flat = 0;
        GUN_TYPES.forEach(type => {
            const t = this.types[type].trend;
            if (t > 0) up++;
            else if (t < 0) down++;
            else flat++;
        });
        return { up, down, flat };
    },

    getMarketSellPrice(gun) {
        const idx = this.types[gun.type];
        if (!idx || idx.current <= 0) return Math.round(gun.currentBid * 0.6);
        const condFactor = gun.conditionVal / 100;
        const rarityFactor = gun.rarity.mult;
        const traitFactor = gun.trait.val;
        const raw = idx.current * condFactor * rarityFactor * traitFactor * 0.5;
        return Math.max(Math.round(raw * 0.7), 10);
    },

    save() {
        const data = {};
        GUN_TYPES.forEach(type => {
            const idx = this.types[type];
            data[type] = {
                history: idx.history,
                previous: idx.previous,
                avgPaid: idx.avgPaid,
                totalBought: idx.totalBought
            };
        });
        return data;
    },

    load(data) {
        if (!data) return;
        GUN_TYPES.forEach(type => {
            if (data[type] && this.types[type]) {
                this.types[type].history = data[type].history || [];
                this.types[type].previous = data[type].previous || 0;
                this.types[type].avgPaid = data[type].avgPaid || 0;
                this.types[type].totalBought = data[type].totalBought || 0;
            }
        });
    }
};
