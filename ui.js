
const TUTORIAL_SETS = {
    intro: [
        { text: 'Welcome to the BGE!' },
        { text: 'Buy low, Sell high, but more importantly- hit your quota.' },
        { text: 'Quota is how much profit you HAVE to make' },
        { text: 'You get 60-seconds when you hit START. ' },
        { text: 'When time runs out, END DAY.' },
        { text: 'New rival traders appear each day. Ready? Lets go.' }
    ],
    market: [
        { text: 'Guns appear here with live prices. Click one for there price chart.' },
        { text: 'Learn to read a guns barcode' },
        { text: 'T means tested, U means untested' },
        { text: 'Untested guns are cheaper but riskier' },
        { text: 'They have a chance to break' },
        { text: 'Some clients might ask for there money back' },
        { text: 'Hit the BUY button to grab a gun into your cargo.' }
    ],
    cargo: [
        { text: 'Your purchased guns. Click a gun to select it, then click a BUYER to sell.' },
        { text: 'Match the gun TYPE to what the buyer wants!' },
        { text: 'Buyers will not pay for the wrong gun' },
        { text: 'You can also just a sell a gun to the market' },

    ]
};

const UI = {
    nameInput: '',
    menuHover: '',
    searchInput: '',
    searchFocused: false,
    hoveredAbility: null,
    activeTutorial: null,
    shownTutorials: {},

    drawMenu(ctx) {
        const cx = BGE.W / 2, cy = BGE.H / 2;
        ctx.save();

        const tx = 100, ty = 140;
        ctx.font = 'bold 66px "Prompt", sans-serif';

        ctx.fillStyle = '#ffffff';
        ctx.fillText('BOMBAY GUNS', tx, ty);
        ctx.fillText('EXCHANGE', tx, ty + 60);

        ctx.font = '12px "Share Tech Mono", monospace';
        ctx.fillStyle = BGE.colors.textDim;
        ctx.fillText('OS+Labyrinths v5.069 // v2.1', tx + 400, ty + 60);
        ctx.restore();

        const bw = 350, bh = 32, bx = 100;
        let by = 240;

        if (drawHacknetButton(ctx, bx, by, bw, bh, 'New Session', BGE.colors.buy)) {
            triggerTransition('NAME_ENTRY');
            Audio.click();
        }

        const hasSave = localStorage.getItem('bge_save');
        by += 40;
        if (hasSave) {
            if (drawHacknetButton(ctx, bx, by, bw, bh, 'Continue with account [saved]', BGE.colors.gold)) {
                Game.init();
                if (Game.load()) { triggerTransition('PLAYING'); }
                Audio.click();
            }
            by += 40;
        }

        if (drawHacknetButton(ctx, bx, by, bw, bh, 'Settings', BGE.colors.deepBlue)) {
            UI.previousState = 'MENU';
            triggerTransition('SETTINGS');
            Audio.click();
        }

        by += 50;
        if (drawHacknetButton(ctx, bx, by, bw, bh, 'everything : coldatnight', BGE.colors.textDim)) {
            window.open('https://thingscolddid.baby/', '_blank');
            Audio.click();
        }
    },

    drawNameEntry(ctx) {
        const cx = BGE.W / 2, cy = BGE.H / 2;
        drawText(ctx, 'ENTER YOUR HANDLE', cx, cy - 80, { size: 24, color: BGE.colors.border, align: 'center' });
        drawPanel(ctx, cx - 160, cy - 40, 320, 50, { title: 'CALLSIGN' });
        const displayName = this.nameInput + (Math.sin(BGE.animTime * 4) > 0 ? '█' : '');
        drawText(ctx, displayName || '█', cx, cy - 8, { size: 20, color: BGE.colors.text, align: 'center' });
        if (BGE.keyPressed) {
            BGE.keyPressed = false;
            if (BGE.lastKey === 'Enter' && this.nameInput.length > 0) {
                Game.init();
                Game.player.name = this.nameInput.toUpperCase();
                triggerTransition('PLAYING');
                Audio.click();
            } else if (BGE.lastKey === 'Backspace') {
                this.nameInput = this.nameInput.slice(0, -1);
            } else if (BGE.lastKey.length === 1 && this.nameInput.length < 12) {
                this.nameInput += BGE.lastKey.toUpperCase();
                Audio.tick();
            }
        }
        drawText(ctx, 'Press ENTER to confirm', cx, cy + 40, { size: 12, color: BGE.colors.textDim, align: 'center' });
    },

    triggerTutorial(setName) {
        if (this.shownTutorials[setName]) return;
        if (this.activeTutorial && this.activeTutorial.set === setName) return;
        this.activeTutorial = { set: setName, step: 0 };
        if (setName === 'market') Game.tab = 'MARKET';
        if (setName === 'cargo') Game.tab = 'CARGO';
    },

    isTutorialActive() { return this.activeTutorial !== null; },

    drawTutorialOverlay(ctx, forceClick) {
        const tut = this.activeTutorial;
        if (!tut) return;
        const steps = TUTORIAL_SETS[tut.set];
        if (!steps || tut.step >= steps.length) { this.activeTutorial = null; return; }
        const step = steps[tut.step];

        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(0, 0, BGE.W, BGE.H);

        ctx.font = '13px "Courier New"';
        const pw = 480; // Fixed rigid width
        const ph = 180; // Fixed rigid height
        const maxTextW = pw - 90;

        const words = step.text.split(' ');
        const lines = [];
        let ln = '';
        words.forEach(w => {
            const test = ln + w + ' ';
            if (ctx.measureText(test).width > maxTextW && ln.length > 0) {
                lines.push(ln.trim()); ln = w + ' ';
            } else { ln = test; }
        });
        if (ln.trim()) lines.push(ln.trim());

        const lineH = 20;
        const px = BGE.W / 2 - pw / 2, py = BGE.H / 2 - ph / 2;
        drawPanel(ctx, px, py, pw, ph, { title: `${tut.set.toUpperCase()} (${tut.step + 1}/${steps.length})`, glow: true });
        if (Game.broker) this.drawBrokerPortrait(ctx, px + 12, py + 22, 42);

        lines.forEach((l, i) => {
            drawText(ctx, l, px + 68, py + 32 + i * lineH, { size: 12, color: BGE.colors.text });
        });

        const iy = py + ph - 36;
        const mx = px + pw / 2 - 60, my = iy;
        ctx.strokeStyle = BGE.colors.border; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(mx, my, 16, 22, 4);
        ctx.stroke();
        ctx.fillStyle = BGE.colors.gold;
        ctx.fillRect(mx + 2, my + 2, 5, 8);
        ctx.beginPath(); ctx.moveTo(mx + 8, my + 2); ctx.lineTo(mx + 8, my + 10); ctx.stroke();
        ctx.beginPath(); ctx.arc(mx + 8, my + 6, 1.5, 0, Math.PI * 2); ctx.stroke();

        if (tut.step < steps.length - 1) {
            drawText(ctx, 'Click anywhere for NEXT ▶', mx + 22, my + 14, { size: 10, color: BGE.colors.gold });
        } else {
            drawText(ctx, 'Click anywhere to FINISH ✓', mx + 22, my + 14, { size: 10, color: BGE.colors.buy });
        }

        const hasClick = forceClick || BGE.mouse.clicked;
        if (hasClick) {
            if (tut.step < steps.length - 1) {
                tut.step++;
            } else {
                this.shownTutorials[tut.set] = true;
                this.activeTutorial = null;
            }
            Audio.click();
        }
        drawText(ctx, '[ESC to skip]', px + 10, iy + 14, { size: 7, color: BGE.colors.textDim });
    },

    drawResults(ctx) {
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(0, 0, BGE.W, BGE.H);
        const cx = BGE.W / 2, cy = BGE.H / 2;

        drawPanel(ctx, cx - 200, cy - 180, 400, 480, { title: 'DAILY REPORT', glow: true });

        if (Game.phase === 'BILLING') {
            const b = Game.billing;
            const txtColor = BGE.colors.textDim;
            const valColor = BGE.colors.gold;

            if (Game.billingStep >= 1) {
                drawText(ctx, 'SALES:', cx - 120, cy - 140, { size: 14, color: txtColor });
                drawText(ctx, `+$${b.sales}`, cx + 20, cy - 140, { size: 14, color: BGE.colors.buy });
            }
            if (Game.billingStep >= 2) {
                drawText(ctx, `QUOTA ($${Game.dailyQuota}):`, cx - 120, cy - 110, { size: 14, color: txtColor });
                if (b.quotaBonus > 0) {
                    drawText(ctx, `MET! (BONUS: +$${b.quotaBonus})`, cx + 20, cy - 110, { size: 14, color: BGE.colors.accent });
                } else {
                    drawText(ctx, `FAILED! (PENALTY: -$${b.quotaPenalty})`, cx + 20, cy - 110, { size: 14, color: BGE.colors.warn });
                }
            }
            if (Game.billingStep >= 3) {
                drawText(ctx, 'TAX & FOOD:', cx - 120, cy - 80, { size: 14, color: txtColor });
                drawText(ctx, `-$${b.tax + b.food}`, cx + 20, cy - 80, { size: 14, color: BGE.colors.warn });
            }

            if (Game.billingStep === 4) {
                drawText(ctx, 'NET PROFIT:', cx - 120, cy - 40, { size: 16, color: BGE.colors.text });
                const netColor = b.net >= 0 ? BGE.colors.buy : BGE.colors.warn;
                drawText(ctx, `${b.net >= 0 ? '+' : ''}$${b.net}`, cx + 20, cy - 40, { size: 16, color: netColor });
            }

            if (Game.billingStep >= 5) {
                drawText(ctx, '── UPGRADES SHOP ──', cx, cy + 10, { size: 14, color: BGE.colors.highlight, align: 'center' });

                Game.abilities.forEach((ab, i) => {
                    const rowY = cy + 40 + i * 28;
                    ctx.fillStyle = 'rgba(0,3,0,0.6)';
                    ctx.fillRect(cx - 160, rowY - 14, 320, 26);
                    ctx.strokeStyle = BGE.colors.borderDim;
                    ctx.strokeRect(cx - 160, rowY - 14, 320, 26);

                    const count = Game.abilityCharges[ab.id];
                    const countTxt = `${count}/${ab.maxCharges}`;
                    drawText(ctx, ab.name, cx - 150, rowY + 4, { size: 11, color: count > 0 ? ab.id === 'peek' ? '#33AAFF' : ab.id === 'freeze' ? '#66FFCC' : ab.id === 'lag' ? '#FF66AA' : ab.id === 'ghost' ? '#AAAACC' : '#FFAA33' : BGE.colors.textDim });
                    drawText(ctx, countTxt, cx - 20, rowY + 4, { size: 11, color: count === ab.maxCharges ? BGE.colors.buy : BGE.colors.textDim });

                    if (count < ab.maxCharges && Game.player.credits >= ab.cost) {
                        if (drawButton(ctx, cx + 50, rowY - 10, 100, 20, `BUY $${ab.cost}`, { color: BGE.colors.buy })) {
                            Game.player.credits -= ab.cost;
                            Game.abilityCharges[ab.id]++;
                            Audio.click();
                        }
                    } else if (count === ab.maxCharges) {
                        drawText(ctx, 'MAXED', cx + 75, rowY + 4, { size: 10, color: BGE.colors.textDim });
                    } else {
                        drawText(ctx, `$${ab.cost}`, cx + 75, rowY + 4, { size: 10, color: BGE.colors.warn });
                    }
                });

                if (drawButton(ctx, cx - 80, cy + 245, 160, 40, 'START NEXT DAY', { color: BGE.colors.accent })) {
                    Game.startNextDay();
                }
            } else {
                if (drawButton(ctx, cx - 60, cy + 100, 120, 40, 'CONTINUE', { color: BGE.colors.accent })) {
                    Game.billingStep++;
                    if (Game.billingStep === 4) {
                        Game.player.credits += Game.billing.net;
                        Audio.playFat('sine', Game.billing.net > 0 ? 500 : 200, 0.4, 0.5);
                    } else {
                        Audio.click();
                    }
                }
            }
        }
    },

    drawPauseMenu(ctx) {
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(0, 0, BGE.W, BGE.H);
        const cx = BGE.W / 2, cy = BGE.H / 2;
        drawPanel(ctx, cx - 180, cy - 140, 360, 280, { title: 'PAUSED', glow: true });
        ctx.save();
        ctx.shadowColor = BGE.colors.border;
        ctx.shadowBlur = 15;
        drawText(ctx, 'GAME PAUSED', cx, cy - 80, { size: 28, color: BGE.colors.border, align: 'center' });
        ctx.restore();
        drawText(ctx, `Day ${Game.day} | $${Game.player.credits.toLocaleString()}`, cx, cy - 45, { size: 14, color: BGE.colors.gold, align: 'center' });
        if (drawButton(ctx, cx - 100, cy - 15, 200, 35, '[ RESUME ]', { color: BGE.colors.border })) {
            Game.togglePause(); Audio.click();
        }
        if (drawButton(ctx, cx - 100, cy + 30, 200, 35, '[ SAVE GAME ]', { color: BGE.colors.highlight })) {
            Game.save(); Audio.click();
        }
        if (drawButton(ctx, cx - 100, cy + 75, 200, 35, '[ SETTINGS ]', { color: BGE.colors.deepBlue })) {
            UI.previousState = 'PLAYING';
            triggerTransition('SETTINGS');
            Audio.click();
        }
        if (drawButton(ctx, cx - 100, cy + 120, 200, 35, '[ MAIN MENU ]', { color: BGE.colors.accent })) {
            Game.paused = false; triggerTransition('MENU'); Audio.click();
        }
        drawText(ctx, 'Press ESC to resume', cx, cy + 170, { size: 11, color: BGE.colors.textDim, align: 'center' });
    },

    drawSettings(ctx) {
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillRect(0, 0, BGE.W, BGE.H);
        const cx = BGE.W / 2, cy = BGE.H / 2;
        const pw = 360, ph = 320;
        const px = cx - pw / 2, py = cy - ph / 2;
        drawPanel(ctx, px, py, pw, ph, { title: 'SETTINGS', glow: true });

        let y = py + 60;
        const sW = 200, sH = 16, sX = cx - sW / 2 + 30;

        drawText(ctx, 'MUSIC VOL', px + 30, y + 12, { size: 11, color: BGE.colors.textDim });
        drawBar(ctx, sX, y, sW, sH, BGE.settings.musicVol, BGE.colors.purple, BGE.colors.borderDim);
        if (BGE.mouse.down && pointInRect(BGE.mouse.x, BGE.mouse.y, sX - 10, y - 5, sW + 20, sH + 10)) {
            BGE.settings.musicVol = Math.max(0, Math.min(1, (BGE.mouse.x - sX) / sW));
            Audio.updateVolumes();
            localStorage.setItem('bge_settings', JSON.stringify(BGE.settings));
        }
        y += 50;

        drawText(ctx, 'SFX VOL', px + 30, y + 12, { size: 11, color: BGE.colors.textDim });
        drawBar(ctx, sX, y, sW, sH, BGE.settings.sfxVol, BGE.colors.deepBlue, BGE.colors.borderDim);
        if (BGE.mouse.down && pointInRect(BGE.mouse.x, BGE.mouse.y, sX - 10, y - 5, sW + 20, sH + 10)) {
            BGE.settings.sfxVol = Math.max(0, Math.min(1, (BGE.mouse.x - sX) / sW));
            Audio.updateVolumes();
            localStorage.setItem('bge_settings', JSON.stringify(BGE.settings));
        }
        y += 60;

        const cbColor = BGE.settings.colorblind ? BGE.colors.buy : BGE.colors.borderDim;
        const cbLabel = BGE.settings.colorblind ? 'COLORBLIND MODE: ON' : 'COLORBLIND MODE: OFF';
        if (drawButton(ctx, cx - 110, y, 220, 35, cbLabel, { color: cbColor })) {
            BGE.settings.colorblind = !BGE.settings.colorblind;
            applySettings();
            localStorage.setItem('bge_settings', JSON.stringify(BGE.settings));
            Audio.click();
        }
        y += 80;

        if (drawButton(ctx, cx - 100, y, 200, 35, '[ GO BACK ]', { color: BGE.colors.border })) {
            triggerTransition(UI.previousState || 'MENU');
            Audio.click();
        }
    },

    drawHUD(ctx) {
        const p = Game.player;
        drawPanel(ctx, 0, 0, BGE.W, 36, { fill: 'rgba(10,14,10,0.9)', border: BGE.colors.borderDim });
        drawText(ctx, `DAY ${Game.day}/${Game.infiniteMode ? '\u221e' : Game.maxDays}`, 15, 24, { size: 14, color: BGE.colors.warn });
        drawText(ctx, p.name, 130, 24, { size: 12, color: BGE.colors.textDim });
        drawText(ctx, `$${p.credits.toLocaleString()}`, 260, 24, { size: 16, color: BGE.colors.gold });
        drawText(ctx, 'HP', BGE.W - 320, 14, { size: 10, color: BGE.colors.textDim });
        drawBar(ctx, BGE.W - 300, 8, 100, 12, p.health / p.maxHealth, BGE.colors.health);
        drawText(ctx, `${p.health}`, BGE.W - 195, 19, { size: 10, color: BGE.colors.health });

        if (Game.heat > 0) {
            drawText(ctx, 'HEAT', BGE.W - 470, 14, { size: 10, color: BGE.colors.accent });
            drawBar(ctx, BGE.W - 440, 8, 100, 12, Game.heat / Game.maxHeat, BGE.colors.accent);
        }

        drawText(ctx, `LVL ${p.level}`, BGE.W - 160, 24, { size: 12, color: BGE.colors.highlight });
        drawText(ctx, `${Game.getDisplayGuns().length} guns`, 400, 24, { size: 11, color: BGE.colors.textDim });

        if (drawButton(ctx, BGE.W - 100, 6, 80, 24, '[ SAVE ]', { color: BGE.colors.highlight })) {
            Game.save(); Audio.click();
            UI.messages = UI.messages || [];
            UI.messages.push('GAME SAVED');
        }

        // Quota
        const qx = 480;
        drawText(ctx, `Quota: $${Game.dailySales}/${Game.dailyQuota}`, qx, 14, { size: 10, color: Game.dailySales >= Game.dailyQuota ? BGE.colors.buy : BGE.colors.warn });
        drawBar(ctx, qx, 19, 100, 6, Game.dailySales / Game.dailyQuota, Game.dailySales >= Game.dailyQuota ? BGE.colors.buy : BGE.colors.warn);

        if (Game.phase === 'AUCTION') {
            const timerX = 620, timerY = 24;
            const tSec = Math.ceil(Game.auctionTimer);
            const timerColor = Game.auctionTimer < 10 ? BGE.colors.accent : BGE.colors.border;
            ctx.save();
            if (Game.auctionTimer < 10) {
                ctx.shadowColor = BGE.colors.accent;
                ctx.shadowBlur = 20 * (Math.sin(BGE.animTime * 8) * 0.5 + 0.5);
            }
            drawText(ctx, `[${tSec}s]`, timerX, timerY, { size: 16, color: timerColor, align: 'center' });
            ctx.restore();
            if (BGE.frozenTimer > 0) {
                drawText(ctx, `FROZEN ${BGE.frozenTimer.toFixed(1)}s`, timerX, timerY + 25, { size: 12, color: BGE.colors.highlight, align: 'center' });
            }
        }

        const tabW = 80, tabH = 28, tabY = BGE.H - 36;
        const tabs = ['MARKET', 'CARGO'];
        const tabColors = { 'MARKET': '#2ecc71', 'CARGO': '#2980b9' };
        tabs.forEach((t, i) => {
            const tx = BGE.W / 2 - (tabs.length * (tabW + 5)) / 2 + i * (tabW + 5);
            const active = Game.tab === t;
            const tColor = tabColors[t];
            if (active) {
                ctx.fillStyle = tColor;
                ctx.fillRect(tx, tabY, tabW, tabH);
                drawText(ctx, t, tx + tabW / 2, tabY + 19, { size: 12, color: '#000', align: 'center' });
            } else {
                if (drawButton(ctx, tx, tabY, tabW, tabH, t, { color: tColor })) {
                    Game.tab = t; Audio.click();
                }
            }
        });
    },

    drawAbilities(ctx, startX, startY) {
        const ax = startX || 10, ay = startY || (BGE.H - 180);
        drawText(ctx, 'ABILITIES', ax, ay, { size: 10, color: '#9b59b6' });
        this.hoveredAbility = null;
        const abilityColors = ['#3498db', '#2ecc71', '#9b59b6', '#e67e22'];
        const fixedW = 170, fixedH = 22;
        Game.abilities.forEach((a, i) => {
            const by = ay + 15 + i * 26;
            const charges = Game.abilityCharges[a.id] || 0;
            const canUse = charges > 0 && (Game.auctionActive || Game.phase === 'PRE_AUCTION');
            const hover = pointInRect(BGE.mouse.x, BGE.mouse.y, ax, by, fixedW, fixedH);
            if (hover) this.hoveredAbility = a;
            const btnColor = canUse ? abilityColors[i % abilityColors.length] : BGE.colors.borderDim;
            if (hover) {
                ctx.fillStyle = btnColor;
                ctx.fillRect(ax, by, fixedW, fixedH);
                ctx.fillStyle = '#000';
            } else {
                ctx.strokeStyle = btnColor;
                ctx.lineWidth = 1;
                ctx.strokeRect(ax, by, fixedW, fixedH);
                ctx.fillStyle = btnColor;
            }
            ctx.font = 'bold 12px "Share Tech Mono", "Courier New"';
            const label = `${a.name} (${charges})`;
            const tw = ctx.measureText(label).width;
            ctx.fillText(label, ax + (fixedW - tw) / 2, by + fixedH / 2 + 4);
            if (hover && BGE.mouse.clicked && canUse) Game.useAbility(a.id);
        });
        if (this.hoveredAbility) {
            const a = this.hoveredAbility;
            const tx = ax + fixedW + 8, ty = ay - 20;
            const tw = 240, th = 100;
            drawPanel(ctx, tx, ty, tw, th, { fill: 'rgba(5,5,20,0.95)', border: '#9b59b6', title: a.name });
            drawText(ctx, a.desc, tx + 10, ty + 25, { size: 11, color: BGE.colors.text });
            ctx.font = '10px "Courier New"';
            const words = (a.guide || '').split(' ');
            let line = '', lineY = ty + 42;
            words.forEach(w => {
                const test = line + w + ' ';
                if (ctx.measureText(test).width > tw - 20) {
                    drawText(ctx, line, tx + 10, lineY, { size: 10, color: BGE.colors.textDim });
                    line = w + ' ';
                    lineY += 14;
                } else { line = test; }
            });
            if (line) drawText(ctx, line, tx + 10, lineY, { size: 10, color: BGE.colors.textDim });
        }
    },

    drawDealerStrip(ctx, startX, startY) {
        const activeBots = Game.bots.filter(b => b.active);
        if (activeBots.length === 0) return;
        const stripX = startX || 10, stripY = startY || 68;
        drawText(ctx, 'DEALERS', stripX, stripY - 5, { size: 10, color: '#3498db' });
        const cardW = 62, cardH = 50, gap = 4;
        const maxShow = Math.min(activeBots.length, 5);
        for (let i = 0; i < maxShow; i++) {
            const bot = activeBots[i];
            const cx = stripX + i * (cardW + gap);
            ctx.save();
            ctx.fillStyle = 'rgba(5,5,20,0.6)';
            ctx.fillRect(cx, stripY, cardW, cardH);
            ctx.strokeStyle = bot.color;
            ctx.lineWidth = bot.browsingGun ? 2 : 1;
            if (bot.browsingGun) {
                ctx.shadowColor = bot.color;
                ctx.shadowBlur = 8;
            }
            ctx.strokeRect(cx, stripY, cardW, cardH);
            ctx.shadowBlur = 0;
            this.drawDealerAvatar(ctx, cx + 3, stripY + 3, 20, bot);
            const shortName = bot.name.length > 8 ? bot.name.substring(0, 7) + '.' : bot.name;
            drawText(ctx, shortName, cx + 26, stripY + 14, { size: 7, color: bot.color });
            drawText(ctx, bot.title, cx + 26, stripY + 24, { size: 6, color: BGE.colors.textDim });
            const status = bot.lagged ? 'LAGGED' : (bot.browsingGun ? 'BROWSING' : 'IDLE');
            const statusColor = bot.lagged ? BGE.colors.accent : (bot.browsingGun ? bot.color : BGE.colors.borderDim);
            drawText(ctx, status, cx + 5, stripY + 42, { size: 6, color: statusColor });
            if (bot.browsingGun) {
                ctx.fillStyle = bot.color;
                ctx.globalAlpha = 0.5 + Math.sin(BGE.animTime * 8) * 0.3;
                ctx.fillRect(cx + cardW - 8, stripY + 38, 5, 5);
                ctx.globalAlpha = 1;
            }
            ctx.restore();
            if (pointInRect(BGE.mouse.x, BGE.mouse.y, cx, stripY, cardW, cardH)) {
                this.drawDealerTooltip(ctx, cx, stripY - 85, bot);
            }
        }
        if (activeBots.length > maxShow) {
            drawText(ctx, `+${activeBots.length - maxShow}`, stripX + maxShow * (cardW + gap) + 5, stripY + 30, { size: 10, color: BGE.colors.textDim });
        }
    },

    drawDealerAvatar(ctx, x, y, size, bot) {
        ctx.save();
        ctx.fillStyle = '#0a0e0a';
        ctx.fillRect(x, y, size, size);
        ctx.strokeStyle = bot.color;
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, size, size);
        const cx = x + size / 2, cy = y + size / 2;
        ctx.fillStyle = bot.color;
        ctx.globalAlpha = 0.8;
        const eyeStyles = [[2, 2], [3, 1], [2, 3], [1, 2], [3, 3], [2, 1], [1, 3]];
        const [ew, eh] = eyeStyles[bot.avatar % eyeStyles.length];
        ctx.fillRect(cx - 5, cy - 2, ew, eh);
        ctx.fillRect(cx + 2, cy - 2, ew, eh);
        ctx.strokeStyle = bot.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (bot.avatar % 4 === 0) {
            ctx.moveTo(cx - 3, cy + 4); ctx.lineTo(cx + 3, cy + 4);
        } else if (bot.avatar % 4 === 1) {
            ctx.arc(cx, cy + 3, 3, 0, Math.PI);
        } else if (bot.avatar % 4 === 2) {
            ctx.moveTo(cx - 4, cy + 5); ctx.lineTo(cx, cy + 3); ctx.lineTo(cx + 4, cy + 5);
        } else {
            ctx.moveTo(cx - 3, cy + 3); ctx.lineTo(cx + 3, cy + 5);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.restore();
    },

    drawDealerTooltip(ctx, x, y, bot) {
        const tw = 220, th = 85;
        const tx = Math.min(x, BGE.W - tw - 10);
        drawPanel(ctx, tx, y, tw, th, { fill: 'rgba(0,5,0,0.95)', border: bot.color });
        drawText(ctx, `${bot.name} — ${bot.title}`, tx + 8, y + 15, { size: 10, color: bot.color });
        ctx.font = '8px "Courier New"';
        const words = bot.desc.split(' ');
        let line = '', lineY = y + 28;
        words.forEach(w => {
            const test = line + w + ' ';
            if (ctx.measureText(test).width > tw - 16) {
                drawText(ctx, line, tx + 8, lineY, { size: 8, color: BGE.colors.textDim });
                line = w + ' ';
                lineY += 12;
            } else { line = test; }
        });
        if (line) {
            drawText(ctx, line, tx + 8, lineY, { size: 8, color: BGE.colors.textDim });
            lineY += 12;
        }
        const status = bot.lagged ? 'LAGGED!' : (bot.browsingGun ? `Eyeing: ${bot.browsingGun.name}` : 'Scanning market...');
        drawText(ctx, status, tx + 8, lineY + 4, { size: 8, color: bot.browsingGun ? bot.color : BGE.colors.borderDim });
        drawText(ctx, `Cargo: ${bot.cargo.length}`, tx + tw - 55, lineY + 4, { size: 8, color: BGE.colors.textDim });
    },

    drawSearchBar(ctx, x, y, w) {
        drawPanel(ctx, x, y, w, 28, { fill: 'rgba(0,0,0,0.5)', border: BGE.colors.borderDim });
        const displayText = this.searchInput + (this.searchFocused && Math.sin(BGE.animTime * 4) > 0 ? '█' : '');
        drawText(ctx, '> ' + (displayText || 'Search guns...'), x + 8, y + 19, {
            size: 11, color: this.searchInput ? BGE.colors.text : BGE.colors.textDim
        });
        if (pointInRect(BGE.mouse.x, BGE.mouse.y, x, y, w, 28) && BGE.mouse.clicked) {
            this.searchFocused = true;
        }
        if (this.searchFocused && BGE.keyPressed) {
            BGE.keyPressed = false;
            if (BGE.lastKey === 'Escape') {
                this.searchFocused = false;
                this.searchInput = '';
                Game.updateSearch('');
            } else if (BGE.lastKey === 'Backspace') {
                this.searchInput = this.searchInput.slice(0, -1);
                Game.updateSearch(this.searchInput);
            } else if (BGE.lastKey.length === 1 && this.searchInput.length < 20) {
                this.searchInput += BGE.lastKey;
                Game.updateSearch(this.searchInput);
            }
            return true;
        }
        return false;
    },

    drawBuyerPopups(ctx) {
        const popups = Game.buyerPopups;
        const popX = 10, popW = 250;
        const startY = BGE.H * 0.35 + 180;
        popups.forEach((p, i) => {
            const py = startY + i * 28;
            const alpha = Math.min(1, p.timer / 1);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = 'rgba(255,170,0,0.12)';
            ctx.fillRect(popX, py, popW, 25);
            ctx.strokeStyle = BGE.colors.warn;
            ctx.lineWidth = 1;
            ctx.strokeRect(popX, py, popW, 25);
            drawText(ctx, '\u26A1 ' + p.text, popX + 8, py + 17, { size: 9, color: BGE.colors.warn });
            ctx.restore();
        });
    },

    drawMarketTab(ctx) {
        const panelX = BGE.W * 0.38, panelY = 42, panelW = BGE.W * 0.6, panelH = BGE.H - 90;
        drawPanel(ctx, panelX, panelY, panelW, panelH, { title: 'MARKET', glow: true });
        if (Game.dailyNews) drawText(ctx, '📰 ' + Game.dailyNews, panelX + 10, panelY + 18, { size: 7, color: BGE.colors.warn });
        this.drawSearchBar(ctx, panelX + 5, panelY + 24, panelW - 10);

        const guns = Game.getDisplayGuns();
        const listY = panelY + 52;

        const reservedBottomH = 125;
        const availableListHeight = panelH - 52 - reservedBottomH - 20;
        const cardH = Math.min(Math.floor(availableListHeight / 4), 110);
        const maxVis = 4, cardW = panelW - 60;
        const scrollMax = Math.max(0, guns.length - maxVis);

        Game.scroll.market = Math.max(0, Math.min(scrollMax, Game.scroll.market));
        drawText(ctx, `${guns.length}`, panelX + panelW - 40, panelY + 18, { size: 7, color: BGE.colors.textDim });
        Game.hoveredGun = null;

        for (let i = 0; i < Math.min(maxVis, guns.length); i++) {
            const gi = i + Math.floor(Game.scroll.market);
            if (gi >= guns.length) break;
            const gun = guns[gi];
            const gy = listY + i * (cardH + 2);
            const hover = pointInRect(BGE.mouse.x, BGE.mouse.y, panelX + 6, gy, cardW, cardH);
            let bg = hover ? 'rgba(212,160,32,0.12)' : 'rgba(0,5,0,0.35)';
            if (gun.isNew) bg = `rgba(50,200,50,${0.08 + Math.sin(BGE.animTime * 8) * 0.04})`;
            ctx.fillStyle = bg;
            ctx.fillRect(panelX + 6, gy, cardW, cardH);
            ctx.strokeStyle = gun.rarity.color; ctx.lineWidth = hover ? 2 : 1;
            ctx.strokeRect(panelX + 6, gy, cardW, cardH);

            this.drawBarcode(ctx, panelX + 9, gy + 4, 32, cardH - 8, gun);
            this.drawGunVisual(ctx, panelX + 44, gy + 6, 52, cardH - 12, gun);

            const tx = panelX + cardW / 2;
            drawText(ctx, gun.serial, tx, gy + 16, { size: 11, color: BGE.colors.border, align: 'center' });
            drawText(ctx, gun.name, tx, gy + 32, { size: 9, color: gun.rarity.color, align: 'center' });
            drawText(ctx, `${gun.type} · ${gun.size} · ${gun.trait.name}`, tx, gy + 46, { size: 7, color: BGE.colors.textDim, align: 'center' });
            drawText(ctx, gun.trait.desc, tx, gy + 58, { size: 6, color: BGE.colors.text, align: 'center' });
            if (!gun.tested) drawText(ctx, '⚠ UNTESTED -20%', tx, gy + 70, { size: 6, color: BGE.colors.accent, align: 'center' });
            if (gun.isNew) drawText(ctx, '★NEW', tx + 100, gy + 16, { size: 7, color: BGE.colors.buy, align: 'center' });

            const rx = panelX + cardW - 95;
            drawText(ctx, `$${gun.currentBid.toLocaleString()}`, rx, gy + 16, { size: 12, color: BGE.colors.gold });
            const td = MarketIndex.getTypeData(gun.type);
            if (td) { const t = td.trend || 0; drawText(ctx, t > 0.5 ? '▲' : t < -0.5 ? '▼' : '—', rx + 65, gy + 16, { size: 8, color: t > 0.5 ? BGE.colors.buy : t < -0.5 ? BGE.colors.accent : BGE.colors.textDim }); }
            ctx.fillStyle = gun.rarity.color; ctx.fillRect(rx, gy + 26, 44, 8);
            ctx.fillStyle = '#000'; ctx.font = '7px "Courier New"'; ctx.fillText(gun.rarity.name.toUpperCase(), rx + 2, gy + 32);
            drawBar(ctx, rx, gy + 40, 55, 5, gun.conditionVal / 100, gun.conditionVal > 60 ? BGE.colors.buy : gun.conditionVal > 30 ? BGE.colors.warn : BGE.colors.accent);
            drawText(ctx, `${gun.conditionVal}%`, rx + 58, gy + 45, { size: 6, color: BGE.colors.textDim });
            drawText(ctx, gun.tested ? '✓TESTED' : '✗UNTESTED', rx, gy + 56, { size: 6, color: gun.tested ? BGE.colors.buy : BGE.colors.accent });
            if (gun.attachment) drawText(ctx, gun.attachment.toUpperCase(), rx + 55, gy + 56, { size: 6, color: BGE.colors.highlight });
            if (gun.quantity > 1) drawText(ctx, `x${gun.quantity}`, tx - 90, gy + 16, { size: 10, color: BGE.colors.highlight, align: 'center' });
            if (Game.auctionActive) {
                if (drawButton(ctx, panelX + cardW + 8, gy + 2, 46, cardH - 4, 'BUY', { color: BGE.colors.buy })) Game.buyGun(gun);
            }
            if (hover) { Game.hoveredGun = gun; if (BGE.mouse.clicked) { Game.selectedGun = (Game.selectedGun === gun) ? null : gun; this._selCardY = gy; } }
        }

        const sbW = panelW - 20;
        if (Game.scroll.market > 0) {
            ctx.fillStyle = 'rgba(212,160,32,0.2)';
            ctx.fillRect(panelX + 10, listY - 16, sbW, 14);
            drawText(ctx, '▲ SCROLL UP ▲', panelX + panelW / 2, listY - 6, { size: 8, color: BGE.colors.gold, align: 'center' });
            if (pointInRect(BGE.mouse.x, BGE.mouse.y, panelX + 10, listY - 16, sbW, 14) && BGE.mouse.clicked) Game.scroll.market--;
        }
        const endY = listY + maxVis * (cardH + 2);
        if (Game.scroll.market < scrollMax) {
            ctx.fillStyle = 'rgba(212,160,32,0.2)';
            ctx.fillRect(panelX + 10, endY, sbW, 14);
            drawText(ctx, '▼ SCROLL DOWN ▼', panelX + panelW / 2, endY + 10, { size: 8, color: BGE.colors.gold, align: 'center' });
            if (pointInRect(BGE.mouse.x, BGE.mouse.y, panelX + 10, endY, sbW, 14) && BGE.mouse.clicked) Game.scroll.market++;
        }
        if (pointInRect(BGE.mouse.x, BGE.mouse.y, panelX, panelY, panelW, panelH)) {
            document.onwheel = e => { Game.scroll.market += e.deltaY > 0 ? 1 : -1; };
        }

        const bottomAreaY = endY + 20;
        this.drawDealerStrip(ctx, panelX + 12, bottomAreaY + 8);
        this.drawAbilities(ctx, panelX + 12, bottomAreaY + 80);

        if (Game.selectedGun) {
            const gw = panelX - 20;
            if (gw > 180) this.drawGunDetail(ctx, Game.selectedGun, 10, 42, gw, BGE.H - 70);
        }
        this.drawTicker(ctx, 0, BGE.H - 16, BGE.W);
    },

    drawBarcode(ctx, x, y, w, h, gun) {
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.8)';
        ctx.fillRect(x, y, w, h);
        const seed = gun.serial || gun.id;
        for (let i = 0; i < 16; i++) {
            const c = seed.charCodeAt(i % seed.length);
            const thick = (c % 3) + 1;
            const lx = x + 2 + i * ((w - 4) / 16);
            ctx.fillStyle = `rgba(212,160,32,${0.4 + (c % 5) * 0.1})`;
            ctx.fillRect(lx, y + 2, thick, h - 12);
        }
        ctx.font = '5px "Courier New"';
        ctx.fillStyle = BGE.colors.textDim;
        ctx.fillText((gun.serial || gun.id).substring(0, 10), x + 1, y + h - 2);
        ctx.restore();
    },

    drawTicker(ctx, x, y, w) {
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(x, y, w, 14);
        let txt = '';
        GUN_TYPES.slice(0, 10).forEach(type => {
            const td = MarketIndex.getTypeData(type);
            if (td) {
                const t = td.trend || 0;
                txt += `  ${type} ${t > 0.5 ? '▲' : t < -0.5 ? '▼' : '—'}${Math.abs(t * 3).toFixed(0)}%`;
            }
        });
        if (!txt) txt = '  MARKET LOADING...';
        ctx.save();
        ctx.beginPath(); ctx.rect(x + 1, y, w - 2, 14); ctx.clip();
        ctx.font = '9px "Courier New"';
        const tw = ctx.measureText(txt).width;
        const off = ((BGE.animTime * 30) % (tw + w));
        ctx.fillStyle = BGE.colors.gold;
        ctx.fillText(txt, x + w - off, y + 10);
        ctx.restore();
    },

    drawGunDetail(ctx, gun, px, py, pw, ph) {
        if (!px) { px = 10; py = 80; pw = BGE.W * 0.35; ph = 240; }
        const typeData = MarketIndex.getTypeData(gun.type);
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(px - 3, py - 3, pw + 6, ph + 6);
        drawPanel(ctx, px, py, pw, ph, { title: `${gun.serial || gun.type} INDEX`, glow: true });
        if (drawButton(ctx, px + pw - 26, py + 2, 22, 14, 'X', { color: BGE.colors.accent })) { Game.selectedGun = null; return; }
        drawText(ctx, gun.name, px + 8, py + 20, { size: 9, color: gun.rarity.color });
        const livePrice = typeData && typeData.current > 0 ? typeData.current : gun.currentBid;
        drawText(ctx, `$${livePrice}`, px + pw - 60, py + 20, { size: 10, color: BGE.colors.gold });

        const chartX = px + 6, chartY = py + 28, chartW = pw - 12, chartH = Math.min(180, ph - 140);
        ctx.fillStyle = 'rgba(0,3,0,0.7)';
        ctx.fillRect(chartX, chartY, chartW, chartH);
        ctx.strokeStyle = BGE.colors.borderDim; ctx.lineWidth = 1;
        ctx.strokeRect(chartX, chartY, chartW, chartH);
        const history = typeData && typeData.liveHistory ? [...typeData.liveHistory] : [];
        const allData = [...history, livePrice];

        if (allData.length > 2) {
            const maxVal = Math.max(...allData, 1), minVal = Math.min(...allData.filter(v => v > 0), maxVal);
            const range = Math.max(maxVal - minVal, 50);
            const padMin = Math.max(0, minVal - range * 0.15), padMax = maxVal + range * 0.15, padRange = padMax - padMin;

            ctx.strokeStyle = 'rgba(255,255,255,0.06)';
            ctx.beginPath();
            for (let g = 0; g <= 4; g++) { const gy2 = chartY + (g / 4) * chartH; ctx.moveTo(chartX, gy2); ctx.lineTo(chartX + chartW, gy2); }
            for (let g = 0; g <= 5; g++) { const gx2 = chartX + (g / 5) * chartW; ctx.moveTo(gx2, chartY); ctx.lineTo(gx2, chartY + chartH); }
            ctx.stroke();

            const isUp = allData.length > 1 ? livePrice >= allData[allData.length - 2] : true;
            const lineColor = isUp ? '#2ecc71' : '#ff3333';

            ctx.save();
            const grad = ctx.createLinearGradient(0, chartY, 0, chartY + chartH);
            grad.addColorStop(0, isUp ? 'rgba(46, 204, 113, 0.35)' : 'rgba(255, 51, 51, 0.35)');
            grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

            ctx.beginPath();
            ctx.fillStyle = grad;
            allData.forEach((val, i) => {
                const x = chartX + (i / (allData.length - 1)) * chartW;
                const y = chartY + chartH - ((val - padMin) / padRange) * chartH;
                if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            });
            ctx.lineTo(chartX + chartW, chartY + chartH); ctx.lineTo(chartX, chartY + chartH); ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 2.5;
            ctx.shadowColor = lineColor;
            ctx.shadowBlur = 8;
            allData.forEach((val, i) => {
                const x = chartX + (i / (allData.length - 1)) * chartW;
                const y = chartY + chartH - ((val - padMin) / padRange) * chartH;
                if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            });
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.restore();

            const lastX = chartX + chartW;
            const lastY = chartY + chartH - ((livePrice - padMin) / padRange) * chartH;
            ctx.fillStyle = lineColor;
            ctx.globalAlpha = 0.5 + Math.sin(BGE.animTime * 6) * 0.4;
            ctx.beginPath(); ctx.arc(lastX, lastY, 5, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 1;
            ctx.beginPath(); ctx.arc(lastX, lastY, 2.5, 0, Math.PI * 2); ctx.fill();

            drawText(ctx, `$${Math.round(padMax)}`, chartX + 4, chartY + 12, { size: 8, color: BGE.colors.textDim });
            drawText(ctx, `$${Math.round(padMin)}`, chartX + 4, chartY + chartH - 6, { size: 8, color: BGE.colors.textDim });
        } else {
            drawText(ctx, 'NO HISTORY', chartX + chartW / 2, chartY + chartH / 2, { size: 8, color: BGE.colors.textDim, align: 'center' });
        }

        const sy = chartY + chartH + 8;
        const ownedGuns = Game.cargo.filter(g => g.type === gun.type);
        const matchBuyers = Game.buyers.filter(b => !b.fulfilled && b.desiredType === gun.type);
        drawText(ctx, `Owned: ${ownedGuns.length}`, px + 8, sy, { size: 7, color: BGE.colors.text });
        drawText(ctx, matchBuyers.length > 0 ? `${matchBuyers.length} buyer(s)` : 'No buyers', px + 65, sy, { size: 7, color: matchBuyers.length > 0 ? BGE.colors.buy : BGE.colors.borderDim });
        if (Game.auctionActive) { if (drawButton(ctx, px + 6, sy + 14, pw / 2 - 8, 20, `BUY $${gun.currentBid}`, { color: BGE.colors.buy })) Game.buyGun(gun); }
        if (ownedGuns.length > 0) { const sp = MarketIndex.getMarketSellPrice(ownedGuns[0]); if (drawButton(ctx, px + pw / 2 + 2, sy + 14, pw / 2 - 8, 20, `SELL $${sp}`, { color: BGE.colors.gold })) Game.sellToMarket(Game.cargo.indexOf(ownedGuns[0])); }
    },

    drawGunVisual(ctx, x, y, w, h, gun) {
        ctx.save();
        ctx.strokeStyle = gun.rarity.color;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.8;
        const cx = x + w / 2, cy = y + h / 2;
        ctx.translate(cx, cy);
        ctx.beginPath();
        const type = gun.type || '';
        if (type.includes('Pistol') || type.includes('Derringer')) {
            ctx.moveTo(-15, -5); ctx.lineTo(15, -5); ctx.lineTo(15, 2); ctx.lineTo(5, 5); ctx.lineTo(5, 15); ctx.lineTo(-5, 15); ctx.lineTo(-5, 5); ctx.lineTo(-15, 2); ctx.closePath();
        } else if (type.includes('Revolver') || type.includes('Magnum')) {
            ctx.moveTo(-15, -5); ctx.lineTo(15, -5); ctx.lineTo(15, 0); ctx.lineTo(0, 0); ctx.arc(0, 5, 5, -Math.PI / 2, Math.PI, false); ctx.lineTo(-5, 15); ctx.lineTo(-15, 15); ctx.closePath();
            ctx.moveTo(-2, 5); ctx.arc(0, 5, 2, 0, Math.PI * 2);
        } else if (type.includes('Shotgun')) {
            ctx.moveTo(-25, -2); ctx.lineTo(25, -2); ctx.lineTo(25, 2); ctx.lineTo(-5, 2); ctx.lineTo(-10, 8); ctx.lineTo(-25, 8); ctx.closePath();
            ctx.moveTo(-5, 2); ctx.lineTo(15, 2); ctx.lineTo(15, 5); ctx.lineTo(-5, 5); ctx.closePath();
        } else if (type.includes('Sniper') || type.includes('Rifle') || type.includes('Musket')) {
            ctx.moveTo(-30, -2); ctx.lineTo(30, -2); ctx.lineTo(30, 0); ctx.lineTo(10, 0); ctx.lineTo(5, 6); ctx.lineTo(-5, 6); ctx.lineTo(-15, -2); ctx.closePath();
            ctx.moveTo(-5, -6); ctx.lineTo(15, -6); ctx.lineTo(15, -2); ctx.lineTo(-5, -2); ctx.closePath();
        } else if (type.includes('SMG') || type.includes('Carbine')) {
            ctx.moveTo(-20, -5); ctx.lineTo(10, -5); ctx.lineTo(10, 0); ctx.lineTo(0, 5); ctx.lineTo(0, 15); ctx.lineTo(-10, 15); ctx.lineTo(-10, 5); ctx.lineTo(-20, 2); ctx.closePath();
            ctx.moveTo(5, -5); ctx.lineTo(15, -5); ctx.lineTo(15, 0); ctx.lineTo(5, 0); ctx.closePath();
        } else if (type.includes('Launcher') || type.includes('Howitzer')) {
            ctx.moveTo(-20, -8); ctx.lineTo(25, -8); ctx.lineTo(25, 8); ctx.lineTo(-20, 8); ctx.closePath();
            ctx.moveTo(5, 8); ctx.lineTo(0, 18); ctx.lineTo(-10, 18); ctx.lineTo(-5, 8); ctx.closePath();
            ctx.moveTo(-15, -8); ctx.lineTo(-15, -12); ctx.lineTo(-5, -12); ctx.lineTo(-5, -8); ctx.closePath();
        } else if (type.includes('Crossbow')) {
            ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.moveTo(5, -15); ctx.quadraticCurveTo(15, 0, 5, 15); ctx.moveTo(5, -15); ctx.lineTo(-10, 0); ctx.lineTo(5, 15);
        } else if (type.includes('Minigun') || type.includes('Shredder')) {
            ctx.moveTo(-15, -10); ctx.lineTo(25, -10); ctx.lineTo(25, 10); ctx.lineTo(-15, 10); ctx.closePath();
            ctx.moveTo(-5, -10); ctx.lineTo(-5, -15); ctx.lineTo(5, -15); ctx.lineTo(5, -10); ctx.closePath();
            ctx.moveTo(-5, 10); ctx.lineTo(-10, 20); ctx.lineTo(-20, 20); ctx.lineTo(-15, 10); ctx.closePath();
            ctx.moveTo(5, -10); ctx.lineTo(25, -10); ctx.moveTo(5, -5); ctx.lineTo(25, -5); ctx.moveTo(5, 0); ctx.lineTo(25, 0); ctx.moveTo(5, 5); ctx.lineTo(25, 5); ctx.moveTo(5, 10); ctx.lineTo(25, 10);
        } else {
            ctx.moveTo(-20, -5); ctx.lineTo(20, -5); ctx.lineTo(20, 0); ctx.lineTo(5, 5); ctx.lineTo(-5, 15); ctx.lineTo(-15, 15); ctx.lineTo(-10, 5); ctx.lineTo(-20, 0); ctx.closePath();
            ctx.moveTo(0, 0); ctx.arc(5, 0, 3, 0, Math.PI * 2);
        }
        ctx.stroke();
        ctx.fillStyle = gun.rarity.color;
        ctx.globalAlpha = 0.2;
        ctx.fill();
        ctx.restore();
    },

    drawCargoTab(ctx) {
        const px = 10, py = 50, pw = BGE.W * 0.45, ph = BGE.H - 180;
        drawPanel(ctx, px, py, pw, ph, { title: `CARGO [${Game.cargo.length}/${Game.maxCargo}]` });
        if (Game.cargo.length === 0) {
            drawText(ctx, 'CARGO EMPTY — Buy guns!', px + pw / 2, py + ph / 2, { size: 14, color: BGE.colors.textDim, align: 'center' });
        } else {
            const itemH = 80;
            Game.cargo.forEach((gun, i) => {
                const gy = py + 18 + i * itemH;
                if (gy + itemH > py + ph) return;
                const sel = i === Game.selectedCargo;
                ctx.fillStyle = sel ? 'rgba(212,160,32,0.15)' : 'rgba(0,0,0,0.2)';
                ctx.fillRect(px + 5, gy, pw - 10, itemH - 3);
                ctx.strokeStyle = sel ? BGE.colors.buy : gun.rarity.color;
                ctx.lineWidth = sel ? 2 : 1;
                ctx.strokeRect(px + 5, gy, pw - 10, itemH - 3);
                drawText(ctx, gun.name, px + 12, gy + 20, { size: 11, color: gun.rarity.color });
                drawText(ctx, `${gun.type} | ${gun.size} | ${gun.trait.name}`, px + 12, gy + 38, { size: 9, color: BGE.colors.textDim });
                drawText(ctx, `Paid: $${gun.boughtFor}`, px + pw - 150, gy + 28, { size: 11, color: BGE.colors.gold });
                if (pointInRect(BGE.mouse.x, BGE.mouse.y, px + 5, gy, pw - 10, itemH - 3) && BGE.mouse.clicked) {
                    Game.selectedCargo = (Game.selectedCargo === i) ? -1 : i;
                    Audio.click();
                }
            });
        }
        if (Game.selectedCargo >= 0 && Game.cargo[Game.selectedCargo]) {
            const gun = Game.cargo[Game.selectedCargo];
            const sellPrice = MarketIndex.getMarketSellPrice(gun);
            drawText(ctx, `Selected: ${gun.name} (${gun.type})`, px + 10, py + ph + 15, { size: 12, color: BGE.colors.buy });
            drawText(ctx, 'Click a BUYER to sell >', px + 10, py + ph + 32, { size: 11, color: BGE.colors.textDim });
            if (drawButton(ctx, px + pw - 170, py + ph + 8, 160, 28, `SELL TO MARKET \u20b9${sellPrice}`, { color: BGE.colors.gold })) {
                Game.sellToMarket(Game.selectedCargo);
            }
        }
        this.drawBuyerPanel(ctx);
    },

    drawBuyerPanel(ctx) {
        const px = BGE.W * 0.5, py = 46, pw = BGE.W * 0.48, ph = BGE.H - 130;
        drawPanel(ctx, px, py, pw, ph, { title: 'BUYERS', glow: true });
        const buyers = Game.buyers.filter(b => !b.fulfilled);
        const fulfilledBuyers = Game.buyers.filter(b => b.fulfilled);
        const allBuyers = [...buyers, ...fulfilledBuyers.slice(-2)];
        const itemH = 110;
        const maxVis = Math.floor((ph - 20) / itemH);
        const startIdx = Math.floor(Game.scroll.request || 0);
        for (let i = 0; i < Math.min(maxVis, allBuyers.length); i++) {
            const bi = i + startIdx;
            if (bi >= allBuyers.length) break;
            const b = allBuyers[bi];
            const by = py + 18 + i * itemH;
            if (by + itemH > py + ph) break;
            const hover = pointInRect(BGE.mouse.x, BGE.mouse.y, px + 5, by, pw - 10, itemH - 3);
            ctx.fillStyle = b.fulfilled ? 'rgba(50,0,0,0.2)' : (hover ? 'rgba(212,160,32,0.1)' : 'rgba(0,0,0,0.2)');
            ctx.fillRect(px + 5, by, pw - 10, itemH - 3);
            ctx.strokeStyle = b.fulfilled ? BGE.colors.borderDim : (b.isBrokerClient ? '#cc33ff' : BGE.colors.border);
            if (b.isBrokerClient && !b.fulfilled) ctx.fillStyle = 'rgba(204,51,255,0.05)';
            ctx.strokeRect(px + 5, by, pw - 10, itemH - 3);

            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.fillRect(px + 12, by + 12, 30, 30);
            this.drawAvatar(ctx, px + 12, by + 12, 30, b.avatar);

            const tx = px + 52;
            drawText(ctx, b.name, tx, by + 22, { size: 12, color: b.fulfilled ? BGE.colors.textDim : BGE.colors.text });
            drawText(ctx, `WANTS: ${b.desiredQuantity}x ${b.desiredType}`, tx, by + 42, { size: 11, color: b.fulfilled ? BGE.colors.textDim : BGE.colors.warn });
            const extras = [b.desiredSize, b.desiredRarity].filter(Boolean).join(' / ');
            if (extras) drawText(ctx, extras, tx + 180, by + 42, { size: 9, color: BGE.colors.textDim });
            drawText(ctx, `${b.mood} | $${b.budget.toLocaleString()}`, tx, by + 60, { size: 10, color: BGE.colors.gold });
            drawText(ctx, `"${b.dialogue}"`, tx, by + 80, { size: 9, color: BGE.colors.textDim, font: "italic" });

            if (!b.fulfilled) {
                drawBar(ctx, px + pw - 110, by + 12, 80, 7, b.patienceTimer / b.patience, BGE.colors.border);
                drawText(ctx, `GOT: ${b.fulfilledCount}/${b.desiredQuantity}`, px + pw - 60, by + 34, { size: 10, color: b.fulfilledCount > 0 ? BGE.colors.buy : BGE.colors.textDim });
            } else {
                drawText(ctx, 'DONE', px + pw - 60, by + 34, { size: 11, color: BGE.colors.accent });
            }
            if (hover && BGE.mouse.clicked && !b.fulfilled && Game.selectedCargo >= 0) {
                Game.sellGun(Game.selectedCargo, b);
            }
        }
        if (pointInRect(BGE.mouse.x, BGE.mouse.y, px, py, pw, ph)) {
            document.onwheel = e => { Game.scroll.request = Math.max(0, (Game.scroll.request || 0) + (e.deltaY > 0 ? 2 : -2)); };
        }
    },

    drawDocNarration(ctx) {
        if (Game.docNarration && Game.docNarration.timer > 0) {
            Game.docNarration.timer -= BGE.dt;
            const n = Game.docNarration;
            const alpha = Math.min(1, n.timer / 1);
            ctx.save();
            ctx.globalAlpha = alpha;

            const pw = 440, ph = 110;
            const px = BGE.W / 2 - pw / 2, py = BGE.H - ph - 50;
            drawPanel(ctx, px, py, pw, ph, { fill: 'rgba(0,8,0,0.92)', border: n.color || BGE.colors.border, glow: true });

            if (Game.broker) this.drawBrokerPortrait(ctx, px + 10, py + 12, 50);

            ctx.font = '12px "Courier New"';
            const maxW = pw - 80;
            const words = n.text.split(' ');
            let line = '', lineY = py + 28, lineCount = 0;
            words.forEach(w => {
                const test = line + w + ' ';
                if (ctx.measureText(test).width > maxW && lineCount < 5) {
                    drawText(ctx, line, px + 70, lineY, { size: 9, color: BGE.colors.text });
                    line = w + ' '; lineY += 16; lineCount++;
                } else { line = test; }
            });
            if (line && lineCount < 5) drawText(ctx, line, px + 70, lineY, { size: 9, color: BGE.colors.text });

            ctx.globalAlpha = 1;
            ctx.restore();
        }
    },

    drawMoneyPopups(ctx) {
        if (!Game.moneyPopups) return;
        for (let i = Game.moneyPopups.length - 1; i >= 0; i--) {
            const p = Game.moneyPopups[i];
            p.life -= BGE.dt;
            p.y -= 40 * BGE.dt;
            if (p.life <= 0) { Game.moneyPopups.splice(i, 1); continue; }
            ctx.save();
            ctx.globalAlpha = Math.min(1, p.life / 0.5);
            drawText(ctx, p.text, p.x, p.y, { size: 14, color: p.text.includes('-') ? BGE.colors.accent : BGE.colors.buy, align: 'center' });
            ctx.restore();
        }
    },

    drawHeatEvent(ctx) {
        if (!Game.heatEvent) return;
        const pw = 350, ph = 80;
        const px = BGE.W / 2 - pw / 2, py = BGE.H / 2 - ph / 2;
        drawPanel(ctx, px, py, pw, ph, { title: `🚨 ${Game.heatEvent.type.toUpperCase()}`, glow: true, border: BGE.colors.accent });
        drawText(ctx, `Cost: $${Game.heatEvent.cost}`, px + pw / 2, py + 24, { size: 11, color: BGE.colors.gold, align: 'center' });
        if (drawButton(ctx, px + 20, py + 42, 120, 24, `PAY $${Game.heatEvent.cost}`, { color: BGE.colors.warn })) {
            Game.resolveHeatEvent(true);
        }
        if (drawButton(ctx, px + pw - 140, py + 42, 120, 24, 'REFUSE (-7s)', { color: BGE.colors.accent })) {
            Game.resolveHeatEvent(false);
        }
    },

    drawBrokerPortrait(ctx, x, y, size) {
        const b = Game.broker;
        ctx.save();
        ctx.fillStyle = '#0d1a0d';
        ctx.fillRect(x, y, size, size);
        ctx.strokeStyle = BGE.colors.border;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, size, size);
        const cx = x + size / 2, cy = y + size / 2;
        const skinColors = ['#8d6e4e', '#c69c72', '#5c3a1e', '#e6b98a', '#a0785a'];
        ctx.fillStyle = skinColors[b.skinTone];
        ctx.beginPath();
        ctx.ellipse(cx, cy - 2, size * 0.32, size * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();
        const hairColors = ['#111', '#333', '#666', '#8b4513', '#c0c0c0', '#1a1a1a'];
        ctx.fillStyle = hairColors[b.hairStyle];
        if (b.hairStyle < 2) {
            ctx.beginPath();
            ctx.ellipse(cx, cy - size * 0.22, size * 0.34, size * 0.18, 0, Math.PI, 0);
            ctx.fill();
        } else if (b.hairStyle < 4) {
            ctx.fillRect(cx - 4, cy - size * 0.4, 8, size * 0.2);
        }
        ctx.fillStyle = '#1aff1a';
        const eyeW = 4, eyeH = 3, eyeOff = size * 0.15;
        ctx.fillRect(cx - eyeOff - eyeW / 2, cy - 3, eyeW, eyeH);
        ctx.fillRect(cx + eyeOff - eyeW / 2, cy - 3, eyeW, eyeH);
        if (b.eyeStyle === 1) {
            ctx.strokeStyle = '#ff1a5c'; ctx.lineWidth = 1;
            ctx.strokeRect(cx + eyeOff - eyeW / 2 - 1, cy - 4, eyeW + 2, eyeH + 2);
        } else if (b.eyeStyle === 2) {
            ctx.fillStyle = '#111';
            ctx.fillRect(cx - eyeOff - 5, cy - 5, 10, 8);
        }
        ctx.strokeStyle = '#111'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx - 6, cy + size * 0.15); ctx.lineTo(cx + 6, cy + size * 0.15); ctx.stroke();
        if (b.scarIdx === 0) {
            ctx.strokeStyle = '#ff4444'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(cx - 8, cy - 10); ctx.lineTo(cx + 3, cy + 5); ctx.stroke();
        }
        if (b.accessory === 1) {
            ctx.fillStyle = '#8b4513'; ctx.fillRect(cx + 6, cy + size * 0.12, 12, 3);
            ctx.fillStyle = '#ff6600'; ctx.fillRect(cx + 16, cy + size * 0.11, 3, 5);
        } else if (b.accessory === 2) {
            ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(cx + size * 0.3, cy + 2, 2, 0, Math.PI * 2); ctx.fill();
        } else if (b.accessory === 3) {
            ctx.strokeStyle = '#aaa'; ctx.lineWidth = 1;
            ctx.strokeRect(cx - eyeOff - 5, cy - 6, 10, 8);
            ctx.strokeRect(cx + eyeOff - 5, cy - 6, 10, 8);
            ctx.beginPath(); ctx.moveTo(cx - eyeOff + 5, cy - 2); ctx.lineTo(cx + eyeOff - 5, cy - 2); ctx.stroke();
        }
        ctx.restore();
    },

    drawMessages(ctx) {
        const mx = BGE.W - 360, my = BGE.H - 160;
        Game.messages.slice(0, 5).forEach((m, i) => {
            m.alpha = Math.max(0, m.alpha - 0.001);
            ctx.globalAlpha = m.alpha;
            drawText(ctx, m.text, mx, my + i * 14, { size: 9, color: BGE.colors.text });
        });
        ctx.globalAlpha = 1;
    },

    drawAvatar(ctx, x, y, size, idx) {
        ctx.save();
        ctx.strokeStyle = BGE.colors.border; ctx.lineWidth = 1;
        ctx.strokeRect(x, y, size, size);
        const cx = x + size / 2, cy = y + size / 2;
        ctx.fillStyle = BGE.colors.borderDim;
        ctx.fillRect(x + 2, y + 2, size - 4, size - 4);
        ctx.fillStyle = BGE.colors.border;
        ctx.fillRect(cx - 4, cy - 2, 3, 2);
        ctx.fillRect(cx + 1, cy - 2, 3, 2);
        ctx.beginPath();
        if (idx % 3 === 0) { ctx.moveTo(cx - 4, cy + 4); ctx.lineTo(cx + 4, cy + 4); }
        else if (idx % 3 === 1) { ctx.arc(cx, cy + 4, 3, 0, Math.PI); }
        else { ctx.moveTo(cx - 4, cy + 6); ctx.lineTo(cx, cy + 3); ctx.lineTo(cx + 4, cy + 6); }
        ctx.stroke();
        ctx.restore();
    },

    drawGameOver(ctx) {
        const cx = BGE.W / 2, cy = BGE.H / 2;
        drawPanel(ctx, cx - 200, cy - 120, 400, 240, { title: 'GAME OVER', glow: true });
        drawText(ctx, `Days Survived: ${Game.player.daysSurvived}`, cx, cy - 60, { size: 16, color: BGE.colors.text, align: 'center' });
        drawText(ctx, `Final Credits: $${Game.player.credits.toLocaleString()}`, cx, cy - 30, { size: 18, color: BGE.colors.gold, align: 'center' });
        drawText(ctx, `Total Profit: $${Game.player.totalProfit.toLocaleString()}`, cx, cy, { size: 14, color: BGE.colors.textDim, align: 'center' });
        if (drawButton(ctx, cx - 80, cy + 40, 160, 35, '[ MAIN MENU ]', { color: BGE.colors.border })) {
            triggerTransition('MENU'); Audio.click();
        }
    },

    drawWin(ctx) {
        const cx = BGE.W / 2, cy = BGE.H / 2;
        drawPanel(ctx, cx - 220, cy - 140, 440, 280, { title: 'YOU WIN', glow: true });
        ctx.save();
        ctx.shadowColor = BGE.colors.gold; ctx.shadowBlur = 20;
        drawText(ctx, 'CONGRATULATIONS', cx, cy - 80, { size: 28, color: BGE.colors.gold, align: 'center' });
        ctx.restore();
        drawText(ctx, `${Game.player.name} conquered the Exchange!`, cx, cy - 45, { size: 14, color: BGE.colors.text, align: 'center' });
        drawText(ctx, `Credits: $${Game.player.credits.toLocaleString()}`, cx, cy - 15, { size: 18, color: BGE.colors.gold, align: 'center' });
        if (drawButton(ctx, cx - 170, cy + 30, 150, 35, '[ INFINITE MODE ]', { color: BGE.colors.highlight })) {
            Game.enterInfiniteMode(); triggerTransition('PLAYING'); Audio.click();
        }
        if (drawButton(ctx, cx + 20, cy + 30, 150, 35, '[ MAIN MENU ]', { color: BGE.colors.border })) {
            BGE.state = 'MENU'; Audio.click();
        }
        const assetList = [
            { id: 'warehouse', name: 'WAREHOUSE', desc: '+4 Cargo', cost: 5000 },
            { id: 'clinic', name: 'CLINIC', desc: '+25 HP', cost: 8000 },
            { id: 'intel', name: 'INTEL', desc: '+1 PEEK/day', cost: 4000 }
        ];
        assetList.forEach((a, i) => {
            const owned = Game.assets.find(o => o.id === a.id);
            const ay = cy + 80 + i * 28;
            if (owned) {
                drawText(ctx, `${a.name} — OWNED`, cx - 200, ay + 15, { size: 11, color: BGE.colors.textDim });
            } else if (drawButton(ctx, cx - 200, ay, 400, 24, `${a.name}: ${a.desc} — $${a.cost}`, { color: BGE.colors.gold })) {
                Game.buyAsset(a);
            }
        });
    },

    drawBillingScreen(ctx) {
        const b = Game.billing;
        if (!b) return;
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillRect(0, 0, BGE.W, BGE.H);

        const cx = BGE.W / 2;
        const pw = 720, ph = BGE.H - 40;
        const px = cx - pw / 2, py = 20;
        drawPanel(ctx, px, py, pw, ph, { title: `DAY ${Game.day} — END OF DAY BILLING`, glow: true });

        let y = py + 40;
        const left = px + 25, right = px + pw - 25;

        drawText(ctx, 'CREDITS:', left, y, { size: 12, color: BGE.colors.textDim });
        drawText(ctx, `$${Game.player.credits.toLocaleString()}`, right, y, { size: 14, color: BGE.colors.gold, align: 'right' });
        y += 35;

        drawText(ctx, 'DAILY SALES:', left, y, { size: 11, color: BGE.colors.textDim });
        drawText(ctx, `$${b.dailySales.toLocaleString()}`, right, y, { size: 11, color: BGE.colors.text, align: 'right' });
        y += 30;

        ctx.strokeStyle = BGE.colors.borderDim;
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
        y += 20;

        drawText(ctx, `QUOTA: $${b.quota.toLocaleString()}`, left, y, { size: 12, color: BGE.colors.warn });
        y += 28;
        if (b.quotaMet) {
            drawText(ctx, `MET ✓  +$${b.quotaBonus.toLocaleString()} bonus`, left + 10, y, { size: 11, color: BGE.colors.buy });
        } else {
            drawText(ctx, `MISSED ✗  -$${b.quotaPenalty.toLocaleString()} -30HP`, left + 10, y, { size: 11, color: BGE.colors.accent });
        }
        y += 30;

        ctx.strokeStyle = BGE.colors.borderDim;
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
        y += 20;

        drawText(ctx, 'SALES:', left, y, { size: 10, color: BGE.colors.highlight });
        y += 24;
        const sales = Game.dayLog;
        const maxShow = Math.min(sales.length, 5);
        for (let i = 0; i < maxShow; i++) {
            const s = sales[i];
            const statusIcon = s.wrongType ? '✗' : (s.failed ? '⚠' : '✓');
            let statusColor = s.wrongType ? BGE.colors.accent : (s.failed ? '#ff6600' : BGE.colors.buy);
            if (s.isBot) statusColor = '#3498db'; // blue for bot trades

            const profitLbl = s.isBot ? '(BOT)' : (s.profit > 0 ? `+$${s.profit}` : `${s.profit}`);
            const textBase = s.isBot ? `[${s.botName}] sold ${s.gun}` : `${statusIcon} ${s.gun}`;

            drawText(ctx, textBase, left, y, { size: 9, color: statusColor });
            drawText(ctx, `→ ${s.buyer}  $${s.price.toLocaleString()} ${profitLbl}`, left + 200, y, { size: 9, color: BGE.colors.textDim });

            if (s.brokerCut > 0) {
                drawText(ctx, `(-$${s.brokerCut} cut)`, left + 330, y, { size: 8, color: '#cc33ff' });
            }

            y += 22;
        }
        if (sales.length > maxShow) {
            drawText(ctx, `...and ${sales.length - maxShow} more`, left, y, { size: 9, color: BGE.colors.textDim });
            y += 22;
        }
        if (sales.length === 0) {
            drawText(ctx, 'No sales today.', left, y, { size: 10, color: BGE.colors.textDim });
            y += 22;
        }
        y += 8;

        if (b.failedGuns.length > 0) {
            ctx.strokeStyle = '#ff6600';
            ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
            y += 18;
            drawText(ctx, '⚠ FAILURES:', left, y, { size: 10, color: '#ff6600' });
            y += 22;
            b.failedGuns.forEach(fg => {
                drawText(ctx, `${fg.gun} — complained!`, left + 10, y, { size: 9, color: '#ff6600' });
                drawText(ctx, `-$${fg.failPenalty.toLocaleString()}`, right, y, { size: 9, color: BGE.colors.accent, align: 'right' });
                y += 22;
            });
            drawText(ctx, `Total penalty:`, left, y, { size: 9, color: BGE.colors.textDim });
            drawText(ctx, `-$${b.totalFailPenalty.toLocaleString()}`, right, y, { size: 10, color: BGE.colors.accent, align: 'right' });
            y += 24;
        }

        ctx.strokeStyle = BGE.colors.borderDim;
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
        y += 22;

        const btnW = 260, btnH = 42;
        const btnX = cx - btnW / 2;

        if (!b.taxPaid) {
            const canAfford = Game.player.credits >= b.taxCost;
            const taxLabel = canAfford ? `PAY TAX: $${b.taxCost}` : `TAX: $${b.taxCost} (NO FUNDS)`;
            const taxColor = canAfford ? BGE.colors.warn : BGE.colors.accent;
            if (drawButton(ctx, btnX, y, btnW, btnH, taxLabel, { color: taxColor })) {
                Game.payTax();
            }
        } else {
            drawText(ctx, '✓ TAX PAID', cx, y + 24, { size: 11, color: BGE.colors.textDim, align: 'center' });
        }
        y += btnH + 12;

        if (!b.foodPaid) {
            const canAfford = Game.player.credits >= b.foodCost;
            const foodLabel = canAfford ? `BUY FOOD: $${b.foodCost} (+10HP)` : `FOOD: $${b.foodCost} (NO FUNDS)`;
            const foodColor = canAfford ? BGE.colors.buy : BGE.colors.accent;
            if (drawButton(ctx, btnX, y, btnW, btnH, foodLabel, { color: foodColor })) {
                Game.payFood();
            }
        } else {
            drawText(ctx, '✓ FOOD PAID', cx, y + 24, { size: 11, color: BGE.colors.textDim, align: 'center' });
        }
        y += btnH + 14;

        ctx.strokeStyle = '#9b59b6';
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
        y += 16;
        drawText(ctx, 'ABILITY SHOP', left, y, { size: 11, color: '#9b59b6' });
        drawText(ctx, 'Buy charges for next day', left + 130, y, { size: 8, color: BGE.colors.textDim });
        y += 18;

        const shopW = 320, shopH = 24;
        const shopX = cx - shopW / 2;
        Game.abilities.forEach((a, i) => {
            const charges = Game.abilityCharges[a.id] || 0;
            let price = a.cost + charges * 150;
            if (Game.player.ownsHouse) price = Math.round(price * 0.75); // 25% house discount

            const canAfford = Game.player.credits >= price;
            const label = `${a.name} [${charges}] +1 → $${price}`;
            const col = canAfford ? '#9b59b6' : BGE.colors.borderDim;
            if (drawButton(ctx, shopX, y, shopW, shopH, label, { color: col })) {
                if (canAfford) Game.buyAbilityCharge(a.id);
            }
            y += shopH + 4;
        });
        y += 10;

        if (!Game.player.ownsCar || !Game.player.ownsHouse) {
            ctx.strokeStyle = '#2ecc71';
            ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
            y += 16;
            drawText(ctx, 'BLACK MARKET ASSETS', left, y, { size: 11, color: '#2ecc71' });

            y += 18;

            if (!Game.player.ownsCar) {
                const canAfford = Game.player.credits >= 10000;
                const col = canAfford ? '#2ecc71' : BGE.colors.borderDim;
                if (drawButton(ctx, shopX, y, shopW, shopH, 'BUY CAR [$10,000] (+30s Auction)', { color: col })) {
                    if (canAfford) Game.buyCar();
                }
                y += shopH + 4;
            }
            if (!Game.player.ownsHouse) {
                const canAfford = Game.player.credits >= 100000;
                const col = canAfford ? '#2ecc71' : BGE.colors.borderDim;
                if (drawButton(ctx, shopX, y, shopW, shopH, 'BUY HOUSE [$100,000] (2x Cargo, Cheap Skills)', { color: col })) {
                    if (canAfford) Game.buyHouse();
                }
                y += shopH + 4;
            }
            y += 10;
        }

        ctx.strokeStyle = '#3498db';
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
        y += 16;
        drawText(ctx, 'PERSONNEL / SERVICES', left, y, { size: 11, color: '#3498db' });
        y += 18;

        const brokerAfford = Game.player.credits >= 1000;
        const bLabel = `HIRE BROKER [$1000] (Owned: ${Game.player.brokersOwned || 0}) (Gets 2 clients/day)`;
        if (drawButton(ctx, shopX, y, shopW, shopH, bLabel, { color: brokerAfford ? '#3498db' : BGE.colors.borderDim })) {
            if (brokerAfford) Game.buyBroker();
        }
        y += shopH + 14;

        ctx.strokeStyle = BGE.colors.borderDim;
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
        y += 18;
        drawText(ctx, `REMAINING: $${Game.player.credits.toLocaleString()}`, cx, y, { size: 14, color: BGE.colors.gold, align: 'center' });
        drawText(ctx, `HP: ${Game.player.health}/${Game.player.maxHealth}`, cx, y + 24, { size: 10, color: BGE.colors.health, align: 'center' });
        y += 46;

        const unpaid = !b.taxPaid || !b.foodPaid;
        if (this._billingConfirm) {
            const warnW = 380, warnH = 80;
            const warnX = cx - warnW / 2, warnY = y;
            drawPanel(ctx, warnX, warnY, warnW, warnH, { fill: 'rgba(80,0,0,0.95)', border: BGE.colors.accent });
            let warnMsg = 'Are you sure? You have not ';
            if (!b.taxPaid && !b.foodPaid) warnMsg += 'paid taxes or bought food!';
            else if (!b.taxPaid) warnMsg += 'paid taxes!';
            else warnMsg += 'bought food!';
            drawText(ctx, warnMsg, cx, warnY + 20, { size: 10, color: BGE.colors.accent, align: 'center' });
            drawText(ctx, 'Unpaid items cause health penalties.', cx, warnY + 36, { size: 8, color: BGE.colors.textDim, align: 'center' });
            if (drawButton(ctx, cx - 110, warnY + 48, 100, 26, 'YES', { color: BGE.colors.accent })) {
                this._billingConfirm = false;
                Game.proceedToNextDay();
            }
            if (drawButton(ctx, cx + 10, warnY + 48, 100, 26, 'NO', { color: BGE.colors.buy })) {
                this._billingConfirm = false;
            }
        } else {
            if (drawButton(ctx, cx - 130, y, 260, 38, '▶ PROCEED TO NEXT DAY', { color: BGE.colors.border })) {
                if (unpaid) {
                    this._billingConfirm = true;
                } else {
                    Game.proceedToNextDay();
                }
            }
        }
    },

    drawPlayScreen(ctx) {
        if (Game.paused) { this.drawPauseMenu(ctx); return; }

        const tutActive = this.isTutorialActive();
        const eventActive = !!Game.heatEvent;
        let savedClick = false;

        if (tutActive || eventActive) {
            savedClick = BGE.mouse.clicked;
            BGE.mouse.clicked = false;
        }

        if (Game.phase === 'BILLING') {
            this.drawBillingScreen(ctx);
            return;
        }

        if (Game.dailyEvent && !Game.dailyEvent.acknowledged) {
            this.drawDailyEvent(ctx);
            return;
        }

        this.drawHUD(ctx);

        if (Game.phase === 'PRE_AUCTION') {
            if (Game.day === 1) this.triggerTutorial('intro');

            switch (Game.tab) {
                case 'MARKET': this.drawMarketTab(ctx); break;
                case 'CARGO': this.drawCargoTab(ctx); break;
            }
            const cx = BGE.W / 2;
            if (!this.isTutorialActive()) {
                ctx.save();
                ctx.shadowColor = BGE.colors.border;
                ctx.shadowBlur = 20 * (Math.sin(BGE.animTime * 3) * 0.5 + 0.5);
                if (drawButton(ctx, cx - 120, BGE.H - 95, 240, 42, '▶ START AUCTION', { color: BGE.colors.border })) {
                    Game.startAuction();
                }
                ctx.restore();
                drawText(ctx, 'Browse guns & buyers first, then START when ready!', cx, BGE.H - 108, { size: 10, color: BGE.colors.textDim, align: 'center' });
            }
        }
        else if (Game.phase === 'AUCTION') {
            if (Game.tab === 'MARKET') this.triggerTutorial('market');
            if (Game.tab === 'CARGO') this.triggerTutorial('cargo');

            switch (Game.tab) {
                case 'MARKET': this.drawMarketTab(ctx); break;
                case 'CARGO': this.drawCargoTab(ctx); break;
            }
        }
        else if (Game.phase === 'RESULTS') {
            const cx = BGE.W / 2;
            drawText(ctx, 'AUCTION OVER — TIME IS UP', cx, BGE.H / 2 - 30, { size: 18, color: BGE.colors.accent, align: 'center' });
            if (drawButton(ctx, cx - 100, BGE.H / 2 + 10, 200, 40, '[ END DAY ]', { color: BGE.colors.warn })) {
                Game.endDay(); Audio.click();
            }
        }

        this.drawMessages(ctx);
        this.drawBuyerPopups(ctx);
        this.drawDocNarration(ctx);
        this.drawMoneyPopups(ctx);

        if (eventActive) {
            BGE.mouse.clicked = savedClick;
            this.drawHeatEvent(ctx);
            BGE.mouse.clicked = false; // consume it so tutorial doesnt get it
        }

        if (tutActive) {
            BGE.mouse.clicked = savedClick;
            this.drawTutorialOverlay(ctx, savedClick);
        }
    },

    drawDailyEvent(ctx) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.fillRect(0, 0, BGE.W, BGE.H);

        const cx = BGE.W / 2;
        const cy = BGE.H / 2;

        let icon = '📰';
        let color = BGE.colors.highlight;

        if (Game.dailyEvent.type === 'GOONS') {
            icon = '🩸';
            color = BGE.colors.accent;
        } else if (Game.dailyEvent.type === 'TRAFFIC') {
            icon = '🚗';
            color = BGE.colors.warn;
        } else if (Game.dailyEvent.type === 'CARTEL') {
            icon = '💀';
            color = '#ff1aff';
        }

        drawText(ctx, `${icon} MORNING NEWS ${icon}`, cx, cy - 60, { size: 22, color, align: 'center' });

        ctx.font = '14px "Courier New"';
        const words = Game.dailyEvent.text.split(' ');
        let line = '', lineY = cy - 20;
        words.forEach(w => {
            const test = line + w + ' ';
            if (ctx.measureText(test).width > BGE.W - 100) {
                drawText(ctx, line, cx, lineY, { size: 14, color: '#fff', align: 'center' });
                line = w + ' ';
                lineY += 20;
            } else { line = test; }
        });
        if (line) drawText(ctx, line, cx, lineY, { size: 14, color: '#fff', align: 'center' });

        if (drawButton(ctx, cx - 100, cy + 60, 200, 40, '[ ACKNOWLEDGE ]', { color: BGE.colors.buy })) {
            Game.dailyEvent.acknowledged = true;
            Audio.click();
            Game.save();
        }
    }
};