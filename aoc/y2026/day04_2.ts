import AbstractRiddle from '../../src/JS/AbstractRiddle';

class Y2026_Day04_2 extends AbstractRiddle {

    riddle: string = "What is the total number of required instructions?";


    run(input: string[]): number {
        const fullInput = input.map(i => i.trim()).join('');

        return this.findShortestPattern(fullInput);
    }

    findShortestPattern(barcode: string): number {
        for (let pl = 1; pl <= barcode.length; pl++) {
            const allowedChars: string[] = Array(pl).fill("?", 0, pl);
            let succeeded = true;

            for (let c = 0; c < barcode.length; c++) {
                const char = barcode[c];
                if (char === '?') continue;

                const allowedChar = allowedChars[c % pl];
                if (allowedChar === '?') {
                    allowedChars[c % pl] = char;
                }
                else if (allowedChar !== char) {
                    succeeded = false;
                    break;
                }
            }

            if (succeeded) {
                return pl;
            }
        }

        console.error("No solution found: " + barcode);
        return Number.NEGATIVE_INFINITY;
    }
}



// noinspection JSUnusedGlobalSymbols
export default (new Y2026_Day04_2());
