const allKeys = document.querySelectorAll(".piano .key");

allKeys.forEach((key, index) => {

    key.addEventListener("click", () => {

        // +1 because index starts from 0
        const music_url = `piano-sound/key${index + 1}.mp3`;

        const audio = new Audio(music_url);
        audio.currentTime = 0;  // restart sound if clicked fast
        audio.play();

    });

});