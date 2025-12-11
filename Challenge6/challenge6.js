let voting = ['A', 'B', 'C', 'C'];

function votingWinner(voting) {
    let countA = 0;
    let countB = 0;
    let countC = 0;

    for (let i = 0; i < voting.length; i++) {
        if (voting[i] === "A") {
            countA++;
        } else if (voting[i] === "B") {
            countB++;
        } else if (voting[i] === "C") {
            countC++;
        }
    }

    if (countA > countB && countA > countC) {
        return "A" + " winner";
    } else if (countB > countA && countB > countC) {
        return "B" + " winner";
    } else {
        return "C" + " winner";
    }
}

console.log(votingWinner(voting)); 
