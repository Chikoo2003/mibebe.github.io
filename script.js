const btn = document.getElementById('start-btn');
const container = document.getElementById('container-amor');

const frases = ["Te amo", "Me encantas", "Preciosa", "Amor mio", "Amor de mi Vida", "Mi reina"];

const imagenes = [
    "1.png",
    "2.png",
    "3.png"
];

let hueActual = 0;

btn.addEventListener('click', () => {
    document.body.classList.add('animando');
    generarElemento(); 
});

function generarElemento() {
    const esImagen = Math.random() < 0.3;
    
    let elemento; 

    if (esImagen) {
        elemento = document.createElement('img');
        elemento.src = imagenes[Math.floor(Math.random() * imagenes.length)];
        elemento.alt = "Amor"; 

    } else {
        elemento = document.createElement('span');
        elemento.innerText = frases[Math.floor(Math.random() * frases.length)];
        const color = `hsl(${hueActual}, 100%, 60%)`;
        elemento.style.color = color;
        elemento.style.textShadow = `0 0 20px ${color}`;
    }

    const x = (Math.random() * 40 - 20) + 'vw';
    const y = (Math.random() * 40 - 20) + 'vh';
    elemento.style.setProperty('--x', x);
    elemento.style.setProperty('--y', y);
    
    container.appendChild(elemento);
    
    elemento.addEventListener('animationend', () => {
        elemento.remove();
    });
    
    hueActual = (hueActual + 5) % 360; 
    
    const siguienteAparicion = Math.random() * 200 + 100;
    setTimeout(generarElemento, siguienteAparicion);
}