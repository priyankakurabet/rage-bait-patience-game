
// ==================================================
// GAME VARIABLES
// ==================================================

let objectX = 300;

let objectY = 300;

let playerX = 0;

let playerY = 0;

let gameStarted = false;


// ==================================================
// TIMER
// ==================================================

let startTime = 0;


// ==================================================
// SECRET WORD
// ==================================================

let secretWord = "";


// ==================================================
// CANVAS VARIABLES
// ==================================================

let canvas;

let ctx;

let drawing = false;


// ==================================================
// HANDWRITING STROKES
// ==================================================

let strokes = [];

let currentStroke = [];


// ==================================================
// SHOW WARNING
// ==================================================

function showWarning() {

    document
        .getElementById("introScreen")
        .classList.add("hidden");


    document
        .getElementById("warningScreen")
        .classList.remove("hidden");

}



// ==================================================
// SHOW WORD SCREEN
// ==================================================

function showWordScreen() {

    document
        .getElementById("warningScreen")
        .classList.add("hidden");


    document
        .getElementById("wordScreen")
        .classList.remove("hidden");

}



// ==================================================
// START GAME
// ==================================================

function startGame() {

    let word =
        document
        .getElementById("secretWord")
        .value;


    // Check empty word

    if (word.trim() === "") {

        alert("Please enter a word.");

        return;

    }


    // Save word

    secretWord =
        word
        .trim()
        .toLowerCase();


    // Save in browser

    localStorage.setItem(
        "secretWord",
        secretWord
    );


    // Change screen

    document
        .getElementById("wordScreen")
        .classList.add("hidden");


    document
        .getElementById("gameScreen")
        .classList.remove("hidden");


    // Start game

    gameStarted = true;


    // Start timer

    startTime = Date.now();


    // Reset drawings

    strokes = [];

    currentStroke = [];


    // Put object on screen

    placeObject();


    // Start canvas

    setupCanvas();


    console.log("Game started");

}



// ==================================================
// PLACE OBJECT
// ==================================================

function placeObject() {

    let object =
        document.getElementById("gameObject");


    let game =
        document.getElementById("gameScreen");


    let maxX =
        game.clientWidth -
        object.offsetWidth;


    let maxY =
        game.clientHeight -
        object.offsetHeight;


    objectX =
        Math.random() * maxX;


    objectY =
        Math.random() * maxY;


    updateObjectPosition();

}



// ==================================================
// MOUSE MOVEMENT
// ==================================================

document.addEventListener(
    "mousemove",
    function(event) {

        if (!gameStarted) {

            return;

        }


        playerX =
            event.clientX;


        playerY =
            event.clientY;


        escapeObject();

    }
);



// ==================================================
// TOUCH MOVEMENT
// ==================================================

document.addEventListener(
    "touchmove",
    function(event) {

        if (!gameStarted) {

            return;

        }


        let touch =
            event.touches[0];


        playerX =
            touch.clientX;


        playerY =
            touch.clientY;


        escapeObject();

    },
    { passive: true }
);



// ==================================================
// OBJECT ESCAPE
// ==================================================

function escapeObject() {

    let object =
        document.getElementById("gameObject");


    let rect =
        object.getBoundingClientRect();


    // Object center

    let centerX =
        rect.left +
        rect.width / 2;


    let centerY =
        rect.top +
        rect.height / 2;


    // Difference

    let dx =
        centerX -
        playerX;


    let dy =
        centerY -
        playerY;


    // Distance

    let distance =
        Math.sqrt(
            dx * dx +
            dy * dy
        );


    // Escape distance

    if (distance < 150) {


        // Prevent division by zero

        if (distance === 0) {

            distance = 1;

        }


        // Direction

        let directionX =
            dx / distance;


        let directionY =
            dy / distance;


        // Speed

        let speed = 12;


        // Move away

        objectX +=
            directionX * speed;


        objectY +=
            directionY * speed;


        keepObjectInsideScreen();


        updateObjectPosition();

    }

}



// ==================================================
// KEEP OBJECT INSIDE SCREEN
// ==================================================

function keepObjectInsideScreen() {

    let game =
        document.getElementById("gameScreen");


    let object =
        document.getElementById("gameObject");


    let maxX =
        game.clientWidth -
        object.offsetWidth;


    let maxY =
        game.clientHeight -
        object.offsetHeight;


    if (objectX < 0) {

        objectX = 0;

    }


    if (objectY < 0) {

        objectY = 0;

    }


    if (objectX > maxX) {

        objectX = maxX;

    }


    if (objectY > maxY) {

        objectY = maxY;

    }

}



// ==================================================
// UPDATE OBJECT POSITION
// ==================================================

function updateObjectPosition() {

    let object =
        document.getElementById("gameObject");


    object.style.left =
        objectX + "px";


    object.style.top =
        objectY + "px";

}



// ==================================================
// TIMER
// ==================================================

function getPlayTime() {

    let currentTime =
        Date.now();


    let elapsed =
        currentTime -
        startTime;


    return Math.floor(
        elapsed / 1000
    );

}



// ==================================================
// SETUP CANVAS
// ==================================================

function setupCanvas() {

    canvas =
        document.getElementById(
            "drawingCanvas"
        );


    ctx =
        canvas.getContext("2d");


    // Canvas size

    canvas.width =
        window.innerWidth;


    canvas.height =
        window.innerHeight;


    // Drawing settings

    ctx.lineWidth = 4;

    ctx.lineCap = "round";

    ctx.lineJoin = "round";

    ctx.strokeStyle = "white";


    // Mouse

    canvas.addEventListener(
        "mousedown",
        startDrawing
    );


    canvas.addEventListener(
        "mousemove",
        draw
    );


    canvas.addEventListener(
        "mouseup",
        stopDrawing
    );


    canvas.addEventListener(
        "mouseleave",
        stopDrawing
    );


    // Touch

    canvas.addEventListener(
        "touchstart",
        startTouchDrawing
    );


    canvas.addEventListener(
        "touchmove",
        drawTouch
    );


    canvas.addEventListener(
        "touchend",
        stopDrawing
    );

}



// ==================================================
// START MOUSE DRAWING
// ==================================================

function startDrawing(event) {

    drawing = true;


    currentStroke = [];


    currentStroke.push({

        x: event.clientX,

        y: event.clientY

    });


    ctx.beginPath();


    ctx.moveTo(
        event.clientX,
        event.clientY
    );

}



// ==================================================
// DRAW WITH MOUSE
// ==================================================

function draw(event) {

    if (!drawing) {

        return;

    }


    currentStroke.push({

        x: event.clientX,

        y: event.clientY

    });


    ctx.lineTo(
        event.clientX,
        event.clientY
    );


    ctx.stroke();

}



// ==================================================
// START TOUCH DRAWING
// ==================================================

function startTouchDrawing(event) {

    event.preventDefault();


    drawing = true;


    currentStroke = [];


    let touch =
        event.touches[0];


    currentStroke.push({

        x: touch.clientX,

        y: touch.clientY

    });


    ctx.beginPath();


    ctx.moveTo(
        touch.clientX,
        touch.clientY
    );

}



// ==================================================
// DRAW WITH TOUCH
// ==================================================

function drawTouch(event) {

    event.preventDefault();


    if (!drawing) {

        return;

    }


    let touch =
        event.touches[0];


    currentStroke.push({

        x: touch.clientX,

        y: touch.clientY

    });


    ctx.lineTo(
        touch.clientX,
        touch.clientY
    );


    ctx.stroke();

}



// ==================================================
// STOP DRAWING
// ==================================================

function stopDrawing() {

    if (!drawing) {

        return;

    }


    drawing = false;


    // Save completed stroke

    if (currentStroke.length > 0) {

        strokes.push(currentStroke);

    }


    currentStroke = [];


    console.log(
        "Number of strokes:",
        strokes.length
    );


    // Check handwriting

    checkDrawing();

}



// ==================================================
// CHECK HANDWRITING ATTEMPT
// ==================================================

function checkDrawing() {

    // Need at least 2 strokes

    if (strokes.length < 2) {

        return;

    }


    console.log(
        "Possible handwriting detected"
    );


    // Show discovery message

    let message =
        document.getElementById(
            "discoveryMessage"
        );


    message.classList.remove("hidden");


    // Wait before showing exit

    setTimeout(function() {

        message.classList.add("hidden");

        showExit();

    }, 1500);

}



// ==================================================
// SHOW EXIT
// ==================================================

function showExit() {

    if (!gameStarted) {

        return;

    }


    gameStarted = false;


    // Hide game

    document
        .getElementById("gameScreen")
        .classList.add("hidden");


    // Show exit

    document
        .getElementById("exitScreen")
        .classList.remove("hidden");


    console.log("Exit discovered!");

}



// ==================================================
// FINISH GAME
// ==================================================

function finishGame() {

    let totalSeconds =
        getPlayTime();


    // Convert time

    let minutes =
        Math.floor(
            totalSeconds / 60
        );


    let seconds =
        totalSeconds % 60;


    if (seconds < 10) {

        seconds =
            "0" + seconds;

    }


    // Display time

    document
        .getElementById("resultTime")
        .textContent =
        minutes + ":" + seconds;


    // Hide exit

    document
        .getElementById("exitScreen")
        .classList.add("hidden");


    // Show result

    document
        .getElementById("resultScreen")
        .classList.remove("hidden");


    console.log(
        "Final time:",
        totalSeconds,
        "seconds"
    );

}

