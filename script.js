const moves = document.getElementById("moves-count");
const timeValue = document.getElementById("time");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const gameContainer = document.querySelector(".game-container");
const result = document.getElementById("result");
const controls = document.querySelector(".controls-container");
let cards;
let interval;
let firstCard = false;
let secondCard = false;
let firstCardValue = null;

        // Items array
        const items = [
            { name: "domba", image: "domba.png" },
            { name: "embe", image: "embe.png" },
            { name: "sapi", image: "sapi.png" },
            { name: "ayam", image: "ayam.png" },
            { name: "bebek", image: "bebek.png" },
            { name: "kuda", image: "kuda.png" },
            { name: "kambing", image: "kambing.png" },
            { name: "puyuh", image: "puyuh.png" },
            { name: "banteng", image: "banteng.png" },
            { name: "merak", image: "merak.png" },
            { name: "kucing", image: "kucing.png" },
            { name: "anjing", image: "anjing.png" },
     ];

    //Initial Time
    let seconds = 0,
        minutes = 0;
    
    //Initial moves and win count
    let movesCount = 0,
        winCount = 0;

    // For Timer
    const timeGenerator = () => {
        seconds += 1;
        // minutes logic
        if (seconds >= 60) {
            minutes += 1;
            seconds = 0;
        }
        // format time before displaying
        let secondsValue = seconds < 10 ? `0${seconds}` : seconds;
        let minutesValue = minutes < 10 ? `0${minutes}` : minutes;
        timeValue.innerHTML = `<span>Time:</span>${minutesValue}:${secondsValue}`;
    };

    // for calculating moves
    const movesCounter = () => {
        movesCount += 1;
        moves.innerHTML = `<span>Moves:</span>${movesCount}`;
    };

// pick random objects from the items array
    const generateRandom = (size = 4) => {
        // temporary array
        let tempArray = [...items];
        // initializes cardValues array
        let cardValues = [];
        // size should be double (4x4 matrix)/2 since pairs of objects would exist
        size = (size * size) / 2;
        // if there are not enough unique items to fill required pairs,
        // repeat the items array until we have enough options. This will create
        // multiple pairs using the same image if necessary.
        while (tempArray.length < size) {
            tempArray = tempArray.concat(items);
        }
        // Random object selection
        for (let i = 0; i < size; i++) {
            const randomIndex = Math.floor(Math.random() * tempArray.length);
            cardValues.push(tempArray[randomIndex]);
            // once elected remove the object from temp array
            tempArray.splice(randomIndex, 1);
        }
        return cardValues;
    };

const matrixGenerator = (cardValues, size = 4) => {
    gameContainer.innerHTML = "";
    cardValues = [...cardValues, ...cardValues];
    // simple shuffle
    cardValues.sort(() => Math.random() - 0.5);
        for (let i = 0; i < size * size; i++) {
            gameContainer.innerHTML += `
            <div class="card-container" data-card-value="${cardValues[i].name}">
                <div class="card-before">?</div>
                <div class="card-after">
                <img src="${cardValues[i].image}" class="image" /> </div>
            </div>
        `;
        }
    // grid
    gameContainer.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
        // cards
        cards = document.querySelectorAll(".card-container");
    cards.forEach((card) => {
        card.addEventListener("click", () => {
            if (!card.classList.contains("matched") && !card.classList.contains("flipped")) {
                card.classList.add("flipped");

                if (!firstCard) {
                    firstCard = card;
                    firstCardValue = card.getAttribute("data-card-value");
                } else {
                    movesCounter();
                    secondCard = card;
                    let secondCardValue = card.getAttribute("data-card-value");
                    if (firstCardValue == secondCardValue) {
                        firstCard.classList.add("matched");
                        secondCard.classList.add("matched");
                        firstCard = false;
                        secondCard = false;
                        winCount += 1;

                        if (winCount == Math.floor(cardValues.length / 2)) {
                            result.innerHTML = `<h2>You Won</h2>\r\n                                <h4>Moves: ${movesCount}</h4>`;
                            stopGame();
                        }
                    } else {
                        let [tempFirst, tempSecond] = [firstCard, secondCard];
                        firstCard = false;
                        secondCard = false;
                        setTimeout(() => {
                            tempFirst.classList.remove("flipped");
                            tempSecond.classList.remove("flipped");
                        }, 900);
                    }
                }
            }
        });
    });
    };

    // start game
startButton.addEventListener("click", () => {
    movesCount = 0;
    seconds = 0;
    minutes = 0;
    controls.classList.add("hide");
    stopButton.classList.remove("hide");
    startButton.classList.add("hide");

    interval = setInterval(timeGenerator, 1000);

    moves.innerHTML = `<span>Moves:</span> ${movesCount}`;
    initializer();
});

// stop button handler
stopButton.addEventListener("click", () => {
    stopGame();
});

// initialize the game board and state
function initializer(size = 8) {
    result.innerHTML = "";
    winCount = 0;
    let cardValues = generateRandom(size);
    matrixGenerator(cardValues, size);
}

function stopGame() {
    // stop timer
    clearInterval(interval);

    // reset state variables
    seconds = 0;
    minutes = 0;
    movesCount = 0;
    winCount = 0;
    firstCard = false;
    secondCard = false;
    firstCardValue = null;

    // clear UI
    gameContainer.innerHTML = "";
    moves.innerHTML = "";
    timeValue.innerHTML = "";
    result.innerHTML = "";

    // show controls and reset buttons visibility
    controls.classList.remove("hide");
    stopButton.classList.add("hide");
    startButton.classList.remove("hide");
}