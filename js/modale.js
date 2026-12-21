import { MUSIQUES } from './cubes.js';

const CUBES = document.querySelectorAll('.cube')

CUBES.forEach((cube, i) => {
    cube.addEventListener('click', () => {
        if (document.querySelector('.musique')) return
        let MUSIQUE = document.createElement('div')
        MUSIQUE.classList.add('musique')

        let OVERLAY = document.createElement('div')
        OVERLAY.classList.add('overlay')
        MUSIQUE.append(OVERLAY)

        let MODALE = document.createElement('div')
        MODALE.classList.add('modale')

        if (MUSIQUES[i].cover) {
            let COVER = document.createElement('img')
            COVER.classList.add('cover')
            COVER.src = MUSIQUES[i].cover
            COVER.alt = MUSIQUES[i].titre
            MODALE.append(COVER)

            // même image, utilisée pour le fond flouté
            MODALE.style.setProperty('--cover', `url("${MUSIQUES[i].cover}")`)
        }

        let TITRE = document.createElement('h1')
        TITRE.classList.add('titre')
        TITRE.textContent = MUSIQUES[i].titre
        MODALE.append(TITRE)

        let LECTEUR = document.createElement('iframe')
        LECTEUR.classList.add('lecteur')
        LECTEUR.src = MUSIQUES[i].lien.replace('/track/', '/embed/track/')
        LECTEUR.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
        LECTEUR.loading = 'lazy'
        MODALE.append(LECTEUR)

        let LIEN = document.createElement('a')
        LIEN.classList.add('lien')
        LIEN.href = MUSIQUES[i].lien
        LIEN.target = '_blank'
        LIEN.textContent = "OUVRIR LE LIEN"
        MODALE.append(LIEN)

        let FERMETURE = document.createElement('div')
        FERMETURE.classList.add('fermeture')
        let X = document.createElement('span')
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

    })


});

/*
1/ Modale pop up
2/ Contenu => Titre, durée, liens
3/ Fermeture modale
*/