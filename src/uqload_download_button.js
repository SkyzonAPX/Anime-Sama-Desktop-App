// src/uqload_download_mod.js
(function () {
    // 1️⃣ Recherche du lecteur vidéo sur la page
    const video = document.querySelector( 'video' );
    if (!video) { console.warn( 'uqload_download_mod: aucun lecteur vidéo trouvé.' ); return; }

    // 2️⃣ Récupération de l’URL du fichier vidéo
    let srcUrl = video.src;
    if (!srcUrl) {
        const source = video.querySelector( 'source' );
        if (source) srcUrl = source.src;
    }
    if (!srcUrl) { console.warn( 'uqload_download_mod: URL vidéo non trouvée.' ); return; }

    // 3️⃣ Création du bouton « Télécharger »
    const downloadBtn = document.createElement( 'a' );
    downloadBtn.href = srcUrl;
    downloadBtn.download = video.getAttribute( 'data-filename' ) || 'anime-soma-video.mp4';
    downloadBtn.textContent = 'Télécharger';
    downloadBtn.className = 'uqload-download-btn';
    downloadBtn.style.display = 'inline-block';
    downloadBtn.style.marginTop = '12px';
    downloadBtn.style.padding = '6px 12px';
    downloadBtn.style.background = '#4caf50';
    downloadBtn.style.color = '#fff';
    downloadBtn.style.borderRadius = '4px';
    downloadBtn.style.textDecoration = 'none';
    downloadBtn.style.fontWeight = 'bold';

    // 4️⃣ Insertion du bouton juste après le lecteur vidéo
    video.parentNode.insertBefore( downloadBtn, video.nextSibling );
})();
