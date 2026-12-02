import AbstractRiddle from '../../src/JS/AbstractRiddle';

class Y2026_Day02_1 extends AbstractRiddle {

    riddle: string = "Starting at a red waypoint, what distance would the program cause the robot to travel";


    run(input: string[]): number {
        const letterOrder = ['r','o','y','g','b','v'];

        function* translateLettersToNumbers(letters: string): Generator<number, void, unknown> {
            for (let i = 0; i < letters.length; i++) yield letterOrder.indexOf(letters[i]);
        }

        let current = 0;
        let spacesMoved = 0;

        for (const next of translateLettersToNumbers(input[0])) {
            if (current < next) { // simply move forward
                spacesMoved += (next - current);
                current = next;
            }
            else { // we already passed the target and need to start a new round
                spacesMoved += 6 - (current - next);
                current = next;
            }
        }

        return spacesMoved;
    }
}

// noinspection JSUnusedGlobalSymbols
export default (new Y2026_Day02_1());