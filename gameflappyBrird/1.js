let move_speed = 3;
let gravity = 0.5;

let bird = document.querySelector('.bird');
bird.src = "img/b0.png"; // Ảnh mặc định

let bird_frames = ["img/b0.png", "img/b1.png", "img/b2.png"];
let bird_frame_index = 0;

let bird_dy = 0;
let animateBirdInterval = null;

function animateBird() {
    if (game_state != 'Play') return;

    animateBirdInterval = setInterval(() => {
        bird.src = bird_frames[bird_frame_index];
        bird_frame_index = (bird_frame_index + 1) % bird_frames.length;
    }, 100); // 100ms/frame
}

let background = document.querySelector('.background');
background.style.backgroundImage = "url('img/BG.png')";
background.style.backgroundSize = "cover";
background.style.backgroundRepeat = "no-repeat";

let score_val = document.querySelector('.score_val');
let message = document.querySelector('.message');
let score_title = document.querySelector('.score_title');

let game_state = 'Start';

// Xử lý nhấn phím bay lên
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === ' ') {
        bird_dy = -7.6;
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && game_state !== 'Play') {
        document.querySelectorAll('.pipe_sprite').forEach((e) => e.remove());

        bird.style.top = '40vh';
        game_state = 'Play';
        message.innerHTML = '';
        score_title.innerHTML = 'Score : ';
        score_val.innerHTML = '0';

        play();
        animateBird();
    }
});

function play() {
    let pipe_seperation = 0;
    let pipe_gap = 35;

    let background_props = document.querySelector('.background').getBoundingClientRect();

    function move() {
        if (game_state != 'Play') return;

        let pipe_sprite = document.querySelectorAll('.pipe_sprite');
        let bird_props = bird.getBoundingClientRect();

        pipe_sprite.forEach((element) => {
            let pipe_sprite_props = element.getBoundingClientRect();

            if (pipe_sprite_props.right <= 0) {
                element.remove();
            } else {
                if (
                    bird_props.left < pipe_sprite_props.left + pipe_sprite_props.width &&
                    bird_props.left + bird_props.width > pipe_sprite_props.left &&
                    bird_props.top < pipe_sprite_props.top + pipe_sprite_props.height &&
                    bird_props.top + bird_props.height > pipe_sprite_props.top
                ) {
                    endGame();
                    return;
                } else {
                    if (
                        pipe_sprite_props.right < bird_props.left &&
                        pipe_sprite_props.right + move_speed >= bird_props.left &&
                        element.increase_score === '1'
                    ) {
                        score_val.innerHTML = +score_val.innerHTML + 1;
                    }

                    element.style.left = pipe_sprite_props.left - move_speed + 'px';
                }
            }
        });

        requestAnimationFrame(move);
    }

    let backgroundX = 0;

    function scrollBackground() {
        if (game_state != 'Play') return;

        backgroundX -= move_speed / 2; // tốc độ cuộn chậm hơn ống
        background.style.backgroundPositionX = backgroundX + 'px';

        requestAnimationFrame(scrollBackground);
    }

    requestAnimationFrame(scrollBackground);

    function apply_gravity() {
        if (game_state != 'Play') return;

        let bird_props = bird.getBoundingClientRect();
        bird_dy += gravity;

        if ( bird_props.bottom >= background_props.bottom) {
            endGame();
            return;
        }

        bird.style.top = bird_props.top + bird_dy + 'px';
        requestAnimationFrame(apply_gravity);
    }

    function create_pipe() {
        if (game_state != 'Play') return;

        if (pipe_seperation > 115) {
            pipe_seperation = 0;
            let pipe_posi = Math.floor(Math.random() * 43) + 8;

            let pipe_sprite_inv = document.createElement('div');
            pipe_sprite_inv.className = 'pipe_sprite';
            pipe_sprite_inv.style.top = pipe_posi - 70 + 'vh';
            pipe_sprite_inv.style.left = '100vw';
            pipe_sprite_inv.style.backgroundImage = "url('img/toppipe.png')";
            pipe_sprite_inv.style.backgroundSize = "cover";
            pipe_sprite_inv.style.backgroundRepeat = "no-repeat";

            document.body.appendChild(pipe_sprite_inv);

            let pipe_sprite = document.createElement('div');
            pipe_sprite.className = 'pipe_sprite';
            pipe_sprite.style.top = pipe_posi + pipe_gap + 'vh';
            pipe_sprite.style.left = '100vw';
            pipe_sprite.increase_score = '1';
            pipe_sprite.style.backgroundImage = "url('img/botpipe.png')";
            pipe_sprite.style.backgroundSize = "cover";
            pipe_sprite.style.backgroundRepeat = "no-repeat";

            document.body.appendChild(pipe_sprite);
        }

        pipe_seperation++;
        requestAnimationFrame(create_pipe);
    }

    requestAnimationFrame(move);
    requestAnimationFrame(apply_gravity);
    requestAnimationFrame(create_pipe);
}

function endGame() {
    game_state = 'End';
    message.innerHTML = 'Press Enter To Restart';
    message.style.left = '28vw';

    clearInterval(animateBirdInterval);
    bird.src = "img/b0.png"; // Reset lại ảnh chim
}
