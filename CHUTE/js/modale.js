import { MUSIQUES } from './chute.js';

document.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return
    const CARD = e.target.closest('.card')
    if (!CARD) return

    const i = Number(CARD.dataset.index)
    if (document.querySelector('.musique')) return
    const MUSIQUE = document.createElement('div')
    MUSIQUE.classList.add('musique')

    const OVERLAY = document.createElement('div')
    OVERLAY.classList.add('overlay')
    MUSIQUE.append(OVERLAY)

    const MODALE = document.createElement('div')
    MODALE.classList.add('modale')

    if (MUSIQUES[i].cover) {
        const COVER = document.createElement('div')
        COVER.classList.add('cover')
        COVER.style.backgroundImage = `url("${MUSIQUES[i].cover}")`
        COVER.setAttribute('role', 'img')
        COVER.setAttribute('aria-label', MUSIQUES[i].titre)
        MODALE.append(COVER)

        // même image, utilisée pour le fond flouté
        MODALE.style.setProperty('--cover', `url("${MUSIQUES[i].cover}")`)
    }

    const TITRE = document.createElement('h1')
    TITRE.classList.add('titre')
    TITRE.textContent = MUSIQUES[i].titre
    MODALE.append(TITRE)

    // lecteur et lien : seulement si le morceau a un lien
    if (MUSIQUES[i].lien) {
        const LECTEUR = document.createElement('iframe')
        LECTEUR.classList.add('lecteur')
        LECTEUR.src = MUSIQUES[i].lien.replace('/track/', '/embed/track/')
        LECTEUR.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
        LECTEUR.loading = 'lazy'
        MODALE.append(LECTEUR)

        const LIEN = document.createElement('a')
        LIEN.classList.add('lien')
        LIEN.href = MUSIQUES[i].lien
        LIEN.target = '_blank'
        LIEN.textContent = "OUVRIR LE LIEN"
        MODALE.append(LIEN)
    }

    const FERMETURE = document.createElement('div')
    FERMETURE.classList.add('fermeture')
    const X = document.createElement('span')
    X.textContent = 'X'
    FERMETURE.append(X)
    MODALE.append(FERMETURE)

    FERMETURE.addEventListener('click', () => {
        MUSIQUE.remove();
    })

    OVERLAY.addEventListener('click', () => {
        MUSIQUE.remove();
    })

    MUSIQUE.append(MODALE)

    document.body.append(MUSIQUE)

});