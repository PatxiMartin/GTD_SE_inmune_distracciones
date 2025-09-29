// Course Presentation App
class CoursePresentation {
    constructor() {
        this.currentSlide = 0;
        this.slides = [];
        this.totalSlides = 0;
        this.notes = '';
        
        this.init();
    }
    
    init() {
        this.slides = Array.from(document.querySelectorAll('.slide'));
        this.totalSlides = this.slides.length;
        
        this.bindEvents();
        this.updateProgress();
        this.updateNavigation();
        
        // Show initial slide
        this.showSlide(0);
    }
    
    bindEvents() {
        // Navigation buttons
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());
        document.getElementById('prevBtn').addEventListener('click', () => this.prevSlide());
        
        // Start course button
        document.getElementById('startCourse').addEventListener('click', () => this.nextSlide());
        
        // Quick assessment button
        document.getElementById('quickAssessment').addEventListener('click', () => this.showQuickAssessment());
        
        // Sidebar navigation
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach((link, index) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.dataset.section;
                this.navigateToSection(section);
            });
        });
        
        // Notes functionality
        document.getElementById('notesBtn').addEventListener('click', () => this.openNotes());
        document.getElementById('closeNotes').addEventListener('click', () => this.closeNotes());
        document.getElementById('saveNotes').addEventListener('click', () => this.saveNotes());
        document.getElementById('clearNotes').addEventListener('click', () => this.clearNotes());
        document.getElementById('reviewNotes').addEventListener('click', () => this.openNotes());
        
        // Complete course button
        document.getElementById('completeCourse').addEventListener('click', () => this.completeCourse());
        
        // Close modal on background click
        document.getElementById('notesModal').addEventListener('click', (e) => {
            if (e.target.id === 'notesModal') {
                this.closeNotes();
            }
        });
        
        // Interactive elements
        this.bindInteractiveElements();
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                e.preventDefault();
                this.nextSlide();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                this.prevSlide();
            } else if (e.key === 'Escape') {
                this.closeNotes();
            }
        });
    }
    
    bindInteractiveElements() {
        // Quiz interactions
        const quizOptions = document.querySelectorAll('input[type="radio"]');
        quizOptions.forEach(option => {
            option.addEventListener('change', (e) => {
                this.handleQuizAnswer(e);
            });
        });
        
        // Checkbox interactions
        const checkboxes = document.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.handleCheckboxChange(e);
            });
        });
        
        // Text area interactions
        const textareas = document.querySelectorAll('textarea');
        textareas.forEach(textarea => {
            textarea.addEventListener('focus', () => {
                textarea.parentElement.classList.add('focused');
            });
            
            textarea.addEventListener('blur', () => {
                textarea.parentElement.classList.remove('focused');
            });
            
            textarea.addEventListener('input', (e) => {
                this.handleTextInput(e);
            });
        });
        
        // Action card selections
        const actionCards = document.querySelectorAll('.action-card');
        actionCards.forEach(card => {
            card.addEventListener('click', () => {
                const radio = card.querySelector('input[type="radio"]');
                if (radio) {
                    radio.checked = true;
                    this.handleActionSelection(card, radio.value);
                }
            });
        });
    }
    
    showSlide(index) {
        // Hide all slides
        this.slides.forEach(slide => slide.classList.remove('active'));
        
        // Show target slide
        if (index >= 0 && index < this.totalSlides) {
            this.slides[index].classList.add('active');
            this.currentSlide = index;
            
            // Update navigation
            this.updateNavigation();
            this.updateProgress();
            this.updateSidebarHighlight();
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Add entrance animation
            this.animateSlideEntrance();
        }
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.showSlide(this.currentSlide + 1);
        }
    }
    
    prevSlide() {
        if (this.currentSlide > 0) {
            this.showSlide(this.currentSlide - 1);
        }
    }
    
    navigateToSection(sectionId) {
        const slideIndex = this.slides.findIndex(slide => slide.id === sectionId);
        if (slideIndex !== -1) {
            this.showSlide(slideIndex);
        }
    }
    
    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        prevBtn.disabled = this.currentSlide === 0;
        nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
        
        // Update button text for last slide
        if (this.currentSlide === this.totalSlides - 1) {
            nextBtn.textContent = 'Finalizar';
        } else {
            nextBtn.textContent = 'Siguiente →';
        }
    }
    
    updateProgress() {
        const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${Math.round(progress)}%`;
    }
    
    updateSidebarHighlight() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('active'));
        
        const currentSlideId = this.slides[this.currentSlide].id;
        const currentNavLink = document.querySelector(`[data-section="${currentSlideId}"]`);
        if (currentNavLink) {
            currentNavLink.classList.add('active');
        }
    }
    
    animateSlideEntrance() {
        const currentSlideElement = this.slides[this.currentSlide];
        currentSlideElement.style.opacity = '0';
        currentSlideElement.style.transform = 'translateY(20px)';
        
        requestAnimationFrame(() => {
            currentSlideElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            currentSlideElement.style.opacity = '1';
            currentSlideElement.style.transform = 'translateY(0)';
        });
    }
    
    showQuickAssessment() {
        // Create a quick assessment overlay
        const assessment = this.createQuickAssessment();
        document.body.appendChild(assessment);
    }
    
    createQuickAssessment() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'assessmentModal';
        
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Evaluación Rápida</h3>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="quiz-section">
                        <div class="quiz-question">
                            <h4>¿Qué porcentaje de nuestras distracciones son internas?</h4>
                            <div class="quiz-options">
                                <label><input type="radio" name="q1" value="70"> 70%</label>
                                <label><input type="radio" name="q1" value="80"> 80%</label>
                                <label><input type="radio" name="q1" value="90"> 90% ✓</label>
                                <label><input type="radio" name="q1" value="95"> 95%</label>
                            </div>
                        </div>
                        
                        <div class="quiz-question">
                            <h4>¿Cuánto tiempo se necesita para recuperar la concentración plena?</h4>
                            <div class="quiz-options">
                                <label><input type="radio" name="q2" value="10-15"> 10-15 minutos</label>
                                <label><input type="radio" name="q2" value="15-20"> 15-20 minutos</label>
                                <label><input type="radio" name="q2" value="23-25"> 23-25 minutos ✓</label>
                                <label><input type="radio" name="q2" value="30-35"> 30-35 minutos</label>
                            </div>
                        </div>
                        
                        <div class="quiz-question">
                            <h4>¿Cada cuánto tiempo salta la mente entre tareas?</h4>
                            <div class="quiz-options">
                                <label><input type="radio" name="q3" value="30"> 30 segundos</label>
                                <label><input type="radio" name="q3" value="47"> 47 segundos ✓</label>
                                <label><input type="radio" name="q3" value="60"> 60 segundos</label>
                                <label><input type="radio" name="q3" value="90"> 90 segundos</label>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn--secondary" onclick="this.closest('.modal').remove()">Cerrar</button>
                    <button class="btn btn--primary" onclick="CourseApp.evaluateAssessment()">Ver Resultados</button>
                </div>
            </div>
        `;
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        return modal;
    }
    
    evaluateAssessment() {
        const modal = document.getElementById('assessmentModal');
        const answers = {
            q1: modal.querySelector('input[name="q1"]:checked')?.value,
            q2: modal.querySelector('input[name="q2"]:checked')?.value,
            q3: modal.querySelector('input[name="q3"]:checked')?.value
        };
        
        let score = 0;
        if (answers.q1 === '90') score++;
        if (answers.q2 === '23-25') score++;
        if (answers.q3 === '47') score++;
        
        const percentage = (score / 3) * 100;
        let message = '';
        
        if (percentage >= 80) {
            message = '¡Excelente! Ya tienes una base sólida sobre gestión de la atención.';
        } else if (percentage >= 60) {
            message = 'Buen conocimiento. Este curso te ayudará a perfeccionar tus habilidades.';
        } else {
            message = 'Perfecto momento para aprender. Este curso será muy valioso para ti.';
        }
        
        this.showAssessmentResults(score, message);
        modal.remove();
    }
    
    showAssessmentResults(score, message) {
        const resultModal = document.createElement('div');
        resultModal.className = 'modal';
        
        resultModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Resultados de la Evaluación</h3>
                    <button class="modal-close" onclick="this.remove()">&times;</button>
                </div>
                <div class="modal-body">
                    <div style="text-align: center; padding: 20px;">
                        <div class="stat-highlight">
                            <span class="big-number">${score}/3</span>
                            <p>respuestas correctas</p>
                        </div>
                        <p style="font-size: 18px; margin: 20px 0;">${message}</p>
                        <button class="btn btn--primary" onclick="CourseApp.showSlide(1); this.closest('.modal').remove();">
                            Comenzar Curso
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        resultModal.addEventListener('click', (e) => {
            if (e.target === resultModal) {
                resultModal.remove();
            }
        });
        
        document.body.appendChild(resultModal);
    }
    
    handleQuizAnswer(e) {
        const questionContainer = e.target.closest('.quiz-question');
        const feedback = questionContainer.querySelector('.quiz-feedback');
        
        if (feedback) {
            feedback.remove();
        }
        
        // Add visual feedback
        const selectedLabel = e.target.closest('label');
        const allLabels = questionContainer.querySelectorAll('label');
        
        allLabels.forEach(label => {
            label.classList.remove('selected');
        });
        
        selectedLabel.classList.add('selected');
        
        // Add some encouraging feedback
        const feedbackElement = document.createElement('div');
        feedbackElement.className = 'quiz-feedback';
        feedbackElement.innerHTML = '<p style="color: var(--color-primary); margin-top: 10px; font-style: italic;">✓ Respuesta registrada</p>';
        
        questionContainer.appendChild(feedbackElement);
    }
    
    handleCheckboxChange(e) {
        const checkbox = e.target;
        const label = checkbox.closest('.checkbox-item');
        
        if (checkbox.checked) {
            label.classList.add('checked');
            // Add a small celebration effect
            this.addCheckboxEffect(checkbox);
        } else {
            label.classList.remove('checked');
        }
        
        this.updateChecklistProgress();
    }
    
    addCheckboxEffect(checkbox) {
        const effect = document.createElement('span');
        effect.textContent = '✨';
        effect.style.position = 'absolute';
        effect.style.fontSize = '20px';
        effect.style.pointerEvents = 'none';
        effect.style.animation = 'checkboxSparkle 0.6s ease-out forwards';
        
        checkbox.parentElement.style.position = 'relative';
        checkbox.parentElement.appendChild(effect);
        
        setTimeout(() => effect.remove(), 600);
    }
    
    updateChecklistProgress() {
        const currentSlide = this.slides[this.currentSlide];
        const checkboxes = currentSlide.querySelectorAll('input[type="checkbox"]');
        const checkedBoxes = currentSlide.querySelectorAll('input[type="checkbox"]:checked');
        
        if (checkboxes.length > 0) {
            const progress = (checkedBoxes.length / checkboxes.length) * 100;
            
            let progressBar = currentSlide.querySelector('.checklist-progress');
            if (!progressBar && checkboxes.length > 2) {
                progressBar = document.createElement('div');
                progressBar.className = 'checklist-progress';
                progressBar.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 10px; margin-top: 15px; padding: 10px; background: var(--color-bg-1); border-radius: 6px;">
                        <span style="font-size: 14px;">Progreso:</span>
                        <div style="flex: 1; height: 6px; background: var(--color-secondary); border-radius: 3px; overflow: hidden;">
                            <div class="progress-fill" style="height: 100%; background: var(--color-success); width: ${progress}%; transition: width 0.3s ease;"></div>
                        </div>
                        <span style="font-size: 14px; color: var(--color-text-secondary);">${Math.round(progress)}%</span>
                    </div>
                `;
                
                const checklistSection = currentSlide.querySelector('.checklist, .checkbox-group');
                if (checklistSection) {
                    checklistSection.parentElement.appendChild(progressBar);
                }
            } else if (progressBar) {
                const fill = progressBar.querySelector('.progress-fill');
                const text = progressBar.querySelector('span:last-child');
                if (fill) fill.style.width = `${progress}%`;
                if (text) text.textContent = `${Math.round(progress)}%`;
            }
        }
    }
    
    handleTextInput(e) {
        const textarea = e.target;
        const container = textarea.closest('.form-group');
        
        if (textarea.value.length > 0) {
            container.classList.add('has-content');
        } else {
            container.classList.remove('has-content');
        }
        
        // Auto-resize textarea
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    }
    
    handleActionSelection(card, value) {
        // Remove previous selections
        const allCards = document.querySelectorAll('.action-card');
        allCards.forEach(c => c.classList.remove('selected'));
        
        // Highlight selected card
        card.classList.add('selected');
        
        // Show commitment section
        const commitmentSection = document.querySelector('.commitment-section');
        if (commitmentSection) {
            commitmentSection.style.display = 'block';
            commitmentSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        // Update commitment text based on selection
        this.updateCommitmentText(value);
    }
    
    updateCommitmentText(actionValue) {
        const commitmentTextarea = document.querySelector('.commitment-section textarea');
        if (commitmentTextarea) {
            let placeholderText = '';
            
            switch (actionValue) {
                case 'notifications':
                    placeholderText = 'Me comprometo a desactivar todas las notificaciones no esenciales de mi móvil y ordenador. Esta semana voy a revisar cada aplicación y mantener solo las notificaciones realmente importantes...';
                    break;
                case 'time-blocks':
                    placeholderText = 'Me comprometo a programar bloques específicos para trabajo profundo en mi calendario. Esta semana voy a reservar al menos 2 bloques de 90 minutos cada uno...';
                    break;
                case 'team-conversation':
                    placeholderText = 'Me comprometo a conversar con mi equipo sobre las interrupciones. Esta semana voy a hablar con mis compañeros para establecer señales claras de cuándo puedo ser interrumpido...';
                    break;
                case 'workspace':
                    placeholderText = 'Me comprometo a organizar mi espacio de trabajo eliminando distracciones. Esta semana voy a mantener mi mesa despejada y colocar el móvil fuera de vista...';
                    break;
                case 'ritual':
                    placeholderText = 'Me comprometo a crear un ritual personal que active mi modo trabajo profundo. Esta semana voy a experimentar con auriculares, música específica o algún otro elemento que me ayude a concentrarme...';
                    break;
                case 'weekly-review':
                    placeholderText = 'Me comprometo a implementar una revisión semanal de 15 minutos. Cada viernes por la tarde voy a definir mis 3 prioridades principales para la siguiente semana...';
                    break;
            }
            
            commitmentTextarea.placeholder = placeholderText;
        }
    }
    
    openNotes() {
        const modal = document.getElementById('notesModal');
        const notesTextarea = document.getElementById('personalNotes');
        
        modal.classList.remove('hidden');
        notesTextarea.focus();
        
        // Load existing notes from the textarea if any
        this.notes = notesTextarea.value || '';
    }
    
    closeNotes() {
        const modal = document.getElementById('notesModal');
        modal.classList.add('hidden');
    }
    
    saveNotes() {
        const notesTextarea = document.getElementById('personalNotes');
        this.notes = notesTextarea.value;
        
        // Show feedback
        const saveBtn = document.getElementById('saveNotes');
        const originalText = saveBtn.textContent;
        
        saveBtn.textContent = '✓ Guardado';
        saveBtn.classList.add('success');
        
        setTimeout(() => {
            saveBtn.textContent = originalText;
            saveBtn.classList.remove('success');
        }, 2000);
    }
    
    clearNotes() {
        if (confirm('¿Estás seguro de que quieres limpiar todas las notas?')) {
            const notesTextarea = document.getElementById('personalNotes');
            notesTextarea.value = '';
            this.notes = '';
        }
    }
    
    completeCourse() {
        const completionModal = document.createElement('div');
        completionModal.className = 'modal';
        
        const totalInputs = document.querySelectorAll('textarea, input[type="checkbox"]:checked, input[type="radio"]:checked').length;
        
        completionModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>🎉 ¡Curso Completado!</h3>
                    <button class="modal-close" onclick="this.remove()">&times;</button>
                </div>
                <div class="modal-body">
                    <div style="text-align: center; padding: 20px;">
                        <div class="completion-stats">
                            <div class="stat-highlight">
                                <span class="big-number">100%</span>
                                <p>Curso completado</p>
                            </div>
                            
                            <div class="summary-grid" style="margin: 30px 0;">
                                <div class="summary-item">
                                    <span class="summary-number">${totalInputs}</span>
                                    <p>interacciones realizadas</p>
                                </div>
                                <div class="summary-item">
                                    <span class="summary-number">8</span>
                                    <p>secciones completadas</p>
                                </div>
                                <div class="summary-item">
                                    <span class="summary-number">3</span>
                                    <p>estrategias aprendidas</p>
                                </div>
                                <div class="summary-item">
                                    <span class="summary-number">1</span>
                                    <p>compromiso de acción</p>
                                </div>
                            </div>
                            
                            <div style="background: var(--color-bg-3); padding: 20px; border-radius: 12px; margin: 20px 0;">
                                <h4>Recuerda:</h4>
                                <p style="font-size: 16px; color: var(--color-text);">
                                    Tu atención es mucho más valiosa que el tiempo y la energía, porque sin ella, ambos se pierden.
                                </p>
                            </div>
                            
                            <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; margin-top: 20px;">
                                <button class="btn btn--primary" onclick="CourseApp.downloadSummary()">
                                    📄 Descargar Resumen
                                </button>
                                <button class="btn btn--secondary" onclick="CourseApp.showSlide(0); this.closest('.modal').remove();">
                                    🔄 Revisar Curso
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        completionModal.addEventListener('click', (e) => {
            if (e.target === completionModal) {
                completionModal.remove();
            }
        });
        
        document.body.appendChild(completionModal);
    }
    
    downloadSummary() {
        const summary = this.generateCourseSummary();
        const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Resumen_Curso_Gestion_Atencion.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    generateCourseSummary() {
        const date = new Date().toLocaleDateString('es-ES');
        
        let summary = `INTERRUPCIONES: GESTIÓN DE LA ATENCIÓN SIN ESTRÉS
Episodio 315 - Nir Eyal "Inmune a la distracción"
Fecha de finalización: ${date}

=== CONCEPTOS CLAVE ===

1. ESTADÍSTICAS IMPORTANTES:
   • 90% de nuestras distracciones son INTERNAS
   • Se necesitan 23-25 minutos para recuperar la concentración plena
   • La mente salta entre tareas cada 47 segundos

2. AKRASIA Y PROCRASTINACIÓN:
   • Akrasia (griego): "falta de dominio sobre uno mismo"
   • Todo lo que haces es intentar escapar del MALESTAR
   • Solo hay 2 tipos de acciones: TRACCIÓN y DISTRACCIÓN

3. UNA VIDA INDISTRAIBLE:
   • Te convierte en la persona que HACE LO QUE DICE QUE VA A HACER
   • "No puedes llamar a algo una distracción si no sabes DE QUÉ TE DISTRAE"

=== LAS 3 ESTRATEGIAS PRINCIPALES ===

ESTRATEGIA 1: ELIMINAR DISTRACCIONES FÁCILES
• Cerrar puertas durante trabajo profundo
• Mantener mesa despejada - el cerebro se fija en "lo extraordinario"
• Móvil fuera de vista y alcance
• Desactivar notificaciones no esenciales
• Usar auriculares como señal de "no molestar"
• Establecer horarios específicos para email
• Comunicar reglas de interrupción al equipo
• Recordar: "CUANDO TODO ES URGENTE, NADA ES URGENTE"

ESTRATEGIA 2: RECORDAR OBJETIVOS Y PRIORIDADES
• Pregunta diaria: ¿Cuál es tu TMI (Tarea Más Importante)?
• Revisión semanal: 15 minutos para definir 3 prioridades
• Hacer visibles los objetivos (post-it, fondos de pantalla)
• Más grave que distraerse es invertir atención en tareas irrelevantes
• "Si todo es importante, nada lo es"

ESTRATEGIA 3: OPTIMIZAR LA MENTALIDAD
• Identificar qué te dispersa y por qué (20 min semanales de reflexión)
• Conversar con quienes más te interrumpen
• Crear rituales de flujo (música, aromas, espacios específicos)
• Manejar la incomodidad en lugar de escapar de ella
• Planificar bloques de tiempo protegidos

=== MI COMPROMISO DE ACCIÓN ===\n\n`;

        // Add selected action and commitment if available
        const selectedAction = document.querySelector('input[name="main-action"]:checked');
        const commitmentText = document.querySelector('.commitment-section textarea')?.value;
        
        if (selectedAction) {
            const actionTexts = {
                'notifications': 'Silenciar notificaciones no esenciales',
                'time-blocks': 'Agendar bloques de tiempo protegidos',
                'team-conversation': 'Conversar con el equipo sobre interrupciones',
                'workspace': 'Organizar espacio de trabajo',
                'ritual': 'Crear ritual de trabajo profundo',
                'weekly-review': 'Implementar revisión semanal'
            };
            
            summary += `Acción elegida: ${actionTexts[selectedAction.value]}\n\n`;
        }
        
        if (commitmentText && commitmentText.trim()) {
            summary += `Mi compromiso específico:\n${commitmentText}\n\n`;
        }
        
        // Add notes if any
        if (this.notes && this.notes.trim()) {
            summary += `=== MIS NOTAS DEL CURSO ===\n${this.notes}\n\n`;
        }
        
        summary += `=== MENSAJE FINAL ===
Tu atención es mucho más valiosa que el tiempo y la energía, porque sin ella, ambos se pierden.

=== PRÓXIMOS PASOS ===
1. Implementar la acción elegida en las próximas 24 horas
2. Programar primera revisión semanal para este viernes
3. Evaluar progreso después de una semana

¡Felicidades por completar el curso!`;

        return summary;
    }
}

// CSS for additional interactive effects
const additionalStyles = `
<style>
@keyframes checkboxSparkle {
    0% { opacity: 1; transform: scale(1) translateY(0); }
    50% { opacity: 0.7; transform: scale(1.2) translateY(-5px); }
    100% { opacity: 0; transform: scale(0.8) translateY(-10px); }
}

.checkbox-item.checked {
    background-color: var(--color-bg-3);
    border-radius: var(--radius-base);
}

.form-group.focused {
    transform: translateY(-1px);
    transition: transform 0.2s ease;
}

.form-group.has-content .form-label {
    color: var(--color-primary);
    font-weight: var(--font-weight-semibold);
}

.quiz-options label.selected {
    background-color: var(--color-bg-1);
    border-radius: var(--radius-base);
    font-weight: var(--font-weight-medium);
}

.action-card.selected {
    border-color: var(--color-primary);
    background: var(--color-bg-1);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
}

.btn.success {
    background: var(--color-success) !important;
    color: var(--color-white) !important;
}

.slide {
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.commitment-section {
    display: none;
}

.commitment-section.show {
    display: block;
    animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.completion-stats {
    animation: celebration 0.6s ease-out;
}

@keyframes celebration {
    0% { transform: scale(0.9); opacity: 0; }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); opacity: 1; }
}
</style>
`;

// Add the additional styles
document.head.insertAdjacentHTML('beforeend', additionalStyles);

// Initialize the application
const CourseApp = new CoursePresentation();

// Make it globally available for event handlers
window.CourseApp = CourseApp;