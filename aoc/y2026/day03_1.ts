import AbstractRiddle from '../../src/JS/AbstractRiddle';

class Y2026_Day03_1 extends AbstractRiddle {

    riddle: string = "How many squares does the map contain?";


    run(input: string[]): number {
        const inputWidth = input[0].length;
        const inputHeight = input[0].length;

        let fullSquares = 0;

        for (let y = 0; y < inputHeight; y++) {
            for (let x = 0; x < inputWidth; x++) {
                if (input[y][x] !== '#') continue;

                // find other # in the same row to the right
                const maxD = Math.min(inputWidth - x, inputHeight - y);
                for (let d = 1; d < maxD; d++) {
                    const xd = x + d;
                    if (input[y][xd] !== '#') continue;
                    const yd = y + d;
                    if (input[yd][x] !== '#') continue;
                    if (input[yd][xd] !== '#') continue;

                    fullSquares++;
                }
            }
        }

        return fullSquares;
    }
}

// noinspection JSUnusedGlobalSymbols
export default (new Y2026_Day03_1());
