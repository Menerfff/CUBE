const CUBES = document.querySelectorAll('.cube')
const reponse = await fetch('./musiques.json');
const MUSIQUES = await reponse.json();

CUBES.forEach((cube, i) => {
    cube.addEventListener('click', (e) => {
        if (document.querySelector('.musique')) return
        let MUSIQUE = document.createElement('div')
        MUSIQUE.classList.add('musique')

        let OVERLAY = document.createElement('div')
        OVERLAY.classList.add('overlay')
        MUSIQUE.append(OVERLAY)

        let MODALE = document.createElement('div')
        MODALE.classList.add('modale')

        let TITRE = document.createElement('h1')
        TITRE.classList.add('titre')
        TITRE.textContent = MUSIQUES[i].titre
        MODALE.append(TITRE)

        let LIEN = document.createElement('a')
        LIEN.classList.add('lien')
        LIEN.href = MUSIQUES[i].lien
        LIEN.textContent = "OUVRIR LE LIEN"
        MODALE.append(LIEN)

        let FERMETURE = document.createElement('div')
        FERMETURE.classList.add('fermeture')
        let X = document.createElement('span')
        X.textContent = 'X'
        FERMETURE.append(X)
        MODALE.append(FERMETURE)

        FERMETURE.addEventListener('click',(e)=>{
            MUSIQUE.remove();
        })

        OVERLAY.addEventListener('click', (e)=>{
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