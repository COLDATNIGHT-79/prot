
const GUN_PREFIXES = ['Colt', 'Glock', 'FN', 'H&K', 'Sig Sauer', 'Beretta', 'Smith & Wesson', 'Ruger', 'Remington', 'Mossberg', 'Browning', 'Winchester', 'Benelli', 'Kalashnikov', 'IWI', 'CZ', 'Walther', 'Steyr', 'Taurus', 'Kel-Tec'];
const GUN_TYPES = ['Pistol', 'Revolver', 'Shotgun', 'Rifle', 'SMG', 'Carbine', 'Sniper', 'LMG', 'Assault Rifle', 'PDW', 'DMR', 'Magnum', 'Machine Pistol', 'Combat Shotgun', 'Bolt-Action', 'Bullpup', 'AR-15', 'AK-47', 'Vector', 'P90'];
const GUN_SUFFIXES = ['19', '1911', 'M4A1', 'SCAR', 'MP5', 'P226', 'M870', 'AWP', 'M249', 'M200', 'M14', 'FAL', 'G36', 'AUG', 'MCX', 'MP7', 'UMP45', 'M1014', 'Desert Eagle', 'M1 Garand'];
const GUN_TRAITS = [
    { name: 'Factory New', desc: 'Flawless condition, highly sought', val: 1.5 },
    { name: 'Military Surplus', desc: 'Reliable, used by armed forces', val: 1.2 },
    { name: 'Police Issued', desc: 'Well maintained duty weapon', val: 1.1 },
    { name: 'Black Market', desc: 'Serial numbers filed off', val: 0.9 },
    { name: 'Cartel Engraved', desc: 'Gold plated and gaudy', val: 1.8 },
    { name: 'Stolen', desc: 'Hot item, hard to fence', val: 0.7 },
    { name: 'Match Grade', desc: 'Tuned for competition accuracy', val: 1.4 },
    { name: 'Antique', desc: 'Historical collector piece', val: 1.6 },
    { name: 'Custom Build', desc: 'Heavily modified by a gunsmith', val: 1.3 },
    { name: 'Salvaged', desc: 'Pieced together from scraps', val: 0.5 },
    { name: 'Smuggled', desc: 'Imported under the radar', val: 1.0 }
];
const SIZES = ['Subcompact', 'Compact', 'Standard', 'Full-Size', 'Heavy'];
const RARITIES = [{ name: 'Civilian', color: '#888', mult: 1 }, { name: 'Law Enforcement', color: '#1aff1a', mult: 1.5 }, { name: 'Military', color: '#1affff', mult: 2.5 }, { name: 'Special Forces', color: '#ff1aff', mult: 4.0 }, { name: 'Classified', color: '#ffd700', mult: 8.0 }];
const CONDITIONS = ['Factory New', 'Minimal Wear', 'Field-Tested', 'Well-Worn', 'Battle-Scarred'];
const BOT_NAMES = ['KALI', 'TRAM', 'SAHI', 'GARIB', 'REDDY', 'RAVI', 'BALLER'];
const BOT_COLORS = ['#ff4444', '#44aaff', '#ffaa00', '#aa44ff', '#44ffaa', '#ff44aa', '#aaaaff'];
const BOT_TITLES = ['Enforcer', 'Hacker', 'Drifter', 'Spy', 'Broker', 'Collector', 'Courier'];
const BOT_DESCS = [
    'Bids fast, pays big.',
    'Waits for the perfect deal, then strikes.',
    'Buys a bit of everything, mid-range budgets.',
    'Targets cheap guns and hidden gems.',
    'Loves rare and legendary stuff.',
    'Prefers specific types, moderate aggression.',
    'Watches the market and jumps on underpriced guns.'
];
const BOT_TRAITS = [
    { aggression: 0.9, patience: 0.2, richness: 0.8 },
    { aggression: 0.3, patience: 0.9, richness: 0.5 },
    { aggression: 0.6, patience: 0.5, richness: 0.6 },
    { aggression: 0.4, patience: 0.7, richness: 0.3 },
    { aggression: 0.8, patience: 0.3, richness: 0.9 },
    { aggression: 0.5, patience: 0.6, richness: 0.4 },
    { aggression: 0.7, patience: 0.4, richness: 0.7 }
];
const BUYER_NAMES = ['Arms Cartel', 'Wasteland Militia', 'Corp Security', 'Rebel Front', 'Smuggler Ring', 'Underground Arena', 'Private Collector', 'Merc Company', 'Gov Contract', 'Shadow Ops', 'Pirate Fleet', 'Border Patrol', 'Doomsday Cult', 'Colonial Guard', 'Tech Syndicate'];
const BUYER_MOODS = ['Desperate', 'Willing', 'Cautious', 'Aggressive', 'Paranoid'];

const BROKER_NAMES = ['Viktor "The Fixer"', 'Mama Nyx', 'Jericho Voss', 'Rani Khanna', 'Sgt. Blitz', 'The Ferryman', 'Doc Voltage'];
const BROKER_LINES_GREETING = [
    'Well well... another day in the pit.',
    'You look like you could use some advice, fresh meat.',
    'The market waits for no one. Lets get moving.',
    'Credits dont sleep. Neither should you.',
    'Ah, my favorite customer! Ready to make some money?',
    'Todays market is volatile. Perfect for us.',
    'Keep your wits sharp — the bots are hungry today.'
];
const BROKER_LINES_TIP = [
    'TIP: Check what buyers WANT before you buy guns. Match type for bonus profit!',
    'TIP: Use FUTURE PEEK to see tomorrows buyers — buy guns today that theyll want.',
    'TIP: LAG INJECT slows all bots for 5s — use it to snatch a deal.',
    'TIP: TIME FREEZE pauses the clock — gives you breathing room to plan.',
    'TIP: Ghost guns are hidden. Use GHOST SCAN to reveal their real stats.',
    'TIP: Momentum raises prices for popular gun types. Ride the wave or avoid it.',
    'TIP: Wrong gun to a buyer = NO PROFIT. Always match their desired type!',
    'TIP: Desperate buyers pay the most. Paranoid ones lowball you.',
    'TIP: New guns and buyers keep appearing — stay alert!',
    'TIP: Higher rarity guns sell for more, but they cost more too.',
    'TIP: Your cargo is limited — dont hoard, sell fast!',
    'TIP: Watch buyer patience bars — they WILL leave if you wait too long!'
];
const BROKER_LINES_WARN = [
    'Watch it — youre running low on credits.',
    'That health bar isnt looking good, friend.',
    'Quotas tight today. Move fast.',
    'Bots are aggressive this round. Careful.',
    'Dont sleep on those buyers — theyre impatient.'
];

const GUN_FAMILIES = {
    'Sidearms': ['Pistol', 'Revolver', 'Magnum', 'Machine Pistol'],
    'Rifles': ['Rifle', 'Sniper', 'Carbine', 'Assault Rifle', 'Bolt-Action', 'DMR', 'AR-15', 'AK-47', 'M1 Garand', 'Bullpup'],
    'CQB': ['SMG', 'Shotgun', 'Combat Shotgun', 'PDW', 'Vector', 'P90'],
    'Heavy': ['LMG']
};

function getFamily(type) {
    for (const [family, weapons] of Object.entries(GUN_FAMILIES)) {
        if (weapons.includes(type)) return family;
    }
    return null;
}

const Game = {
    player: null,
    day: 1,
    maxDays: 30,
    auctionTime: 60,
    auctionTimer: 60,
    auctionActive: false,
    guns: [],
    cargo: [],
    maxCargo: 8,
    buyers: [],
    bots: [],
    marketGuns: [],
    filteredGuns: null,
    searchQuery: '',
    selectedGun: null,
    selectedBuyer: null,
    selectedCargo: -1,
    momentum: {},
    ghostGuns: [],
    laggedBids: [],
    abilities: [],
    abilityCharges: {},
    messages: [],
    dayLog: [],
    phase: 'PRE_AUCTION',
    infiniteMode: false,
    assets: [],
    dailyQuota: 500,
    dailySales: 0,
    tab: 'MARKET',
    scroll: { market: 0, cargo: 0, request: 0 },
    paused: false,
    gunSpawnTimer: 0,
    buyerSpawnTimer: 0,
    buyerPopups: [],
    broker: null,
    brokerMessage: '',
    brokerMessageTimer: 0,
    brokerTipIdx: 0,
    tutorialStep: -1,
    billing: null,
    billingStep: 0,
    tutorialShown: false,

    init() {
        this.player = {
            name: 'TRADER',
            credits: 1000,
            health: 100,
            maxHealth: 100,
            reputation: 50,
            xp: 0,
            level: 1,
            totalProfit: 0,
            daysSurvived: 0,
            ownsCar: false,
            ownsHouse: false,
            brokersOwned: 0,
            totalGunsSold: 0,
            unpaidTax: 0,
            factionSales: {},
            highscore: parseInt(localStorage.getItem('bge_highscore') || '0')
        };
        this.maxCargo = 8 + this.player.level;
        this.day = 1;
        this.dailyEvent = null;
        this.cargo = [];
        this.bots = this.generateBots();
        this.abilities = [
            { id: 'peek', name: 'FUTURE PEEK', desc: 'See tomorrows buyers', cost: 300, charges: 1, maxCharges: 2, guide: 'See tomorrows gun listing' },
            { id: 'freeze', name: 'TIME FREEZE', desc: 'Pause auction 10s', cost: 500, charges: 1, maxCharges: 1, guide: 'Pauses the auc for 10 seconds.' },
            { id: 'lag', name: 'LAG INJECT', desc: 'Delay bot bids 5s', cost: 400, charges: 1, maxCharges: 2, guide: 'All Traders are frozen for 5 seconds.' },
            { id: 'momentum', name: 'MOMENTUM HACK', desc: 'Boost gun prices', cost: 600, charges: 0, maxCharges: 1, guide: 'Boosts the price of a random gun.' }
        ];
        this.abilityCharges = {};
        this.abilities.forEach(a => this.abilityCharges[a.id] = a.charges);
        this.messages = [];
        this.buyerPopups = [];
        this.docNarration = null;
        this.dailyQuota = 500;
        this.momentum = {};
        this.assets = [];
        this.infiniteMode = false;
        this.paused = false;
        this.searchQuery = '';
        this.filteredGuns = null;
        this.heat = 0;
        this.maxHeat = 100;
        this.heatEvent = null;
        this.dailyNews = '';
        this.newsHotType = '';
        this.moneyPopups = [];
        this.generateBroker();
        MarketIndex.init();
        MarketIndex.generateFakeHistory();
        this.prepareDay();
    },

    generateBroker() {
        const idx = Math.floor(Math.random() * BROKER_NAMES.length);
        this.broker = {
            name: BROKER_NAMES[idx],
            seed: Math.floor(Math.random() * 99999),
            skinTone: Math.floor(Math.random() * 5),
            hairStyle: Math.floor(Math.random() * 6),
            eyeStyle: Math.floor(Math.random() * 4),
            scarIdx: Math.floor(Math.random() * 3),
            accessory: Math.floor(Math.random() * 4)
        };
        this.brokerTipIdx = 0;
    },

    getBrokerLine(type) {
        if (type === 'greeting') return BROKER_LINES_GREETING[Math.random() * BROKER_LINES_GREETING.length | 0];
        if (type === 'tip') {
            const line = BROKER_LINES_TIP[this.brokerTipIdx % BROKER_LINES_TIP.length];
            this.brokerTipIdx++;
            return line;
        }
        if (type === 'warn') return BROKER_LINES_WARN[Math.random() * BROKER_LINES_WARN.length | 0];
        return '';
    },

    generateBots() {
        return BOT_NAMES.map((name, i) => ({
            name,
            traits: BOT_TRAITS[i],
            color: BOT_COLORS[i],
            title: BOT_TITLES[i],
            desc: BOT_DESCS[i],
            credits: 10000 + Math.random() * 10000,
            cargo: [],
            bidTimer: 0,
            lagged: false,
            lagTimer: 0,
            avatar: i,
            browsingGun: null,
            browsingTimer: 0,
            introduced: false,
            ability: name === 'KALI' ? 'stealer' : (name === 'TRAM' ? 'client_stealer' : (name === 'SAHI' ? 'scalper' : null)),
            abilityTimer: 0
        }));
    },

    generateGun() {
        const rarity = this.pickRarity();
        const traitObj = GUN_TRAITS[Math.floor(Math.random() * GUN_TRAITS.length)];
        const condIdx = Math.floor(Math.random() * CONDITIONS.length);
        const condMult = 1 - condIdx * 0.15;
        const size = SIZES[Math.floor(Math.random() * SIZES.length)];
        const sizeMult = size === 'Gigantic' ? 1.5 : size === 'Heavy' ? 1.2 : size === 'Compact' ? 0.8 : size === 'Micro' ? 0.6 : 1;
        const base = Math.round((Math.random() * 150 + 50) * rarity.mult * traitObj.val); // e.g. Civilian is 50-200. Mil is 125-500. Special is 200-800.
        const id = `#${(Math.random() * 0xFFF | 0).toString(16).toUpperCase().padStart(3, '0')}-${(Math.random() * 99 | 0).toString().padStart(2, '0')}`;
        const gunType = GUN_TYPES[Math.random() * GUN_TYPES.length | 0];
        const name = `${GUN_PREFIXES[Math.random() * GUN_PREFIXES.length | 0]} ${gunType}`;
        const suffix = `${GUN_SUFFIXES[Math.random() * GUN_SUFFIXES.length | 0]}${Math.random() * 9 + 1 | 0}`;
        const momMult = 1 + (this.momentum[gunType] || 0) * 0.05;
        const typeAbbr = { 'Pistol': 'PIS', 'Revolver': 'REV', 'Shotgun': 'SHG', 'Rifle': 'RIF', 'SMG': 'SMG', 'Carbine': 'CAR', 'Sniper': 'SNP', 'LMG': 'LMG', 'Assault Rifle': 'AR', 'PDW': 'PDW', 'DMR': 'DMR', 'Magnum': 'MAG', 'Machine Pistol': 'MP', 'Combat Shotgun': 'CSG', 'Bolt-Action': 'BA', 'Bullpup': 'BUP', 'AR-15': 'AR15', 'AK-47': 'AK47', 'Vector': 'VEC', 'P90': 'P90' };
        const condPct = Math.max(1, (100 - condIdx * 18) | 0);
        const tested = Math.random() > 0.3;
        const attachment = Math.random() > 0.5 ? ['Red Dot', 'Holo Sight', 'ACOG', 'Suppressor', 'Extended Mag', 'Foregrip', 'Heavy Barrel', 'Laser Sight', 'Bipod'][Math.floor(Math.random() * 9)] : null;
        const prefix = name.split(' ')[0].substring(0, 4).toUpperCase();
        const serial = `${prefix}-${typeAbbr[gunType] || 'UNK'}-${condPct}-${tested ? 'T' : 'U'}${attachment ? '-' + attachment.substring(0, 3).toUpperCase() : ''}`;
        const testedMult = tested ? 1.0 : 0.8;

        let quantity = 1;
        if (rarity.name === 'Special Forces' || rarity.name === 'Classified') {
            if (Math.random() < 0.05) quantity = 2;
        } else if (!tested) {
            quantity = 3 + Math.floor(Math.random() * 4); // 3 to 6
        } else {
            // normal
            if (Math.random() < 0.2) quantity = 2;
            else if (Math.random() < 0.05) quantity = 3;
        }

        return {
            id, name, suffix, rarity, trait: traitObj, condition: CONDITIONS[condIdx],
            conditionVal: condPct,
            size, basePrice: Math.round(base * momMult * testedMult),
            currentBid: Math.round(base * momMult * testedMult),
            bidder: null, bidTime: 0, type: gunType,
            ghost: false, revealed: true, isNew: true, newTimer: 2,
            serial, tested, attachment, quantity
        };
    },

    pickRarity() {
        const r = Math.random();
        if (r < 0.01) return RARITIES[4];
        if (r < 0.06) return RARITIES[3];
        if (r < 0.18) return RARITIES[2];
        if (r < 0.45) return RARITIES[1];
        return RARITIES[0];
    },

    generateBuyers(count) {
        const buyers = [];
        for (let i = 0; i < count; i++) {
            const desiredType = GUN_TYPES[Math.random() * GUN_TYPES.length | 0];
            const desiredSize = Math.random() > 0.5 ? SIZES[Math.random() * SIZES.length | 0] : null;
            const desiredRarity = Math.random() > 0.6 ? RARITIES[Math.floor(Math.random() * RARITIES.length)].name : null;
            const mood = BUYER_MOODS[Math.random() * BUYER_MOODS.length | 0];
            const moodMult = mood === 'Desperate' ? 1.8 : mood === 'Aggressive' ? 1.5 : mood === 'Willing' ? 1.2 : mood === 'Cautious' ? 0.9 : 0.7;
            const budget = (50 + Math.random() * 200) * moodMult * (1 + (this.day * 0.2)); // scales up decently with days
            const dialogues = [
                "I need to protect my family!", "For my private collection.",
                "Assassination contract... shhh.", "Zombies are coming.",
                "Just hunting for sport.", "Please hurry, they're here!",
                "I pay well for quality.", "Need it for self defense.",
                "Don't ask questions."
            ];
            const desiredQuantity = Math.random() > 0.7 ? (Math.random() > 0.5 ? 3 : 2) : 1;
            buyers.push({
                name: BUYER_NAMES[Math.random() * BUYER_NAMES.length | 0],
                desiredType, desiredSize, desiredRarity, mood, moodMult,
                desiredQuantity, fulfilledCount: 0,
                budget: Math.round(budget),
                patience: (30 + Math.random() * 40) + (desiredQuantity * 15),
                patienceTimer: (30 + Math.random() * 40) + (desiredQuantity * 15),
                fulfilled: false,
                reward: Math.round(budget * (0.8 + Math.random() * 0.4)),
                avatar: Math.floor(Math.random() * 8),
                dialogue: dialogues[Math.random() * dialogues.length | 0],
                isBrokerClient: false
            });
        }
        return buyers;
    },

    generateBrokerClients(count) {
        const clients = this.generateBuyers(count);
        clients.forEach(c => {
            c.name = `[CLIENT] ${c.name}`;
            c.isBrokerClient = true;
            // Clients are guaranteed, but they still have patience (maybe infinite?)
            c.patience = 9999;
            c.patienceTimer = 9999;
        });
        return clients;
    },

    addBuyerPopup(buyer) {
        this.buyerPopups.push({
            text: `NEW: ${buyer.name} wants ${buyer.desiredQuantity}x ${buyer.desiredType}!`,
            color: BGE.colors.warn,
            timer: 4,
            y: 0
        });
        if (this.buyerPopups.length > 5) this.buyerPopups.shift();
    },

    updateSearch(query) {
        this.searchQuery = query;
        if (!query || query.length === 0) {
            this.filteredGuns = null;
            return;
        }
        const q = query.toLowerCase();
        this.filteredGuns = this.marketGuns.filter(g => {
            if (g.ghost && !g.revealed) return false;
            return g.name.toLowerCase().includes(q) ||
                g.type.toLowerCase().includes(q) ||
                g.rarity.name.toLowerCase().includes(q) ||
                g.trait.name.toLowerCase().includes(q) ||
                g.size.toLowerCase().includes(q) ||
                g.condition.toLowerCase().includes(q) ||
                g.id.toLowerCase().includes(q);
        });
        this.scroll.market = 0;
    },

    getDisplayGuns() {
        return this.filteredGuns !== null ? this.filteredGuns : this.marketGuns;
    },

    prepareDay() {
        this.phase = 'PRE_AUCTION';
        this.auctionTimer = this.auctionTime;
        this.auctionActive = false;
        this.dailySales = 0;
        this.selectedGun = null;
        this.selectedBuyer = null;
        this.selectedCargo = -1;
        this.tab = 'MARKET';
        this.scroll = { market: 0, cargo: 0, request: 0 };
        this.dayLog = [];
        this.searchQuery = '';
        this.filteredGuns = null;
        this.buyerPopups = [];
        this.gunSpawnTimer = 3;
        this.buyerSpawnTimer = 8;
        const gunCount = 30 + Math.min(this.day * 3, 30);
        this.marketGuns = [];
        for (let i = 0; i < gunCount; i++) {
            const gun = this.generateGun();
            gun.isNew = false;
            this.marketGuns.push(gun);
        }
        this.marketGuns.sort((a, b) => a.currentBid - b.currentBid);
        this.buyers = this.generateBuyers(1 + Math.min(this.day, 4));
        if (this.player.brokersOwned > 0) {
            this.buyers = this.buyers.concat(this.generateBrokerClients(this.player.brokersOwned * 2));
        }

        if (this.day > 3) {
            this.generateDailyEvent();
        } else {
            this.dailyEvent = null;
        }

        this.ghostGuns = [];
        this.bots.forEach(b => {
            b.bidTimer = 2 + Math.random() * 5;
            b.lagged = false;
            b.lagTimer = 0;
            b.browsingGun = null;
            b.browsingTimer = 0;
        });
        this.dailyQuota = 200 + this.day * 200;
        this.brokerMessage = this.getBrokerLine('greeting');
        this.brokerMessageTimer = 6;
        const newsTypes = GUN_TYPES.slice();
        this.newsHotType = newsTypes[Math.floor(Math.random() * newsTypes.length)];
        const newsT = [
            `Gang war in Sector ${Math.floor(Math.random() * 9) + 1}: ${this.newsHotType} demand surging!`,
            `Military contract leaked — ${this.newsHotType} buyers flooding the market.`,
            `Underground arena opened — fighters want ${this.newsHotType}s. Prices rising.`,
            `Border conflict: ${this.newsHotType} supply running low. Sell high!`,
            `Collector spotted: ${this.newsHotType} prices expected to spike today.`
        ];
        this.dailyNews = newsT[Math.floor(Math.random() * newsT.length)];
        this.heatEvent = null;
        this.introduceDealers();
        this.addMessage(`DAY ${this.day} — Hit START to begin the auction!`);
        Audio.dayStart();
        Audio.crossfadeTo('peace');
    },

    introduceDealers() {
        const visibleCount = Math.min(this.bots.length, this.day - 1);
        this.bots.forEach((b, i) => {
            b.active = i < visibleCount;
            if (b.active && !b.introduced) {
                b.introduced = true;
                const dealerIntros = [
                    `Watch out... ${b.name} just walked in. They call 'em "${b.title}". ${b.desc}. Don't let your guard down.`,
                    `New face at the exchange — ${b.name}, a.k.a. "${b.title}". ${b.desc}. Stay sharp, kid.`,
                    `I've seen ${b.name} before. "${b.title}" they say. ${b.desc}. This one's trouble.`,
                    `Well well... ${b.name} showed up. Known as "${b.title}". ${b.desc}. Keep your eyes open.`
                ];
                const intro = dealerIntros[Math.random() * dealerIntros.length | 0];
                setTimeout(() => {
                    this.addMessage(`DEALER ARRIVED: ${b.name} [${b.title}]`);
                    this.docNarration = { text: intro, timer: 8, color: b.color };
                    Audio.tick();
                }, (i + 1) * 2000);
            }
        });
    },

    generateDailyEvent() {
        this.dailyEvent = null;
        if (Math.random() > 0.3) return; // 30% chance of an event

        const possibleEvents = [];

        // 1. Goons (made 2x quota yesterday)
        if (this.billing && this.billing.dailySales >= this.billing.quota * 2) {
            possibleEvents.push('GOONS');
        }

        // 2. Traffic Jam
        if (this.player.ownsCar) {
            possibleEvents.push('TRAFFIC');
        }

        // 3. Cartel Takeover
        if ((this.player.factionSales['Arms Cartel'] || 0) > 5) {
            possibleEvents.push('CARTEL');
        }

        if (possibleEvents.length === 0) return;

        const ev = possibleEvents[Math.floor(Math.random() * possibleEvents.length)];

        if (ev === 'GOONS') {
            const botName = this.bots[Math.floor(Math.random() * Math.min(this.bots.length, this.day))].name;
            this.player.health -= 5;
            this.dailyEvent = { type: 'GOONS', text: `${botName} hired goons to beat you up for making too much money. -5 HP.` };
        } else if (ev === 'TRAFFIC') {
            this.dailyEvent = { type: 'TRAFFIC', text: `Massive traffic jam. Your car is useless today. Auction time reduced!` };
        } else if (ev === 'CARTEL') {
            this.dailyEvent = { type: 'CARTEL', text: `The Arms Cartel has taken over the streets today. No Police! No Heat!` };
        }
    },

    startAuction() {
        this.phase = 'AUCTION';
        this.auctionActive = true;
        this.auctionTime = this.player.ownsCar && (!this.dailyEvent || this.dailyEvent.type !== 'TRAFFIC') ? 90 : 60;
        if (this.dailyEvent && this.dailyEvent.type === 'TRAFFIC') {
            this.auctionTime = 65; // Override
        }
        this.auctionTimer = this.auctionTime;
        this.addMessage(`AUCTION STARTED! ${this.auctionTime}s on the clock. GO GO GO!`);
        this.brokerMessage = 'The clock is ticking! Buy and sell FAST!';
        this.brokerMessageTimer = 4;
        Audio.alarm();
        Audio.crossfadeTo('violence');
    },

    update(dt) {
        if (this.paused || this.heatEvent) return;
        const tutorialActive = UI && UI.isTutorialActive && UI.isTutorialActive();

        if (this.brokerMessageTimer > 0) {
            this.brokerMessageTimer -= dt;
            if (this.brokerMessageTimer <= 0) {
                this.brokerMessage = this.getBrokerLine('tip');
                this.brokerMessageTimer = 8;
            }
        }
        if (Math.random() < 0.003) {
            if (this.player.credits < 2000 || this.player.health < 40 || this.auctionTimer < 15) {
                this.brokerMessage = this.getBrokerLine('warn');
                this.brokerMessageTimer = 5;
            }
        }

        for (let i = this.buyerPopups.length - 1; i >= 0; i--) {
            this.buyerPopups[i].timer -= dt;
            if (this.buyerPopups[i].timer <= 0) this.buyerPopups.splice(i, 1);
        }

        this.marketGuns.forEach(g => {
            if (g.isNew) {
                g.newTimer -= dt;
                if (g.newTimer <= 0) g.isNew = false;
            }
        });

        MarketIndex.updateLive(this.marketGuns);

        if (this.phase === 'AUCTION' && this.auctionActive) {
            this.priceFluctuateTimer = (this.priceFluctuateTimer || 0) - dt;
            if (this.priceFluctuateTimer <= 0) {
                this.priceFluctuateTimer = 0.8 + Math.random() * 0.4;
                this.marketGuns.forEach(g => {
                    const typeData = MarketIndex.getTypeData(g.type);
                    const trendBias = typeData ? typeData.trend * 0.015 : 0;
                    const drift = (Math.random() - 0.48 + trendBias) * 0.03;
                    g.currentBid = Math.max(10, Math.round(g.currentBid * (1 + drift)));
                });
                MarketIndex.recordTick();
            }
        }

        if (this.phase === 'AUCTION' && this.auctionActive && !tutorialActive) {
            if (BGE.frozenTimer > 0) {
                BGE.frozenTimer -= dt;
            } else {
                this.auctionTimer -= dt;
            }
            if (this.auctionTimer <= 0) {
                this.auctionTimer = 0;
                this.auctionActive = false;
                this.phase = 'RESULTS';
                this.endAuction();
            }

            this.gunSpawnTimer -= dt;
            if (this.gunSpawnTimer <= 0) {
                this.gunSpawnTimer = 1.5 + Math.random() * 3;
                const batch = 1 + Math.floor(Math.random() * 5);
                for (let i = 0; i < batch; i++) {
                    const gun = this.generateGun();
                    if (Math.random() < 0.08) gun.ghost = true;
                    this.marketGuns.push(gun);
                }
                if (this.searchQuery) this.updateSearch(this.searchQuery);
            }

            this.buyerSpawnTimer -= dt;
            if (this.buyerSpawnTimer <= 0) {
                this.buyerSpawnTimer = 5 + Math.random() * 10;
                const newBuyers = this.generateBuyers(1 + Math.floor(Math.random() * 2));
                newBuyers.forEach(b => {
                    this.buyers.push(b);
                    this.addBuyerPopup(b);
                    this.addMessage(`NEW BUYER: ${b.name} wants ${b.desiredType}!`);
                });
                Audio.tick();
            }

            if (this.buyers.length > 25) {
                this.buyers = this.buyers.filter(b => !b.fulfilled).concat(
                    this.buyers.filter(b => b.fulfilled).slice(-3)
                );
            }

            this.updateBots(dt);
            this.buyers.forEach(b => {
                if (!b.fulfilled) {
                    b.patienceTimer -= dt;
                    if (b.patienceTimer <= 0) {
                        b.fulfilled = true;
                        this.addMessage(`${b.name} left — patience ran out!`);
                    }
                }
            });
            for (let i = this.laggedBids.length - 1; i >= 0; i--) {
                this.laggedBids[i].timer -= dt;
                if (this.laggedBids[i].timer <= 0) {
                    const lb = this.laggedBids.splice(i, 1)[0];
                    this.processBotBid(lb.bot, lb.gun, lb.amount);
                }
            }
        }
    },

    updateBots(dt) {
        this.bots.forEach(bot => {
            if (!bot.active) return;
            if (bot.lagged) {
                bot.lagTimer -= dt;
                if (bot.lagTimer <= 0) bot.lagged = false;
                return;
            }

            if (bot.ability === 'client_stealer') {
                bot.abilityTimer -= dt;
                if (bot.abilityTimer <= 0) {
                    bot.abilityTimer = 1;
                    const unfulfilled = this.buyers.filter(b => !b.fulfilled);
                    if (unfulfilled.length > 0) {
                        const targetItem = unfulfilled[Math.floor(Math.random() * unfulfilled.length)].desiredType;
                        const match = this.marketGuns.find(g => g.type === targetItem && (!g.ghost || g.revealed) && bot.credits >= g.currentBid * 1.5);
                        if (match && bot.browsingGun !== match) {
                            bot.browsingGun = match;
                            bot.browsingTimer = 3;
                        }
                    }
                }
            }

            if (bot.ability === 'stealer') {
                bot.abilityTimer -= dt;
                if (bot.abilityTimer <= 0) {
                    bot.abilityTimer = 0.5;
                    if (Game.hoveredGun && bot.credits >= Game.hoveredGun.currentBid * 1.5) {
                        if (bot.browsingGun !== Game.hoveredGun) {
                            bot.browsingGun = Game.hoveredGun;
                            bot.browsingTimer = 3;
                        }
                    }
                }
            }

            if (bot.browsingGun) {
                bot.browsingTimer -= dt;
                if (bot.browsingTimer <= 0) {
                    const gun = bot.browsingGun;
                    if (gun && this.marketGuns.includes(gun)) {
                        if ((bot.ability === 'stealer' || bot.ability === 'client_stealer') && bot.credits >= gun.currentBid) {
                            this.botSnatchGun(bot, gun);
                        } else if (bot.ability === 'scalper' && bot.credits >= gun.currentBid * 2) {
                            bot.credits -= gun.currentBid;
                            gun.currentBid = Math.round(gun.currentBid * 2);
                            gun.isNew = true;
                            gun.newTimer = 2;
                            this.addMessage(`SCALPER: ${bot.name} doubled ${gun.name} price!`);
                            Audio.tick();
                        } else {
                            const maxBid = gun.basePrice * (0.8 + bot.traits.richness * 1.5);
                            if (gun.currentBid < maxBid && bot.credits > gun.currentBid * 1.1) {
                                const bidAmt = Math.round(gun.currentBid * (1.05 + Math.random() * 0.15));
                                if (bidAmt <= bot.credits) {
                                    if (bot.lagged) {
                                        this.laggedBids.push({ bot, gun, amount: bidAmt, timer: 3 + Math.random() * 3 });
                                    } else {
                                        this.processBotBid(bot, gun, bidAmt);
                                    }
                                }
                            }
                        }
                    }
                    bot.browsingGun = null;
                }
                return;
            }
            bot.bidTimer -= dt;
            if (bot.bidTimer <= 0) {
                // FIRST: Check if bot can SELL to a buyer
                if (bot.cargo.length > 0) {
                    for (let i = 0; i < bot.cargo.length; i++) {
                        const gun = bot.cargo[i];
                        const match = this.buyers.find(b => !b.fulfilled && !b.isBrokerClient && (b.desiredType === gun.type || getFamily(gun.type) === getFamily(b.desiredType)));
                        if (match) {
                            this.botSellGun(bot, i, match);
                            bot.bidTimer = 2; // Short cooldown after selling
                            return;
                        }
                    }
                }

                bot.bidTimer = (3 + Math.random() * 8) * (1 / bot.traits.aggression);
                const available = this.marketGuns.filter(g => !g.ghost || g.revealed);
                if (available.length === 0) return;
                const gun = available[Math.random() * available.length | 0];
                bot.browsingGun = gun;
                bot.browsingTimer = 1 + Math.random() * 2;
            }
        });
    },

    botSnatchGun(bot, gun) {
        bot.credits -= gun.currentBid;
        const snatchedGun = { ...gun, quantity: 1 };
        bot.cargo.push(snatchedGun);
        gun.quantity--;
        if (gun.quantity <= 0) {
            const idx = this.marketGuns.indexOf(gun);
            if (idx > -1) this.marketGuns.splice(idx, 1);
            if (this.filteredGuns) {
                const fi = this.filteredGuns.indexOf(gun);
                if (fi > -1) this.filteredGuns.splice(fi, 1);
            }
        }
        MarketIndex.recordBuy(snatchedGun);
        this.addMessage(`SNATCHED! ${bot.name} instantly bought ${snatchedGun.name}!`);
        Audio.error();
    },

    botSellGun(bot, cargoIdx, buyer) {
        if (cargoIdx < 0 || cargoIdx >= bot.cargo.length) return;
        const gun = bot.cargo[cargoIdx];

        const exactMatch = gun.type === buyer.desiredType;
        let matchBonus = exactMatch ? 1.3 : 0.8;
        if (buyer.desiredSize && gun.size === buyer.desiredSize) matchBonus += 0.3;
        if (buyer.desiredRarity && gun.rarity.name === buyer.desiredRarity) matchBonus += 0.5;
        let price = Math.round(buyer.budget * matchBonus * buyer.moodMult * 0.5);
        price = Math.max(price, gun.boughtFor || gun.basePrice);

        bot.credits += price;
        buyer.fulfilledCount++;
        if (buyer.fulfilledCount >= buyer.desiredQuantity) buyer.fulfilled = true;
        bot.cargo.splice(cargoIdx, 1);

        MarketIndex.recordSale(gun.type, price);
        this.dayLog.push({ isBot: true, botName: bot.name, gun: gun.name, gunType: gun.type, buyer: buyer.name, price, profit: price - (gun.boughtFor || gun.basePrice), wrongType: !exactMatch, failed: false, failPenalty: 0 });

        this.addBuyerPopup({ name: 'SYSTEM', text: `SOLD! ${bot.name} sold ${gun.name} to ${buyer.name}`, desiredQuantity: 0, desiredType: '' });
        this.addMessage(`BOT SALE: ${bot.name} sold ${gun.name} to ${buyer.name}`);
        Audio.tick();
    },

    processBotBid(bot, gun, amount) {
        if (amount > gun.currentBid && bot.credits >= amount) {
            gun.currentBid = amount;
            gun.bidder = bot.name;
            gun.bidTime = BGE.time;
        }
    },

    playerBid(gun) {
        if (!this.auctionActive) return;
        const bidAmt = Math.round(gun.currentBid * 1.1);
        if (this.player.credits < bidAmt) {
            this.addMessage('INSUFFICIENT CREDITS!');
            Audio.error();
            return;
        }
        if (this.cargo.length >= this.maxCargo) {
            this.addMessage('CARGO FULL! Sell something first.');
            Audio.error();
            return;
        }
        gun.currentBid = bidAmt;
        gun.bidder = 'PLAYER';
        gun.bidTime = BGE.time;
        this.addMessage(`BID $${bidAmt} on ${gun.name}`);
        Audio.click();
        this.momentum[gun.type] = (this.momentum[gun.type] || 0) + 1;
    },

    buyGun(gun) {
        if (!this.auctionActive && this.phase !== 'RESULTS') return;
        if (this.player.credits < gun.currentBid) {
            this.addMessage('INSUFFICIENT CREDITS!');
            Audio.error(); return;
        }
        if (this.cargo.length >= this.maxCargo) {
            this.addMessage('CARGO FULL!');
            Audio.error(); return;
        }
        if (gun.ghost && !gun.revealed) {
            this.addMessage('GHOST GUN — Use GHOST SCAN first!');
            Audio.error(); return;
        }
        this.player.credits -= gun.currentBid;
        const boughtGun = { ...gun, boughtFor: gun.currentBid, quantity: 1 };
        this.cargo.push(boughtGun);
        gun.quantity--;
        if (gun.quantity <= 0) {
            const idx = this.marketGuns.indexOf(gun);
            if (idx > -1) this.marketGuns.splice(idx, 1);
            if (this.filteredGuns) {
                const fi = this.filteredGuns.indexOf(gun);
                if (fi > -1) this.filteredGuns.splice(fi, 1);
            }
        }
        MarketIndex.recordBuy(boughtGun);
        this.addMessage(`BOUGHT ${boughtGun.name} for $${boughtGun.currentBid}`);
        Audio.buy();
        this.momentum[boughtGun.type] = (this.momentum[boughtGun.type] || 0) + 1;
        spawnParticles(BGE.W / 2, BGE.H / 2, 15, BGE.colors.buy, 4);
        triggerGlitch(0.15);
    },

    sellToMarket(cargoIdx) {
        if (cargoIdx < 0 || cargoIdx >= this.cargo.length) return;
        const gun = this.cargo[cargoIdx];
        const sellPrice = MarketIndex.getMarketSellPrice(gun);
        this.player.credits += sellPrice;
        this.player.totalProfit += sellPrice - gun.boughtFor;
        this.dailySales += sellPrice;
        MarketIndex.recordSale(gun.type, sellPrice);
        this.dayLog.push({ gun: gun.name, gunType: gun.type, buyer: 'MARKET', price: sellPrice, profit: sellPrice - gun.boughtFor, wrongType: false, failed: false, failPenalty: 0 });
        this.cargo.splice(cargoIdx, 1);
        this.addMessage(`SOLD ${gun.name} to MARKET for $${sellPrice}`);
        Audio.sell();
        spawnParticles(BGE.W / 2, BGE.H / 2, 12, BGE.colors.gold, 3);
        this.selectedCargo = -1;
        this.heat = Math.min(this.maxHeat, this.heat + 8);
        this.moneyPopups.push({ text: `+$${sellPrice}`, x: BGE.W / 2, y: BGE.H / 2, life: 1.5 });
        if (this.heat >= 80 && !this.heatEvent) this.triggerHeatEvent();
    },

    sellGun(cargoIdx, buyer) {
        if (cargoIdx < 0 || cargoIdx >= this.cargo.length) return;
        const gun = this.cargo[cargoIdx];
        if (buyer.fulfilled) { this.addMessage('Buyer already fulfilled!'); return; }

        const exactMatch = gun.type === buyer.desiredType;
        const familyMatch = !exactMatch && getFamily(gun.type) === getFamily(buyer.desiredType);

        if (!exactMatch && !familyMatch) {
            const refund = Math.round(gun.boughtFor * 0.8);
            this.player.credits += refund;
            this.dailySales += refund;
            buyer.fulfilledCount++;
            if (buyer.fulfilledCount >= buyer.desiredQuantity) buyer.fulfilled = true;
            this.cargo.splice(cargoIdx, 1);
            this.dayLog.push({ gun: gun.name, buyer: buyer.name, price: refund, profit: refund - gun.boughtFor, wrongType: true, failed: false });
            this.addMessage(`WRONG GUN! ${buyer.name} wanted ${buyer.desiredType}. Loss: $${gun.boughtFor - refund}`);
            this.brokerMessage = 'Wrong type! CHECK what the buyer wants!';
            this.brokerMessageTimer = 5;
            Audio.error();
            triggerShake(0.4, 8);
            triggerGlitch(0.2, 15);
            spawnParticles(BGE.W / 2, BGE.H / 2, 10, BGE.colors.accent, 3);
            this.moneyPopups.push({ text: `-$${gun.boughtFor - refund}`, x: BGE.W / 2, y: BGE.H / 2 - 30, life: 1.5 });

            this.player.totalGunsSold++;
            if (this.day >= 5 && this.player.totalGunsSold % 7 === 0 && !this.heatEvent) this.triggerHeatEvent();
        } else {
            let matchBonus = exactMatch ? 1.3 : 0.8;
            if (buyer.desiredSize && gun.size === buyer.desiredSize) matchBonus += 0.3;
            if (buyer.desiredRarity && gun.rarity.name === buyer.desiredRarity) matchBonus += 0.5;
            let price = Math.round(buyer.budget * matchBonus * buyer.moodMult * 0.5);
            price = Math.max(price, gun.boughtFor);

            let profit = price - gun.boughtFor;
            let brokerCut = 0;
            if (buyer.isBrokerClient) {
                brokerCut = Math.round(profit * 0.20);
                if (brokerCut < 0) brokerCut = 0;
            }

            this.player.credits += (price - brokerCut);
            this.player.totalProfit += (profit - brokerCut);
            if (!buyer.isBrokerClient) {
                this.dailySales += price;
            }
            this.player.factionSales[buyer.name] = (this.player.factionSales[buyer.name] || 0) + 1;

            buyer.fulfilledCount++;
            if (buyer.fulfilledCount >= buyer.desiredQuantity) buyer.fulfilled = true;
            this.cargo.splice(cargoIdx, 1);
            const willFail = Math.random() < 0.10;
            MarketIndex.recordSale(gun.type, price);
            this.dayLog.push({ gun: gun.name, gunType: gun.type, buyer: buyer.name, price, brokerCut, profit: profit - brokerCut, wrongType: false, failed: willFail, failPenalty: willFail ? Math.round(price * 0.5) : 0 });

            const msgPrefix = exactMatch ? `SOLD` : `SOLD (FAMILY COMPROMISE)`;
            const brokerInfo = brokerCut > 0 ? ` [Broker Cut: $${brokerCut}]` : '';
            this.addMessage(`${msgPrefix} ${gun.name} to ${buyer.name} for $${price} (+$${profit - brokerCut})${brokerInfo}`);

            if (profit > 1000) {
                this.brokerMessage = 'Nice deal! Thats how you play the exchange.';
                this.brokerMessageTimer = 4;
                triggerFlash();
            } else if (!exactMatch) {
                this.brokerMessage = 'They accepted it, but you could have gotten more for the exact type.';
                this.brokerMessageTimer = 4;
            }
            Audio.sell();
            spawnParticles(BGE.W / 2, BGE.H / 2, 20, BGE.colors.sell, 5);
            this.moneyPopups.push({ text: `+$${price - brokerCut}`, x: BGE.W / 2, y: BGE.H / 2 - 30, life: 1.5 });

            this.player.totalGunsSold++;
            if (this.day >= 5 && this.player.totalGunsSold % 7 === 0 && !this.heatEvent) this.triggerHeatEvent();
        }
        this.player.xp += Math.max(10, Math.abs(this.dayLog[this.dayLog.length - 1].profit) / 10 | 0);
        if (this.player.xp >= this.player.level * 200) {
            this.player.level++;
            this.maxCargo = (8 + this.player.level) * (this.player.ownsHouse ? 2 : 1);
            this.addMessage(`LEVEL UP! Level ${this.player.level} — Cargo expanded!`);
            Audio.win();
        }
        this.selectedCargo = -1;
        this.selectedBuyer = null;
    },

    triggerHeatEvent() {
        if (this.dailyEvent && this.dailyEvent.type === 'CARTEL') return; // Cops are missing
        const isRaid = Math.random() > 0.5;
        triggerShake(0.5, 12);
        triggerGlitch(0.4, 25);
        if (isRaid) {
            const fine = 200 + this.day * 100;
            this.heatEvent = { type: 'raid', cost: fine };
            this.addMessage(`🚨 POLICE RAID! Pay $${fine} bribe or lose 7s!`);
            this.docNarration = { text: `Cops are at the door. Pay $${fine} or the auction stops for 7s.`, timer: 6, color: BGE.colors.accent };
        } else {
            const bribe = 100 + this.day * 50;
            this.heatEvent = { type: 'bribe', cost: bribe };
            this.addMessage(`🤝 Police contact offers silence for $${bribe} or -7s auction.`);
            this.docNarration = { text: `A cop wants $${bribe} to look the other way. Smart money says pay up.`, timer: 6, color: BGE.colors.warn };
        }
        Audio.error();
    },

    resolveHeatEvent(pay) {
        if (!this.heatEvent) return;
        if (pay && this.player.credits >= this.heatEvent.cost) {
            this.player.credits -= this.heatEvent.cost;
            this.addMessage(`Paid $${this.heatEvent.cost}. Crisis averted.`);
        } else {
            this.auctionTimer -= 7;
            this.addMessage('Refused to pay — lost 7 seconds of auction!');
            triggerShake(0.6, 15);
            triggerGlitch(0.5, 20);
            if (this.auctionTimer <= 0) {
                this.auctionTimer = 0;
                this.auctionActive = false;
                this.phase = 'RESULTS';
            }
        }
        this.heat = 0;
        this.heatEvent = null;
        Audio.click();
    },

    useAbility(id) {
        if ((this.abilityCharges[id] || 0) <= 0) {
            this.addMessage('NO CHARGES LEFT!');
            Audio.error(); return;
        }
        this.abilityCharges[id]--;
        switch (id) {
            case 'peek':
                const futureBuyers = this.generateBuyers(3);
                this.addMessage(`TOMORROWS BUYERS: ${futureBuyers.map(b => `${b.name}(wants ${b.desiredType})`).join(', ')}`);
                this.brokerMessage = 'Intel acquired! Stock up on those gun types.';
                this.brokerMessageTimer = 4;
                break;
            case 'freeze':
                BGE.frozenTimer = 10;
                this.addMessage('TIME FROZEN FOR 10 SECONDS!');
                this.brokerMessage = 'Clocks frozen. Think fast, trade smart.';
                this.brokerMessageTimer = 4;
                triggerGlitch(1);
                break;
            case 'lag':
                this.bots.forEach(b => { b.lagged = true; b.lagTimer = 5; });
                this.addMessage('ALL BOTS LAGGED FOR 5 SECONDS!');
                this.brokerMessage = 'Bots are stunned! Grab those deals now!';
                this.brokerMessageTimer = 4;
                break;
            case 'ghost':
                this.ghostGuns.forEach(g => { g.revealed = true; g.ghost = false; });
                this.addMessage(`${this.ghostGuns.length} GHOST GUNS REVEALED!`);
                this.brokerMessage = 'Ghost guns exposed. Some might be gems...';
                this.brokerMessageTimer = 4;
                break;
            case 'momentum':
                const types = Object.keys(this.momentum);
                if (types.length > 0) {
                    const t = types[Math.random() * types.length | 0];
                    this.momentum[t] += 5;
                    this.addMessage(`MOMENTUM HACKED: ${t} boosted!`);
                    this.brokerMessage = `${t} prices are surging! Sell those now!`;
                    this.brokerMessageTimer = 4;
                }
                break;
        }
        Audio.click();
        spawnParticles(BGE.W * 0.1, BGE.H * 0.9, 10, BGE.colors.highlight, 3);
    },

    endAuction() {
        // Because quantities, we'll just parse every remaining gun.
        // If it was bid on, the bidder gets 1 of the quantity.
        this.marketGuns.forEach(g => {
            if (g.bidder && g.bidder !== 'PLAYER') {
                const bot = this.bots.find(b => b.name === g.bidder);
                if (bot) {
                    bot.credits -= g.currentBid;
                    bot.cargo.push({ ...g, quantity: 1, boughtFor: g.currentBid });
                }
            }
            if (g.bidder === 'PLAYER') {
                if (this.cargo.length < this.maxCargo) {
                    this.player.credits -= g.currentBid;
                    this.cargo.push({ ...g, quantity: 1, boughtFor: g.currentBid });
                    this.addMessage(`WON: ${g.name} for $${g.currentBid}`);
                }
            }
        });
        // We do not decrease quantity array since market is wiped right after anyway
        this.addMessage('AUCTION OVER! Sell your cargo or END DAY.');
        this.brokerMessage = 'Times up! Sell what you can, then end the day.';
        this.brokerMessageTimer = 6;
        Audio.alarm();
        Audio.crossfadeTo('peace');
        triggerGlitch(0.5);
    },

    endDay() {
        this.phase = 'BILLING';
        this.billingStep = 0;

        MarketIndex.snapshotDay();

        const quotaMet = this.dailySales >= this.dailyQuota;
        const quotaPenalty = quotaMet ? 0 : Math.round(this.dailyQuota * 0.2);
        const quotaBonus = quotaMet ? Math.round(this.dailySales * 0.1) : 0;

        const failedGuns = this.dayLog.filter(l => l.failed);
        const totalFailPenalty = failedGuns.reduce((sum, l) => sum + l.failPenalty, 0);

        const taxCost = Math.round(this.dailySales * 0.18) + (this.player.unpaidTax || 0);
        const foodCost = 50 + this.day * 50;

        this.billing = {
            creditsAtStart: this.player.credits,
            dailySales: this.dailySales,
            quota: this.dailyQuota,
            quotaMet,
            quotaPenalty,
            quotaBonus,
            failedGuns,
            totalFailPenalty,
            taxCost,
            foodCost,
            taxPaid: false,
            foodPaid: false
        };

        if (!quotaMet) {
            this.player.health -= 30;
            this.player.credits -= Math.min(quotaPenalty, this.player.credits);
        } else {
            this.player.credits += quotaBonus;
            this.player.health = Math.min(this.player.maxHealth, this.player.health + 5);
        }

        this.player.credits -= Math.min(totalFailPenalty, this.player.credits);

        Audio.alarm();
        triggerGlitch(0.3);
    },

    payTax() {
        if (this.billing.taxPaid) return;
        const cost = this.billing.taxCost;
        if (this.player.credits < cost) {
            this.player.health -= 10;
            this.addMessage('CANT PAY TAX! -10 Health.');
            Audio.error();
        } else {
            this.player.credits -= cost;
            this.player.unpaidTax = 0;
            this.addMessage(`Tax paid: $${cost}`);
            Audio.click();
        }
        this.billing.taxPaid = true;
    },

    payFood() {
        if (this.billing.foodPaid) return;
        const cost = this.billing.foodCost;
        if (this.player.credits < cost) {
            this.player.health -= 10;
            this.addMessage('CANT EAT! -10 Health.');
            Audio.error();
        } else {
            this.player.credits -= cost;
            this.player.health = Math.min(this.player.maxHealth, this.player.health + 10);
            this.addMessage(`Food paid: $${cost} (+10 HP)`);
            Audio.click();
        }
        this.billing.foodPaid = true;
    },

    buyAbilityCharge(abilityId) {
        const ability = this.abilities.find(a => a.id === abilityId);
        if (!ability) return;
        let price = ability.cost + (this.abilityCharges[abilityId] || 0) * 150; // Price increases with more charges
        if (this.player.ownsHouse) price = Math.round(price * 0.75); // 25% discount

        if (this.player.credits < price) {
            this.addMessage(`Not enough credits for ${ability.name}!`);
            Audio.error();
            return;
        }
        this.player.credits -= price;
        this.abilityCharges[abilityId] = (this.abilityCharges[abilityId] || 0) + 1;
        this.addMessage(`Bought +1 ${ability.name} charge for $${price}`);
        Audio.click();
    },

    buyCar() {
        if (this.player.credits >= 10000 && !this.player.ownsCar) {
            this.player.credits -= 10000;
            this.player.ownsCar = true;
            this.addMessage('BOUGHT CAR: Auction time extended to 1:30!');
            Audio.win();
        }
    },

    buyHouse() {
        if (this.player.credits >= 100000 && !this.player.ownsHouse) {
            this.player.credits -= 100000;
            this.player.ownsHouse = true;
            this.maxCargo = (8 + this.player.level) * 2;
            this.addMessage('BOUGHT HOUSE: 2x Cargo & 25% Ability Discount!');
            Audio.win();
        }
    },

    buyBroker() {
        if (this.player.credits >= 1000) {
            this.player.credits -= 1000;
            this.player.brokersOwned = (this.player.brokersOwned || 0) + 1;
            this.addMessage(`HIRED BROKER! You now own ${this.player.brokersOwned} broker(s).`);
            Audio.win();
        }
    },

    proceedToNextDay() {
        this.player.daysSurvived = this.day;
        Object.keys(this.momentum).forEach(k => {
            this.momentum[k] = Math.max(0, this.momentum[k] - 1);
        });
        this.assets.forEach(a => {
            if (a.id === 'clinic') this.player.health = Math.min(this.player.maxHealth, this.player.health + 10);
            if (a.id === 'intel') this.abilityCharges.peek = Math.min(2, (this.abilityCharges.peek || 0) + 1);
        });
        this.bots.forEach(b => {
            b.cargo.forEach(g => { b.credits += g.currentBid * (0.5 + Math.random() * 0.8); });
            b.cargo = [];
        });
        if (this.player.health <= 0) {
            BGE.state = 'GAME_OVER';
            this.addMessage('YOU DIED. GAME OVER.');
            Audio.lose(); return;
        }
        if (this.player.credits <= 0) {
            BGE.state = 'GAME_OVER';
            this.addMessage('BANKRUPT. GAME OVER.');
            Audio.lose(); return;
        }
        if (this.day >= this.maxDays && !this.infiniteMode) {
            if (this.player.credits >= 50000) {
                BGE.state = 'WIN';
                Audio.win(); return;
            }
            BGE.state = 'GAME_OVER';
            this.addMessage('30 DAYS UP — NOT ENOUGH CREDITS.');
            Audio.lose(); return;
        }
        if (this.player.credits > this.player.highscore) {
            this.player.highscore = this.player.credits;
            localStorage.setItem('bge_highscore', this.player.highscore);
        }
        if (!this.billing.taxPaid) {
            this.player.unpaidTax = this.billing.taxCost;
        }

        this.day++;
        this.save(); // Auto-save at the start of the next day
        this.prepareDay();
    },

    enterInfiniteMode() {
        this.infiniteMode = true;
        this.addMessage('INFINITE MODE ACTIVATED!');
    },

    buyAsset(asset) {
        if (this.player.credits < asset.cost) {
            this.addMessage('INSUFFICIENT CREDITS!');
            Audio.error(); return;
        }
        this.player.credits -= asset.cost;
        this.assets.push(asset);
        if (asset.id === 'warehouse') this.maxCargo += 4;
        if (asset.id === 'clinic') this.player.maxHealth += 25;
        this.addMessage(`ACQUIRED: ${asset.name}`);
        Audio.buy();
    },

    togglePause() {
        this.paused = !this.paused;
    },

    addMessage(msg) {
        this.messages.unshift({ text: msg, time: BGE.time, alpha: 1 });
        if (this.messages.length > 20) this.messages.pop();
    },

    save() {
        const data = {
            player: this.player, day: this.day, cargo: this.cargo,
            momentum: this.momentum, infiniteMode: this.infiniteMode,
            assets: this.assets, abilityCharges: this.abilityCharges,
            tutorialShown: this.tutorialShown,
            marketIndex: MarketIndex.save()
        };
        localStorage.setItem('bge_save', JSON.stringify(data));
        this.addMessage('GAME SAVED');
    },

    load() {
        const raw = localStorage.getItem('bge_save');
        if (!raw) return false;
        const data = JSON.parse(raw);
        Object.assign(this.player, data.player);
        this.day = data.day;
        this.cargo = data.cargo || [];
        this.momentum = data.momentum || {};
        this.infiniteMode = data.infiniteMode || false;
        this.assets = data.assets || [];
        this.abilityCharges = data.abilityCharges || {};
        this.tutorialShown = data.tutorialShown || true;
        this.tutorialStep = -1;
        this.bots = this.generateBots();
        this.generateBroker();
        MarketIndex.init();
        MarketIndex.load(data.marketIndex);
        this.prepareDay();
        return true;
    }
};

BGE.frozenTimer = 0;