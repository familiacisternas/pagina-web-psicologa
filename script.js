// LÓGICA INTERACTIVA - BIENPSICO (PSICOLOGÍA & FLORES DE BACH)

document.addEventListener('DOMContentLoaded', () => {

    // 1. BASE DE DATOS PEDAGÓGICA PARA EL TEST EMOCIONAL FLORAL
    const emotionData = {
        ansiedad: {
            title: "Ansiedad, Rumiación Mental y Agitación Interior",
            description: "Sensación constante de anticipación negativa, pensamientos en bucle que impiden dormir, tensión muscular o dificultad para estar en el presente.",
            flores: [
                {
                    nombre: "White Chestnut (Castaño Blanco)",
                    rol: "Paz mental",
                    detalle: "Ideal para la mente hiperactiva y los pensamientos recurrentes o intrusivos."
                },
                {
                    nombre: "Agrimony (Agrimonia)",
                    rol: "Autenticidad interior",
                    detalle: "Para quienes ocultan su ansiedad tras una sonrisa o máscara de alegría exterior."
                },
                {
                    nombre: "Rescue Remedy (Rescate)",
                    rol: "Auxilio inmediato",
                    detalle: "Fórmula de emergencia para crisis de pánico, exámenes o momentos de shock."
                }
            ],
            abordajeClinico: "En psicoterapia trabajamos la identificación de sesgos cognitivos catastróficos, técnicas de respiración diafragmática y regulación del sistema nervioso simpático, permitiendo que las flores faciliten un estado receptivo de serenidad."
        },
        agotamiento: {
            title: "Agotamiento Extremo, Fatiga y Falta de Vitalidad",
            description: "Cansancio físico y mental profundo, sensación de no poder con las responsabilidades diarias, síndrome de 'burnout' o desánimo general.",
            flores: [
                {
                    nombre: "Olive (Olivo)",
                    rol: "Regeneración energética",
                    detalle: "Restaura la vitalidad tras un largo periodo de esfuerzo, estrés continuado o convalecencia."
                },
                {
                    nombre: "Hornbeam (Hojaranzo)",
                    rol: "Impulso para comenzar",
                    detalle: "Combate la fatiga del 'lunes por la mañana' y la postergación por pesadez mental."
                },
                {
                    nombre: "Elm (Olmo)",
                    rol: "Descompresión",
                    detalle: "Para personas muy capaces y responsables que temporalmente se sienten abrumadas por la carga."
                }
            ],
            abordajeClinico: "Evaluamos el establecimiento de límites saludables, la gestión del tiempo y la prevención de la culpa ante el descanso, reconectando con los ritmos biológicos y el autocuidado consciente."
        },
        inseguridad: {
            title: "Dudas Crónicas, Inseguridad y Miedo al Error",
            description: "Dificultad para tomar decisiones, búsqueda compulsiva de aprobación externa, timidez limitante o síndrome del impostor.",
            flores: [
                {
                    nombre: "Cerato (Ceratostigma)",
                    rol: "Confianza en el propio juicio",
                    detalle: "Para quienes siempre preguntan a los demás qué hacer en lugar de confiar en su intuición."
                },
                {
                    nombre: "Larch (Alerce)",
                    rol: "Autoestima y valor",
                    detalle: "Fortalece la confianza para afrontar nuevos retos sin temor anticipado al fracaso."
                },
                {
                    nombre: "Mimulus (Mímulo)",
                    rol: "Coraje sereno",
                    detalle: "Específica para miedos conocidos: hablar en público, enfermedad, soledad o pobreza."
                }
            ],
            abordajeClinico: "Trabajamos el autoconcepto, el diálogo interno compasivo y la validación personal, transformando el perfeccionismo invalidante en una autoexigencia constructiva."
        },
        duelo: {
            title: "Duelo, Pérdida Emocional, Desapego o Culpa",
            description: "Sentimiento de vacío profundo tras una ruptura o fallecimiento, anclaje al pasado, autorreproches o dificultad para aceptar los cambios.",
            flores: [
                {
                    nombre: "Star of Bethlehem (Estrella de Belén)",
                    rol: "Consolador del alma",
                    detalle: "Bálsamo para traumatismos emocionales, shocks recientes o dolores antiguos no cicatrizados."
                },
                {
                    nombre: "Honeysuckle (Madreselva)",
                    rol: "Vivir en el presente",
                    detalle: "Ayuda a soltar la nostalgia del pasado ('cualquier tiempo pasado fue mejor') y abrazar el hoy."
                },
                {
                    nombre: "Pine (Pino)",
                    rol: "Liberación de la culpa",
                    detalle: "Alivia el peso de culparse por situaciones que escapaban al propio control."
                }
            ],
            abordajeClinico: "Acompañamos las fases del duelo sin apresurarlo, brindando un contenedor seguro para validar el dolor y reconstruir un sentido de vida renovado y en paz."
        }
    };

    // 2. RENDERIZAR RESULTADO DEL TEST EMOCIONAL
    const emotionResultContainer = document.getElementById('emotion-result');
    const emotionButtons = document.querySelectorAll('.emotion-tab');

    function renderEmotion(emotionKey) {
        const data = emotionData[emotionKey];
        if (!data || !emotionResultContainer) return;

        let floresHTML = data.flores.map(flor => `
            <div class="bg-white p-4 rounded-xl border border-sand-200 shadow-sm flex flex-col justify-between">
                <div>
                    <span class="inline-block text-[11px] font-bold text-botanical-700 uppercase tracking-wider bg-botanical-50 px-2 py-0.5 rounded border border-botanical-200 mb-1.5">
                        ${flor.rol}
                    </span>
                    <h5 class="font-serif font-bold text-gray-900 text-sm">${flor.nombre}</h5>
                    <p class="text-xs text-gray-600 mt-1 leading-relaxed">${flor.detalle}</p>
                </div>
            </div>
        `).join('');

        emotionResultContainer.innerHTML = `
            <div class="space-y-6">
                <div>
                    <span class="text-xs font-bold text-botanical-600 uppercase tracking-widest block mb-1">Diagnóstico Emocional Orientativo</span>
                    <h3 class="font-serif text-2xl font-bold text-botanical-900">${data.title}</h3>
                    <p class="text-sm text-gray-600 mt-2 leading-relaxed">${data.description}</p>
                </div>

                <div>
                    <h4 class="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">🌿 Esencias Florales Clave para este estado:</h4>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        ${floresHTML}
                    </div>
                </div>

                <div class="bg-white/80 p-4 rounded-xl border-l-4 border-botanical-600 text-xs text-gray-700 leading-relaxed shadow-sm">
                    <strong class="font-bold text-botanical-900 block mb-1">🧠 Integración en Consulta Clínica:</strong>
                    ${data.abordajeClinico}
                </div>

                <div class="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-sand-200">
                    <span class="text-xs text-gray-500">¿Deseas una fórmula formulada a tu medida para este estado?</span>
                    <a href="#contacto" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase text-white bg-botanical-600 hover:bg-botanical-700 transition shadow">
                        Agendar Valoración Personalizada &rarr;
                    </a>
                </div>
            </div>
        `;
    }

    // Inicializar test en la primera opción (ansiedad)
    renderEmotion('ansiedad');

    emotionButtons.forEach(button => {
        button.addEventListener('click', () => {
            emotionButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const emotion = button.getAttribute('data-emotion');
            renderEmotion(emotion);
        });
    });

    // 3. ACORDEÓN PARA PREGUNTAS FRECUENTES (FAQS)
    const faqButtons = document.querySelectorAll('.faq-question');
    faqButtons.forEach(button => {
        button.addEventListener('click', () => {
            const answer = button.nextElementSibling;
            const isOpen = !answer.classList.contains('hidden');

            // Cerrar todas las demás respuestas
            document.querySelectorAll('.faq-answer').forEach(ans => ans.classList.add('hidden'));
            document.querySelectorAll('.faq-question').forEach(btn => btn.classList.remove('active'));

            if (!isOpen) {
                answer.classList.remove('hidden');
                button.classList.add('active');
            }
        });
    });

    // 4. MENÚ MÓVIL (TOGGLE)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Cerrar menú al presionar un enlace
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // 5. MANEJO DEL FORMULARIO DE CONTACTO (WEB3FORMS)
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const formError = document.getElementById('form-error');
    const submitBtn = document.getElementById('contact-submit');

    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            formSuccess.classList.add('hidden');
            if (formError) formError.classList.add('hidden');

            const originalText = submitBtn ? submitBtn.textContent : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Enviando solicitud...';
            }

            try {
                const formData = new FormData(contactForm);
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Accept': 'application/json' },
                    body: formData
                });
                const result = await response.json();

                if (response.ok && result.success) {
                    formSuccess.classList.remove('hidden');
                    contactForm.reset();
                    setTimeout(() => {
                        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 100);
                } else if (formError) {
                    formError.classList.remove('hidden');
                }
            } catch (err) {
                if (formError) formError.classList.remove('hidden');
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });
    }

});

