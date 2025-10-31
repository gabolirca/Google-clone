// Referencias
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const luckyBtn = document.getElementById('lucky-btn');

// Función para redirigir a Google
function searchGoogle() {
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }
}

// Evento: presionar Enter
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    searchGoogle();
  }
});

// Evento: click en "Buscar con Google"
searchBtn.addEventListener('click', searchGoogle);

// Evento: click en "Me siento con suerte"
luckyBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=1`;
  }
});
