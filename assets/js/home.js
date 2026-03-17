function unlockAudio() {
    const yoshiAudio = document.getElementById('yoshiAudio');
    const btn = document.getElementById('audio-unlocker');

    yoshiAudio.play().then(() => {
        yoshiAudio.pause();
        yoshiAudio.currentTime = 0;

        // On ajoute la classe d'animation
        btn.classList.add('fade-out-arcade');

        // On attend la fin de l'animation (500ms) pour supprimer l'élément du DOM
        setTimeout(() => {
            btn.remove();
        }, 500);

    }).catch(error => {
        console.log("Audio bloqué par le navigateur");
    });
}

// Ta fonction de survol existante reste la même
function playYoshiSound() {
    const audio = document.getElementById('yoshiAudio');
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log("Audio encore bloqué"));
    }
}
