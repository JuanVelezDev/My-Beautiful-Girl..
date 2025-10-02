// Corazones animados
function crearCorazon() {
  const corazon = document.createElement("div");
  corazon.classList.add("corazon");
  corazon.innerHTML = "❤️";
  corazon.style.left = Math.random() * 100 + "vw";
  corazon.style.fontSize = Math.random() * 20 + 20 + "px";
  document.getElementById("corazones").appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, 6000);
}
setInterval(crearCorazon, 250);

// Fotos y frases personalizadas ---- PRIORIDAD ALTA ------
const fotos = [
  { src: "img/img1.jpg", frase: "Mi moco te amo mucho, Felices 2 meses 🦋💖, eres la razón por la que sonrío todos los días ." },
  { src: "img/img2.jpg", frase: "Mi niña preciosa 🐒💞, contigo cada día es una aventura mágica llena de amor y sonrisas 💞💕." },
  { src: "img/img3.jpg", frase: "Mi niña preciosa 💘, gracias por ser mi mejor compañía en este viaje de la vida 🚀💘." },
  { src: "img/img4.jpg", frase: "Quiero todo contigo 💘✨, no tengo ojos para otra mujer 👀❤️. Tú eres mi click, mi destino, mi todooo 🌹🔗." },
  { src: "img/img5.jpg", frase: "Te amoooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo", especial: true }
];

let indice = 0;

const carta = document.getElementById("carta");
const galeria = document.getElementById("galeria");
const imagen = document.getElementById("imagen");
const frase = document.getElementById("frase");
const transicion = document.getElementById("transicion");
const fotoTexto = document.querySelector(".foto-texto");

// Música de fondo
let audio;
let haIniciadoAudio = false;
const botonMusica = document.getElementById("music-toggle");
if (botonMusica) {
  botonMusica.addEventListener("click", async () => {
    try {
      if (!audio) {
        audio = new Audio("audio/song.mp3");
        audio.loop = true;
      }
      if (audio.paused) {
        await audio.play();
        botonMusica.textContent = "🔇 Pausar";
      } else {
        audio.pause();
        botonMusica.textContent = "🔊 Música";
      }
    } catch (e) {
      console.error("No se pudo reproducir el audio:", e);
    }
  });
}

// Función para mostrar transición
function mostrarTransicion(callback) {
  transicion.style.opacity = "1";
  setTimeout(() => {
    callback();
    transicion.style.opacity = "0";
  }, 600);
}

// Evento al hacer clic en carta
carta.addEventListener("click", () => {
  mostrarTransicion(() => {
    carta.classList.add("oculto");
    galeria.classList.remove("oculto");
    indice = 0;
    mostrarFoto();

    // Intentar iniciar música en la primera interacción
    if (!haIniciadoAudio) {
      haIniciadoAudio = true;
      if (!audio) {
        audio = new Audio("audio/song.mp3");
        audio.loop = true;
      }
      audio.play().then(() => {
        if (botonMusica) {
          botonMusica.classList.remove("oculto");
          botonMusica.textContent = "🔇 Pausar";
        }
      }).catch(() => {
        if (botonMusica) {
          botonMusica.classList.remove("oculto");
          botonMusica.textContent = "🔊 Música";
        }
      });
    }
  });
});

// Evento para pasar fotos
galeria.addEventListener("click", () => {
  mostrarTransicion(() => {
    indice++;
    if (indice >= fotos.length) {
      galeria.classList.add("oculto");
      carta.classList.remove("oculto");
    } else {
      mostrarFoto();
    }
  });
});

// Mostrar foto y frase
function mostrarFoto() {
  imagen.src = fotos[indice].src;
  frase.textContent = fotos[indice].frase;

  // Si es la última, aplicamos fondo con palabras
  if (fotos[indice].especial) {
    fotoTexto.classList.add("especial-fondo");
  } else {
    fotoTexto.classList.remove("especial-fondo");
  }
}