
let buttons = document.querySelectorAll(".btn");
let currentAudio = null;

for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function() {

        if (buttons[i].classList.contains("stop")) {

            if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
            }

        } else {

            if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
            }

            let sound = buttons[i].getAttribute("data-sound");

            currentAudio = new Audio("./sounds/" + sound + ".mp3");

            currentAudio.play();
        }

    });

}
