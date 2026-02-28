// ai.js - Auto-Playing Bot for Bombay Guns Exchange

const AI = {
    active: true,
    tickRate: 500, // run AI logic every 500ms
    intervalId: null,

    init() {
        console.log("AI Bot Initialized. Taking control...");
        this.intervalId = setInterval(() => this.tick(), this.tickRate);
    },

    stop() {
        this.active = false;
        clearInterval(this.intervalId);
        console.log("AI Bot Stopped.");
    },

    tick() {
        if (!this.active || !window.BGE || !window.Game || !window.UI) return;

        // Force skip tutorials
        if (UI.isTutorialActive()) {
            UI.shownTutorials = UI.shownTutorials || {};
            if (UI.activeTutorial && UI.activeTutorial.set) {
                UI.shownTutorials[UI.activeTutorial.set] = true;
            }
            UI.activeTutorial = null;
        }

        switch (BGE.state) {
            case 'MENU':
                this.handleMenu();
                break;
            case 'NAME_ENTRY':
                this.handleNameEntry();
                break;
            case 'PLAYING':
                this.handlePlaying();
                break;
            case 'GAME_OVER':
            case 'WIN':
                // Do nothing or restart
                break;
        }
    },

    handleMenu() {
        // Auto-click "ENTER EXCHANGE"
        BGE.state = 'NAME_ENTRY';
    },

    handleNameEntry() {
        // Auto-enter name
        if (UI.searchInput !== 'AUTO-BOT') {
            UI.searchInput = 'AUTO-BOT';
            UI.searchFocused = false;
            Game.player.name = 'AUTO-BOT';
            Game.init();
            BGE.state = 'PLAYING';
        }
    },

    handlePlaying() {
        if (Game.paused) return;

        // Auto-resolve heat events (always pay if possible to save time, otherwise refuse)
        if (Game.heatEvent) {
            Game.resolveHeatEvent(Game.player.credits >= Game.heatEvent.cost);
            return;
        }

        switch (Game.phase) {
            case 'PRE_AUCTION':
                // Just start the auction immediately
                Game.startAuction();
                break;
            case 'AUCTION':
                this.handleAuction();
                break;
            case 'RESULTS':
                // Auto end day
                Game.endDay();
                break;
            case 'BILLING':
                // Auto progress billing
                this.handleBilling();
                break;
        }
    },

    handleAuction() {
        // 1. Sell any guns in cargo first
        if (Game.cargo.length > 0) {
            this.sellGuns();
            return; // Only do one major action per tick to avoid glitches
        }

        // 2. Buy cheap guns
        if (Game.cargo.length < Game.maxCargo) {
            this.buyGuns();
        }
    },

    sellGuns() {
        // Try to find a matching buyer for the first gun in cargo
        for (let i = 0; i < Game.cargo.length; i++) {
            const gun = Game.cargo[i];

            // Find best buyer
            let bestBuyerIdx = -1;
            let bestScore = -1;

            for (let j = 0; j < Game.buyers.length; j++) {
                const b = Game.buyers[j];
                if (b.fulfilled) continue;

                let score = 0;
                if (b.desiredType === gun.type) score += 10;
                if (b.desiredSize === gun.size) score += 2;
                if (b.desiredRarity === gun.rarity.name) score += 2;

                if (score > bestScore) {
                    bestScore = score;
                    bestBuyerIdx = j;
                }
            }

            // Even if not a perfect match, if the budget is higher than we paid, just sell it
            if (bestBuyerIdx !== -1) {
                Game.sellGun(i, bestBuyerIdx);
                break; // Sell one at a time
            } else {
                // If no good match, just dump it to the first available buyer if we need space
                // (Very simplistic logic)
                for (let j = 0; j < Game.buyers.length; j++) {
                    if (!Game.buyers[j].fulfilled) {
                        Game.sellGun(i, j);
                        break;
                    }
                }
            }
        }
    },

    buyGuns() {
        // Look for guns we can afford that aren't too expensive
        const availableGuns = Game.marketGuns.filter(g =>
            g.state === 'AVAILABLE' &&
            Game.player.credits >= g.currentBid &&
            g.currentBid < 1000 // Don't blow all money on one wildly overpriced gun
        );

        if (availableGuns.length > 0) {
            // Pick a random affordable gun to bid on
            const target = availableGuns[Math.floor(Math.random() * availableGuns.length)];
            const idx = Game.marketGuns.indexOf(target);
            Game.placeBid(idx);
        }
    },

    handleBilling() {
        // Auto-buy charges if we have massive excess cash (over $2000 buffer)
        if (Game.player.credits > 2500) {
            const affordableAbility = Game.abilities.find(a => {
                const price = a.cost + (Game.abilityCharges[a.id] || 0) * 150;
                return Game.player.credits - 2000 > price && Game.abilityCharges[a.id] < a.maxCharges;
            });
            if (affordableAbility) {
                Game.buyAbilityCharge(affordableAbility.id);
                return;
            }
        }

        // Auto-progress
        Game.proceedToNextDay();
    }
};

// Start the AI loop when the file loads
setTimeout(() => AI.init(), 1000);
