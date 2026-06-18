const videoElement = document.getElementById("video");
const canvasElement = document.getElementById("canvas");
const ctx = canvasElement.getContext("2d");

const statusText = document.getElementById("status");
const restartButton = document.getElementById("restartButton");

const signImage = document.getElementById("signImage"); 
const signName = document.getElementById("signName");

let tigerStartTime = 0;
let tigerTimerStarted = false;

let waitingForRestart = false;

let fireStarted = false;

// ====================================
// Restart button
// ====================================

restartButton.onclick = restartSystem;


function restartSystem() {

    waitingForRestart = false;

    restartButton.style.display = "none";

    resetSequence();

}


// ====================================
// Canvas size
// ====================================

canvasElement.width = 900;
canvasElement.height = 600;


// ====================================
// Face variables
// ====================================

let faceDetected = false;

let mouthX = canvasElement.width / 2;
let mouthY = canvasElement.height / 2;

let dirX = 1;
let dirY = 0;


// ====================================
// Hand variables
// ====================================

let handsDetected = false;

let leftHandLandmarks = null;
let rightHandLandmarks = null;


// ====================================
// Jutsu variables
// ====================================

let fireMode = false;

let fireStartTime = 0;

let currentStep = 0;


// ====================================
// Seal variables
// ====================================

// Snake
let snakeLocked = false;
let snakeReleased = true;

// Ram
let ramLocked = false;
let ramStage = 0;

// Monkey
let monkeyLocked = false;
let monkeyStage = 0;

// Boar
let boarLocked = false;
let boarStage = 0;

// Horse
let horseLocked = false;
let horseStage = 0;

// Tiger
let tigerLocked = false;
let tigerStage = 0;


// ====================================
// Camera
// ====================================

const camera = new Camera(videoElement, {

    onFrame: async () => {

        // Face tracking
        if (faceMesh) {

            await faceMesh.send({
                image: videoElement
            });

        }

        // Hand tracking
        if (hands) {

            await hands.send({
                image: videoElement
            });

        }

        // Sequence manager
        updateSequence();

        // Fire timer
        updateFireTimer();

    },

    width: 900,
    height: 600

});


// ====================================
// Start camera
// ====================================

camera.start()
.then(() => {

    statusText.innerText = "Camera Started";

})
.catch(err => {

    statusText.innerText = "Camera Error";

    console.error(err);

});
