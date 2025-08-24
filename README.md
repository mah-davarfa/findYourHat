Find Your Hat — Terminal Game (Node.js)

A simple terminal puzzle game: move your player (*) across a grid to find the hat (^) while avoiding holes (O). The board is generated randomly each run, with a random starting position.

Demo (what it looks like)
///////////////////////////////////////////////////////////
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
░░░░░░░░░░░░░░░░░░░░O░░░░░░░░░░░░░░░░
░░░░O░░░░░░░░░░░░░░░░░░░░O░░░░░░░░░░░
░░░░░░░░░*░░░░░░░░░░░░░░░░░░░░^░░░░░░
...
* = You (player)

^ = Hat (goal)

O = Hole (avoid)

░ = Safe path

Controls

w = up

a = left

s = down

d = right

q = quit

You lose if you go out of bounds or step into a hole. You win if you reach the hat.

Requirements

Node.js (v16+ recommended)

npm (or pnpm/yarn)

Terminal that supports clearing the screen

Setup

Install dependencies:
npm install prompt-sync

Save your game file (e.g., game.js) with the code you shared.

ESM vs CommonJS

If your file uses import promptSync from 'prompt-sync', add "type": "module" to your package.json.

If your environment (e.g., Codecademy’s older Node) expects CommonJS, switch the first line to
const prompt = require('prompt-sync')({ sigint: true });

Run
node findYourHat.js

The game prints the grid and prompts:
q to Quit or Which way? (w/a/s/d):

Game Parameters (tweak difficulty)

At the bottom of the file:
const rows = 20;  // grid height (number of rows)
const cols = 30;  // grid width  (number of columns)
const holes = 35; // number of holes to place

A larger rows/cols makes the map bigger.

A higher holes value makes the game harder.

The starting position is random each run:
const start = { 
  x: Math.floor(Math.random() * cols),
  y: Math.floor(Math.random() * rows)
};

How It Works (quick tour)

Field.generate(rows, cols, holes, start)
Static method that builds a 2D grid:

Fills with fieldCharacter (░)

Places the hat at a random cell not equal to start

Adds holes at random cells (never on start or hat)

new Field(field, start)
Stores the grid, tracks the player position, and marks the start with *.

print()
Clears the terminal and prints the current grid.

move(direction)
Updates player position based on w/a/s/d, checks for:

Out of bounds → lose

Hole → lose

Hat → win

Otherwise marks new position with * and continues.

License

MIT (or your preferred license)