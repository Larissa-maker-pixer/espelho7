const startBtn = document.getElementById("startBtn");
const video = document.getElementById("video");
const canvas = document.getElementById("dirtyCanvas");
const ctx = canvas.getContext("2d");

startBtn.addEventListener("click", async () => {
    // Esconde a tela inicial
    document.getElementById("intro").style.display = "none";

    // Pede câmera SOMENTE após o toque (obrigatório no iPhone)
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user" }, // câmera frontal
            audio: false
        });

        video.srcObject = stream;

        // Ajusta canvas ao tamanho do vídeo
        video.addEventListener("loadedmetadata", () => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            // Preenche o canvas com "sujeira" (exemplo)
            ctx.fillStyle = "rgba(0,0,0,0.8)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        });

    } catch (err) {
        alert("Não foi possível acessar a câmera. Verifique as permissões.");
        console.error(err);
    }
});
