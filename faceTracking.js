// ===============================
// FaceMesh Initialization
// ===============================

const faceMesh = new FaceMesh({
    locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
    }
});

faceMesh.setOptions({
    maxNumFaces: 1,
    refineLandmarks: true,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
});


// ===============================
// Face Tracking
// ===============================

faceMesh.onResults((results) => {

    ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    faceDetected = false;

    if (results.multiFaceLandmarks.length > 0) {

        faceDetected = true;

        const landmarks = results.multiFaceLandmarks[0];


        // =====================================
        // Mouth position
        // =====================================

        const upperLip = landmarks[13];
        const lowerLip = landmarks[14];

        mouthX = ((upperLip.x + lowerLip.x) / 2) * canvasElement.width;
        mouthY = ((upperLip.y + lowerLip.y) / 2) * canvasElement.height;


        // =====================================
        // Mouth open detection
        // =====================================

        let mouthGap = Math.sqrt(
            Math.pow(upperLip.x - lowerLip.x, 2) +
            Math.pow(upperLip.y - lowerLip.y, 2)
        );

        let mouthOpen = mouthGap > 0.03;


        // =====================================
        // Direction landmarks
        // =====================================

        const nose = landmarks[1];

        const leftFace = landmarks[234];
        const rightFace = landmarks[454];

        const forehead = landmarks[10];
        const chin = landmarks[152];


        // =====================================
        // Face center
        // =====================================

        const centerX = (leftFace.x + rightFace.x) / 2;
        const centerY = (forehead.y + chin.y) / 2;


        // =====================================
        // Nose offset
        // =====================================

        let dx = nose.x - centerX;
        let dy = nose.y - centerY;


        // =====================================
        // Direction vector
        // =====================================

        dirX = dx * 30;
        dirY = dy * 30;

        if (Math.abs(dirX) < 0.2)
            dirX = 0;

        if (Math.abs(dirY) < 0.2)
            dirY = 0;


        let len = Math.sqrt(dirX * dirX + dirY * dirY);

        if (len > 0) {

            dirX /= len;
            dirY /= len;

        }
        else {

            dirX = 1;
            dirY = 0;

        }


        // =====================================
        // Fire origin
        // =====================================

        let fireX = mouthX + dirX * 40;
        let fireY = mouthY + dirY * 40;


        // =====================================
        // Fire Trigger
        // =====================================

        if (fireMode) {

            if (mouthOpen) {

                // Start timer only when mouth opens
                if (!fireStarted) {

                    fireStarted = true;
                    fireStartTime = Date.now();

                }

                statusText.innerText =
                    "🔥 Fire Style: Great Fireball Jutsu";

                createFlames(fireX, fireY);

            }
            else {

                statusText.innerText =
                    "Ready... Open Mouth";

            }

        }
        else {

            statusText.innerText =
                "Perform Hand Signs";

        }

    }
    else {

        statusText.innerText =
            "No Face Detected";

    }


    // =====================================
    // Draw particles
    // =====================================

    updateFlames();
    updateSparks();

});
