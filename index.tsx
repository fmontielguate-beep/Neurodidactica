import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

declare global {
  interface Window {
    html2canvas: any;
  }
}

// --- DEFINICIÓN DE DATOS DEL CURSO ---
const courseModules = [
  {
    title: "Módulo 1: Bases Neurobiológicas del Aprendizaje",
    summary: "Análisis de los mecanismos cerebrales que sustentan el aprendizaje, con énfasis en el sistema límbico y la corteza prefrontal, y cómo la emoción es el motor indispensable para la cognición.",
    content: (
      <div className="space-y-4 text-justify text-gray-700 leading-relaxed">
        <p>En el contexto pediátrico y educativo actual, es fundamental trascender la opinión empírica para basar nuestra práctica en la evidencia científica. La <strong>neuroeducación</strong> nos permite comprender que el cerebro es un órgano plástico y social. No se trata simplemente de una moda pedagógica, sino de comprender la fisiología del aprendizaje para optimizar el desarrollo infantil.</p>
        
        <h4 className="text-xl font-bold text-yellow-700 mt-4">El Circuito de la Motivación</h4>
        <p>El aprendizaje significativo no ocurre en el vacío emocional. Neurobiológicamente, el proceso se inicia en el <strong>sistema límbico</strong> (cerebro emocional), específicamente con la activación de la amígdala ante estímulos novedosos. Esta activación desencadena la liberación de neurotransmisores excitatorios, siendo la <strong>dopamina</strong> el más relevante en este estadio inicial.</p>
        <ul className="list-disc pl-5 space-y-2 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <li><strong>Fase de Deseo (Límbico):</strong> Se activa ante la curiosidad o la sorpresa ("secuestro atencional"). La dopamina inunda la corteza prefrontal preparando el terreno.</li>
          <li><strong>Fase de Acción (Prefrontal):</strong> La corteza prefrontal, encargada de las funciones ejecutivas (planificación, inhibición, memoria de trabajo), utiliza esa energía química para sostener la atención.</li>
          <li><strong>Fase de Satisfacción (Retorno Límbico):</strong> Al completar la tarea, el cerebro libera <strong>serotonina</strong>, generando bienestar y reforzando el ciclo.</li>
        </ul>
        <p>Para el profesional en pediatría, esto implica que sin emoción no hay aprendizaje consolidado. El cerebro tiende a podar sinápticamente aquello que no le resulta relevante o emocionante.</p>
      </div>
    ),
    quiz: [
      { q: "¿Qué estructura cerebral inicia el proceso de 'deseo' liberando dopamina?", options: ["Corteza Prefrontal", "Cerebelo", "Sistema Límbico (Amígdala)", "Lóbulo Occipital"], correct: 2 },
      { q: "¿Cuál es la función principal de la corteza prefrontal aquí?", options: ["Generar emociones puras", "Funciones ejecutivas y acción", "Regulación cardíaca", "Visión"], correct: 1 },
      { q: "¿Qué neurotransmisor se asocia con la satisfacción al finalizar?", options: ["Adrenalina", "Cortisol", "Serotonina", "Glutamato"], correct: 2 },
      { q: "¿Qué relación existe entre emoción y cognición?", options: ["Son independientes", "La emoción estorba", "La emoción es indispensable", "La cognición anula la emoción"], correct: 2 },
      { q: "¿Qué característica cerebral permite el aprendizaje continuo?", options: ["Rigidez", "Plasticidad", "Impermeabilidad", "Estatismo"], correct: 1 }
    ]
  },
  {
    title: "Módulo 2: Funciones Ejecutivas y Redes Atencionales",
    summary: "Exploración del modelo de Michael Posner sobre las redes atencionales y el papel crítico de las funciones ejecutivas en el desarrollo infantil.",
    content: (
      <div className="space-y-4 text-justify text-gray-700 leading-relaxed">
        <p>La atención no es un proceso unitario ni infinito; es un recurso neurocognitivo limitado. Como educadores y pediatras, debemos entender que "prestar atención" requiere un alto coste metabólico. Siguiendo el modelo de <strong>Michael Posner</strong>, distinguimos tres redes:</p>
        
        <ol className="list-decimal pl-5 space-y-2">
            <li><strong>Red de Alerta:</strong> Capacidad base para mantenerse vigilante. Responde a estímulos intensos.</li>
            <li><strong>Red de Orientación:</strong> Permite dirigir el foco a un estímulo específico y desengancharse de otros.</li>
            <li><strong>Red Ejecutiva:</strong> La más compleja. Permite mantener la atención voluntaria y resolver conflictos cognitivos.</li>
        </ol>

        <h4 className="text-xl font-bold text-yellow-700 mt-4">Gestión Atencional</h4>
        <p>No podemos exigir atención ejecutiva constante. Es más efectivo <strong>"secuestrar" la atención</strong> mediante:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-3 shadow rounded border-t-2 border-yellow-400"><strong>Sorpresa:</strong> Romper la predicción cerebral.</div>
            <div className="bg-white p-3 shadow rounded border-t-2 border-yellow-400"><strong>Disonancia:</strong> Conflictos cognitivos.</div>
            <div className="bg-white p-3 shadow rounded border-t-2 border-yellow-400"><strong>Humor:</strong> Reduce el estrés (cortisol).</div>
            <div className="bg-white p-3 shadow rounded border-t-2 border-yellow-400"><strong>Ejercicio:</strong> Oxigenación cerebral.</div>
        </div>
      </div>
    ),
    quiz: [
      { q: "¿Cuál NO es una red atencional de Posner?", options: ["Alerta", "Orientación", "Ejecutiva", "Memorización"], correct: 3 },
      { q: "¿Por qué falla pedir 'prestar atención' constantemente?", options: ["Por desobediencia", "La atención es un recurso limitado", "Es ilimitada", "Prefieren jugar"], correct: 1 },
      { q: "¿Qué estrategia reduce el estrés y reinicia la atención?", options: ["Castigo", "Humor", "Monotonía", "Examen"], correct: 1 },
      { q: "¿Qué activa la red de alerta?", options: ["Rutina", "Novedad/Sorpresa", "Silencio", "Lectura"], correct: 1 },
      { q: "¿Qué predice mejor el éxito vital que el CI?", options: ["Fuerza física", "Digestión", "Funciones ejecutivas", "Arte"], correct: 2 }
    ]
  },
  {
    title: "Módulo 3: Mentalidad de Crecimiento",
    summary: "La teoría de Carol Dweck sobre mentalidad fija vs. crecimiento y la resignificación del error como herramienta pedagógica.",
    content: (
      <div className="space-y-4 text-justify text-gray-700 leading-relaxed">
        <p>El autoconcepto académico determina el desarrollo. <strong>Carol Dweck</strong> distingue dos mentalidades:</p>
        
        <div className="flex flex-col md:flex-row gap-4 my-4">
            <div className="flex-1 bg-red-50 p-4 rounded border border-red-200">
                <h5 className="font-bold text-red-700">Mentalidad Fija</h5>
                <p className="text-sm">"La inteligencia es innata". Evitan retos. El error es una amenaza a su identidad.</p>
            </div>
            <div className="flex-1 bg-green-50 p-4 rounded border border-green-200">
                <h5 className="font-bold text-green-700">Mentalidad de Crecimiento</h5>
                <p className="text-sm">"Las habilidades se entrenan". Los retos son oportunidades. El error es parte del aprendizaje.</p>
            </div>
        </div>

        <h4 className="text-xl font-bold text-yellow-700 mt-4">El poder del "Todavía"</h4>
        <p>Cambiar el "No sé hacerlo" por <strong>"No sé hacerlo... TODAVÍA"</strong> abre una puerta neurobiológica a la perseverancia. Debemos premiar el <strong>proceso</strong> (esfuerzo, estrategia) y no solo el talento innato ("qué listo eres"), ya que esto último genera miedo a fallar.</p>
      </div>
    ),
    quiz: [
      { q: "¿Qué caracteriza a la mentalidad fija?", options: ["La inteligencia se desarrolla", "Error como oportunidad", "Habilidades innatas e inmutables", "Amar retos"], correct: 2 },
      { q: "¿Qué palabra transforma una frase limitante?", options: ["Nunca", "Todavía", "Jamás", "Quizás"], correct: 1 },
      { q: "¿Qué debemos elogiar?", options: ["Talento innato", "Inteligencia", "Solo el resultado", "El proceso y esfuerzo"], correct: 3 },
      { q: "¿Cómo se ve el error en la mentalidad de crecimiento?", options: ["Fracaso", "Incapacidad", "Parte natural del aprendizaje", "Algo a ocultar"], correct: 2 },
      { q: "¿Autora de la teoría?", options: ["Montessori", "Carol Dweck", "Freud", "Piaget"], correct: 1 }
    ]
  },
  {
    title: "Módulo 4: Las 6 'R' del Aprendizaje Significativo",
    summary: "Estrategias didácticas basadas en evidencia para consolidar la memoria a largo plazo.",
    content: (
      <div className="space-y-4 text-justify text-gray-700 leading-relaxed">
        <p>Para combatir la "curva del olvido", proponemos las <strong>6 R's</strong> para un aprendizaje cerebro-compatible:</p>
        
        <ul className="space-y-3 mt-4">
            <li className="bg-white p-2 rounded shadow-sm border-l-4 border-yellow-500"><span className="font-bold text-yellow-800">1. Relevancia:</span> Conectar con la vida real. El cerebro solo aprende lo que considera útil para sobrevivir.</li>
            <li className="bg-white p-2 rounded shadow-sm border-l-4 border-yellow-500"><span className="font-bold text-yellow-800">2. Reflexión:</span> Tiempo y silencio para integrar la nueva información con conocimientos previos.</li>
            <li className="bg-white p-2 rounded shadow-sm border-l-4 border-yellow-500"><span className="font-bold text-yellow-800">3. Recodificación:</span> Traducir la información al propio lenguaje. Parafrasear, no repetir como loros.</li>
            <li className="bg-white p-2 rounded shadow-sm border-l-4 border-yellow-500"><span className="font-bold text-yellow-800">4. Retroalimentación:</span> Evaluación formativa constante (Feedback) sobre qué mejorar específicamente.</li>
            <li className="bg-white p-2 rounded shadow-sm border-l-4 border-yellow-500"><span className="font-bold text-yellow-800">5. Repetición Variada:</span> Repetir cambiando el contexto (debate, mapa mental).</li>
            <li className="bg-white p-2 rounded shadow-sm border-l-4 border-yellow-500"><span className="font-bold text-yellow-800">6. Repaso:</span> Espaciar la práctica en el tiempo para consolidar la memoria a largo plazo.</li>
        </ul>
      </div>
    ),
    quiz: [
      { q: "¿Qué es la 'Recodificación'?", options: ["Copiar literalmente", "Traducir a lenguaje propio", "Memorizar códigos", "Escuchar"], correct: 1 },
      { q: "Importancia de la 'Relevancia':", options: ["Es obligatoria", "El cerebro aprende lo útil", "Ahorra tiempo", "No importa"], correct: 1 },
      { q: "¿Qué repetición es mejor?", options: ["Mecánica", "Variada en contextos", "Mental silenciosa", "Ninguna"], correct: 1 },
      { q: "Papel de la 'Reflexión':", options: ["Integrar información", "Perder tiempo", "Descansar", "Filosofía"], correct: 0 },
      { q: "Diferencia formativa vs sumativa:", options: ["Iguales", "Formativa mejora proceso, sumativa califica final", "Sumativa es mejor", "Solo números"], correct: 1 }
    ]
  }
];

// --- COMPONENTES ---

const App = () => {
  const [view, setView] = useState('login'); // login, course, certificate
  const [userData, setUserData] = useState({ name: '', surname: '', colNumber: '' });
  const [currentModule, setCurrentModule] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({}); // { modIndex: { qIndex: optionIndex } }
  const [scores, setScores] = useState([]);
  const [isTestMode, setIsTestMode] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [testPassword, setTestPassword] = useState('');

  // --- HANDLERS ---

  const handleLogin = () => {
    if (!userData.name || !userData.surname || !userData.colNumber) {
      setLoginError("Por favor, completa todos los campos.");
      return;
    }

    if (isTestMode) {
      if (testPassword !== "Helena2016") {
        setLoginError("Contraseña de prueba incorrecta.");
        return;
      }
    } else {
      // Verificar si ya hizo el curso
      if (localStorage.getItem(`course_completed_${userData.colNumber}`)) {
        setLoginError("Este número de colegiado ya ha completado el curso. Acceso denegado.");
        return;
      }
    }
    setLoginError('');
    setView('course');
  };

  const handleQuizChange = (modIndex, qIndex, optionIndex) => {
    setQuizAnswers(prev => ({
      ...prev,
      [modIndex]: {
        ...(prev[modIndex] || {}),
        [qIndex]: optionIndex
      }
    }));
  };

  const calculateModuleScore = (modIndex) => {
    const module = courseModules[modIndex];
    const answers = quizAnswers[modIndex] || {};
    let correct = 0;
    module.quiz.forEach((q, i) => {
      if (answers[i] === q.correct) correct++;
    });
    return correct; // sobre 5
  };

  const nextModule = () => {
    // Validar que todas las preguntas estén respondidas
    const currentAnswers = quizAnswers[currentModule] || {};
    if (Object.keys(currentAnswers).length < 5) {
      alert("Por favor, responde todas las preguntas antes de continuar.");
      return;
    }

    // Guardar nota
    const score = calculateModuleScore(currentModule);
    const newScores = [...scores];
    newScores[currentModule] = score;
    setScores(newScores);

    if (currentModule < courseModules.length - 1) {
      setCurrentModule(currentModule + 1);
      const scrollContainer = document.getElementById('scroll-container');
      if(scrollContainer) scrollContainer.scrollTop = 0;
    } else {
      finishCourse(newScores);
    }
  };

  const finishCourse = (finalScores) => {
    if (!isTestMode) {
      localStorage.setItem(`course_completed_${userData.colNumber}`, 'true');
    }
    setScores(finalScores);
    setView('certificate');
  };

  const downloadCertificate = () => {
    const element = document.getElementById('certificate-node');
    if (window.html2canvas && element) {
      window.html2canvas(element).then(canvas => {
        const link = document.createElement('a');
        link.download = `Certificado_${userData.surname}.png`;
        link.href = canvas.toDataURL();
        link.click();
      });
    } else {
      alert("La librería de imagen aún está cargando o no disponible.");
    }
  };

  // --- RENDERS ---

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-yellow-50 flex items-center justify-center p-4 font-sans text-gray-800">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-8 border-yellow-500">
          <h1 className="text-2xl font-bold text-yellow-800 mb-6 text-center">Curso Neurodidáctica Pediátrica</h1>
          
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Nombre" 
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={userData.name}
              onChange={e => setUserData({...userData, name: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Apellidos" 
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={userData.surname}
              onChange={e => setUserData({...userData, surname: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Nº Colegiado" 
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={userData.colNumber}
              onChange={e => setUserData({...userData, colNumber: e.target.value})}
            />
            
            {isTestMode && (
              <input 
                type="password" 
                placeholder="Contraseña de Prueba" 
                className="w-full p-3 border border-yellow-600 rounded bg-yellow-50"
                value={testPassword}
                onChange={e => setTestPassword(e.target.value)}
              />
            )}

            {loginError && <p className="text-red-600 text-sm text-center font-bold">{loginError}</p>}

            <button 
              onClick={handleLogin}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded transition duration-300 shadow-md"
            >
              Comenzar
            </button>

            <div className="text-center pt-2">
              <button 
                onClick={() => setIsTestMode(!isTestMode)}
                className="text-xs text-yellow-600 underline"
              >
                {isTestMode ? "Volver a acceso normal" : "Acceso Curso de Prueba"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'course') {
    const module = courseModules[currentModule];
    const progress = ((currentModule) / courseModules.length) * 100;

    return (
      <div className="min-h-screen bg-yellow-50 flex justify-center p-4 font-sans text-gray-800">
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col h-[90vh]">
          
          {/* Header */}
          <div className="bg-yellow-100 p-6 border-b border-yellow-200 flex-shrink-0">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-lg font-bold text-yellow-900">{userData.name} {userData.surname}</h2>
                <p className="text-sm text-yellow-700">Col: {userData.colNumber}</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-yellow-600">Módulo {currentModule + 1}/{courseModules.length}</span>
              </div>
            </div>
            <div className="w-full bg-white rounded-full h-4 shadow-inner">
              <div 
                className="bg-yellow-500 h-4 rounded-full transition-all duration-500" 
                style={{width: `${progress}%`}}
              ></div>
            </div>
          </div>

          {/* Content Scrollable */}
          <div id="scroll-container" className="flex-1 overflow-y-auto p-8">
            <h1 className="text-3xl font-bold text-yellow-800 mb-6">{module.title}</h1>
            
            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500 mb-8">
              <h3 className="font-bold text-yellow-800 mb-2">Resumen Ejecutivo</h3>
              <p className="text-gray-700 italic">{module.summary}</p>
            </div>

            <div className="mb-8">
              {module.content}
            </div>

            <hr className="my-8 border-yellow-200" />

            <div className="bg-white p-6 rounded-lg border border-yellow-100 shadow-sm">
              <h3 className="text-xl font-bold text-yellow-700 mb-4">Autoevaluación</h3>
              <div className="space-y-6">
                {module.quiz.map((q, qIndex) => (
                  <div key={qIndex} className="pb-4 border-b border-gray-100 last:border-0">
                    <p className="font-semibold text-gray-800 mb-2">{qIndex + 1}. {q.q}</p>
                    <div className="space-y-2">
                      {q.options.map((opt, oIndex) => (
                        <label key={oIndex} className={`flex items-center p-2 rounded cursor-pointer border ${
                          (quizAnswers[currentModule]?.[qIndex] === oIndex) 
                            ? 'bg-yellow-100 border-yellow-500 font-bold' 
                            : 'hover:bg-yellow-50 border-transparent'
                        }`}>
                          <input 
                            type="radio" 
                            name={`q_${currentModule}_${qIndex}`} 
                            className="mr-2 text-yellow-600 focus:ring-yellow-500"
                            checked={quizAnswers[currentModule]?.[qIndex] === oIndex}
                            onChange={() => handleQuizChange(currentModule, qIndex, oIndex)}
                          />
                          <span className="text-sm">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-end flex-shrink-0">
            <button 
              onClick={nextModule}
              className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition transform hover:scale-105"
            >
              {currentModule < courseModules.length - 1 ? "Siguiente Módulo" : "Finalizar Curso"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'certificate') {
    const totalScore = scores.reduce((a, b) => a + b, 0);
    // Total questions = 4 modules * 5 questions = 20.
    const finalGrade = (totalScore / 20) * 10;

    return (
      <div className="min-h-screen bg-yellow-50 flex flex-col items-center justify-center p-4 font-sans text-gray-800">
        <div id="certificate-node" className="bg-white p-10 border-8 border-double border-yellow-200 relative w-full max-w-3xl shadow-2xl text-center">
          {/* Decoración esquinas */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-yellow-500"></div>
          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-yellow-500"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-yellow-500"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-yellow-500"></div>

          <h1 className="text-4xl font-serif text-yellow-800 mb-2">Certificado de Finalización</h1>
          <h2 className="text-xl text-gray-600 mb-8">Actualización en Neurociencia Educativa</h2>
          
          <p className="text-gray-500 text-lg mb-2">Se otorga el presente reconocimiento a:</p>
          <h3 className="text-3xl font-bold text-gray-800 mb-4 border-b-2 border-yellow-300 inline-block px-10 pb-2">
            {userData.name} {userData.surname}
          </h3>
          
          <p className="text-gray-500 mt-4 font-mono">Nº Colegiado: <strong>{userData.colNumber}</strong></p>
          
          <div className="mt-8 py-6 bg-yellow-50 rounded-lg mx-auto max-w-xs">
            <p className="text-sm text-gray-500 uppercase tracking-widest">Calificación Final</p>
            <p className="text-5xl font-bold text-yellow-600 mt-2">{finalGrade.toFixed(1)}</p>
          </div>

          <p className="text-xs text-gray-400 mt-8">Programa de Maestría en Pediatría - Módulo de Educación y Desarrollo</p>
          <p className="text-xs text-gray-400">Fecha: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="mt-8 flex gap-4">
          <button 
            onClick={downloadCertificate}
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-6 rounded shadow flex items-center gap-2"
          >
            Descargar Nota
          </button>
          <button 
            onClick={() => window.location.reload()}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded shadow"
          >
            Salir
          </button>
        </div>
      </div>
    );
  }

  return null;
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);