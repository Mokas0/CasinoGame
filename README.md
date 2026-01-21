# Casino Simulator Roguelite

A web-based casino simulator roguelite game featuring three unique games and a shop system.

## Games

### Ante Up!
- Blackjack with point scoring
- Use items from Lowballing to boost your score
- Win points based on your performance

### Lowballing
- Spend points to roll for items
- Items help you in Ante Up!
- Different rarities: Common, Rare, Epic, Legendary

### Boss Blind
- Challenge bosses in blackjack battles
- Win increasing rewards as you progress
- Boss difficulty scales with level

### Shop
- Purchase upgrades like point multipliers and extra lives
- More features coming soon (crypto stock exchange, roulette, etc.)

## Features

- Beautiful card visualization
- Item system with active effects
- Persistent game state (saved to localStorage)
- Progressive difficulty
- Modern, casino-themed UI

## Deployment

This project is ready for Netlify deployment. Simply:

1. Push to a Git repository
2. Connect to Netlify
3. Deploy!

The `netlify.toml` file is already configured for static site deployment.

## Local Development

Just open `index.html` in a web browser or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server
```

Then visit `http://localhost:8000`
