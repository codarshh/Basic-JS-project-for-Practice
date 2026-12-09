const clicking = document.getElementsByClassName("box");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset");

let count = 0;
let gameover = false;

const win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

for (let i = 0; i < clicking.length; i++) {
    clicking[i].onclick = function () {
        if (gameover) {
            return;
        }

        if (clicking[i].innerText !== "") {
            alert("Box is already filled!");
            return;
        }

        count++;

        if (count % 2 === 0) {
            clicking[i].innerText = "X";
        } else {
            clicking[i].innerText = "O";
        }

        clicking[i].disabled = true;

        // Check all winning combinations.
        for (let j = 0; j < win.length; j++) {
            const a = win[j][0];
            const b = win[j][1];
            const c = win[j][2];

            if (
                clicking[a].innerText !== "" &&
                clicking[a].innerText === clicking[b].innerText &&
                clicking[b].innerText === clicking[c].innerText
            ) {
                const winner = clicking[a].innerText;
                gameover = true;
                statusText.innerText = winner + " Wins!";

                // Let the browser paint the last move before showing the alert.
                setTimeout(function () {
                    alert(winner + " Wins!");
                }, 100);

                return;
            }
        }

        if (count === 9) {
            gameover = true;
            statusText.innerText = "Game Draw!";

            setTimeout(function () {
                alert("Game Draw!");
            }, 100);

            return;
        }

        statusText.innerText = count % 2 === 0 ? "O's turn" : "X's turn";
    };
}

resetButton.onclick = function () {
    count = 0;
    gameover = false;
    statusText.innerText = "O's turn";

    for (let i = 0; i < clicking.length; i++) {
        clicking[i].innerText = "";
        clicking[i].disabled = false;
    }
};
