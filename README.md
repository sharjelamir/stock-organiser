# Stock Organiser

An AI-assisted stock organiser for resellers. Log what you buy, track what sells, and get suggestions on what to relist or reprice.

> 🚧 **Status:** early development. The tracker is being built first, and the AI agent comes next.

## Why

When you resell items, it's easy to lose track of what you paid, how long something has been listed, and whether it's actually making money. Stock Organiser keeps all of that in one place, then uses AI to point out what needs attention.

## Features

### Tracker (in progress)

- Log each item with what you paid, when you bought it, and where it's listed
- Mark items as sold and record the sale price
- See your profit on each item and across all your stock

### AI agent (planned)

- Flag stock that hasn't sold after a set time
- Suggest which items to relist
- Recommend price changes based on how long items have been listed

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Vitest](https://vitest.dev) and React Testing Library for tests

## Getting started

Requires Node.js 20 or later.

```bash
git clone https://github.com/sharjelamir/stock-organiser.git
cd stock-organiser
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Roadmap

- [x] Project setup
- [ ] Home page and items page
- [ ] Tests and formatting (Vitest, Prettier)
- [ ] Add, edit and mark items as sold
- [ ] Profit summary
- [ ] AI agent: unsold stock alerts, relist and pricing suggestions
- [ ] Live demo
