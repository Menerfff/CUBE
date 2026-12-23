const res = await fetch('./musiques.json');
export const MUSIQUES = await res.json();

const TEMPLATE = document.createElement('div');
TEMPLATE.classList.add('template');

let c = 0
while (c < 20) {
    const COLUMN = document.createElement('div');
    COLUMN.classList.add('column');
    for (let i = 0; i < MUSIQUES.length*2; i++) {
        const CARD = document.createElement('div');
        COLUMN.appendChild(CARD);
        CARD.classList.add('card');
        const INDEX = (i + c * 7) % MUSIQUES.length;
        CARD.dataset.index = INDEX;
        CARD.style.backgroundImage = `url(${MUSIQUES[INDEX].cover})`;
    }
    TEMPLATE.appendChild(COLUMN)
    c++
}

const DISTANCE = MUSIQUES.length * 160; 
TEMPLATE.style.height = `${DISTANCE - 10}px`;
TEMPLATE.style.setProperty('--distance', `${DISTANCE}px`);

document.body.appendChild(TEMPLATE);