# Simple Game of Life Implementation in JavaScript

This has been implemented for this [Website](https://horizontinnen.de), to provide some motion (also just out of fun :)). It implements [Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life), on a rectangular world, with folded edges. The implementation is fully agnostic of rendering, just implementing the game's rules.

## Usage

Import the GameOfLife class as a module and instantiate it with the dimensions of your world, see the constructor for other available options:

```js
import { GameOfLife } from "./GameOfLife.js";

// Create a 400x400 world with random alive cells with probability of 0.1
const gol = new GameOfLife(400, 400, {
    setup: {
        dots: 0.1
    }
});

function frame() {
    // Progress every 100 milliseconds
    setTimeout(() => frame, 100);

    gos.evolute();

    // Put your rendering code here.
}

// Start animation
frame();
```

In your rendering code, you can use the isAlive() method to check if a coordinate is alive (coordinates can be wrapped, so you don't need to check them).

## Adding objects

You can add object patterns from JS definitions using the setPattern() method. There is one example pattern included, the [Gosper glider gun](https://playgameoflife.com/lexicon/Gosper_glider_gun):

```js
import { GOSPER_GLIDER_GUN } from "./GameOfLife.js";

// Adds a gun at x=10, y=20
gol.setPattern(10, 20, GOSPER_GLIDER_GUN);
```

The patterns have to be defined by two dimensional arrays, like:

```js
const GOSPER_GLIDER_GUN = [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
    [0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
    [1,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [1,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,1,1,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
]
```