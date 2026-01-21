// Boss Blind - Boss Blackjack Battle

class BossBlind {
    constructor(cardSystem, gameState) {
        this.cardSystem = cardSystem;
        this.gameState = gameState;
        this.deck = [];
        this.playerHand = [];
        this.dealerHand = [];
        this.gameActive = false;
        this.bossNames = [
            'The Dealer',
            'High Roller',
            'Card Shark',
            'Ace of Spades',
            'The House',
            'Lucky Luciano',
            'The Gambler',
            'Blackjack King'
        ];
        this.init();
    }

    init() {
        this.dealBtn = document.getElementById('boss-deal-btn');
        this.hitBtn = document.getElementById('boss-hit-btn');
        this.standBtn = document.getElementById('boss-stand-btn');
        this.doubleBtn = document.getElementById('boss-double-btn');
        this.playerHandEl = document.getElementById('boss-player-hand');
        this.dealerHandEl = document.getElementById('boss-dealer-hand');
        this.playerValueEl = document.getElementById('boss-player-value');
        this.dealerValueEl = document.getElementById('boss-dealer-value');
        this.resultEl = document.getElementById('boss-result');
        this.bossNameEl = document.getElementById('boss-name');
        this.bossLevelEl = document.getElementById('boss-level');
        this.bossRewardEl = document.getElementById('boss-reward');

        this.dealBtn.addEventListener('click', () => this.deal());
        this.hitBtn.addEventListener('click', () => this.hit());
        this.standBtn.addEventListener('click', () => this.stand());
        this.doubleBtn.addEventListener('click', () => this.doubleDown());

        this.updateBossInfo();
    }

    updateBossInfo() {
        const bossName = this.bossNames[(this.gameState.bossLevel - 1) % this.bossNames.length];
        const reward = 500 * this.gameState.bossLevel;

        if (this.bossNameEl) this.bossNameEl.textContent = `Boss: ${bossName}`;
        if (this.bossLevelEl) this.bossLevelEl.textContent = this.gameState.bossLevel;
        if (this.bossRewardEl) this.bossRewardEl.textContent = `${reward} points`;
    }

    deal() {
        if (this.gameActive) return;

        this.deck = this.cardSystem.createDeck();
        this.playerHand = [];
        this.dealerHand = [];
        this.gameActive = true;

        // Deal initial cards
        this.playerHand.push(this.deck.pop());
        this.dealerHand.push(this.deck.pop());
        this.playerHand.push(this.deck.pop());
        this.dealerHand.push(this.deck.pop());

        this.updateDisplay();
        this.resultEl.textContent = '';
        this.resultEl.className = 'result-message';

        this.dealBtn.disabled = true;
        this.hitBtn.disabled = false;
        this.standBtn.disabled = false;
        this.doubleBtn.disabled = false;

        // Check for natural blackjack
        if (this.cardSystem.calculateHandValue(this.playerHand) === 21) {
            this.stand();
        }
    }

    hit() {
        if (!this.gameActive) return;

        this.playerHand.push(this.deck.pop());
        this.updateDisplay();

        const playerValue = this.cardSystem.calculateHandValue(this.playerHand);
        if (playerValue > 21) {
            this.endGame('lose');
        } else if (playerValue === 21) {
            this.stand();
        }
    }

    stand() {
        if (!this.gameActive) return;

        // Boss plays with slightly better strategy
        let dealerValue = this.cardSystem.calculateHandValue(this.dealerHand);
        while (dealerValue < 17 || (dealerValue === 17 && this.hasSoft17())) {
            this.dealerHand.push(this.deck.pop());
            dealerValue = this.cardSystem.calculateHandValue(this.dealerHand);
        }

        this.updateDisplay(true);
        this.endGame();
    }

    hasSoft17() {
        const aces = this.dealerHand.filter(card => card.rank === 'A').length;
        const nonAceValue = this.dealerHand
            .filter(card => card.rank !== 'A')
            .reduce((sum, card) => sum + card.value, 0);
        return aces > 0 && nonAceValue + 11 === 17;
    }

    doubleDown() {
        if (!this.gameActive || this.playerHand.length !== 2) return;

        this.hit();
        if (this.gameActive) {
            this.stand();
        }
    }

    endGame(forcedResult = null) {
        this.gameActive = false;
        this.dealBtn.disabled = false;
        this.hitBtn.disabled = true;
        this.standBtn.disabled = true;
        this.doubleBtn.disabled = true;

        const playerValue = this.cardSystem.calculateHandValue(this.playerHand);
        const dealerValue = this.cardSystem.calculateHandValue(this.dealerHand);

        let result;
        if (forcedResult) {
            result = forcedResult;
        } else if (playerValue > 21) {
            result = 'lose';
        } else if (dealerValue > 21) {
            result = 'win';
        } else if (playerValue > dealerValue) {
            result = 'win';
        } else if (playerValue < dealerValue) {
            result = 'lose';
        } else {
            result = 'tie';
        }

        if (result === 'win') {
            const reward = 500 * this.gameState.bossLevel;
            this.gameState.addPoints(reward);
            this.gameState.bossLevel++;
            this.gameState.saveState();
            this.updateBossInfo();
            this.displayResult(result, playerValue, dealerValue, reward);
        } else if (result === 'lose' && this.gameState.upgrades.extraLives > 0) {
            this.gameState.upgrades.extraLives--;
            this.displayResult(result, playerValue, dealerValue);
            this.resultEl.textContent += ' (Extra life used!)';
        } else {
            this.displayResult(result, playerValue, dealerValue);
        }
    }

    displayResult(result, playerValue, dealerValue, reward = 0) {
        this.resultEl.className = `result-message ${result}`;
        
        if (result === 'win') {
            this.resultEl.textContent = `You Win! ${playerValue} vs ${dealerValue}. +${reward} points! Boss level increased!`;
        } else if (result === 'lose') {
            this.resultEl.textContent = `You Lose! ${playerValue} vs ${dealerValue}.`;
        } else {
            this.resultEl.textContent = `Push! ${playerValue} vs ${dealerValue}.`;
        }
    }

    updateDisplay(showDealer = false) {
        this.cardSystem.renderHand(this.playerHandEl, this.playerHand);
        this.cardSystem.renderHand(this.dealerHandEl, this.dealerHand, !showDealer);

        const playerValue = this.cardSystem.calculateHandValue(this.playerHand);
        const dealerValue = showDealer ? this.cardSystem.calculateHandValue(this.dealerHand) : '?';

        this.playerValueEl.textContent = playerValue;
        this.dealerValueEl.textContent = dealerValue;
    }
}
