document.addEventListener("DOMContentLoaded", () => {

    let mediaRecorder;
    let audioChunks = [];
    let isRecording = false;

    const recordBtn = document.getElementById("recordBtn");
    const audioPlayer = document.getElementById("audioPlayer");
    const loader = document.getElementById("loader");
    const resultCard = document.getElementById("resultCard");

    recordBtn.addEventListener("click", async () => {

        try {

            if (!isRecording) {

                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

                mediaRecorder = new MediaRecorder(stream);
                audioChunks = [];

                mediaRecorder.ondataavailable = event => {
                    audioChunks.push(event.data);
                };

                mediaRecorder.onstop = () => {

                    const blob = new Blob(audioChunks, { type: "audio/webm" });
                    const url = URL.createObjectURL(blob);

                    audioPlayer.src = url;
                    audioPlayer.classList.remove("hidden");

                    loader.classList.remove("hidden");
                    resultCard.classList.add("hidden");

                    setTimeout(() => {
                        loader.classList.add("hidden");
                        resultCard.classList.remove("hidden");
                    }, 2200);
                };

                mediaRecorder.start();

                recordBtn.textContent = "⏹ Stop Recording";
                isRecording = true;

            } else {

                mediaRecorder.stop();

                recordBtn.textContent = "🎤 Start Recording";
                isRecording = false;
            }

        } catch (err) {

            console.error(err);
            alert("Microphone permission denied or unavailable.");

        }

    });

});
