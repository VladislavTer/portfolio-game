var isCharacter = true;

const charPlayers = [
    {
        el: document.getElementById('char-player-1'),
        frames: ['./Sprites/Idlle/Idlle1.png', './Sprites/Idlle/Idlle2.png', './Sprites/Idlle/Idlle3.png']
    },
    {
        el: document.getElementById('char-player-2'),
        frames: ['./Sprites/IdlleGirl/1.png', './Sprites/IdlleGirl/2.png', './Sprites/IdlleGirl/3.png']
    }
];

let charCurrentFrame = 0;
let charAnimationInterval;

function startCharAnimation() {
    clearInterval(charAnimationInterval);

    charAnimationInterval = setInterval(() => {
        charCurrentFrame = (charCurrentFrame + 1) % 3;

        charPlayers.forEach(player => {
            if (player.el) {
                player.el.src = player.frames[charCurrentFrame];
            }
        });
    }, 300);
}

function stopCharAnimation() {
    clearInterval(charAnimationInterval);
}

startCharAnimation();

document.addEventListener('keydown', function (event) {
    if (event.key === "ArrowRight") {
        document.getElementById('stove_container-1').style.cssText = "display: none;";
        document.getElementById('stove_container-2').style.cssText = "display: flex;";
        isCharacter = false;
        selectedCharacter = 'mage';
    }
    else if (event.key === "ArrowLeft") {
        document.getElementById('stove_container-1').style.cssText = "display: flex;";
        document.getElementById('stove_container-2').style.cssText = "display: none;";
        isCharacter = true;
        selectedCharacter = 'warrior';
    }
});
