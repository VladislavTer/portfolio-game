var btnPlay = document.getElementById('btn-play');
var btnOptions = document.getElementById('btn-options');

let activeButton = btnPlay;

const menuPlayers = [
    {
        el: document.getElementById('menu-player-1'),
        frames: ['./Sprites/Idlle/Idlle1.png', './Sprites/Idlle/Idlle2.png', './Sprites/Idlle/Idlle3.png']
    },
    {
        el: document.getElementById('menu-player-2'),
        frames: ['./Sprites/IdlleGirl/1.png', './Sprites/IdlleGirl/2.png', './Sprites/IdlleGirl/3.png']
    }
];

let currentFrame = 0;
let animationInterval;

function startMenuAnimation() {
    clearInterval(animationInterval);

    animationInterval = setInterval(() => {
        currentFrame = (currentFrame + 1) % 3;

        menuPlayers.forEach(player => {
            if (player.el) {
                player.el.src = player.frames[currentFrame];
            }
        });
    }, 300);
}

function stopMenuAnimation() {
    clearInterval(animationInterval);
}

startMenuAnimation();

document.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowDown') {
        activeButton = btnOptions;
        btnPlay.style.cssText = "background-image: url(../Sprites/Button.png); width: 28vmin; height: 6.4vmin; color: #faebc9;";
        btnOptions.style.cssText = "background-image: url(../Sprites/ButtonActive.png); width: 28vmin; height: 7.2vmin; color: #f1d561;";
    }
    else if (event.key === 'ArrowUp') {
        activeButton = btnPlay;
        btnPlay.style.cssText = "background-image: url(../Sprites/ButtonActive.png); width: 28vmin; height: 7.2vmin; color: #f1d561;";
        btnOptions.style.cssText = "background-image: url(../Sprites/Button.png); width: 28vmin; height: 6.4vmin; color: #faebc9;";
    }
    else if (event.key === 'Enter') {
        if (activeButton === btnPlay) {
            showScreen('character');
        } else if (activeButton === btnOptions) {
            alert('Настройки в разработке');
        }
    }
});
