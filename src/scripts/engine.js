const state = {
    view: {

        squares: document.querySelectorAll('.square'),
        enemy: document.querySelector('.enemy'),
        timeLeft: document.querySelector('#time_left'),
        score: document.querySelector('#score')
    },

    value: {

        timerId: null,
        countDownTimeId: setInterval(countDown, 1000),
        gameVelocity: 1000,
        hitPosition: 0,
        result: 0,
        currentTime: 60
    }
}

function countDown(){
    state.value.currentTime --;
    state.view.timeLeft.textContent = state.value.currentTime

    if (state.value.currentTime <= 0){
        clearInterval(state.value.countDownTimeId)
        clearInterval(state.value.timerId)
        alert(`Game Over! O seu resultado foi: ${state.value.result}`)
    }
}

function playSound(){
    let audio = new Audio('./src/audios/collect-ring-15982.mp3')
    audio.volume = 0.2
    audio.play()
}

function randomSquare() {

    state.view.squares.forEach((square) => {
        square.classList.remove('enemy');
    });

    let randomNUmber = Math.floor(Math.random() * 9);
    let randomSquare = state.view.squares[randomNUmber];
    randomSquare.classList.add('enemy');

    state.value.hitPosition = randomSquare.id;
}

function moveEnemy() {
    state.value.timerId = setInterval(randomSquare, state.value.gameVelocity);
}

function addListenerHitBox() {
    state.view.squares.forEach((square) => {

        square.addEventListener("mousedown", () => {
            
            if (square.id === state.value.hitPosition){
                state.value.result ++
                state.view.score.textContent = state.value.result;
                state.value.hitPosition = null;
                playSound()
            }

        });
    });
}

function main() {

    moveEnemy();
    addListenerHitBox();
}

main();