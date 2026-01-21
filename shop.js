// Shop System

class Shop {
    constructor(gameState) {
        this.gameState = gameState;
        this.init();
    }

    init() {
        const buyButtons = document.querySelectorAll('.buy-btn');
        buyButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const item = e.target.dataset.item;
                this.buyItem(item);
            });
        });
    }

    buyItem(itemType) {
        switch(itemType) {
            case 'multiplier':
                if (this.gameState.spendPoints(500)) {
                    this.gameState.upgrades.multiplier += 0.1;
                    this.gameState.saveState();
                    alert('Point multiplier increased by 10%!');
                } else {
                    alert('Not enough points!');
                }
                break;
            case 'life':
                if (this.gameState.spendPoints(1000)) {
                    this.gameState.upgrades.extraLives++;
                    this.gameState.saveState();
                    alert('Extra life purchased!');
                } else {
                    alert('Not enough points!');
                }
                break;
        }
    }
}
