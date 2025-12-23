window.addEventListener("DOMContentLoaded", () => {

    console.log('hola');
    
    //Inicio 2
    let turno = 'x';
    let gameOver = false;
    let ganadorAnterior = null;
    let modal = document.querySelector('#Modal');
    let select = document.querySelector('#select');
    let cajas = document.querySelectorAll('.caja');
    let board = Array(9).fill("");
    let whoWins = document.getElementById('whoWins');
    let chooseX = document.getElementById('selectX')
    let chooseO = document.getElementById('selectO')
    // variable de combinacion
    const combinacionesGanadoras = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]

    function verificarGanador() {
        for (let combinacion of combinacionesGanadoras) {
            const [a, b, c] = combinacion;
            let ganador = board[a]
            let win = `El ganador es: ${board[a]}`;

            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                ganadorAnterior = ganador
                modal.style.opacity = '0';
                setTimeout(() => {
                    whoWins.innerHTML = win
                    modal.showModal();
                    modal.style.opacity = '';
                }, 10);
                gameOver = true
                return board[a]
            }
        }

        if (board.every(casilla => casilla !== "")) {
            ganadorAnterior = null
            setTimeout(() => {
                whoWins.innerHTML = 'Empate'
                modal.showModal();
                modal.style.opacity = '';
            }, 10);
            return 'empate'
        }

        return null
    }

    select.showModal();

    chooseX.addEventListener('click', ()=> {
        turno = 'o'
        select.close();
    }) 

    chooseO.addEventListener('click', ()=> {
        turno = 'x'
        select.close();
    }) 

    cajas.forEach(caja => {

        function reiniciar() {
            caja.classList.remove('turnoO', 'turnoX')
            board = Array(9).fill("");
            turno = ganadorAnterior || 'x';
            gameOver = false
            select.showModal();
        }

        caja.addEventListener("click", () => {
            if (gameOver) return

            const tieneTurnoO = caja.classList.contains('turnoO')
            const tieneTurnoX = caja.classList.contains('turnoX')

            if (tieneTurnoO || tieneTurnoX) {
                return
            }

            if (turno === 'x') {
                caja.classList.add('turnoO')
                turno = 'o'
            } else if (turno === 'o') {
                caja.classList.add('turnoX')
                turno = 'x'
            }

            const index = caja.dataset.index
            const posistion = index - 1
            board[posistion] = turno

            verificarGanador();
        });

        borrar.addEventListener('click', () => {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.close();
                modal.style.opacity = '';
            }, 500);
            reiniciar();
        })
    });


});