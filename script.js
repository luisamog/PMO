const modalData = {
    pmo: {
        title: "Guía para Líderes: Gestión del Proyecto (PMO)",
        content: `
            <p><strong>Objetivo:</strong> Garantizar que el proyecto se mantenga dentro de los parámetros de éxito (tiempo, costo, alcance y calidad).</p>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;"><strong>Reportabilidad:</strong> Asegúrate de que el estado del proyecto en las herramientas oficiales esté siempre al día. La visibilidad es confianza.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Gestión de Riesgos:</strong> No esperes a que un riesgo se convierta en problema. Levanta la mano temprano y propón planes de mitigación.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Control de Cambios:</strong> Cualquier desviación del alcance original debe ser documentada y aprobada. Protege la rentabilidad del proyecto.</li>
            </ul>
            <p style="margin-top: 1rem; font-style: italic;">"Como líder, tu rol es ser el guardián de la transparencia y el control."</p>
        `
    },
    dad: {
        title: "Guía para Líderes: Visión del Entregable (Valor)",
        content: `
            <p><strong>Objetivo:</strong> Asegurar que lo que el equipo construye es lo que el negocio realmente necesita.</p>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;"><strong>Roadmap Estratégico:</strong> Mantén el rumbo del proyecto siempre visible y claro para todos los interesados.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Priorización por Valor:</strong> Asegura que el backlog esté enfocado en las tareas que más aportan al negocio.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Mitigación de Riesgos Técnicos:</strong> Identifica dependencias complejas temprano y prioriza su resolución en el backlog.</li>
            </ul>
            <p style="margin-top: 1rem; font-style: italic;">"Liderar el valor significa decir 'no' a lo irrelevante para decir 'sí' al impacto real."</p>
        `
    },
    scrum: {
        title: "Guía para Líderes: Ejecución Ágil (Scrum)",
        content: `
            <p><strong>Objetivo:</strong> Mantener un ritmo sostenible de entrega y adaptabilidad constante.</p>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;"><strong>Sprints Semanales:</strong> En ARKHO preferimos ciclos cortos. Esto nos permite fallar rápido o tener éxito rápido.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Dailies Efectivas:</strong> Asegúrate de que las reuniones diarias no sean reportes de estado, sino sesiones de sincronización para eliminar bloqueos.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Review & Retrospectiva:</strong> Usa estos espacios para demostrar valor real al cliente y para que el equipo aprenda de sus errores.</li>
            </ul>
            <p style="margin-top: 1rem; font-style: italic;">"La agilidad no es ir más rápido, es eliminar lo que nos detiene."</p>
        `
    }
};

function openModal(type) {
    const modal = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    const data = modalData[type];

    if (data) {
        modalBody.innerHTML = `
            <h2 style="color: #2E3D53; margin-bottom: 1.5rem;">${data.title}</h2>
            <div style="font-size: 1.1rem; line-height: 1.7;">${data.content}</div>
        `;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
}

function closeModal() {
    const modal = document.getElementById('detailsModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('detailsModal');
    if (event.target == modal) {
        closeModal();
    }
}
