    // =====================================
    // Snake Lock Variables
    // =====================================

   

    // =====================================
    // Snake Seal
    // =====================================

    function detectSnake() {

        // =====================================
        // Waiting for release
        // =====================================

        if (snakeLocked) {

            statusText.innerText =
    `✅ Snake Sign Complete

    Release hands`;

            if (!handsDetected) {

                snakeLocked = false;

            }

            return false;
        }


        // =====================================
        // No hands
        // =====================================

        if (!handsDetected) {

            statusText.innerText =
    `🐍 Snake Sign

    Show your hands`;

            return false;
        }


        function dist(a, b) {

            return Math.sqrt(
                (a.x - b.x) * (a.x - b.x)
                +
                (a.y - b.y) * (a.y - b.y)
            );

        }


        // =====================================
        // Finger folded test
        // =====================================

        function fingersFolded(hand) {

            let indexFolded =
                hand[8].y > hand[6].y;

            let middleFolded =
                hand[12].y > hand[10].y;

            let ringFolded =
                hand[16].y > hand[14].y;

            let pinkyFolded =
                hand[20].y > hand[18].y;


            let foldedCount = 0;

            if (indexFolded) foldedCount++;
            if (middleFolded) foldedCount++;
            if (ringFolded) foldedCount++;
            if (pinkyFolded) foldedCount++;

            return foldedCount >= 3;

        }


        // =====================================
        // CASE 1 : Both hands visible
        // =====================================

        if (leftHandLandmarks && rightHandLandmarks) {

            let leftWrist = leftHandLandmarks[0];
            let rightWrist = rightHandLandmarks[0];

            let leftPalm = leftHandLandmarks[9];
            let rightPalm = rightHandLandmarks[9];


            let wristDistance = dist(
                leftWrist,
                rightWrist
            );

            let palmDistance = dist(
                leftPalm,
                rightPalm
            );


            // Wrists together
            if (wristDistance > 0.20) {

                statusText.innerText =
    `🐍 Snake Sign

    Bring wrists together`;

                return false;
            }


            // Palms together
            if (palmDistance > 0.15) {

                statusText.innerText =
    `🐍 Snake Sign

    Bring palms together`;

                return false;
            }


            // Fingers folded
            let leftFolded =
                fingersFolded(leftHandLandmarks);

            let rightFolded =
                fingersFolded(rightHandLandmarks);


            if (!leftFolded || !rightFolded) {

                statusText.innerText =
    `🐍 Snake Sign

    Fold fingers inward`;

                return false;
            }


            // Snake complete
            statusText.innerText =
    `✅ Snake Sign Complete

    Release hands`;

            snakeLocked = true;

            console.log("Snake!");

            return true;
        }



        // =====================================
        // CASE 2 : MediaPipe merged hands
        // =====================================

        let hand =
            leftHandLandmarks ||
            rightHandLandmarks;

        if (!hand)
            return false;


        let folded =
            fingersFolded(hand);

        if (!folded) {

            statusText.innerText =
    `🐍 Snake Sign

    Fold fingers inward`;

            return false;
        }


        let handWidth = dist(
            hand[8],
            hand[20]
        );


        if (handWidth > 0.12) {

            statusText.innerText =
    `🐍 Snake Sign

    Bring both hands together`;

            return false;
        }


        // Snake complete
        statusText.innerText =
    `✅ Snake Sign Complete

    Release hands`;

        snakeLocked = true;

        console.log("Snake!");

        return true;

    }


    // =====================================
    // Ram Seal
    // =====================================

    function detectRam() {

        // =====================================
        // Waiting for release
        // =====================================

        if (ramLocked) {

            statusText.innerText =
    `✅ Ram Sign Complete

    Release hands`;

            if (!handsDetected) {

                ramLocked = false;
                ramStage = 0;

            }

            return false;
        }


        // =====================================
        // No hands
        // =====================================

        if (!handsDetected) {

            ramStage = 0;

            statusText.innerText =
    `🐏 Ram Sign

    Show both hands`;

            return false;
        }


        function dist(a, b) {

            return Math.sqrt(
                (a.x - b.x) * (a.x - b.x)
                +
                (a.y - b.y) * (a.y - b.y)
            );

        }


        // =====================================
        // Need both hands for stages 0-2
        // =====================================

        if (
            ramStage < 3 &&
            (!leftHandLandmarks || !rightHandLandmarks)
        ) {

            statusText.innerText =
    `🐏 Ram Sign

    Show both hands`;

            return false;

        }


        // =====================================
        // STAGE 0
        // Fold ring and pinky fingers
        // =====================================

        if (ramStage === 0) {

            let leftRingFolded =
                leftHandLandmarks[16].y >
                leftHandLandmarks[14].y;

            let rightRingFolded =
                rightHandLandmarks[16].y >
                rightHandLandmarks[14].y;

            let leftPinkyFolded =
                leftHandLandmarks[20].y >
                leftHandLandmarks[18].y;

            let rightPinkyFolded =
                rightHandLandmarks[20].y >
                rightHandLandmarks[18].y;


            if (
                !leftRingFolded ||
                !rightRingFolded ||
                !leftPinkyFolded ||
                !rightPinkyFolded
            ) {

                statusText.innerText =
    `🐏 Ram Sign

    Fold ring and pinky fingers`;

                return false;
            }

            ramStage = 1;

        }


        // =====================================
        // STAGE 1
        // Extend index and middle fingers
        // =====================================

        if (ramStage === 1) {

            let leftIndexUp =
                leftHandLandmarks[8].y <
                leftHandLandmarks[6].y;

            let rightIndexUp =
                rightHandLandmarks[8].y <
                rightHandLandmarks[6].y;

            let leftMiddleUp =
                leftHandLandmarks[12].y <
                leftHandLandmarks[10].y;

            let rightMiddleUp =
                rightHandLandmarks[12].y <
                rightHandLandmarks[10].y;


            if (
                !leftIndexUp ||
                !rightIndexUp ||
                !leftMiddleUp ||
                !rightMiddleUp
            ) {

                statusText.innerText =
    `🐏 Ram Sign

    Extend index and middle fingers`;

                return false;
            }

            ramStage = 2;

        }


        // =====================================
        // STAGE 2
        // Offset one hand higher
        // =====================================

        if (ramStage === 2) {

            let leftHeight =
                (leftHandLandmarks[8].y +
                leftHandLandmarks[12].y) / 2;

            let rightHeight =
                (rightHandLandmarks[8].y +
                rightHandLandmarks[12].y) / 2;


            if (
                Math.abs(
                    leftHeight -
                    rightHeight
                ) < 0.03
            ) {

                statusText.innerText =
    `🐏 Ram Sign

    Offset one hand higher`;

                return false;
            }

            ramStage = 3;

        }


        // =====================================
        // STAGE 3
        // Join hands together
        // One hand may disappear here
        // =====================================

        statusText.innerText =
    `🐏 Ram Sign

    Join both hands together`;


        // Both hands still visible
        if (
            leftHandLandmarks &&
            rightHandLandmarks
        ) {

            let palmDistance = dist(
                leftHandLandmarks[9],
                rightHandLandmarks[9]
            );

            if (palmDistance < 0.18) {

                ramLocked = true;

                statusText.innerText =
    `✅ Ram Sign Complete

    Release hands`;

                console.log("Ram!");

                return true;

            }

        }


        // One hand disappeared after stage 3
        if (
            ramStage === 3 &&
            handsDetected &&
            (!leftHandLandmarks || !rightHandLandmarks)
        ) {

            ramLocked = true;

            statusText.innerText =
    `✅ Ram Sign Complete

    Release hands`;

            console.log("Ram!");

            return true;

        }


        return false;

    }


    // =====================================
    // Monkey Seal
    // =====================================

    function detectMonkey() {

    // =====================================
    // Waiting for release
    // =====================================

    if (monkeyLocked) {

        statusText.innerText =
`✅ Monkey Sign Complete

Release hands`;

        if (!handsDetected) {

            monkeyLocked = false;
            monkeyStage = 0;

        }

        return false;
    }


    // =====================================
    // No hands
    // =====================================

    if (!handsDetected) {

        monkeyStage = 0;

        statusText.innerText =
`🐒 Monkey Sign

Show both hands`;

        return false;
    }


    function dist(a, b) {

        return Math.sqrt(
            (a.x - b.x) * (a.x - b.x)
            +
            (a.y - b.y) * (a.y - b.y)
        );

    }


    // =====================================
    // Need both hands for stages 0-2
    // =====================================

    if (
        monkeyStage < 3 &&
        (!leftHandLandmarks || !rightHandLandmarks)
    ) {

        statusText.innerText =
`🐒 Monkey Sign

Show both hands`;

        return false;

    }


    // =====================================
    // STAGE 0
    // One hand above the other
    // =====================================

    if (monkeyStage === 0) {

        let leftPalmY =
            leftHandLandmarks[9].y;

        let rightPalmY =
            rightHandLandmarks[9].y;


        if (
            Math.abs(
                leftPalmY -
                rightPalmY
            ) < 0.08
        ) {

            statusText.innerText =
`🐒 Monkey Sign

Place one hand above the other`;

            return false;

        }

        monkeyStage = 1;

    }


    // =====================================
    // STAGE 1
    // Palms facing each other
    // =====================================

    if (monkeyStage === 1) {

        let leftThumbDirection =
            leftHandLandmarks[4].x -
            leftHandLandmarks[2].x;

        let rightThumbDirection =
            rightHandLandmarks[4].x -
            rightHandLandmarks[2].x;


        if (
            leftThumbDirection *
            rightThumbDirection >= 0
        ) {

            statusText.innerText =
`🐒 Monkey Sign

Face palms toward each other`;

            return false;

        }

        monkeyStage = 2;

    }


    // =====================================
    // STAGE 2
    // Bring hands together
    // =====================================

    if (monkeyStage === 2) {

        statusText.innerText =
`🐒 Monkey Sign

Bring hands together`;


        let palmDistance = dist(
            leftHandLandmarks[9],
            rightHandLandmarks[9]
        );


        if (palmDistance > 0.18) {

            return false;

        }

        monkeyStage = 3;

    }


    // =====================================
    // Monkey complete
    // =====================================

    if (monkeyStage === 3) {

        monkeyLocked = true;

        statusText.innerText =
`✅ Monkey Sign Complete

Release hands`;

        console.log("Monkey!");

        return true;

    }


    return false;

}


    // =====================================
    // Boar Seal
    // =====================================

    function detectBoar() {

    // =====================================
    // Waiting for release
    // =====================================

    if (boarLocked) {

        statusText.innerText =
`✅ Boar Sign Complete

Release hands`;

        if (!handsDetected) {

            boarLocked = false;
            boarStage = 0;

        }

        return false;
    }


    // =====================================
    // No hands
    // =====================================

    if (!handsDetected) {

        boarStage = 0;

        statusText.innerText =
`🐗 Boar Sign

Show both hands`;

        return false;
    }


    function dist(a, b) {

        return Math.sqrt(
            (a.x - b.x) * (a.x - b.x)
            +
            (a.y - b.y) * (a.y - b.y)
        );

    }


    // =====================================
    // Need both hands for stage 0
    // =====================================

    if (
        boarStage < 1 &&
        (!leftHandLandmarks || !rightHandLandmarks)
    ) {

        statusText.innerText =
`🐗 Boar Sign

Show both hands`;

        return false;

    }


    // =====================================
    // Helper: fingers folded
    // =====================================

    function fingersFolded(hand) {

        let indexFolded =
            hand[8].y > hand[6].y;

        let middleFolded =
            hand[12].y > hand[10].y;

        let ringFolded =
            hand[16].y > hand[14].y;

        let pinkyFolded =
            hand[20].y > hand[18].y;


        let foldedCount = 0;

        if (indexFolded) foldedCount++;
        if (middleFolded) foldedCount++;
        if (ringFolded) foldedCount++;
        if (pinkyFolded) foldedCount++;

        return foldedCount >= 3;

    }


    // =====================================
    // STAGE 0
    // Fold fingers inward
    // =====================================

    if (boarStage === 0) {

        let leftFolded =
            fingersFolded(leftHandLandmarks);

        let rightFolded =
            fingersFolded(rightHandLandmarks);


        if (
            !leftFolded ||
            !rightFolded
        ) {

            statusText.innerText =
`🐗 Boar Sign

Fold fingers inward`;

            return false;

        }

        boarStage = 1;

    }


    // =====================================
    // STAGE 1
    // Bring hands together
    // =====================================

    statusText.innerText =
`🐗 Boar Sign

Bring hands together`;


    if (
        leftHandLandmarks &&
        rightHandLandmarks
    ) {

        let palmDistance = dist(
            leftHandLandmarks[9],
            rightHandLandmarks[9]
        );


        if (palmDistance < 0.15) {

            boarStage = 2;

        }

    }


    // =====================================
    // STAGE 2
    // Complete sign
    // =====================================

    if (
        boarStage === 2 ||
        (
            boarStage === 1 &&
            handsDetected &&
            (
                !leftHandLandmarks ||
                !rightHandLandmarks
            )
        )
    ) {

        boarLocked = true;

        statusText.innerText =
`✅ Boar Sign Complete

Release hands`;

        console.log("Boar!");

        return true;

    }


    return false;

}


    // =====================================
    // Horse Seal
    // =====================================

function detectHorse() {

    // =====================================
    // Waiting for release
    // =====================================

    if (horseLocked) {

        statusText.innerText =
`✅ Horse Sign Complete

Release hands`;

        if (!handsDetected) {

            horseLocked = false;
            horseStage = 0;

        }

        return false;
    }


    // =====================================
    // No hands
    // =====================================

    if (!handsDetected) {

        horseStage = 0;

        statusText.innerText =
`🐴 Horse Sign

Show both hands`;

        return false;
    }


    function dist(a, b) {

        return Math.sqrt(
            (a.x - b.x) * (a.x - b.x)
            +
            (a.y - b.y) * (a.y - b.y)
        );

    }


    // =====================================
    // Need both hands for stages 0-2
    // =====================================

    if (
        horseStage < 3 &&
        (!leftHandLandmarks || !rightHandLandmarks)
    ) {

        statusText.innerText =
`🐴 Horse Sign

Show both hands`;

        return false;

    }


    // =====================================
    // STAGE 0
    // Fold middle, ring and pinky fingers
    // =====================================

    if (horseStage === 0) {

        let leftMiddleFolded =
            leftHandLandmarks[12].y >
            leftHandLandmarks[10].y;

        let leftRingFolded =
            leftHandLandmarks[16].y >
            leftHandLandmarks[14].y;

        let leftPinkyFolded =
            leftHandLandmarks[20].y >
            leftHandLandmarks[18].y;


        let rightMiddleFolded =
            rightHandLandmarks[12].y >
            rightHandLandmarks[10].y;

        let rightRingFolded =
            rightHandLandmarks[16].y >
            rightHandLandmarks[14].y;

        let rightPinkyFolded =
            rightHandLandmarks[20].y >
            rightHandLandmarks[18].y;


        if (
            !leftMiddleFolded ||
            !leftRingFolded ||
            !leftPinkyFolded ||
            !rightMiddleFolded ||
            !rightRingFolded ||
            !rightPinkyFolded
        ) {

            statusText.innerText =
`🐴 Horse Sign

Fold remaining fingers`;

            return false;

        }

        horseStage = 1;

    }


    // =====================================
    // STAGE 1
    // Extend index fingers
    // =====================================

    if (horseStage === 1) {

        let leftIndexUp =
            leftHandLandmarks[8].y <
            leftHandLandmarks[6].y;

        let rightIndexUp =
            rightHandLandmarks[8].y <
            rightHandLandmarks[6].y;


        if (
            !leftIndexUp ||
            !rightIndexUp
        ) {

            statusText.innerText =
`🐴 Horse Sign

Extend index fingers`;

            return false;

        }

        horseStage = 2;

    }


    // =====================================
    // STAGE 2
    // Touch index fingers
    // =====================================

    if (horseStage === 2) {

        let indexDistance = dist(
            leftHandLandmarks[8],
            rightHandLandmarks[8]
        );


        if (indexDistance > 0.05) {

            statusText.innerText =
`🐴 Horse Sign

Touch index fingers`;

            return false;

        }

        horseStage = 3;

    }


    // =====================================
    // STAGE 3
    // Interlock fingers
    // =====================================

    statusText.innerText =
`🐴 Horse Sign

Interlock fingers`;


    if (
        leftHandLandmarks &&
        rightHandLandmarks
    ) {

        let palmDistance = dist(
            leftHandLandmarks[9],
            rightHandLandmarks[9]
        );


        if (palmDistance < 0.15) {

            horseStage = 4;

        }

    }


    // =====================================
    // STAGE 4
    // Complete sign
    // =====================================

    if (
        horseStage === 4 ||
        (
            horseStage === 3 &&
            handsDetected &&
            (
                !leftHandLandmarks ||
                !rightHandLandmarks
            )
        )
    ) {

        horseLocked = true;

        statusText.innerText =
`✅ Horse Sign Complete

Release hands`;

        console.log("Horse!");

        return true;

    }


    return false;

}



    // =====================================
    // Tiger Seal
    // =====================================

    function detectTiger() {

    // =====================================
    // Waiting for release
    // =====================================

    if (tigerLocked) {

        statusText.innerText =
`✅ Tiger Sign Complete

Release hands`;

        if (!handsDetected) {

            tigerLocked = false;
            tigerStage = 0;

            tigerStartTime = 0;
            tigerTimerStarted = false;

        }

        return false;
    }


    // =====================================
    // Need both hands
    // =====================================

    if (
        !handsDetected ||
        !leftHandLandmarks ||
        !rightHandLandmarks
    ) {

        tigerStage = 0;

        statusText.innerText =
`🐯 Tiger Sign

Show both hands`;

        return false;
    }


    function dist(a, b) {

        return Math.sqrt(
            (a.x - b.x) * (a.x - b.x)
            +
            (a.y - b.y) * (a.y - b.y)
        );

    }


    // =====================================
    // STAGE 0
    // Wait 1 sec (only once)
    // =====================================

    if (tigerStage === 0) {

        if (!tigerTimerStarted) {

            tigerStartTime = Date.now();
            tigerTimerStarted = true;

        }

        if (Date.now() - tigerStartTime < 1000) {

            statusText.innerText =
`🐯 Tiger Sign

Show both hands`;

            return false;

        }

        tigerStage = 1;

    }


    // =====================================
    // STAGE 1
    // Extend index and middle fingers
    // =====================================

    if (tigerStage === 1) {

        let leftIndexUp =
            leftHandLandmarks[8].y <
            leftHandLandmarks[6].y;

        let leftMiddleUp =
            leftHandLandmarks[12].y <
            leftHandLandmarks[10].y;

        let rightIndexUp =
            rightHandLandmarks[8].y <
            rightHandLandmarks[6].y;

        let rightMiddleUp =
            rightHandLandmarks[12].y <
            rightHandLandmarks[10].y;


        if (
            !leftIndexUp ||
            !leftMiddleUp ||
            !rightIndexUp ||
            !rightMiddleUp
        ) {

            statusText.innerText =
`🐯 Tiger Sign

Extend index and middle fingers`;

            return false;

        }

        tigerStage = 2;

    }


    // =====================================
    // STAGE 2
    // Bring palms together
    // =====================================

    if (tigerStage === 2) {

        let palmDistance = dist(
            leftHandLandmarks[9],
            rightHandLandmarks[9]
        );

        if (palmDistance > 0.15) {

            statusText.innerText =
`🐯 Tiger Sign

Bring palms together`;

            return false;

        }

        tigerStage = 3;

    }


    // =====================================
    // Tiger Complete
    // =====================================

    if (tigerStage === 3) {

        tigerLocked = true;

        statusText.innerText =
`✅ Tiger Sign Complete

Release hands`;

        console.log("Tiger!");

        return true;

    }


    return false;

}
