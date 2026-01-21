// Ante Up! - Blackjack with scoring

class AnteUp {
    constructor(cardSystem, gameState) {
        this.cardSystem = cardSystem;
        this.gameState = gameState;
        this.deck = [];
        this.playerHand = [];
        this.dealerHand = [];
        this.gameActive = false;
        this.currentBet = 0;
        this.init();
    }

    init() {
        this.dealBtn = document.getElementById('deal-btn');
        this.hitBtn = document.getElementById('hit-btn');
        this.standBtn = document.getElementById('stand-btn');
        this.doubleBtn = document.getElementById('double-btn');
        this.playerHandEl = document.getElementById('player-hand');
        this.dealerHandEl = document.getElementById('dealer-hand');
        this.playerValueEl = document.getElementById('player-value');
        this.dealerValueEl = document.getElementById('dealer-value');
        this.resultEl = document.getElementById('game-result');
        this.scoreEl = document.getElementById('ante-score');

        this.dealBtn.addEventListener('click', () => this.deal());
        this.hitBtn.addEventListener('click', () => this.hit());
        this.standBtn.addEventListener('click', () => this.stand());
        this.doubleBtn.addEventListener('click', () => this.doubleDown());

        this.updateScoreDisplay();
    }

    deal() {
        if (this.gameActive) return;

        this.deck = this.cardSystem.createDeck();
        this.playerHand = [];
        this.dealerHand = [];
        this.gameActive = true;
        this.currentBet = 50; // Base bet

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

        // Dealer plays
        while (this.cardSystem.calculateHandValue(this.dealerHand) < 17) {
            this.dealerHand.push(this.deck.pop());
        }

        this.updateDisplay(true);
        this.endGame();
    }

    doubleDown() {
        if (!this.gameActive || this.playerHand.length !== 2) return;

        this.currentBet *= 2;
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

        this.displayResult(result, playerValue, dealerValue);

        if (result === 'win') {
            const baseScore = 100;
            const itemBonus = this.gameState.getItemBonus();
            const itemMultiplier = this.gameState.getItemMultiplier();
            const finalScore = Math.floor((baseScore + itemBonus) * itemMultiplier);
            this.gameState.anteScore += finalScore;
            this.updateScoreDisplay();
            this.gameState.addPoints(finalScore);
        }
    }

    displayResult(result, playerValue, dealerValue) {
        this.resultEl.className = `result-message ${result}`;
        
        if (result === 'win') {
            const baseScore = 100;
            const itemBonus = this.gameState.getItemBonus();
            const itemMultiplier = this.gameState.getItemMultiplier();
            const finalScore = Math.floor((baseScore + itemBonus) * itemMultiplier);
            this.resultEl.textContent = `You Win! ${playerValue} vs ${dealerValue}. +${finalScore} points!`;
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

    updateScoreDisplay() {
        if (this.scoreEl) {
            this.scoreEl.textContent = this.gameState.anteScore;
        }
    }
}
