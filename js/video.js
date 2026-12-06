var video;

window.addEventListener("load", function () {
  console.log("Good job opening the window");

  video = document.querySelector("#player1");
  video.autoplay = false;
  video.loop = false;

  const volumeDisplay = document.querySelector("#volume");
  const volumeSlider = document.querySelector("#slider");
  const muteButton = document.querySelector("#mute");

  function updateVolumeDisplay() {
    volumeDisplay.textContent = Math.round(video.volume * 100) + "%";
  }

  document.querySelector("#play").addEventListener("click", function () {
    video.play();
    updateVolumeDisplay();
  });

  document.querySelector("#pause").addEventListener("click", function () {
    video.pause();
  });

  document.querySelector("#slower").addEventListener("click", function () {
    video.playbackRate *= 0.9;
    console.log("Playback speed:", video.playbackRate);
  });

  document.querySelector("#faster").addEventListener("click", function () {
    video.playbackRate /= 0.9;
    console.log("Playback speed:", video.playbackRate);
  });

  document.querySelector("#skip").addEventListener("click", function () {
    const nextTime = video.currentTime + 10;

    if (nextTime > video.duration) {
      video.currentTime = 0;
    } else {
      video.currentTime = nextTime;
    }

    console.log("Video position in seconds:", video.currentTime);
  });

  muteButton.addEventListener("click", function () {
    video.muted = !video.muted;

    if (video.muted) {
      muteButton.textContent = "Unmute";
    } else {
      muteButton.textContent = "Mute";
    }
  });

  volumeSlider.addEventListener("input", function () {
    video.volume = Number(volumeSlider.value) / 100;
    updateVolumeDisplay();
  });

  document.querySelector("#vintage").addEventListener("click", function () {
    video.classList.add("oldSchool");
  });

  document.querySelector("#orig").addEventListener("click", function () {
    video.classList.remove("oldSchool");
  });
});