document.addEventListener("DOMContentLoaded", function () {
    const video = document.getElementById("wildlifeVideo");
    const toggleBtn = document.getElementById("toggleBtn");

    toggleBtn.addEventListener("click", function () {
        // If video is hidden, show and play it
        if (video.style.display === "none") {
            video.style.display = "block";
            video.play();
            toggleBtn.textContent = "Hide Video";
            toggleBtn.setAttribute("aria-pressed", "true");
        }
        // If video is visible and playing, pause and hide it
        else if (!video.paused) {
            video.pause();
            video.style.display = "none";
            toggleBtn.textContent = "Play Video";
            toggleBtn.setAttribute("aria-pressed", "false");
        }
        // If video is visible but paused, play it
        else {
            video.play();
            toggleBtn.textContent = "Pause Video";
            toggleBtn.setAttribute("aria-pressed", "true");
        }
    });

    // Keep button label accurate if user uses native controls
    video.addEventListener("play", function () {
        toggleBtn.textContent = "Pause Video";
        toggleBtn.setAttribute("aria-pressed", "true");
    });

    video.addEventListener("pause", function () {
        if (video.style.display !== "none") {
            toggleBtn.textContent = "Play Video";
            toggleBtn.setAttribute("aria-pressed", "false");
        }
    });
});