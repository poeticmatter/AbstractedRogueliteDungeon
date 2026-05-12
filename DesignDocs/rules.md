# Unnamed Roguelite — Core Rules

## Components

- 1d6
- 10 Conviction (token pool)
- Main deck
- Item pools (by level)
- Potion pools (by level)

---

## Setup

Build the starting deck: **10 cards** with a **Level 1 Boss at the bottom**.  
Set out item and potion pools by level.  
Start with **1d6** and **10 Conviction**.  
The deck is **never shuffled**.

---

## The Deck

The deck is an ordered structure. Cards are added to specific positions:

- **Top** — resolved immediately or very soon
- **Random location** — unknown timing
- **Bottom** — resolved last, after everything above it

Cards added to the bottom accumulate below the current Boss, deepening the dungeon.

### Escalation

Escalation is handled by card effects. Cards define what gets added to the deck, at what position, and under what conditions.

---

## Turn Structure

1. **Flip** the top card of the main deck.
2. *(Optional)* **Spend Conviction** — each 1 spent adds +1 to your roll.
3. **Roll** your die.
4. *(Optional)* **Spend Conviction** — each 1 spent rerolls your die. *(Less effective than pre-roll spending.)*
5. **Resolve** the card based on your result.

If you have more than one die, the item that granted it will tell you how to use them.

---

## Conviction

Conviction is your only resource. It is spent to boost rolls and fuels card effects.

- **If Conviction reaches 0, you lose.**

---

## Cards

Cards define their own bands and effects. Bands vary by card — not all cards use the same ranges.

Cards are **Exiled after resolution by default**. Exile is only noted explicitly when some results Exile and others do not.

Each result in a band will show icons indicating what happens. Icons may appear in multiples.

Some cards have **unknown bands**. Some cards have **unknown results**.

### Card Types

| Type | Description |
|------|-------------|
| Enemy | Must be overcome or it persists |
| Boss | Win condition — defeat 3 to win |
| Chest | Grants items or potions |
| Event | Situational effects |
| *(more)* | Defined by card text |

---

## Items

Items are gained from item pools, drawn by level.  
Items are either **passive** (always active) or **activated** (used on demand).  
Items can become **exhausted** or **broken** as defined by their card text.

---

## Potions

Potions are gained from potion pools, drawn by level and valence:

- **Gain a potion** — draw from any potion pool of the specified level.
- **Gain a positive potion** — draw only from potions with a positive effect.

Potions are **unidentified** until used.  
Each run, potion icons are **shuffled** — the same icon may mean something different each run.  
Once a potion is used, its icon is **identified** for the rest of that run.  
Potions are used **on demand**.

---

## Winning and Losing

**Win:** Defeat 3 Bosses.  
**Lose:** Conviction reaches 0.

---

## Design Notes *(remove before publish)*

- Text on cards is the rule. If a card contradicts this document, the card wins.
- Item and potion effects operate on three axes: Conviction economy, dice manipulation, deck manipulation.
- Boss pacing is handled by the deck — certain cards shuffle Bosses or other card types in.
