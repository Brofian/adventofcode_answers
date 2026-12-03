import AbstractRiddle from '../../src/JS/AbstractRiddle';

class Y2026_Day03_2 extends AbstractRiddle {

    riddle: string = "how many squares does the map contain?";


    run(input: string[]): number {
        const inputWidth = input[0].length;
        const inputHeight = input[0].length;

        let fullSquares = 0;

        for (let y = 0; y < inputHeight; y++) {
            for (let x = 0; x < inputWidth; x++) {
                if (input[y][x] !== '#') continue;
                // we detected an upper (maybe left) corner

                const maxXDiff = Math.min(inputWidth - x);
                for (let xDiff = 1; xDiff < maxXDiff; xDiff++) {
                    const xd = x + xDiff;

                    const maxYDiff = Math.min(inputHeight - y - xDiff, xd);
                    for (let yDiff = 0; yDiff < maxYDiff; yDiff++) {
                        const yd = y + yDiff;

                        // we detected a right (maybe upper) corner
                        if (input[yd][xd] !== '#') continue;
                        // find the remaining two corners
                        if (input[y + yDiff + xDiff][x + xDiff - yDiff] !== '#') continue;
                        if (input[y + xDiff][x - yDiff] !== '#') continue;

                        fullSquares++;
                    }
                }
            }
        }

        return fullSquares;
    }
}

// noinspection JSUnusedGlobalSymbols
export default (new Y2026_Day03_2());
