let velocidad = 1;
let currentUtterance = null;
let wordsData = [];

const textoCuento = `Había una vez una niña llamada Caperucita Roja. Todos la llamaban así porque siempre usaba una hermosa capa roja que le había regalado su abuelita.

Un día, su mamá le pidió llevar una canasta con comida a la casa de su abuelita, que estaba enferma.

Antes de salir, su mamá le dijo que no hablara con extraños y que siguiera siempre el camino seguro.

Mientras caminaba por el bosque, Caperucita se encontró con un lobo muy astuto.

El lobo le preguntó hacia dónde iba y la niña le contó que visitaría a su abuelita.

Entonces, el lobo corrió rápidamente hasta la casa de la abuelita y llegó antes que Caperucita.

Cuando la niña llegó, notó que su abuelita se veía muy extraña.

Finalmente, un leñador ayudó a Caperucita y a su abuelita.

Desde ese día, Caperucita aprendió que debía obedecer los consejos de su familia y tener cuidado con los desconocidos.`;

const cuento = document.getElementById("cuento");

// Prepare spans and text mapping
function inicializarTexto() {
    let html = '';
    const regex = /(\S+)/g;
    let match;
    let lastIdx = 0;
    let index = 0;
    wordsData = [];

    while ((match = regex.exec(textoCuento)) !== null) {
        // Append spaces/newlines
        const betweenText = textoCuento.substring(lastIdx, match.index);
        html += betweenText.replace(/\n/g, '<br>');
        
        html += `<span id="word-${index}" class="palabra-cuento">${match[0]}</span>`;
        
        wordsData.push({
            index: index,
            word: match[0],
            start: match.index,
            end: match.index + match[0].length
        });
        
        lastIdx = regex.lastIndex;
        index++;
    }
    const remainingText = textoCuento.substring(lastIdx);
    html += remainingText.replace(/\n/g, '<br>');
    cuento.innerHTML = html;
}

inicializarTexto();

function highlightWord(charIndex) {
    // Find which word matches the charIndex
    const currentWord = wordsData.find(w => charIndex >= w.start && charIndex < w.end);
    
    // Remove previous highlight
    const spans = cuento.querySelectorAll(".palabra-cuento");
    spans.forEach(s => s.classList.remove("resaltado"));
    
    if (currentWord) {
        const span = document.getElementById(`word-${currentWord.index}`);
        if (span) {
            span.classList.add("resaltado");
            span.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}

function leerTexto() {
    detener();
    
    const voz = new SpeechSynthesisUtterance(textoCuento);
    voz.lang = "es-ES";
    voz.rate = velocidad;
    voz.pitch = 1.2; // Child-friendly slightly higher pitch
    
    // Get Spanish voice if available
    const voces = speechSynthesis.getVoices();
    let vozEspanol = voces.find(v => v.lang.startsWith("es"));
    if (vozEspanol) {
        voz.voice = vozEspanol;
    }
    
    voz.onboundary = function(event) {
        if (event.name === 'word') {
            highlightWord(event.charIndex);
        }
    };
    
    voz.onend = function() {
        // Remove highlighting
        const spans = cuento.querySelectorAll(".palabra-cuento");
        spans.forEach(s => s.classList.remove("resaltado"));
        
        // Show games button!
        const btnJugarContainer = document.getElementById("btn-jugar-container");
        if (btnJugarContainer) {
            btnJugarContainer.style.display = "block";
            btnJugarContainer.scrollIntoView({ behavior: 'smooth' });
        }
    };
    
    currentUtterance = voz;
    speechSynthesis.speak(voz);
}

function velocidadLenta() {
    velocidad = 0.6;
    actualizarEstado("🐢 Velocidad: Lenta");
    if (speechSynthesis.speaking) {
        leerTexto(); // restart with new speed
    }
}

function velocidadNormal() {
    velocidad = 1.0;
    actualizarEstado("😊 Velocidad: Normal");
    if (speechSynthesis.speaking) {
        leerTexto();
    }
}

function velocidadRapida() {
    velocidad = 1.4;
    actualizarEstado("⚡ Velocidad: Rápida");
    if (speechSynthesis.speaking) {
        leerTexto();
    }
}

function detener() {
    speechSynthesis.cancel();
    const spans = cuento.querySelectorAll(".palabra-cuento");
    spans.forEach(s => s.classList.remove("resaltado"));
}

function actualizarEstado(mensaje) {
    const estadoEl = document.getElementById("estado");
    if (estadoEl) {
        estadoEl.textContent = mensaje;
    }
}

speechSynthesis.onvoiceschanged = function() {
    speechSynthesis.getVoices();
};