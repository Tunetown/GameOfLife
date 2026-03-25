/**
 * Implements Conway's Game of Life, agnostic of any rendering.
 */
export class GameOfLife {

    // World dimensions
    width;
    height;

    // See constructor
    #options;

    // We use two 2d state arrays which will be swapped on each evolution step.
    #state = [];
    #nextState = [];

    // For oscillation detection, we need a small history of checksums
    #checksums = [];
    #checkSumLength = 3;   // We only detect two state oscillations, so we need the last three states   
    #checksumPosition = 0;
    
    /**
     * options:
     * {
     *      setup: {
     *          dots: 0.3,      [0..1] add random alive cells with this probability (default: false)
     *      }
     * }
     */
    constructor(width, height, options = {}) {
        this.width = parseInt(width);
        this.height = parseInt(height);
        this.#options = options;
        
        this.#setup();
    }

    /**
     * Proceed to the next evolution step.
     */
    evolute() {
        const that = this;

        /**
         * Determines if the cell should be alive in the next step
         */
        function aliveInNextIteration(x, y) {
            const numAliveNeighbors = that.#countSurrounding(x, y);
            return (that.#state[x][y] && (numAliveNeighbors == 2 || numAliveNeighbors == 3)) ||
                   (!that.#state[x][y] && numAliveNeighbors == 3);
        }

        // Calculate the new state for all cells
        let checksum = 0;
        for (let x=0; x<this.width; ++x) {
            for (let y=0; y<this.height; ++y) {
                const oldValue = this.#nextState[x][y];
                const newValue = aliveInNextIteration(x, y);

                if (oldValue != newValue) {
                    this.#nextState[x][y] = newValue;
                    
                    checksum = (checksum + (x + y * this.width));
                }
            }
        }

        // Swap state arrays
        const tmp = this.#state;
        this.#state = this.#nextState;
        this.#nextState = tmp;

        // Remember checksum in a rotating array
        this.#checksums[this.#checksumPosition++] = checksum;
        if (this.#checksumPosition >= this.#checkSumLength) {
            this.#checksumPosition = 0;
        }
    }
    
    /**
     * Returns if the game is oscillating between two states or is stalled.
     */
    isOscillatingOrStalled() {
        let pos = this.#checksumPosition;
        const sumsOrdered = [];

        while(true) {
            sumsOrdered.push(this.#checksums[pos++]);
            if (pos >= this.#checkSumLength) {
                pos = 0;
            }
            if (sumsOrdered.length == this.#checksums.length) {
                break;
            }
        }

        return sumsOrdered[0] == sumsOrdered[2];
    }

    /**
     * Returns if a cell is currently alive. x and y are wrapped.
     */
    isAlive(x, y) {
        x = this.#clip(x, this.width);
        y = this.#clip(y, this.height);

        return this.#state[x][y];
    }

    /**
     * Sets a cell's state. x and y are wrapped.
     */
    setCell(x, y, alive = true) {
        x = this.#clip(x, this.width);
        y = this.#clip(y, this.height);
        
        this.#state[x][y] = !!alive;
    }

    /**
     * Blits a pattern on the world's state, replacing what has been there before,
     * at the given coordinates (top left corner of the pattern).
     */
    setPattern(pattern, x, y) {
        const ph = pattern.length;
        let pw = null;

        for (let py = 0; py < ph; ++py) {
            const wy = Math.round(y) + py;            

            if (!pw) {
                pw = pattern[py].length;
            } else if (pattern[py].length != pw) {
                console.error(pattern);
                throw new Error("Pattern is not rectangular, see console");
            }
            
            for (let px = 0; px < pw; ++px) {
                const wx = Math.round(x) + px;

                this.setCell(wx, wy, pattern[py][px]);
            }
        }
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////////

    /**
     * Sets up the world.
     */
    #setup() {
        // Set up state arrays. We need two of them: The current state as well as a new state buffer.
        // While doing this, we set random cells alive according to the probability set in the options.
        const randomFill = this.#options?.setup?.dots || false;

        for (let x=0; x<this.width; ++x) {
            const line = [];
            const line2 = [];
            
            for (let y=0; y<this.height; ++y) {
                const alive = randomFill ? (Math.random() < randomFill) : false;

                line.push(alive);
                line2.push(alive);
            }

            this.#state.push(line);
            this.#nextState.push(line2);
        }
    }

    /**
     * Returns the number of alive cells surrounding the passed coordinates
     */
    #countSurrounding(x, y) {
        const that = this;

        /**
         * Returns the weight of the neighbor cell (1 or 0).
         */
        function weight(x, y) {
            return that.isAlive(x, y) ? 1 : 0;
        }

        return (
            weight(x-1, y-1) +
            weight(x,   y-1) +
            weight(x+1, y-1) +
            
            weight(x-1, y) +
            weight(x+1, y) +
            
            weight(x-1, y+1) +
            weight(x,   y+1) +
            weight(x+1, y+1)
        );
    }

    /**
     * Clips a coordinate to range [0..max] with wrapped edges.
     */
    #clip(coord, max) {
        let ret = Math.round(coord);

        while (ret < 0) { ret += max; }
        while (ret >= max) { ret -= max; }

        return ret;
    }
}

/**
 * Objects to be used with setPattern()
 */

export const GOSPER_GLIDER_GUN = [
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
