// Actualización de texto en tiempo real
function sync(inputId, outputId) {
    const input = document.getElementById(inputId);
    const output = document.getElementById(outputId);
    input.addEventListener('input', () => {
        output.innerText = input.value || "...";
    });
}

sync('in-name', 'out-name');
sync('in-contact', 'out-contact');
sync('in-profile', 'out-profile');
sync('in-exp', 'out-exp');
sync('in-edu', 'out-edu');

// Lógica de Foto (Mantiene el redondeo al cargar)
document.getElementById('in-photo').addEventListener('change', function(e) {
    const reader = new FileReader();
    reader.onload = function() {
        document.getElementById('out-photo').src = reader.result;
    }
    if (e.target.files[0]) reader.readAsDataURL(e.target.files[0]);
});

// Competencias con barras visuales
const skillInput = document.getElementById('in-skills');
const skillContainer = document.getElementById('out-skills-container');

skillInput.addEventListener('input', () => {
    const lines = skillInput.value.split('\n').filter(l => l.trim() !== "");
    skillContainer.innerHTML = lines.map(skill => `
        <div class="skill-bar-item">
            <span class="skill-name">${skill}</span>
            <div class="bar-bg"><div class="bar-fill"></div></div>
        </div>
    `).join('');
});

// Función de Descarga PDF
function generatePDF() {
    const element = document.getElementById('cv-document');
    const opt = {
        margin: 0,
        filename: 'Curriculum_SophiaRodenas.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
}