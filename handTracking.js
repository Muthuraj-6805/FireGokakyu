// =====================================
// MediaPipe Hands Initialization
// =====================================

const hands = new Hands({
    locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
    }
});

hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
});


// =====================================
// Hand Tracking Results
// =====================================

hands.onResults((results) => {

    handsDetected = false;

    leftHandLandmarks = null;
    rightHandLandmarks = null;

    if (
        results.multiHandLandmarks &&
        results.multiHandedness &&
        results.multiHandLandmarks.length > 0
    ) {

        handsDetected = true;

        for (let i = 0; i < results.multiHandLandmarks.length; i++) {

            let landmarks = results.multiHandLandmarks[i];

            let label = results.multiHandedness[i].label;

            if (label === "Left") {

                leftHandLandmarks = landmarks;

            }
            else if (label === "Right") {

                rightHandLandmarks = landmarks;

            }

        }

    }

});