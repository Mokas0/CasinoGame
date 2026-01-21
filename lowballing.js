// Lowballing - Item Rolling System

class Lowballing {
    constructor(gameState) {
        this.gameState = gameState;
        this.rollCost = 100;
        this.items = this.initializeItems();
        this.init();
    }

    initializeItems() {
        return [
            {
                name: 'Lucky Charm',
                description: 'Increases score bonus by 20 points',
                type: 'score_bonus',
                value: 20,
                rarity: 'common'
            },
            {
                name: 'Golden Ace',
                description: 'Increases score bonus by 50 points',
                type: 'score_bonus',
                value: 50,
                rarity: 'rare'
            },
            {
                name: 'Score Doubler',
                description: 'Doubles your score multiplier',
                type: 'multiplier',
                value: 2.0,
                rarity: 'rare'
            },
            {
                name: 'Perfect Hand',
                description: 'Increases score bonus by 100 points',
                type: 'score_bonus',
                value: 100,
                rarity: 'epic'
            },
            {
                name: 'Triple Score',
                description: 'Triples your score multiplier',
                type: 'multiplier',
                value: 3.0,
                rarity: 'epic'
            },
            {
                name: 'Small Boost',
                description: 'Increases score bonus by 10 points',
                type: 'score_bonus',
                value: 10,
                rarity: 'common'
            },
            {
                name: 'Jackpot',
                description: 'Increases score bonus by 200 points',
                type: 'score_bonus',
                value: 200,
                rarity: 'legendary'
            },
            {
                name: 'Score Quadrupler',
                description: 'Quadruples your score multiplier',
                type: 'multiplier',
                value: 4.0,
                rarity: 'legendary'
            }
        ];
    }

    init() {
        this.rollBtn = document.getElementById('roll-btn');
        this.rollDisplay = document.getElementById('roll-display');
        this.inventoryList = document.getElementById('inventory-list');

        this.rollBtn.addEventListener('click', () => this.roll());

        this.updateRollButton();
        this.gameState.updateInventoryDisplay();
    }

    roll() {
        if (!this.gameState.spendPoints(this.rollCost)) {
            alert('Not enough points!');
            return;
        }

        // Animate roll
        this.rollBtn.disabled = true;
        this.rollDisplay.innerHTML = '<p>Rolling...</p>';

        setTimeout(() => {
            const item = this.getRandomItem();
            this.displayItem(item);
            this.gameState.addItem(item);
            this.rollBtn.disabled = false;
            this.updateRollButton();
        }, 1000);
    }

    getRandomItem() {
        // Weighted random based on rarity
        const weights = {
            'common': 50,
            'rare': 30,
            'epic': 15,
            'legendary': 5
        };

        const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
        let random = Math.random() * totalWeight;

        let selectedRarity = 'common';
        for (const [rarity, weight] of Object.entries(weights)) {
            random -= weight;
            if (random <= 0) {
                selectedRarity = rarity;
                break;
            }
        }

        const itemsOfRarity = this.items.filter(item => item.rarity === selectedRarity);
        const randomItem = itemsOfRarity[Math.floor(Math.random() * itemsOfRarity.length)];

        // Return a copy of the item
        return JSON.parse(JSON.stringify(randomItem));
    }

    displayItem(item) {
        const rarityColors = {
            'common': '#9e9e9e',
            'rare': '#2196f3',
            'epic': '#9c27b0',
            'legendary': '#ff9800'
        };

        this.rollDisplay.innerHTML = `
            <div class="item-display" style="border: 3px solid ${rarityColors[item.rarity]};">
                <h3 style="color: ${rarityColors[item.rarity]};">${item.name} (${item.rarity.toUpperCase()})</h3>
                <p>${item.description}</p>
                <p><strong>Effect:</strong> ${this.getEffectDescription(item)}</p>
            </div>
        `;
    }

    getEffectDescription(item) {
        if (item.type === 'score_bonus') {
            return `+${item.value} points per win`;
        } else if (item.type === 'multiplier') {
            return `${item.value}x score multiplier`;
        }
        return 'Unknown effect';
    }

    updateRollButton() {
        if (this.rollBtn) {
            this.rollBtn.textContent = `Roll (${this.rollCost} points)`;
            this.rollBtn.disabled = this.gameState.points < this.rollCost;
        }
    }
}
