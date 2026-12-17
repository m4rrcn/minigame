const input = document.getElementById('guessInput');
    const checkBtn = document.getElementById('checkBtn');
    const restartBtn = document.getElementById('restartBtn');
    const hintEl = document.getElementById('hint');
    const attemptsEl = document.getElementById('attempts');

    let secretNumber;
    let attempts;

    function startGame() {
      secretNumber = Math.floor(Math.random() * 100) + 1;
      attempts = 0;
      hintEl.textContent = '';
      attemptsEl.textContent = 'Attepts: 0';
      input.value = '';
      input.disabled = false;
      checkBtn.disabled = false;
      input.focus();
    }

    function checkGuess() {
      const guess = Number(input.value);

      if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        hintEl.textContent = 'Enter an integer from 1 to 100.';
        return;
      }

      attempts += 1;
      attemptsEl.textContent = `Attempts: ${attempts}`;

      if (guess === secretNumber) {
        hintEl.textContent = `Right! Thats the currectly number ${secretNumber}.`;
        input.disabled = true;
        checkBtn.disabled = true;
      } else if (guess < secretNumber) {
        hintEl.textContent = 'More';
      } else {
        hintEl.textContent = 'Less';
      }

      input.select();
    }

    checkBtn.addEventListener('click', checkGuess);
    restartBtn.addEventListener('click', startGame);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !checkBtn.disabled) checkGuess();
    });

    startGame();