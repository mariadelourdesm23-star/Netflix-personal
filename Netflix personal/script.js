// 🎞️ Carrusel automático y con botones
const carrusel = document.querySelector(".carrusel");
const prevBtn = document.querySelector(".boton.prev");
const nextBtn = document.querySelector(".boton.next");
const desplazamiento = 320;

// Botones manuales
if (carrusel && prevBtn && nextBtn) {
  nextBtn.addEventListener("click", () => {
    if (carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth - 10) {
      carrusel.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      carrusel.scrollBy({ left: desplazamiento, behavior: "smooth" });
    }
  });

  prevBtn.addEventListener("click", () => {
    if (carrusel.scrollLeft <= 0) {
      carrusel.scrollTo({ left: carrusel.scrollWidth, behavior: "smooth" });
    } else {
      carrusel.scrollBy({ left: -desplazamiento, behavior: "smooth" });
    }
  });
}

// Movimiento automático tipo Netflix
let carruselInterval = setInterval(() => {
  if (carrusel && carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth - 5) {
    carrusel.scrollTo({ left: 0, behavior: "smooth" });
  } else if (carrusel) {
    carrusel.scrollBy({ left: 1, behavior: "auto" });
  }
}, 30);

if (carrusel) {
  carrusel.addEventListener("mouseenter", () => clearInterval(carruselInterval));
  carrusel.addEventListener("mouseleave", () => {
    carruselInterval = setInterval(() => {
      if (carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth - 5) {
        carrusel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carrusel.scrollBy({ left: 1, behavior: "auto" });
      }
    }, 30);
  });
}

// 🎬 Modal para reproducir videos
const modal = document.getElementById("modal");
const cerrar = document.querySelector(".cerrar");
const modalVideo = modal ? modal.querySelector("video") : null;

// Botón del banner abre el modal
const btnReproducir = document.getElementById("btnReproducir");
if (btnReproducir && modalVideo) {
  btnReproducir.addEventListener("click", () => {
    modal.style.display = "block";
    modalVideo.src = "video6.mp4"; // tu video destacado
    modalVideo.play();
    musica.play(); // activa música si estaba bloqueada
  });
}

// Cerrar modal
if (cerrar && modalVideo) {
  cerrar.addEventListener("click", () => {
    modal.style.display = "none";
    modalVideo.pause();
  });
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalVideo.pause();
  }
});

// Abrir modal al tocar cualquier mini‑trailer
document.querySelectorAll(".tarjeta video").forEach((video) => {
  video.addEventListener("click", () => {
    modal.style.display = "block";
    modalVideo.src = video.querySelector("source").src;
    modalVideo.play();
  });
});

// 📱 Menú hamburguesa en móvil
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}

// 🔇 Silenciar videos del catálogo
document.querySelectorAll(".tarjeta video").forEach(v => {
  v.muted = true;
  v.volume = 0;
});

// 🖼️ Abrir imágenes en el modal
document.querySelectorAll(".tarjeta img").forEach((img) => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalVideo.style.display = "none"; // ocultar video
    const modalImg = document.createElement("img");
    modalImg.src = img.src;
    modalImg.style.width = "100%";
    modalImg.style.borderRadius = "10px";
    modal.querySelector(".modal-content").appendChild(modalImg);
  });
});

// 🧹 Limpiar modal al cerrar
cerrar.addEventListener("click", () => {
  modal.style.display = "none";
  modal.querySelector(".modal-content img")?.remove();
  modalVideo.pause();
});

// 🎵 Música aleatoria con texto dinámico
const musica = document.getElementById("musicaFondo");
const textoCancion = document.createElement("div");
textoCancion.id = "textoCancion";
document.body.appendChild(textoCancion);

const playlist = [
  { src: "musica/Perfect.mp3", nombre: "Perfect - Ed Sheeran" },
  { src: "musica/Procura.mp3", nombre: "Procura - Chichi Peralta" },
  { src: "musica/Living Proof.mp3", nombre: "Living Proof - Camila Cabello" },
  { src: "musica/Never Be the Same.mp3", nombre: "Never Be the Same - Camila Cabello" },
  { src: "musica/theres nothing hold.mp3", nombre: "There's Nothing Holdin' Me Back - Shawn Mendes" }
];

let lastSong = null;

function elegirCancionAleatoria() {
  let nuevaCancion;
  do {
    nuevaCancion = playlist[Math.floor(Math.random() * playlist.length)];
  } while (nuevaCancion === lastSong);
  lastSong = nuevaCancion;
  return nuevaCancion;
}

// Al cargar la página intenta reproducir
window.addEventListener("load", () => {
  const cancion = elegirCancionAleatoria();
  musica.src = cancion.src;
  musica.play().catch(() => {
    console.log("El navegador bloqueó el autoplay, se activará al tocar la pantalla.");
  });
  textoCancion.textContent = "🎵 Sonando: " + cancion.nombre;
});

// Si el navegador bloquea, se activa con cualquier clic
document.body.addEventListener("click", () => {
  if (musica.paused) {
    musica.play();
  }
});

musica.loop = true;