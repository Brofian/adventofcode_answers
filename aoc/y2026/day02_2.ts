import AbstractRiddle from '../../src/JS/AbstractRiddle';

class Y2026_Day02_2 extends AbstractRiddle {

    riddle: string = "what distance would the rearranged program cause the robot to travel?";


    run(input: string[]): number {
        const letterOrderObj: {[key: string]: number} = {
            'r': 0,'o': 1,'y': 2,'g': 3,'b': 4,'v': 5
        };

        // count the occurrences of each letter
        const inputLine = input[0];
        const buckets = [0,0,0,0,0,0];
        for (let i = 0; i < inputLine.length; i++)
            buckets[letterOrderObj[inputLine[i]]]++;

        // combine buckets movements into full circles
        let spacesMoved = 0;
        let last = 0;
        for (let i of [0,5,4,3,2,1]) {
            if (last !== i) { // go from the last to the first new one if we don't do a full circle
                spacesMoved += 6 - (last - i);
            }

            const circles = buckets[i] - 1;
            spacesMoved += circles * 6;
            last = i;
        }

        return spacesMoved;
    }
}

// noinspection JSUnusedGlobalSymbols
export default (new Y2026_Day02_2());