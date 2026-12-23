// --- Constantes --- // 

export const MUSIQUES = await (await fetch('./musiques.json')).json();

const POSITIONS = [
    'translateZ(50px)',
    'rotateY(180deg) translateZ(50px)',
    'rotateY(90deg) translateZ(50px)',
    'rotateY(-90deg) translateZ(50px)',
    'rotateX(90deg) translateZ(50px)',
    'rotateX(-90deg) translateZ(50px)',
];
const DEBUT_INPUT = document.getElementById('debut');
let DEBUT = Number(DEBUT_INPUT.value)-1;
const CURSEUR = document.getElementById('curseur');
const VALEUR = document.getElementById('valeur');
DEBUT_INPUT.max = MUSIQUES.length;
CURSEUR.max = MUSIQUES.length - DEBUT;
VALEUR.max = CURSEUR.max;

const aleatoire = (min, max) => Math.random() * (max - min) + min;

// --- Création d'un cube avec ses 6 faces ---
function creerCube(i) {
    const CUBE = document.createElement('div');
    CUBE.classList.add('cube');
    CUBE.dataset.index = i + DEBUT;

    CUBE.style.left = `${aleatoire(0, 90)}vw`;
    CUBE.style.top = `${aleatoire(0, 90)}vh`;
    // l'orientation de départ passe en variables CSS, utilisées par l'animation
    CUBE.style.setProperty('--rx', `${aleatoire(0, 360)}deg`);
    CUBE.style.setProperty('--ry', `${aleatoire(0, 360)}deg`);
    // sens de rotation aléatoire (1 ou -1) sur chaque axe
    CUBE.style.setProperty('--sens-x', Math.random() < 0.5 ? 1 : -1);
    CUBE.style.setProperty('--sens-y', Math.random() < 0.5 ? 1 : -1);
    // une teinte par cube (le CSS gère l'éclairage de chaque face)
    CUBE.style.setProperty('--teinte', Math.floor(aleatoire(0, 360)));
    // durée aléatoire, et délai négatif pour que les cubes ne démarrent pas en même temps
    CUBE.style.animationDuration = `${aleatoire(3, 10)}s`;
    CUBE.style.animationDelay = `-${aleatoire(0, 10)}s`;

    // pochette sur les faces (seulement si le morceau en a une)
    if (MUSIQUES[i + DEBUT].cover) {
        CUBE.style.setProperty('--cover', `url("${MUSIQUES[i + DEBUT].cover}")`);
    }

    POSITIONS.forEach((position) => {
        const face = document.createElement('div');
        face.classList.add('face');
        face.style.transform = position;

        CUBE.append(face);
    });

    return CUBE;
}

// --- Initialisation ---

function ajusterCubes(n) {
    const CUBES = document.querySelectorAll('.cube');
    for (let i = CUBES.length; i < n; i++) {
        document.body.append(creerCube(i))
    }
    for (let i = CUBES.length - 1; i >= n; i--) {
        CUBES[i].remove()
    }
}

function appliquerNombre(n) {
    n = Math.min(Math.max(Math.round(n) || 1, 1), Number(CURSEUR.max));
    CURSEUR.value = n;
    VALEUR.value = n;
    ajusterCubes(n);
}

CURSEUR.addEventListener('input', () => {
    appliquerNombre(Number(CURSEUR.value));
});

VALEUR.addEventListener('change', () => {
    appliquerNombre(Number(VALEUR.value));
});

DEBUT_INPUT.addEventListener('input', () => {
    DEBUT = Math.min(Math.max(Number(DEBUT_INPUT.value) || 1, 1), MUSIQUES.length)-1;
    CURSEUR.max = MUSIQUES.length - DEBUT;
    VALEUR.value = CURSEUR.value;

    document.querySelectorAll('.cube').forEach((CUBE) => CUBE.remove());
    ajusterCubes(Number(CURSEUR.value));
});

ajusterCubes(Number(CURSEUR.value));
