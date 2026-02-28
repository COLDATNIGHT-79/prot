(function () {
    initEngine();

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (BGE.state === 'PLAYING') {
                if (UI && UI.isTutorialActive && UI.isTutorialActive()) {
                    UI.shownTutorials[UI.activeTutorial.set] = true;
                    UI.activeTutorial = null;
                    e.preventDefault();
                    return;
                }
                if (UI.searchFocused) {
                    UI.searchFocused = false;
                    UI.searchInput = '';
                    Game.updateSearch('');
                } else {
                    Game.togglePause();
                }
                e.preventDefault();
                return;
            }
        }
        if (UI.searchFocused) {
            BGE.lastKey = e.key;
            BGE.keyPressed = true;
            e.preventDefault();
            return;
        }
        BGE.lastKey = e.key;
        BGE.keyPressed = true;
    });

    function gameLoop(timestamp) {
        const ts = timestamp / 1000;
        BGE.dt = Math.min(ts - (BGE.lastTime || ts), 0.1);
        BGE.lastTime = ts;
        BGE.time = ts;

        const animSpeed = (BGE.state === 'PLAYING' && Game.phase === 'AUCTION' && Game.auctionActive) ? 4 : 1;
        BGE.animTime = (BGE.animTime || 0) + BGE.dt * animSpeed;

        updateParticles();
        if (BGE.state === 'PLAYING') {
            Game.update(BGE.dt);
        }
        if (BGE.state === 'PLAYING' && !Game.paused && Math.random() < 0.003) Audio.ambient();

        if (BGE.shakeTime > 0) {
            BGE.shakeTime -= BGE.dt;
            BGE.shakeX = (Math.random() - 0.5) * BGE.shakeIntensity * 2;
            BGE.shakeY = (Math.random() - 0.5) * BGE.shakeIntensity * 2;
        } else {
            BGE.shakeX = 0;
            BGE.shakeY = 0;
        }

        drawBackground();
        BGE.main.save(); BGE.ui.save();
        BGE.main.translate(BGE.shakeX, BGE.shakeY);
        BGE.ui.translate(BGE.shakeX, BGE.shakeY);

        BGE.main.clearRect(-10, -10, BGE.W + 20, BGE.H + 20);
        BGE.ui.clearRect(-10, -10, BGE.W + 20, BGE.H + 20);
        drawParticles(BGE.main);

        const ctx = BGE.ui;
        switch (BGE.state) {
            case 'MENU':
                if (Audio.musicLoaded && Audio.currentTrack === 'none') Audio.crossfadeTo('peace');
                UI.drawMenu(ctx);
                break;
            case 'NAME_ENTRY': UI.drawNameEntry(ctx); break;
            case 'PLAYING': UI.drawPlayScreen(ctx); break;
            case 'SETTINGS': UI.drawSettings(ctx); break;
            case 'GAME_OVER': UI.drawGameOver(ctx); break;
            case 'WIN': UI.drawWin(ctx); break;
        }

        drawGlitch(BGE.ui);

        if (BGE.flashAlpha > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${BGE.flashAlpha})`;
            ctx.fillRect(0, 0, BGE.W, BGE.H);
            BGE.flashAlpha -= BGE.dt * 1.5;
        }

        if (BGE.fadeDir !== 0) {
            BGE.fadeAlpha += BGE.fadeDir * BGE.dt * 2;
            ctx.fillStyle = `rgba(0, 0, 0, ${BGE.fadeAlpha})`;
            ctx.fillRect(0, 0, BGE.W, BGE.H);

            if (BGE.fadeDir === 1 && BGE.fadeAlpha >= 1) {
                BGE.state = BGE.nextState;
                BGE.fadeDir = -1;
            } else if (BGE.fadeDir === -1 && BGE.fadeAlpha <= 0) {
                BGE.fadeDir = 0;
                BGE.fadeAlpha = 0;
            }
        }

        BGE.main.restore(); BGE.ui.restore();

        BGE.mouse.clicked = false;
        BGE.mouse.rightClicked = false;
        BGE.keyPressed = false;
        requestAnimationFrame(gameLoop);
    }

    document.addEventListener('click', () => { Audio.init(); setTimeout(() => Audio.loadMusic(), 200); }, { once: true });
    document.addEventListener('touchstart', () => { Audio.init(); setTimeout(() => Audio.loadMusic(), 200); }, { once: true });

    requestAnimationFrame(gameLoop);
})();