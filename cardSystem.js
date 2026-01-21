// Card System - Handles card creation and visualization

class CardSystem {
    constructor() {
        this.suits = {
            'hearts': '♥',
            'diamonds': '♦',
            'clubs': '♣',
            'spades': '♠'
        };
        this.ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    }

    createDeck() {
        const deck = [];
        for (const suit in this.suits) {
            for (const rank of this.ranks) {
                deck.push({
                    suit: suit,
                    rank: rank,
                    value: this.getCardValue(rank)
                });
            }
        }
        return this.shuffle(deck);
    }

    shuffle(deck) {
        const shuffled = [...deck];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    getCardValue(rank) {
        if (rank === 'A') return 11; // Ace can be 1 or 11, we'll handle that separately
        if (['J', 'Q', 'K'].includes(rank)) return 10;
        return parseInt(rank);
    }

    calculateHandValue(cards) {
        let value = 0;
        let aces = 0;

        for (const card of cards) {
            if (card.rank === 'A') {
                aces++;
                value += 11;
            } else {
                value += card.value;
            }
        }

        // Adjust for aces
        while (value > 21 && aces > 0) {
            value -= 10;
            aces--;
        }

        return value;
    }

    renderCard(card, isHidden = false) {
        const cardElement = document.createElement('div');
        cardElement.className = 'card';

        if (isHidden) {
            cardElement.classList.add('card-back');
            return cardElement;
        }

        const isRed = card.suit === 'hearts' || card.suit === 'diamonds';
        cardElement.classList.add(isRed ? 'red' : 'black');

        cardElement.innerHTML = `
            <div class="card-rank">${card.rank}</div>
            <div class="card-suit">${this.suits[card.suit]}</div>
            <div class="card-rank-bottom">${card.rank}</div>
        `;

        return cardElement;
    }

    renderHand(container, cards, hideFirst = false) {
        container.innerHTML = '';
        cards.forEach((card, index) => {
            const isHidden = hideFirst && index === 0;
            const cardElement = this.renderCard(card, isHidden);
            container.appendChild(cardElement);
        });
    }
}
