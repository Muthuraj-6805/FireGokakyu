// =====================================
// Start Fire Mode
// =====================================

function startFireMode() {

    fireMode = true;

    fireStarted = false;

    fireStartTime = 0;

    signImage.src = "images/fire.png";
    signName.innerText = "Great Fireball";

    statusText.innerText =
`🔥 Fire Style: Great Fireball Jutsu

Open your mouth to breathe fire!`;

}


// =====================================
// Reset Sequence
// =====================================

function resetSequence() {

    currentStep = 0;

    fireMode = false;

    fireStarted = false;

    fireStartTime = 0;

    snakeLocked = false;
    snakeReleased = true;

    ramLocked = false;
    ramStage = 0;

    monkeyLocked = false;
    monkeyStage = 0;

    boarLocked = false;
    boarStage = 0;

    horseLocked = false;
    horseStage = 0;

    tigerLocked = false;
    tigerStage = 0;

    tigerStartTime = 0;
    tigerTimerStarted = false;

    signImage.src = "images/snake.png";
    signName.innerText = "Snake Sign";

    statusText.innerText =
`🐍 Snake Sign

Show your hands`;

}


// =====================================
// Update Sequence
// =====================================

function updateSequence() {

    if (fireMode || waitingForRestart)
        return;


    switch (currentStep) {

        // ==============================
        // Snake
        // ==============================

        case 0:

            if (detectSnake()) {

                currentStep++;

                signImage.src = "images/ram.png";
                signName.innerText = "Ram Sign";

                statusText.innerText =
`✅ Snake Sign Complete

➡ Next: Ram Sign`;

            }

            break;


        // ==============================
        // Ram
        // ==============================

        case 1:

            if (detectRam()) {

                currentStep++;

                signImage.src = "images/monkey.png";
                signName.innerText = "Monkey Sign";

                statusText.innerText =
`✅ Ram Sign Complete

➡ Next: Monkey Sign`;

            }

            break;


        // ==============================
        // Monkey
        // ==============================

        case 2:

            if (detectMonkey()) {

                currentStep++;

                signImage.src = "images/boar.png";
                signName.innerText = "Boar Sign";

                statusText.innerText =
`✅ Monkey Sign Complete

➡ Next: Boar Sign`;

            }

            break;


        // ==============================
        // Boar
        // ==============================

        case 3:

            if (detectBoar()) {

                currentStep++;

                signImage.src = "images/horse.png";
                signName.innerText = "Horse Sign";

                statusText.innerText =
`✅ Boar Sign Complete

➡ Next: Horse Sign`;

            }

            break;


        // ==============================
        // Horse
        // ==============================

        case 4:

            if (detectHorse()) {

                currentStep++;

                signImage.src = "images/tiger.png";
                signName.innerText = "Tiger Sign";

                statusText.innerText =
`✅ Horse Sign Complete

➡ Next: Tiger Sign`;

            }

            break;


        // ==============================
        // Tiger
        // ==============================

        case 5:

            if (detectTiger()) {

                currentStep++;

                startFireMode();

            }

            break;

    }

}


// =====================================
// Fire Timer
// =====================================

function updateFireTimer() {

    if (!fireMode || !fireStarted)
        return;


    let elapsed =
        Date.now() - fireStartTime;


    if (elapsed >= 10000) {

        fireMode = false;

        waitingForRestart = true;

        statusText.innerText =
`🔥 Jutsu Complete`;

        restartButton.style.display = "block";

    }

}
