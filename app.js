const routines = {
    calisthenia: {
        sessions: {
            'A': {
                name: 'Sesión A',
                subtitle: 'Torso Fuerza y Tensión',
                exercises: [
                    { name: 'Dominadas de Arquero', sets: '4', reps: '4-6 p/b', rir: '1-2', tempo: '3-0-1-0', notes: 'Si no llegas, alterna con dominadas pronas estrictas lentas.' },
                    { name: 'Flexiones Pseudo-Plancha', sets: '4', reps: '6-10', rir: '1-2', tempo: '3-1-1-0', notes: 'Manos a altura de caderas, dedos hacia atrás.' },
                    { name: 'HSPU Asistidas en Pared', sets: '3', reps: '5-8', rir: '2', tempo: '3-0-1-0', notes: 'Si es muy duro: Pike Push-ups con pies elevados.' },
                    { name: 'Remo Invertido', sets: '4', reps: '8-12', rir: '1-2', tempo: '2-1-1-1', notes: 'Cuerpo lo más paralelo al suelo posible.' },
                    { name: 'Toes-to-Bar / Knee Raises', sets: '3', reps: '8-12', rir: '1', tempo: 'Control', notes: 'Sin balanceo, movimiento puro de core.' },
                    { name: 'Rotación externa con botella', sets: '2', reps: '15 p/l', rir: '3', tempo: 'Lento', notes: 'Prehab de hombro, no saltar.' }
                ]
            },
            'B': {
                name: 'Sesión B',
                subtitle: 'Pierna Fuerza Unilateral',
                exercises: [
                    { name: 'Pistol Squat', sets: '4', reps: '5-8 p/p', rir: '1-2', tempo: '3-1-1-0', notes: 'Usa marco de puerta o Shrimp Squat si hace falta.' },
                    { name: 'Curl Nórdico (excéntrico)', sets: '4', reps: '4-6', rir: '1-2', tempo: '5-0-X-0', notes: 'Bajada de 4-5 seg, sube ayudándote con las manos.' },
                    { name: 'Búlgara con tempo', sets: '3', reps: '8-12 p/p', rir: '1-2', tempo: '3-1-1-0', notes: 'Pie trasero en silla.' },
                    { name: 'Hip Thrust a una pierna', sets: '3', reps: '12-15 p/p', rir: '1-2', tempo: '2-2-1-0', notes: 'Pausa de 2 seg arriba.' },
                    { name: 'Elevación de talón a una pierna', sets: '4', reps: '15-20 p/p', rir: '0-1', tempo: '2-1-1-2', notes: 'Borde de escalón, estiramiento profundo.' }
                ]
            },
            'C': {
                name: 'Sesión C',
                subtitle: 'Torso Hipertrofia y Stress',
                exercises: [
                    { name: 'Dominadas Supinas', sets: '4', reps: '8-12', rir: '1-2', tempo: '2-0-1-1', notes: 'Pausa 1 seg arriba, contracción máxima bíceps.' },
                    { name: 'Flexiones con Déficit', sets: '4', reps: '12-15', rir: '1-2', tempo: '3-1-1-0', notes: 'Pecho por debajo de las manos (libros/ladrillos).' },
                    { name: 'Remo en Mesa (supino)', sets: '4', reps: '12-15', rir: '1-2', tempo: '2-2-1-0', notes: 'Pausa isométrica 2 seg arriba.' },
                    { name: 'Pike Push-ups (pies silla)', sets: '3', reps: '10-15', rir: '1-2', tempo: '3-0-1-0', notes: 'Trípode mecánico abajo.' },
                    { name: 'L-Sit (sillas o suelo)', sets: '3', reps: '15-30s', rir: '1-2', tempo: 'ISO', notes: 'Si no aguantas, haz Tuck L-sit.' },
                    { name: 'Excéntricos de muñeca', sets: '2', reps: '12 p/l', rir: '3', tempo: '5-0-1-0', notes: 'Prehab de codo, vital para dominadas.' }
                ]
            },
            'D': {
                name: 'Sesión D',
                subtitle: 'Pierna Volumen y Pliometría',
                exercises: [
                    { name: 'Saltos al cajón / Verticales', sets: '4', reps: '6-8', rir: '2-3', tempo: 'Explo', notes: 'Calidad > Cantidad. NO al fallo.' },
                    { name: 'Step-ups altos a silla', sets: '3', reps: '10-12 p/p', rir: '1-2', tempo: '2-0-1-0', notes: 'No impulses con la pierna de abajo.' },
                    { name: 'Sliding Leg Curl (toalla)', sets: '4', reps: '10-15', rir: '1-2', tempo: '2-1-2-0', notes: 'Caderas elevadas todo el rato.' },
                    { name: 'Zancadas inversas con pausa', sets: '3', reps: '12-15 p/p', rir: '1-2', tempo: '2-2-1-0', notes: 'Pausa 2 seg abajo.' },
                    { name: 'Hollow Body Hold', sets: '3', reps: '30-45s', rir: '1-2', tempo: 'ISO', notes: 'Lumbares pegadas al suelo.' }
                ]
            },
            'REST': { name: 'Descanso Activo', subtitle: 'Recuperación y Movilidad', exercises: [] }
        },
        calendar: [
            { date: 8, month: 'May', dayName: 'Vie', session: 'A' },
            { date: 9, month: 'May', dayName: 'Sáb', session: 'REST' },
            { date: 10, month: 'May', dayName: 'Dom', session: 'REST' },
            { date: 11, month: 'May', dayName: 'Lun', session: 'B' },
            { date: 12, month: 'May', dayName: 'Mar', session: 'C' },
            { date: 13, month: 'May', dayName: 'Mié', session: 'REST' },
            { date: 14, month: 'May', dayName: 'Jue', session: 'D' },
            { date: 15, month: 'May', dayName: 'Vie', session: 'A' },
            { date: 16, month: 'May', dayName: 'Sáb', session: 'REST' },
            { date: 17, month: 'May', dayName: 'Dom', session: 'REST' },
            { date: 18, month: 'May', dayName: 'Lun', session: 'B' },
            { date: 19, month: 'May', dayName: 'Mar', session: 'C' },
            { date: 20, month: 'May', dayName: 'Mié', session: 'REST' },
            { date: 21, month: 'May', dayName: 'Jue', session: 'D' },
            { date: 22, month: 'May', dayName: 'Vie', session: 'A', deload: true }
        ],
        volumeStats: [
            { label: 'Pectoral', value: '~12' },
            { label: 'Espalda (V)', value: '~8' },
            { label: 'Espalda (H)', value: '~8' },
            { label: 'Deltoides', value: '~12' },
            { label: 'Cuádriceps', value: '~14' },
            { label: 'Isquios', value: '~11' },
            { label: 'Bíceps', value: '~16' },
            { label: 'Tríceps', value: '~14' },
        ],
        info: [
            { title: 'Reglas de Progresión', content: 'Doble progresión: intenta llegar al techo del rango de reps con RIR 1 antes de subir dificultad. Como solo son 2 semanas, prioriza subir reps.' },
            { title: 'Autorregulación', content: 'Si llegas con mal sueño o fatiga acumulada, resta una serie al último ejercicio de cada bloque. No comprometas la técnica.' },
            { title: 'Consideraciones Finales', content: '<b>Proteína:</b> 1.8-2.2 g/kg (140-165g). <b>Sueño:</b> 7-9 horas. No saltes los excéntricos de muñeca.' },
            { title: 'Transición Post-22 Mayo', content: 'Al tener barras paralelas, mete dips lastrados y muscle-ups. Reduce las flexiones pseudo-plancha como ejercicio principal.' }
        ]
    },
    postural: {
        sessions: {
            'DAILY': {
                name: 'Rutina Postural Diaria',
                subtitle: '15 min de alineación y salud',
                exercises: [
                    { name: 'Respiración diafragmática', sets: '1', reps: '2 min', rir: 'N/A', tempo: '4-0-6-0', notes: 'Inhala nariz 4s, exhala boca 6s. Mano en abdomen.' },
                    { name: 'McGill Curl-Up', sets: '3 (Pirámide)', reps: '8-6-4 reps', rir: 'N/A', tempo: '8s ISO', notes: 'Manos bajo lumbar, eleva cabeza mínimamente.' },
                    { name: 'Side Plank', sets: '3 (Pirámide)', reps: '8-6-4 reps', rir: 'N/A', tempo: '8s ISO', notes: 'Por cada lado. Cuerpo recto.' },
                    { name: 'Bird-Dog', sets: '3 (Pirámide)', reps: '8-6-4 reps', rir: 'N/A', tempo: '8s ISO', notes: 'Alternando lados. Tronco inmóvil.' },
                    { name: 'Cat-Camel', sets: '1', reps: '10-12 cic', rir: 'N/A', tempo: 'Lento', notes: 'Movilidad, no estiramiento forzado.' },
                    { name: 'Extensión McKenzie (Press-Up)', sets: '1', reps: '10 reps', rir: 'N/A', tempo: 'Lento', notes: 'Pelvis pegada al suelo.' },
                    { name: 'Estiramiento Pectoral', sets: '1', reps: '30s p/l', rir: 'N/A', tempo: 'Fijo', notes: 'En marco de puerta, codo a 90°.' },
                    { name: 'Remo con banda / Wall Angels', sets: '1', reps: '12-15 reps', rir: 'N/A', tempo: '2-1-2-1', notes: 'Junta escápulas, no encojas hombros.' },
                    { name: 'Chin Tucks (Retracción)', sets: '1', reps: '10-12 reps', rir: 'N/A', tempo: '5s ISO', notes: 'Haz "papada", no bajes la barbilla.' },
                    { name: 'Masaje ECM y escalenos', sets: '1', reps: '30s p/l', rir: 'N/A', tempo: 'Manual', notes: 'Masajea lateral del cuello suavemente.' },
                    { name: 'Extensión torácica sentada', sets: '1', reps: '30 seg', rir: 'N/A', tempo: 'Lento', notes: 'Manos nuca, abre pecho hacia atrás.' },
                    { name: 'Postura Pared (Reseteo)', sets: '1', reps: '1 min', rir: 'N/A', tempo: 'Fijo', notes: 'Talones, glúteo, escápula y nuca contra pared.' }
                ]
            },
            'REST': { name: 'Descanso de Fin de Semana', subtitle: 'Mantén consciencia postural', exercises: [] }
        },
        calendar: [
            { date: 11, month: 'May', dayName: 'Lun', session: 'DAILY' },
            { date: 12, month: 'May', dayName: 'Mar', session: 'DAILY' },
            { date: 13, month: 'May', dayName: 'Mié', session: 'DAILY' },
            { date: 14, month: 'May', dayName: 'Jue', session: 'DAILY' },
            { date: 15, month: 'May', dayName: 'Vie', session: 'DAILY' },
            { date: 16, month: 'May', dayName: 'Sáb', session: 'REST' },
            { date: 17, month: 'May', dayName: 'Dom', session: 'REST' },
            { date: 18, month: 'May', dayName: 'Lun', session: 'DAILY' },
            { date: 19, month: 'May', dayName: 'Mar', session: 'DAILY' },
            { date: 20, month: 'May', dayName: 'Mié', session: 'DAILY' },
            { date: 21, month: 'May', dayName: 'Jue', session: 'DAILY' },
            { date: 22, month: 'May', dayName: 'Vie', session: 'DAILY' }
        ],
        volumeStats: [
            { label: 'Tiempo total', value: '15 min' },
            { label: 'Frecuencia', value: 'L-V' },
            { label: 'Foco Core', value: 'McGill 3' },
            { label: 'Foco Cervical', value: 'Chin Tuck' }
        ],
        info: [
            { title: 'Recomendaciones Extra', content: 'Constancia > Intensidad. Mejor 15 min diarios que 1 hora un sábado.' },
            { title: 'Pausas Activas', content: 'Regla 30/3: cada 30 min sentado, 3 min de movimiento. Camina 8k-10k pasos diarios.' },
            { title: 'Higiene del Sueño', content: 'Duerme de lado con almohada entre rodillas, o boca arriba con almohada bajo rodillas. Evita boca abajo.' },
            { title: 'Ergonomía', content: 'Monitor a altura de ojos, codos a 90°, pies planos. Cero correctores pasivos rígidos.' }
        ]
    },
    nutrition: {
        phases: [
            {
                id: 'minicut',
                name: 'Minicut Agresivo',
                weeks: '1-6',
                goal: 'Bajar al 8-9% grasa',
                macros: { kcal: '1900', p: '180g', g: '45g', c: '195g' },
                meals: [
                    { time: '07:30', name: 'Desayuno', content: '60g avena, 30g whey, 100g arándanos/plátano pequeño, café.' },
                    { time: '13:30', name: 'Comida', content: '150g pollo/pavo, 250g patata o 70g arroz basmati, ensalada gigante, 5g AOVE.' },
                    { time: '17:00', name: 'Pre-Entreno', content: '1 manzana/pera grande, 30g whey, café/cafeína.' },
                    { time: '21:00', name: 'Cena Post-Entreno', content: '180g pescado blanco (o 150g salmón x2 sem), 150g patata o 60g arroz, 300g verdura, 5g AOVE, 150g yogur griego 0%.' }
                ],
                rules: [
                    'Pésate diario en ayunas.',
                    'Refeed cada 7-10 días (sube carbos a 280g).',
                    'Pasos: 12.000 - 13.000 diarios.',
                    'Cero alcohol, prioriza saciedad.'
                ],
                info: [
                    { title: 'Señales de Alarma', content: 'Corta el minicut si hay insomnio >5 noches, caída brusca de fuerza (>10%) o pérdida total de libido.' },
                    { title: 'Suplementación', content: 'Creatina 5g, Vit D3 4000 UI, Omega-3 2g, Magnesio 300mg (noche).' }
                ]
            },
            {
                id: 'maintenance',
                name: 'Mantenimiento',
                weeks: '7-10',
                goal: 'Recuperación Hormonal',
                macros: { kcal: '2500', p: '165g', g: '70g', c: '300g' },
                meals: [
                    { time: 'Desayuno', name: 'Extra', content: 'Añade 50g avena + 1 huevo entero (vs minicut).' },
                    { time: 'Comida', name: 'Extra', content: 'Añade 50g arroz/pasta.' },
                    { time: 'Merienda', name: 'Extra', content: 'Añade 20g frutos secos + 1 fruta.' },
                    { time: 'Cena', name: 'Extra', content: 'Añade 50g arroz/pasta.' }
                ],
                rules: [
                    'Espera subir 1-2kg (agua/glucógeno).',
                    'Sube volumen entrenamiento a MAV.',
                    'Descarga (deload) la primera semana.',
                    'Pasos: 10.000 diarios.'
                ],
                info: [
                    { title: 'Por qué el mantenimiento?', content: 'Es clave para recuperar la sensibilidad a la insulina y la salud hormonal antes de entrar en superávit.' }
                ]
            },
            {
                id: 'bulk',
                name: 'Lean Bulk Largo',
                weeks: 'Mes 3-12',
                goal: 'Hipertrofia Limpia',
                macros: { kcal: '2800', p: '165g', g: '80g', c: '360g' },
                meals: [
                    { time: 'Desayuno', name: 'Potente', content: '80g avena + 250ml leche, 3 huevos enteros + 3 claras, plátano + 15g crema cacahuete.' },
                    { time: 'Media Mañana', name: 'Snack', content: '200g yogur griego 2%, 40g granola, 30g nueces.' },
                    { time: 'Comida', name: 'Fuerza', content: '170g carne magra, 100g arroz basmati, verdura, 10g AOVE, fruta.' },
                    { time: 'Pre-Entreno', name: 'Energía', content: '60g pan integral + 30g pavo + 1 kiwi, café.' },
                    { time: 'Cena', name: 'Recuperación', content: '180g pescado/carne magra, 250g patata/80g arroz, verdura, 5g AOVE, 30g chocolate 85%.' }
                ],
                rules: [
                    'Superávit moderado (200-300 kcal).',
                    'Ganancia objetivo: 0.5-0.7 kg/mes.',
                    'Si subes >1% peso/mes, baja 200 kcal.',
                    'Regla 80/20: flexibilidad mental.'
                ],
                info: [
                    { title: 'Gestión Mental', content: 'Regla 80/20. Día de comida libre semanal sin culpa. Diet break de 1 semana cada 12-16 semanas.' },
                    { title: 'Ajustes', content: 'Si subes <0.4 kg/mes, añade 150 kcal en carbos. Controla cintura cada 2 semanas.' }
                ]
            }
        ]
    },
    health: {
        title: 'Guía de Salud Integral',
        sections: [
            {
                title: '💤 Sueño: La Base de Todo',
                badge: '7-9 Horas',
                content: `
                    <ul>
                        <li><b>Consistencia:</b> Hora fija de despertar los 7 días (±30 min).</li>
                        <li><b>Rutina Pre-Sueño (90m):</b> Apagar luces fuertes, bajar brillo móvil.</li>
                        <li><b>Rutina Pre-Sueño (60m):</b> Sin pantallas, filtro azul, lectura o estiramientos suaves.</li>
                        <li><b>Entorno:</b> Habitación a 18-19°C, oscuridad total, silencio.</li>
                        <li><b>Reglas:</b> Sin cafeína tras las 14:00. Sin cenas pesadas 2h antes. Luz solar al despertar (30m).</li>
                    </ul>
                `
            },
            {
                title: '🏋️ Entrenamiento y Cardio',
                badge: '4 Días/Sem',
                content: `
                    <p><b>División:</b> Torso/Pierna (L-M-J-V) o Empuje/Tirón/Pierna/Full.</p>
                    <ul>
                        <li><b>Parámetros:</b> 60-75 min. 10-16 series semanales por grupo.</li>
                        <li><b>Reps:</b> 6-12 (Compuestos), 10-15 (Accesorios), 12-20 (Aislamiento).</li>
                        <li><b>Descansos:</b> 2-3 min en compuestos, 60-90s en aislamiento.</li>
                        <li><b>Prioritarios:</b> Sentadilla, Peso Muerto Rumano, Press Banca, Press Militar, Dominadas, Remo.</li>
                        <li><b>Cardio/NEAT:</b> 10k pasos innegociables. 2 sesiones LISS 30-40 min/sem.</li>
                    </ul>
                `
            },
            {
                title: '🥗 Nutrición y Suplementos',
                badge: 'Pila de Salud',
                content: `
                    <p><b>TDEE Base:</b> ~2700 kcal. Proteína: 1.8-2.2g/kg.</p>
                    <ul>
                        <li><b>Pilares:</b> AOVE como grasa principal, 5 raciones fruta/verdura, Pescado azul 2-3x/sem, Legumbres 2-3x/sem.</li>
                        <li><b>Suplementos:</b> Creatina (5g), Vit D3 (2000 UI), Omega-3 (2g), Magnesio Bisglicinato (300mg en cena).</li>
                        <li><b>Hidratación:</b> 3-3.5L agua/día. Botella visible (300ml/h). Café máx 2-3 tazas (pre-14:00).</li>
                    </ul>
                `
            },
            {
                title: '🪑 Ergonomía y Pausas',
                badge: 'Trabajo Activo',
                content: `
                    <ul>
                        <li><b>Puesto:</b> Monitor altura ojos (50-70cm), codos 90°, pies planos.</li>
                        <li><b>Regla 30/3:</b> Levantarte 1-2 min cada 30 min.</li>
                        <li><b>Regla 20-20-20:</b> Cada 20 min, mira 20s a 6 metros de distancia.</li>
                        <li><b>Movilidad:</b> Gato-camello, apertura torácica, estiramiento flexor cadera y pectoral.</li>
                    </ul>
                `
            },
            {
                title: '📊 Métricas y Alarma',
                badge: 'Control Diario',
                content: `
                    <p><b>Métricas:</b> Sueño, Pasos, Agua, Macros, Cargas de entreno. Semanalmente: Peso medio y medidas.</p>
                    <p><b>Señales de Alarma:</b></p>
                    <ul>
                        <li><b>Sueño <6h:</b> Bajar volumen, acostarse antes.</li>
                        <li><b>Fuerza ↓ 2 sem:</b> Subir kcal o bajar volumen.</li>
                        <li><b>Pérdida Libido:</b> Subir grasas, descansar.</li>
                    </ul>
                `
            },
            {
                title: '🧠 Principios Rectores',
                badge: 'Mindset',
                content: `
                    <ul>
                        <li><b>Consistencia > Perfección:</b> 80% bien años > 100% 3 semanas.</li>
                        <li><b>El sueño es entrenamiento:</b> Sin él no hay progreso real.</li>
                        <li><b>Lo que no se mide, no mejora.</b></li>
                        <li><b>Construyes la base de los próximos 50 años.</b></li>
                    </ul>
                `
            }
        ]
    }
};

let currentRoutine = 'calisthenia';
let currentNutritionPhase = 0;

function showRoutine(type) {
    currentRoutine = type;
    document.getElementById('selection-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    
    document.getElementById('calendar').classList.add('hidden');
    document.getElementById('session-display').classList.add('hidden');
    document.getElementById('nutrition-display').classList.add('hidden');
    document.getElementById('health-display').classList.add('hidden');
    document.getElementById('volume-overview').classList.add('hidden');
    document.getElementById('info-section').classList.add('hidden');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (type === 'nutrition') {
        document.getElementById('nutrition-display').classList.remove('hidden');
        document.getElementById('info-section').classList.remove('hidden');
        renderNutrition();
    } else if (type === 'health') {
        document.getElementById('health-display').classList.remove('hidden');
        renderHealth();
    } else {
        document.getElementById('calendar').classList.remove('hidden');
        document.getElementById('session-display').classList.remove('hidden');
        document.getElementById('volume-overview').classList.remove('hidden');
        document.getElementById('info-section').classList.remove('hidden');
        initRoutine();
    }
}

function goBack() {
    document.getElementById('app').classList.add('hidden');
    document.getElementById('selection-screen').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initRoutine() {
    const routineData = routines[currentRoutine];
    renderCalendar(routineData);
    renderStats(routineData);
    
    const today = new Date();
    const currentDay = today.getDate();
    const dayIndex = routineData.calendar.findIndex(d => d.date === currentDay);
    const initialDay = dayIndex !== -1 ? dayIndex : 0;
    
    selectDay(initialDay);
    renderInfo(routineData.info);
    
    if (!localStorage.getItem('warmupShown') && currentRoutine === 'calisthenia') {
        document.getElementById('warmup-overlay').classList.remove('hidden');
    }
}

function renderCalendar(data) {
    const nav = document.getElementById('calendar');
    nav.innerHTML = '';
    data.calendar.forEach((day, index) => {
        const div = document.createElement('div');
        div.className = `day-card ${day.session === 'REST' ? 'rest' : ''}`;
        div.id = `day-${index}`;
        div.onclick = () => selectDay(index);
        div.innerHTML = `
            <div class="weekday">${day.dayName}</div>
            <div class="date">${day.date}</div>
        `;
        nav.appendChild(div);
    });
}

function selectDay(index) {
    const data = routines[currentRoutine];
    document.querySelectorAll('.day-card').forEach(el => el.classList.remove('active'));
    
    const dayEl = document.getElementById(`day-${index}`);
    if (dayEl) {
        dayEl.classList.add('active');
        dayEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    
    const day = data.calendar[index];
    const session = data.sessions[day.session];
    document.getElementById('current-date').innerText = `${day.dayName}, ${day.date} de Mayo`;
    
    const content = document.getElementById('session-display');
    content.innerHTML = `
        <div class="session-header">
            <h2 class="session-title">${session.name}${day.deload ? ' (Descarga)' : ''}</h2>
            <p class="session-subtitle">${session.subtitle}</p>
        </div>
        ${day.session === 'REST' ? renderRestDay() : renderExercises(session.exercises, day.deload)}
    `;
}

function renderNutrition() {
    const data = routines.nutrition;
    const phase = data.phases[currentNutritionPhase];
    document.getElementById('current-date').innerText = 'Plan Nutricional Integral';
    
    const content = document.getElementById('nutrition-display');
    content.innerHTML = `
        <div class="nutrition-tabs">
            ${data.phases.map((p, i) => `
                <button class="tab-btn ${i === currentNutritionPhase ? 'active' : ''}" onclick="changePhase(${i})">${p.name}</button>
            `).join('')}
        </div>
        
        <div class="macro-grid">
            <div class="macro-card full-width">
                <div class="macro-label">Objetivo Fase</div>
                <div class="macro-value">${phase.goal} (${phase.weeks})</div>
            </div>
            <div class="macro-card">
                <div class="macro-label">Calorías</div>
                <div class="macro-value">${phase.macros.kcal}</div>
            </div>
            <div class="macro-card">
                <div class="macro-label">Proteína</div>
                <div class="macro-value">${phase.macros.p}</div>
            </div>
            <div class="macro-card">
                <div class="macro-label">Grasas</div>
                <div class="macro-value">${phase.macros.g}</div>
            </div>
            <div class="macro-card">
                <div class="macro-label">Carbohidratos</div>
                <div class="macro-value">${phase.macros.c}</div>
            </div>
        </div>

        <div class="meal-list">
            ${phase.meals.map(meal => `
                <div class="meal-card">
                    <div class="meal-time">${meal.time}</div>
                    <h3 class="meal-title">${meal.name}</h3>
                    <div class="meal-content">${meal.content}</div>
                </div>
            `).join('')}
        </div>

        <div class="rule-box">
            <h4>Reglas Operativas</h4>
            <ul>
                ${phase.rules.map(rule => `<li>${rule}</li>`).join('')}
            </ul>
        </div>
    `;
    
    renderInfo(phase.info);
}

function changePhase(index) {
    currentNutritionPhase = index;
    renderNutrition();
}

function renderHealth() {
    const data = routines.health;
    document.getElementById('current-date').innerText = 'Hábitos y Longevidad';
    
    const content = document.getElementById('health-display');
    content.innerHTML = `
        <div class="session-header">
            <h2 class="session-title">${data.title}</h2>
            <p class="session-subtitle">Guía integral de hábitos</p>
        </div>
        <div class="accordion-container">
            ${data.sections.map((section, i) => `
                <div class="accordion-card" id="accordion-${i}">
                    <div class="accordion-header" onclick="toggleAccordion(${i})">
                        <div>
                            <span class="health-badge">${section.badge}</span>
                            <h3>${section.title}</h3>
                        </div>
                        <span class="accordion-icon">▼</span>
                    </div>
                    <div class="accordion-content">
                        <div class="info-content">${section.content}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function toggleAccordion(index) {
    const card = document.getElementById(`accordion-${index}`);
    card.classList.toggle('open');
}

function renderInfo(infoList) {
    const infoSection = document.getElementById('info-section');
    if (!infoList || infoList.length === 0) {
        infoSection.classList.add('hidden');
        return;
    }
    
    infoSection.classList.remove('hidden');
    infoSection.innerHTML = `
        <div class="info-header">
            <h3 style="margin-bottom: 20px; font-family: 'Outfit';">Guía y Recomendaciones</h3>
        </div>
        ${infoList.map(info => `
            <div class="info-card">
                <h3><span style="font-size: 1.2rem;">💡</span> ${info.title}</h3>
                <div class="info-content">${info.content}</div>
            </div>
        `).join('')}
    `;
}

function renderRestDay() {
    return `
        <div class="exercise-card">
            <p>Día de recuperación. Prioriza el descanso o movilidad ligera.</p>
        </div>
    `;
}

function renderExercises(exercises, isDeload) {
    return exercises.map(ex => `
        <div class="exercise-card">
            <div class="exercise-header">
                <span class="exercise-name">${ex.name}</span>
            </div>
            <div class="exercise-meta">
                <div class="meta-item">
                    <span class="meta-label">Series x Reps</span>
                    <span class="meta-value">${isDeload && currentRoutine === 'calisthenia' ? Math.max(2, parseInt(ex.sets)-1) : ex.sets} x ${ex.reps}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">${ex.rir === 'N/A' ? 'Tempo' : 'RIR'}</span>
                    <span class="meta-value">${ex.rir === 'N/A' ? ex.tempo : (isDeload ? parseInt(ex.rir) + 1 : ex.rir)}</span>
                </div>
                ${ex.rir !== 'N/A' ? `
                <div class="meta-item">
                    <span class="meta-label">Tempo</span>
                    <span class="meta-value">${ex.tempo}</span>
                </div>` : ''}
            </div>
            <div class="exercise-notes">${ex.notes}</div>
        </div>
    `).join('');
}

function renderStats(data) {
    const grid = document.getElementById('stats-grid');
    if (!grid) return;
    grid.innerHTML = '';
    data.volumeStats.forEach(stat => {
        const div = document.createElement('div');
        div.className = 'stat-item';
        div.innerHTML = `
            <div class="stat-label">${stat.label}</div>
            <div class="stat-value">${stat.value}</div>
        `;
        grid.appendChild(div);
    });
}

function closeWarmup() {
    document.getElementById('warmup-overlay').classList.add('hidden');
    localStorage.setItem('warmupShown', 'true');
}
