// Clave con la que se guardan las recomendaciones en el navegador
const STORAGE_KEY = "portafolio_recomendaciones";

// Lee las recomendaciones guardadas (o una lista vacía si no hay ninguna)
function getSavedRecommendations() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    return [];
  }
}

// Guarda la lista completa de recomendaciones en el navegador
function saveRecommendations(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// Crea el bloque de una recomendación y lo agrega al final de la lista
function renderRecommendation(text, author) {
  var element = document.createElement("div");
  element.setAttribute("class", "recommendation");

  var open = document.createElement("span");
  open.innerHTML = "&#8220;";
  var close = document.createElement("span");
  close.innerHTML = "&#8221;";

  // textContent evita que el texto ingresado se interprete como HTML
  element.appendChild(open);
  element.appendChild(document.createTextNode(" " + text + " "));
  element.appendChild(close);

  if (author) {
    var signature = document.createElement("small");
    signature.setAttribute("class", "author");
    signature.textContent = "— " + author;
    element.appendChild(signature);
  }

  document.getElementById("all_recommendations").appendChild(element);
}

function addRecommendation() {
  // Obtener el mensaje y el nombre (opcional) de la nueva recomendación
  let recommendation = document.getElementById("new_recommendation");
  let name = document.getElementById("recommender_name");

  // Si el usuario escribió una recomendación, mostrar la ventana emergente
  if (recommendation.value != null && recommendation.value.trim() != "") {
    console.log("New recommendation added");
    showPopup(true);

    let text = recommendation.value.trim();
    let author = name ? name.value.trim() : "";

    // Mostrarla en la página y guardarla para que siga ahí al recargar
    renderRecommendation(text, author);
    let saved = getSavedRecommendations();
    saved.push({ text: text, author: author });
    saveRecommendations(saved);

    // Limpiar los campos del formulario
    recommendation.value = "";
    if (name) name.value = "";
  }
}

function showPopup(bool) {
  if (bool) {
    document.getElementById('popup').style.visibility = 'visible'
  } else {
    document.getElementById('popup').style.visibility = 'hidden'
  }
}

// Al cargar la página, volver a mostrar las recomendaciones guardadas
document.addEventListener("DOMContentLoaded", function () {
  getSavedRecommendations().forEach(function (item) {
    renderRecommendation(item.text, item.author);
  });
});

// Cerrar la ventana emergente con la tecla Escape
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") showPopup(false);
});
