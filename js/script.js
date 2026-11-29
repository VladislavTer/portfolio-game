const Screens = {
    start: document.getElementById('screen-start'),
    character: document.getElementById('screen-character'),
    loading: document.getElementById('screen-loading'),
    game: document.getElementById('screen-game'),
};

let currentScreen = 'start';

function showScreen(name) {
    Object.values(Screens).forEach(el => el.classList.remove('active'));
    Screens[name].classList.add('active');
    currentScreen = name;

    if (name === 'game') {
        startGame();
    }
    if (name === 'loading') {
        startLoading();
    }
}

let selectedCharacter = 'warrior';

document.getElementById('btn-continue').addEventListener('click', () => {
    if (!selectedCharacter) return;
    showScreen('loading');
});

document.getElementById('btn-back').addEventListener('click', () => {
    showScreen('start');
});

function startLoading() {
    const loadingSprite = document.getElementById('loading-sprite');
    let currentFrame = 1;
    const totalFrames = 12;
    const frameDuration = 150;

    loadingSprite.src = `./Sprites/Loading/1.png`;

    const loadingInterval = setInterval(() => {
        currentFrame++;

        if (currentFrame > totalFrames) {
            clearInterval(loadingInterval);

            setTimeout(() => {
                showScreen('game');
            }, 300);
        } else {
            loadingSprite.src = `./Sprites/Loading/${currentFrame}.png`;
        }
    }, frameDuration);
}

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
let gameLoopId = null;
let isRunning = false;

function startGame() {
    if (isRunning) return;
    isRunning = true;

    initWorld(selectedCharacter);

    gameLoopId = requestAnimationFrame(gameLoop);
}

function gameLoop() {
    update();
    render();
    gameLoopId = requestAnimationFrame(gameLoop);
}

let player = {
    x: 100, y: 400,
    width: 50, height: 60,
    vx: 0, vy: 0,
    speed: 5,
    jumpForce: -12,
    isGrounded: false,
    facingRight: true,
    sprite: null
};

let gravity = 0.6;
const keys = {};
let isDebugMode = false;

let isClimbing = false;
let climbProgress = 0;
let climbStartX, climbStartY, climbTargetX, climbTargetY;
const climbSpeed = 0.015;
let currentLadderAction = null;
let climbDirection = 'up';

const walls = [
    { x: 0, y: 560, w: 1045, h: 40 },
    { x: 1026, y: 0, w: 20, h: 600 },
    { x: 0, y: 0, w: 20, h: 600 },
    { x: 40, y: 310, w: 250, h: 20 },
];

const textTriggers = [
    { x: 870, y: 400, w: 130, h: 150, id: "works" },
    { x: 50, y: 210, w: 210, h: 100, id: "about" }
];

const ladder = {
    bottomPoint: { x: 400, y: 500 },
    topPoint: { x: 190, y: 250 },
    bottomTrigger: { x: 370, y: 470, w: 60, h: 80 },
    topTrigger: { x: 160, y: 230, w: 60, h: 80 }
};

const hintSprite = new Image();
hintSprite.src = './Sprites/hint.png';

const vladIdle = [new Image(), new Image(), new Image()];
vladIdle[0].src = './Sprites/Idlle/Idlle1.png';
vladIdle[1].src = './Sprites/Idlle/Idlle2.png';
vladIdle[2].src = './Sprites/Idlle/Idlle3.png';

const vladRunRight = [new Image(), new Image(), new Image()];
vladRunRight[0].src = './Sprites/Run/RunIntoRight/1.png';
vladRunRight[1].src = './Sprites/Run/RunIntoRight/2.png';
vladRunRight[2].src = './Sprites/Run/RunIntoRight/3.png';

const vladRunLeft = [new Image(), new Image(), new Image()];
vladRunLeft[0].src = './Sprites/Run/RunIntoLeft/1.png';
vladRunLeft[1].src = './Sprites/Run/RunIntoLeft/2.png';
vladRunLeft[2].src = './Sprites/Run/RunIntoLeft/3.png';

const vladClimb = [new Image(), new Image(), new Image()];
vladClimb[0].src = './Sprites/ClimbingTheStair/1.png';
vladClimb[1].src = './Sprites/ClimbingTheStair/2.png';
vladClimb[2].src = './Sprites/ClimbingTheStair/3.png';

const monikaIdle = [new Image(), new Image(), new Image()];
monikaIdle[0].src = './Sprites/IdlleGirl/1.png';
monikaIdle[1].src = './Sprites/IdlleGirl/2.png';
monikaIdle[2].src = './Sprites/IdlleGirl/3.png';

const monikaRunRight = [new Image(), new Image(), new Image()];
monikaRunRight[0].src = './Sprites/IdlleGirl/Run/RunIntoRight/1.png';
monikaRunRight[1].src = './Sprites/IdlleGirl/Run/RunIntoRight/2.png';
monikaRunRight[2].src = './Sprites/IdlleGirl/Run/RunIntoRight/3.png';

const monikaRunLeft = [new Image(), new Image(), new Image()];
monikaRunLeft[0].src = './Sprites/IdlleGirl/Run/RunIntoLeft/1.png';
monikaRunLeft[1].src = './Sprites/IdlleGirl/Run/RunIntoLeft/2.png';
monikaRunLeft[2].src = './Sprites/IdlleGirl/Run/RunIntoLeft/3.png';

const monikaClimb = [new Image(), new Image(), new Image()];
monikaClimb[0].src = './Sprites/IdlleGirl/ClimbingTheStair/1.png';
monikaClimb[1].src = './Sprites/IdlleGirl/ClimbingTheStair/2.png';
monikaClimb[2].src = './Sprites/IdlleGirl/ClimbingTheStair/3.png';

let animIdle = [];
let animRunRight = [];
let animRunLeft = [];
let animClimb = [];

let currentAnim = [];
let currentFrameIndex = 0;
let frameTimer = 0;
const frameDuration = 150;

function initWorld(character) {
    console.log('Мир инициализирован. Персонаж:', character);

    if (typeof isCharacter !== 'undefined' && isCharacter === false) {
        animIdle = monikaIdle;
        animRunRight = monikaRunRight;
        animRunLeft = monikaRunLeft;
        animClimb = monikaClimb;
    } else {
        animIdle = vladIdle;
        animRunRight = vladRunRight;
        animRunLeft = vladRunLeft;
        animClimb = vladClimb;
    }

    currentAnim = animIdle;

    player.x = 515;
    player.y = 400;
    player.vx = 0;
    player.vy = 0;
    isClimbing = false;
    currentFrameIndex = 0;
    frameTimer = 0;
}

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;

    if (e.key.toLowerCase() === 'd') {
        isDebugMode = !isDebugMode;
    }

    if (e.key.toLowerCase() === 'r' || e.key.toLowerCase() === 'к') {
        let inWorksZone = false;
        let inAboutZone = false;

        let pBox = { x: player.x, y: player.y, w: player.width, h: player.height };
        for (let trigger of textTriggers) {
            if (checkCollision(pBox, trigger)) {
                if (trigger.id === "works") inWorksZone = true;
                if (trigger.id === "about") inAboutZone = true;
            }
        }

        if (inWorksZone) {
            window.location.href = './works.html';
        } else if (inAboutZone) {
            window.location.href = './about.html';
        }
    }

    if ((e.key === 'e' || e.key === 'E' || e.key === 'у' || e.key === 'У') && currentLadderAction && !isClimbing) {
        isClimbing = true;
        climbProgress = 0;
        climbStartX = player.x;
        climbStartY = player.y;
        climbTargetX = currentLadderAction.targetX;
        climbTargetY = currentLadderAction.targetY;
        player.vx = 0;
        player.vy = 0;

        climbDirection = climbTargetY < player.y ? 'up' : 'down';

        currentLadderAction = null;

        if (climbDirection === 'up') {
            currentAnim = animClimb;
        } else {
            currentAnim = animIdle;
        }
        currentFrameIndex = 0;
        frameTimer = 0;
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

function checkCollision(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.w &&
        rect1.x + rect1.w > rect2.x &&
        rect1.y < rect2.y + rect2.h &&
        rect1.y + rect1.h > rect2.y
    );
}

function update() {
    if (isClimbing) {
        if (climbDirection === 'up') {
            frameTimer += 16;
            if (frameTimer >= frameDuration) {
                frameTimer = 0;
                currentFrameIndex = (currentFrameIndex + 1) % currentAnim.length;
            }
        }

        climbProgress += climbSpeed;
        if (climbProgress >= 1) {
            climbProgress = 1;
            isClimbing = false;
            player.x = climbTargetX;
            player.y = climbTargetY;
            player.vy = 0;
            player.vx = 0;

            currentAnim = animIdle;
            currentFrameIndex = 0;
            frameTimer = 0;

            let pBoxSafe = { x: player.x, y: player.y, w: player.width, h: player.height };
            for (let wall of walls) {
                if (checkCollision(pBoxSafe, wall)) {
                    player.y = wall.y - player.height;
                }
            }
        } else {
            player.x = climbStartX + (climbTargetX - climbStartX) * climbProgress;
            player.y = climbStartY + (climbTargetY - climbStartY) * climbProgress;
        }
        return;
    }

    let targetAnim = animIdle;

    if (keys['ArrowRight']) {
        targetAnim = animRunRight;
        player.facingRight = true;
    } else if (keys['ArrowLeft']) {
        targetAnim = animRunLeft;
        player.facingRight = false;
    }

    if (currentAnim !== targetAnim) {
        currentAnim = targetAnim;
        currentFrameIndex = 0;
        frameTimer = 0;
    }

    frameTimer += 16;
    if (frameTimer >= frameDuration) {
        frameTimer = 0;
        currentFrameIndex = (currentFrameIndex + 1) % currentAnim.length;
    }

    player.vx = 0;
    if (keys['ArrowLeft']) {
        player.vx = -player.speed;
        player.facingRight = false;
    }
    if (keys['ArrowRight']) {
        player.vx = player.speed;
        player.facingRight = true;
    }

    if (keys['ArrowUp'] && player.isGrounded) {
        player.vy = player.jumpForce;
        player.isGrounded = false;
    }

    player.vy += gravity;
    if (player.vy > 15) player.vy = 15;

    let nextX = player.x + player.vx;
    let playerBoxX = { x: nextX, y: player.y, w: player.width, h: player.height };
    let collisionX = false;

    for (let wall of walls) {
        if (checkCollision(playerBoxX, wall)) {
            collisionX = true; break;
        }
    }
    if (!collisionX) player.x = nextX;

    let nextY = player.y + player.vy;
    let playerBoxY = { x: player.x, y: nextY, w: player.width, h: player.height };
    let collisionY = false;
    player.isGrounded = false;

    for (let wall of walls) {
        if (checkCollision(playerBoxY, wall)) {
            collisionY = true;
            if (player.vy > 0) {
                player.isGrounded = true;
            }
            break;
        }
    }

    if (!collisionY) {
        player.y = nextY;
    } else {
        player.vy = 0;
    }

    let pBox = { x: player.x, y: player.y, w: player.width, h: player.height };
    currentLadderAction = null;

    if (checkCollision(pBox, ladder.bottomTrigger)) {
        currentLadderAction = { text: 'E - Climb Up', targetX: ladder.topPoint.x, targetY: ladder.topPoint.y };
    } else if (checkCollision(pBox, ladder.topTrigger)) {
        currentLadderAction = { text: 'E - Climb Down', targetX: ladder.bottomPoint.x, targetY: ladder.bottomPoint.y };
    }
}

function drawHint(x, y, textLines) {
    if (!hintSprite.complete) return;

    const hintWidth = 180;
    const hintHeight = 90;
    const hintX = x - (hintWidth / 2);
    const hintY = y - hintHeight;
    const bounceY = Math.sin(Date.now() / 200) * 3;

    ctx.drawImage(hintSprite, hintX, hintY + bounceY, hintWidth, hintHeight);

    ctx.font = "14px 'Pixar One', sans-serif";
    ctx.fillStyle = "#422e1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    textLines.forEach((line, index) => {
        const lineY = hintY + bounceY + (hintHeight / 2) + (index * 20) - ((textLines.length - 1) * 7);
        ctx.fillText(line, hintX + hintWidth / 2, lineY);
    });

    ctx.textBaseline = "alphabetic";
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    let currentSprite = currentAnim[currentFrameIndex];
    if (currentSprite && currentSprite.complete) {
        if (!player.facingRight && currentAnim === animIdle) {
            ctx.scale(-1, 1);
            ctx.drawImage(currentSprite, -player.x - player.width, player.y, player.width, player.height);
        } else {
            ctx.drawImage(currentSprite, player.x, player.y, player.width, player.height);
        }
    }
    ctx.imageSmoothingEnabled = false;
    ctx.restore();

    let isInWorksZone = false;
    let isInAboutZone = false;

    for (let trigger of textTriggers) {
        if (checkCollision({ x: player.x, y: player.y, w: player.width, h: player.height }, trigger)) {
            if (trigger.id === "works") isInWorksZone = true;
            if (trigger.id === "about") isInAboutZone = true;
        }
    }

    if (currentLadderAction) {
        let lines = [currentLadderAction.text];
        if (currentLadderAction.text === 'E - Climb Down') {
            lines.push("R - About Me");
        }
        drawHint(player.x + player.width / 2, player.y, lines);
    }

    if (isInWorksZone) {
        drawHint(player.x + player.width / 2, player.y, ["R - My Works"]);
    }

    if (isInAboutZone) {
        ctx.font = "14px 'Pixar One', sans-serif";
        ctx.fillStyle = "#f1d561";
        ctx.textAlign = "center";
        let glowAlpha = 0.5 + 0.5 * Math.sin(Date.now() / 150);
        ctx.globalAlpha = glowAlpha;
        ctx.fillText("ABOUT ME", 335, 217);
        ctx.globalAlpha = 1.0;
    } else {
        ctx.font = "14px 'Pixar One', sans-serif";
        ctx.fillStyle = "#422e1a";
        ctx.textAlign = "center";
        ctx.fillText("ABOUT ME", 335, 217);
    }

    if (isInWorksZone) {
        ctx.font = "24px 'Pixar One', sans-serif";
        ctx.fillStyle = "#f1d561";
        ctx.textAlign = "center";
        let glowAlpha = 0.5 + 0.5 * Math.sin(Date.now() / 150);
        ctx.globalAlpha = glowAlpha;
        ctx.fillText("MY WORKS", 985, 349);
        ctx.globalAlpha = 1.0;
    } else {
        ctx.font = "24px 'Pixar One', sans-serif";
        ctx.fillStyle = "#422e1a";
        ctx.textAlign = "center";
        ctx.fillText("MY WORKS", 985, 349);
    }

    if (isDebugMode) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = "red";
        for (let wall of walls) {
            ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
        }

        ctx.strokeStyle = "blue";
        for (let trigger of textTriggers) {
            ctx.strokeRect(trigger.x, trigger.y, trigger.w, trigger.h);
        }

        ctx.strokeStyle = "lime";
        ctx.strokeRect(ladder.bottomTrigger.x, ladder.bottomTrigger.y, ladder.bottomTrigger.w, ladder.bottomTrigger.h);
        ctx.strokeRect(ladder.topTrigger.x, ladder.topTrigger.y, ladder.topTrigger.w, ladder.topTrigger.h);

        ctx.strokeStyle = "yellow";
        ctx.strokeRect(ladder.bottomPoint.x - 10, ladder.bottomPoint.y - 10, 20, 20);
        ctx.strokeRect(ladder.topPoint.x - 10, ladder.topPoint.y - 10, 20, 20);

        ctx.strokeStyle = "white";
        ctx.strokeRect(player.x, player.y, player.width, player.height);
    }
}
