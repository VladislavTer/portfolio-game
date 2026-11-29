document.addEventListener("DOMContentLoaded", () => {
    const avatar = document.getElementById('casual-avatar');

    const frames = [
        './Sprites/IdlleGirl/1.png',
        './Sprites/IdlleGirl/2.png',
        './Sprites/IdlleGirl/3.png'
    ];

    frames.forEach(src => {
        const img = new Image();
        img.src = src;
    });

    let currentFrame = 0;
    let lastTime = 0;
    const frameDuration = 300;

    function animateSprite(time) {
        if (time - lastTime >= frameDuration) {
            currentFrame = (currentFrame + 1) % frames.length;
            avatar.src = frames[currentFrame];
            lastTime = time;
        }

        requestAnimationFrame(animateSprite);
    }

    requestAnimationFrame(animateSprite);
});
