import AbstractRiddle from '../../src/JS/AbstractRiddle';

class Y2026_Day01_1 extends AbstractRiddle {

    riddle: string = "What do you get if you multiply together the three IDs which appear least often?";

    run(input: string[]): number {
        const ns: number[] = [];

        // count occurrences
        for (const line of input) {
            const n = parseInt(line.trim());
            ns[n] = (ns[n] || 0) + 1;
        }

        type Occurrence = [string, number];
        let tops: Occurrence[] = [
            ["-1", Number.POSITIVE_INFINITY],
            ["-1", Number.POSITIVE_INFINITY],
            ["-1", Number.POSITIVE_INFINITY],
        ];

        for (const n in ns) {
            const v = ns[n];
            if (ns[n] > tops[2][1]) continue; // not even in the top three

            // find place in the top three
            if (v < tops[0][1]) {
                // first place
                tops[2] = tops[1];
                tops[1] = tops[0];
                tops[0] = [n, v];
            }
            else if (v < tops[1][1]) {
                // second place
                tops[2] = tops[1];
                tops[1] = [n, v];
            }
            else {
                // third place
                tops[2] = [n, v];
            }
        }

        return parseInt(tops[0][0]) * parseInt(tops[1][0]) * parseInt(tops[2][0]);
    }
}

// noinspection JSUnusedGlobalSymbols
export default (new Y2026_Day01_1());