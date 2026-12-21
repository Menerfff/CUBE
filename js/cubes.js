export const MUSIQUES = await (await fetch('./musiques.json')).json();
// --- Constantes ---
const POSITIONS = [
    'translateZ(50px)',
    'rotateY(180deg) translateZ(50px)',
    'rotateY(90deg) translateZ(50px)',
    'rotateY(-90deg) translateZ(50px)',
    'rotateX(90deg) translateZ(50px)',
    'rotateX(-90deg) translateZ(50px)',
];

const aleatoire = (min, max) => Math.random() * (max - min) + min;

// --- Création d'un cube avec ses 6 faces ---
function creerCube(i) {
    const cube = document.createElement('div');
    cube.classList.add('cube');

    cube.style.left = `${aleatoire(0, 90)}vw`;
    cube.style.top = `${aleatoire(0, 90)}vh`;
    // l'orientation de départ passe en variables CSS, utilisées par l'animation
    cube.style.setProperty('--rx', `${aleatoire(0, 360)}deg`);
    cube.style.setProperty('--ry', `${aleatoire(0, 360)}deg`);
    // sens de rotation aléatoire (1 ou -1) sur chaque axe
    cube.style.setProperty('--sens-x', Math.random() < 0.5 ? 1 : -1);
    cube.style.setProperty('--sens-y', Math.random() < 0.5 ? 1 : -1);
    // une teinte par cube (le CSS gère l'éclairage de chaque face)
    cube.style.setProperty('--teinte', Math.floor(aleatoire(0, 360)));
    // durée aléatoire, et délai négatif pour que les cubes ne démarrent pas en même temps
    cube.style.animationDuration = `${aleatoire(3, 10)}s`;
    cube.style.animationDelay = `-${aleatoire(0, 10)}s`;

    // pochette sur les faces (seulement si le morceau en a une)
    if (MUSIQUES[i].cover) {
        cube.style.setProperty('--cover', `url("${MUSIQUES[i].cover}")`);
    }

    POSITIONS.forEach((position) => {
        const face = document.createElement('div');
        face.classList.add('face');
        face.style.transform = position;

        cube.append(face);
    });

    return cube;
}

// --- Initialisation ---
const nombre = /*Number(prompt('Entre un nombre de cubes souhaité : '));*/ 8;
const fragment = document.createDocumentFragment(); // Conteneur temporaire en mémoire

for (let i = 0; i < nombre; i++) {
    fragment.append(creerCube(i));
}

document.body.append(fragment);
