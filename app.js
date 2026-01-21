// Main Application

let cardSystem, gameState, anteUp, lowballing, bossBlind, shop;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize systems
    cardSystem = new CardSystem();
    gameState = new GameState();
    anteUp = new AnteUp(cardSystem, gameState);
    lowballing = new Lowballing(gameState);
    bossBlind = new BossBlind(cardSystem, gameState);
    shop = new Shop(gameState);

    // Update initial display
    gameState.updateDisplay();
    gameState.updateActiveItemsDisplay();

    // Navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    const gamePanels = document.querySelectorAll('.game-panel');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetGame = btn.dataset.game;

            // Update active button
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update active panel
            gamePanels.forEach(panel => panel.classList.remove('active'));
            const targetPanel = document.getElementById(targetGame);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }

            // Update displays when switching games
            if (targetGame === 'lowballing') {
                lowballing.updateRollButton();
                gameState.updateInventoryDisplay();
            }
        });
    });

    // Periodically update displays
    setInterval(() => {
        gameState.updateDisplay();
    }, 1000);
});
