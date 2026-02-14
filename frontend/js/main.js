const fileInput = document.getElementById("audioUpload");
const uploadText = document.getElementById("uploadText");
const audioPlayer = document.getElementById("audioPlayer");
const resultCard = document.getElementById("resultCard");
const loader = document.getElementById("loader");
const progressBar = document.getElementById("progressBar");

fileInput.addEventListener("change", function () {

    const file = this.files[0];
    if (!file) return;

    uploadText.textContent = `Uploaded: ${file.name}`;

    const audioURL = URL.createObjectURL(file);
    audioPlayer.src = audioURL;
    audioPlayer.classList.remove("hidden");

    resultCard.classList.add("hidden");

    loader.classList.remove("hidden");

    fileInput.disabled = true;

    // 🔥 Animate progress bar
    progressBar.style.width = "0%";

    setTimeout(() => {
        progressBar.style.width = "40%";
    }, 300);

    setTimeout(() => {
        progressBar.style.width = "75%";
    }, 900);

    setTimeout(() => {
        progressBar.style.width = "100%";
    }, 1600);

    // Fake processing
    setTimeout(() => {

        loader.classList.add("hidden");
        resultCard.classList.remove("hidden");
        fileInput.disabled = false;

    }, 2200);
});
