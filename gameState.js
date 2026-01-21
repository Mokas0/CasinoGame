// Game State Management

class GameState {
    constructor() {
        this.points = 1000;
        this.level = 1;
        this.inventory = [];
        this.activeItems = [];
        this.anteScore = 0;
        this.bossLevel = 1;
        this.upgrades = {
            multiplier: 1.0,
            extraLives: 0
        };
        this.loadState();
    }

    saveState() {
        const state = {
            points: this.points,
            level: this.level,
            inventory: this.inventory,
            activeItems: this.activeItems,
            anteScore: this.anteScore,
            bossLevel: this.bossLevel,
            upgrades: this.upgrades
        };
        localStorage.setItem('casinoSimState', JSON.stringify(state));
    }

    loadState() {
        const saved = localStorage.getItem('casinoSimState');
        if (saved) {
            const state = JSON.parse(saved);
            this.points = state.points || 1000;
            this.level = state.level || 1;
            this.inventory = state.inventory || [];
            this.activeItems = state.activeItems || [];
            this.anteScore = state.anteScore || 0;
            this.bossLevel = state.bossLevel || 1;
            this.upgrades = state.upgrades || { multiplier: 1.0, extraLives: 0 };
        }
    }

    addPoints(amount) {
        const multiplier = this.upgrades.multiplier || 1.0;
        const finalAmount = Math.floor(amount * multiplier);
        this.points += finalAmount;
        this.updateDisplay();
        this.saveState();
        return finalAmount;
    }

    spendPoints(amount) {
        if (this.points >= amount) {
            this.points -= amount;
            this.updateDisplay();
            this.saveState();
            return true;
        }
        return false;
    }

    addItem(item) {
        this.inventory.push(item);
        this.updateInventoryDisplay();
        this.saveState();
    }

    useItem(itemIndex) {
        if (itemIndex >= 0 && itemIndex < this.inventory.length) {
            const item = this.inventory[itemIndex];
            this.activeItems.push(item);
            this.inventory.splice(itemIndex, 1);
            this.updateInventoryDisplay();
            this.updateActiveItemsDisplay();
            this.saveState();
            return item;
        }
        return null;
    }

    removeActiveItem(itemIndex) {
        if (itemIndex >= 0 && itemIndex < this.activeItems.length) {
            this.activeItems.splice(itemIndex, 1);
            this.updateActiveItemsDisplay();
            this.saveState();
        }
    }

    updateDisplay() {
        const pointsDisplay = document.getElementById('points-display');
        const levelDisplay = document.getElementById('level-display');
        if (pointsDisplay) pointsDisplay.textContent = this.points;
        if (levelDisplay) levelDisplay.textContent = this.level;
    }

    updateInventoryDisplay() {
        const inventoryList = document.getElementById('inventory-list');
        if (!inventoryList) return;

        inventoryList.innerHTML = '';
        this.inventory.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'inventory-item';
            const effectDesc = this.getItemEffectDescription(item);
            itemElement.innerHTML = `
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <p><strong>Effect:</strong> ${effectDesc}</p>
                <button class="use-item-btn" data-index="${index}">Use Item</button>
            `;
            inventoryList.appendChild(itemElement);
        });

        // Add event listeners
        inventoryList.querySelectorAll('.use-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.useItem(index);
            });
        });
    }

    getItemEffectDescription(item) {
        if (item.type === 'score_bonus') {
            return `+${item.value} points per win`;
        } else if (item.type === 'multiplier') {
            return `${item.value}x score multiplier`;
        }
        return 'Unknown effect';
    }

    updateActiveItemsDisplay() {
        const activeItemsList = document.getElementById('active-items-list');
        if (!activeItemsList) return;

        activeItemsList.innerHTML = '';
        if (this.activeItems.length === 0) {
            activeItemsList.innerHTML = '<p>No active items</p>';
            return;
        }

        this.activeItems.forEach((item, index) => {
            const badge = document.createElement('span');
            badge.className = 'item-badge';
            badge.textContent = item.name;
            badge.title = item.description;
            activeItemsList.appendChild(badge);
        });
    }

    getItemBonus() {
        let bonus = 0;
        this.activeItems.forEach(item => {
            if (item.type === 'score_bonus') {
                bonus += item.value || 0;
            }
        });
        return bonus;
    }

    getItemMultiplier() {
        let multiplier = 1.0;
        this.activeItems.forEach(item => {
            if (item.type === 'multiplier') {
                multiplier *= (item.value || 1.0);
            }
        });
        return multiplier;
    }
}
