import { useState } from 'react';
import { Plane, Menu, X, BookOpen, Lightbulb, Cpu, Home, FileText } from 'lucide-react';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCoverCard, setShowCoverCard] = useState(true);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F8F9FA]">
      {showCoverCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4">
          <div className="bg-[#1F2833] border-2 border-[#C5A300] rounded-lg p-8 max-w-2xl w-full shadow-2xl relative">
            <button
              onClick={() => setShowCoverCard(false)}
              className="absolute top-4 right-4 text-[#C5A300] hover:text-[#45A29E] transition-colors"
            >
              <X size={24} />
            </button>
            <div className="text-center space-y-4">
              <div className="flex justify-center mb-4">
                <Plane size={48} className="text-[#C5A300]" />
              </div>
              <h1 className="text-3xl font-bold text-[#C5A300]">
                Ciencia, Conocimiento y Tecnología en la Aviación Moderna
              </h1>
              <div className="border-t border-[#45A29E] my-4"></div>
              <div className="space-y-2 text-left">
                <p><span className="text-[#C5A300] font-semibold">Nombre:</span> Abiu Caled Maldonado Gutiérrez</p>
                <p><span className="text-[#C5A300] font-semibold">Materia:</span> Humanidades I</p>
                <p><span className="text-[#C5A300] font-semibold">Docente:</span> Dra. Irene Hernández Rangel</p>
                <p><span className="text-[#C5A300] font-semibold">Institución:</span> Instituto Politécnico Nacional (IPN) – UPIIG</p>
                <p><span className="text-[#C5A300] font-semibold">Fecha:</span> 19 de octubre de 2025</p>
                <p><span className="text-[#C5A300] font-semibold">Proyecto:</span> Segundo Parcial — Blog Interactivo</p>
              </div>
              <button
                onClick={() => setShowCoverCard(false)}
                className="mt-6 bg-[#45A29E] hover:bg-[#C5A300] text-[#0B0C10] font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg"
              >
                Explorar Blog
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="fixed top-0 w-full bg-[#1F2833] shadow-lg z-40 border-b border-[#45A29E]">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Plane className="text-[#C5A300]" size={32} />
            <span className="text-xl font-bold text-[#C5A300]">Aviación Moderna</span>
          </div>

          <div className="hidden md:flex space-x-6">
            <button onClick={() => scrollToSection('inicio')} className="nav-link">
              <Home size={18} className="inline mr-1" />
              Inicio
            </button>
            <button onClick={() => scrollToSection('ciencia')} className="nav-link">
              <BookOpen size={18} className="inline mr-1" />
              Ciencia
            </button>
            <button onClick={() => scrollToSection('conocimiento')} className="nav-link">
              <Lightbulb size={18} className="inline mr-1" />
              Conocimiento
            </button>
            <button onClick={() => scrollToSection('tecnologia')} className="nav-link">
              <Cpu size={18} className="inline mr-1" />
              Tecnología
            </button>
            <button onClick={() => scrollToSection('conclusion')} className="nav-link">
              <FileText size={18} className="inline mr-1" />
              Conclusión
            </button>
          </div>

          <button
            className="md:hidden text-[#C5A300]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#1F2833] border-t border-[#45A29E]">
            <div className="flex flex-col space-y-2 px-4 py-4">
              <button onClick={() => scrollToSection('inicio')} className="nav-link-mobile">
                <Home size={18} className="inline mr-2" />
                Inicio
              </button>
              <button onClick={() => scrollToSection('ciencia')} className="nav-link-mobile">
                <BookOpen size={18} className="inline mr-2" />
                Ciencia
              </button>
              <button onClick={() => scrollToSection('conocimiento')} className="nav-link-mobile">
                <Lightbulb size={18} className="inline mr-2" />
                Conocimiento
              </button>
              <button onClick={() => scrollToSection('tecnologia')} className="nav-link-mobile">
                <Cpu size={18} className="inline mr-2" />
                Tecnología
              </button>
              <button onClick={() => scrollToSection('conclusion')} className="nav-link-mobile">
                <FileText size={18} className="inline mr-2" />
                Conclusión
              </button>
            </div>
          </div>
        )}
      </nav>

      <main className="pt-20">
        <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1F2833] to-[#0B0C10]"></div>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=1920)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundAttachment: 'fixed'
            }}
          ></div>
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-[#C5A300] mb-6 animate-fade-in">
              Ciencia, Conocimiento y Tecnología en la Aviación Moderna
            </h1>
            <p className="text-xl md:text-2xl text-[#F8F9FA] mb-8 leading-relaxed">
              Un análisis profundo de cómo la ciencia, el conocimiento y la tecnología convergen
              para impulsar la ingeniería aeronáutica y transformar la operación del transporte aéreo
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('ciencia')}
                className="btn-primary"
              >
                Explorar el Blog
              </button>
              <button
                onClick={() => setShowCoverCard(true)}
                className="btn-secondary"
              >
                Ver Información del Proyecto
              </button>
            </div>
          </div>
        </section>

        <section id="ciencia" className="py-20 px-4 bg-[#1F2833]">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center justify-center mb-12">
              <BookOpen className="text-[#C5A300] mr-4" size={48} />
              <h2 className="text-4xl md:text-5xl font-bold text-[#C5A300]">Ciencia en la Aviación</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-[#45A29E]">¿Qué es la Ciencia Aeronáutica?</h3>
                <p className="text-lg leading-relaxed">
                  La ciencia aeronáutica es el estudio sistemático de los principios fundamentales que permiten
                  el vuelo. Se basa en disciplinas como la física, las matemáticas y la meteorología para comprender
                  y optimizar el comportamiento de las aeronaves en el aire.
                </p>
                <p className="text-lg leading-relaxed">
                  La <span className="text-[#C5A300] font-semibold">aerodinámica</span> estudia el movimiento del
                  aire y su interacción con superficies sólidas, permitiendo diseñar perfiles alares que generen
                  sustentación eficiente mientras minimizan la resistencia.
                </p>
              </div>
              <div className="bg-[#0B0C10] p-6 rounded-lg border border-[#45A29E]">
                <img
                  src="https://images.pexels.com/photos/62623/wing-plane-flying-airplane-62623.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Ala de avión en vuelo"
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <p className="text-sm text-[#45A29E] italic">
                  Perfil alar mostrando el flujo de aire que genera sustentación
                </p>
              </div>
            </div>

            <div className="bg-[#0B0C10] p-8 rounded-lg border-l-4 border-[#C5A300] mb-12">
              <h3 className="text-2xl font-semibold text-[#45A29E] mb-6">Principios Científicos Fundamentales</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold text-[#C5A300]">Física del Vuelo</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Principio de Bernoulli</li>
                    <li>Leyes de Newton</li>
                    <li>Ecuaciones de Navier-Stokes</li>
                    <li>Dinámica de fluidos</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold text-[#C5A300]">Meteorología Aeronáutica</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Fenómenos atmosféricos</li>
                    <li>Corrientes de viento</li>
                    <li>Presión y temperatura</li>
                    <li>Sistemas meteorológicos</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold text-[#C5A300]">Instrumentación</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Altímetros y velocímetros</li>
                    <li>Sistemas de navegación</li>
                    <li>Sensores de presión</li>
                    <li>Giroscopios y acelerómetros</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-[#0B0C10] p-6 rounded-lg border border-[#45A29E]">
                <img
                  src="https://images.pexels.com/photos/1309644/pexels-photo-1309644.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Cabina de avión moderna"
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h4 className="text-xl font-semibold text-[#C5A300] mb-3">Instrumentación Avanzada</h4>
                <p>
                  Los instrumentos modernos integran sensores de última generación que monitorean
                  constantemente parámetros críticos del vuelo basándose en principios científicos establecidos.
                </p>
              </div>
              <div className="bg-[#0B0C10] p-6 rounded-lg border border-[#45A29E]">
                <img
                  src="https://images.pexels.com/photos/46148/aircraft-jet-landing-cloud-46148.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Avión en aproximación"
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h4 className="text-xl font-semibold text-[#C5A300] mb-3">Simulación y Análisis</h4>
                <p>
                  Los simuladores de vuelo utilizan modelos científicos precisos para recrear condiciones
                  atmosféricas y comportamiento aerodinámico, siendo herramientas fundamentales para la investigación.
                </p>
              </div>
            </div>

            <div className="mt-12 bg-gradient-to-r from-[#1F2833] to-[#0B0C10] p-6 rounded-lg border border-[#C5A300]">
              <h4 className="text-xl font-semibold text-[#C5A300] mb-4">Referencias Científicas</h4>
              <ul className="space-y-2 text-sm">
                <li>• CONACYT - Consejo Nacional de Ciencia y Tecnología (México)</li>
                <li>• INEGI - Instituto Nacional de Estadística y Geografía</li>
                <li>• Revista Mexicana de Ciencias Aeronáuticas (IPN)</li>
                <li>• NASA - Administración Nacional de Aeronáutica y el Espacio</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="conocimiento" className="py-20 px-4 bg-[#0B0C10]">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center justify-center mb-12">
              <Lightbulb className="text-[#C5A300] mr-4" size={48} />
              <h2 className="text-4xl md:text-5xl font-bold text-[#C5A300]">Conocimiento Aeronáutico</h2>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#45A29E] mb-6 text-center">
                Tipos y Niveles de Conocimiento en la Aviación
              </h3>
              <p className="text-lg leading-relaxed text-center max-w-4xl mx-auto mb-8">
                El conocimiento en la aviación se estructura en diferentes niveles, cada uno con aplicaciones
                específicas en la formación de profesionales aeronáuticos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="card-knowledge">
                <div className="bg-[#C5A300] text-[#0B0C10] rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                  1
                </div>
                <h4 className="text-xl font-semibold text-[#C5A300] mb-4 text-center">Conocimiento Vulgar</h4>
                <p className="mb-4">
                  Conocimiento empírico basado en la experiencia cotidiana y la observación directa.
                  En aviación, incluye percepciones básicas del vuelo y nociones generales.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Observación de aviones en vuelo</li>
                  <li>• Experiencias como pasajero</li>
                  <li>• Conceptos básicos de seguridad</li>
                </ul>
              </div>

              <div className="card-knowledge">
                <div className="bg-[#C5A300] text-[#0B0C10] rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                  2
                </div>
                <h4 className="text-xl font-semibold text-[#C5A300] mb-4 text-center">Conocimiento Científico</h4>
                <p className="mb-4">
                  Conocimiento sistemático, metódico y verificable. Base teórica fundamental para
                  comprender los principios que rigen la aviación.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Teorías aerodinámicas</li>
                  <li>• Leyes físicas del vuelo</li>
                  <li>• Investigación aeroespacial</li>
                </ul>
              </div>

              <div className="card-knowledge">
                <div className="bg-[#C5A300] text-[#0B0C10] rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                  3
                </div>
                <h4 className="text-xl font-semibold text-[#C5A300] mb-4 text-center">Conocimiento Técnico</h4>
                <p className="mb-4">
                  Aplicación práctica del conocimiento científico. Procedimientos específicos para
                  operar, mantener y gestionar sistemas aeronáuticos.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Procedimientos de vuelo</li>
                  <li>• Mantenimiento de aeronaves</li>
                  <li>• Control de tráfico aéreo</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#1F2833] p-8 rounded-lg border-2 border-[#45A29E] mb-12">
              <h3 className="text-2xl font-semibold text-[#C5A300] mb-6">Formación Profesional Aeronáutica</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-[#45A29E] mb-4">Pilotos Aviadores</h4>
                  <p className="mb-4">
                    La formación de pilotos integra conocimiento teórico profundo con habilidades prácticas
                    desarrolladas en simuladores y vuelos reales. Requiere certificaciones rigurosas que
                    garantizan competencia técnica y toma de decisiones bajo presión.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-[#C5A300] mr-2">•</span>
                      <span>Formación teórica: aerodinámica, meteorología, navegación</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#C5A300] mr-2">•</span>
                      <span>Práctica en simuladores de vuelo avanzados</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#C5A300] mr-2">•</span>
                      <span>Horas de vuelo supervisado y solo</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-[#0B0C10] p-4 rounded-lg">
                  <img
                    src="https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Entrenamiento de pilotos"
                    className="w-full h-48 object-cover rounded-lg mb-3"
                  />
                  <p className="text-sm text-[#45A29E] italic">
                    Entrenamiento práctico en simuladores de última generación
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-[#1F2833] p-6 rounded-lg border border-[#45A29E]">
                <h4 className="text-xl font-semibold text-[#C5A300] mb-4">Controladores Aéreos</h4>
                <img
                  src="https://images.pexels.com/photos/1684187/pexels-photo-1684187.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Torre de control"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <p className="mb-3">
                  Los controladores de tráfico aéreo requieren conocimiento profundo de procedimientos,
                  geografía aérea y capacidad de gestionar múltiples aeronaves simultáneamente.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Gestión del espacio aéreo</li>
                  <li>• Coordinación de llegadas y salidas</li>
                  <li>• Comunicación aeronáutica</li>
                  <li>• Procedimientos de emergencia</li>
                </ul>
              </div>

              <div className="bg-[#1F2833] p-6 rounded-lg border border-[#45A29E]">
                <h4 className="text-xl font-semibold text-[#C5A300] mb-4">Ingenieros y Técnicos</h4>
                <img
                  src="https://images.pexels.com/photos/247929/pexels-photo-247929.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Mantenimiento aeronáutico"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <p className="mb-3">
                  La ingeniería aeronáutica y el mantenimiento requieren conocimiento técnico especializado
                  de sistemas complejos, normativas y procedimientos de seguridad.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Diseño y análisis estructural</li>
                  <li>• Sistemas de propulsión</li>
                  <li>• Mantenimiento preventivo y correctivo</li>
                  <li>• Certificación de aeronavegabilidad</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#1F2833] to-[#0B0C10] p-6 rounded-lg border border-[#C5A300]">
              <h4 className="text-xl font-semibold text-[#C5A300] mb-4">Referencias Académicas</h4>
              <ul className="space-y-2 text-sm">
                <li>• UNAM - Universidad Nacional Autónoma de México: Epistemología del Conocimiento</li>
                <li>• IPN - Instituto Politécnico Nacional: Ingeniería Aeronáutica</li>
                <li>• Revista Digital Universitaria: Teoría del Conocimiento Científico</li>
                <li>• Revista Mexicana de Ciencias Aeronáuticas (UPIIG-IPN)</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="tecnologia" className="py-20 px-4 bg-[#1F2833]">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center justify-center mb-12">
              <Cpu className="text-[#C5A300] mr-4" size={48} />
              <h2 className="text-4xl md:text-5xl font-bold text-[#C5A300]">Tecnología Aeronáutica</h2>
            </div>

            <div className="mb-12 text-center max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold text-[#45A29E] mb-4">
                Estado del Arte en la Aviación Moderna
              </h3>
              <p className="text-lg leading-relaxed">
                La tecnología aeronáutica experimenta una transformación sin precedentes, integrando
                innovaciones en propulsión, materiales, digitalización y sostenibilidad que redefinen
                el futuro del transporte aéreo.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="tech-card">
                <div className="bg-[#0B0C10] p-4 rounded-lg mb-4">
                  <img
                    src="https://images.pexels.com/photos/358220/pexels-photo-358220.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Motor de avión moderno"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <h4 className="text-2xl font-semibold text-[#C5A300] mb-4">Propulsión Avanzada</h4>
                <p className="mb-4">
                  Los sistemas de propulsión evolucionan hacia configuraciones más eficientes y sostenibles,
                  reduciendo emisiones y consumo de combustible.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-[#45A29E] mr-2 mt-1">→</span>
                    <div>
                      <strong className="text-[#C5A300]">Motores turbofan de ultra alta derivación:</strong>
                      <span className="text-sm block mt-1">Mejoran eficiencia hasta 20% (LEAP, GEnx)</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#45A29E] mr-2 mt-1">→</span>
                    <div>
                      <strong className="text-[#C5A300]">Propulsión híbrida-eléctrica:</strong>
                      <span className="text-sm block mt-1">Proyectos en desarrollo para aviación regional</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#45A29E] mr-2 mt-1">→</span>
                    <div>
                      <strong className="text-[#C5A300]">Combustibles sostenibles (SAF):</strong>
                      <span className="text-sm block mt-1">Reducción hasta 80% en emisiones de ciclo de vida</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="tech-card">
                <div className="bg-[#0B0C10] p-4 rounded-lg mb-4">
                  <img
                    src="https://images.pexels.com/photos/163792/model-planes-airplanes-miniature-aircraft-163792.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Materiales compuestos"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <h4 className="text-2xl font-semibold text-[#C5A300] mb-4">Materiales Compuestos</h4>
                <p className="mb-4">
                  Los materiales avanzados revolucionan el diseño estructural, ofreciendo resistencia
                  superior con menor peso.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-[#45A29E] mr-2 mt-1">→</span>
                    <div>
                      <strong className="text-[#C5A300]">Fibra de carbono (CFRP):</strong>
                      <span className="text-sm block mt-1">50% del fuselaje en Boeing 787 y Airbus A350</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#45A29E] mr-2 mt-1">→</span>
                    <div>
                      <strong className="text-[#C5A300]">Aleaciones de titanio-aluminio:</strong>
                      <span className="text-sm block mt-1">Mayor resistencia a temperatura en motores</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#45A29E] mr-2 mt-1">→</span>
                    <div>
                      <strong className="text-[#C5A300]">Reducción de peso:</strong>
                      <span className="text-sm block mt-1">15-20% comparado con estructuras metálicas</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-[#0B0C10] p-8 rounded-lg border-2 border-[#C5A300] mb-12">
              <h3 className="text-2xl font-semibold text-[#C5A300] mb-6 text-center">
                Transformación Digital
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-[#1F2833] p-6 rounded-lg border border-[#45A29E]">
                  <h4 className="text-xl font-semibold text-[#45A29E] mb-3">Digital Twins</h4>
                  <p className="text-sm mb-3">
                    Réplicas virtuales de aeronaves que simulan comportamiento en tiempo real,
                    optimizando diseño y mantenimiento.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>• Simulación de degradación</li>
                    <li>• Optimización de rendimiento</li>
                    <li>• Predicción de fallos</li>
                  </ul>
                </div>

                <div className="bg-[#1F2833] p-6 rounded-lg border border-[#45A29E]">
                  <h4 className="text-xl font-semibold text-[#45A29E] mb-3">Internet of Things</h4>
                  <p className="text-sm mb-3">
                    Miles de sensores conectados monitorizan parámetros críticos,
                    generando datos para análisis predictivo.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>• Sensores estructurales</li>
                    <li>• Monitoreo de motores</li>
                    <li>• Conectividad satelital</li>
                  </ul>
                </div>

                <div className="bg-[#1F2833] p-6 rounded-lg border border-[#45A29E]">
                  <h4 className="text-xl font-semibold text-[#45A29E] mb-3">Big Data & Analytics</h4>
                  <p className="text-sm mb-3">
                    Análisis masivo de datos de vuelo para identificar patrones,
                    mejorar eficiencia y prevenir incidentes.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>• Análisis predictivo</li>
                    <li>• Optimización de rutas</li>
                    <li>• Gestión de flotas</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#C5A300] mb-6 text-center">
                Mantenimiento Predictivo
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-[#0B0C10] p-6 rounded-lg border border-[#45A29E]">
                  <h4 className="text-xl font-semibold text-[#45A29E] mb-4">De Reactivo a Predictivo</h4>
                  <p className="mb-4">
                    El mantenimiento aeronáutico evoluciona desde modelos basados en calendarios hacia
                    estrategias predictivas basadas en datos reales de condición.
                  </p>
                  <div className="space-y-3">
                    <div className="bg-[#1F2833] p-3 rounded">
                      <strong className="text-[#C5A300]">Mantenimiento Tradicional:</strong>
                      <p className="text-sm mt-1">Intervalos fijos, reemplazo preventivo, tiempo de inactividad planificado</p>
                    </div>
                    <div className="bg-[#1F2833] p-3 rounded">
                      <strong className="text-[#45A29E]">Mantenimiento Predictivo:</strong>
                      <p className="text-sm mt-1">Basado en condición real, optimización de componentes, reducción de costos 30%</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0B0C10] p-6 rounded-lg border border-[#45A29E]">
                  <img
                    src="https://images.pexels.com/photos/1309644/pexels-photo-1309644.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Mantenimiento predictivo"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h4 className="text-xl font-semibold text-[#45A29E] mb-3">Tecnologías Clave</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-[#C5A300] mr-2">•</span>
                      <span>Machine Learning para análisis de patrones de fallo</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#C5A300] mr-2">•</span>
                      <span>Sensores IoT para monitoreo continuo</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#C5A300] mr-2">•</span>
                      <span>Análisis de vibraciones y termografía</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#0B0C10] to-[#1F2833] p-8 rounded-lg border-2 border-[#45A29E] mb-12">
              <h3 className="text-2xl font-semibold text-[#C5A300] mb-6">Aeronaves de Nueva Generación</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-[#1F2833] p-4 rounded-lg mb-3">
                    <img
                      src="https://images.pexels.com/photos/219014/pexels-photo-219014.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Boeing 787"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  </div>
                  <h4 className="text-lg font-semibold text-[#C5A300] mb-2">Boeing 787 Dreamliner</h4>
                  <ul className="text-sm space-y-1">
                    <li>• 50% materiales compuestos</li>
                    <li>• 20% reducción consumo</li>
                    <li>• Cabina presurizada mejorada</li>
                  </ul>
                </div>

                <div className="text-center">
                  <div className="bg-[#1F2833] p-4 rounded-lg mb-3">
                    <img
                      src="https://images.pexels.com/photos/46148/aircraft-jet-landing-cloud-46148.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Airbus A350"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  </div>
                  <h4 className="text-lg font-semibold text-[#C5A300] mb-2">Airbus A350 XWB</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Diseño aerodinámico avanzado</li>
                    <li>• 25% eficiencia operativa</li>
                    <li>• Sistemas fly-by-wire</li>
                  </ul>
                </div>

                <div className="text-center">
                  <div className="bg-[#1F2833] p-4 rounded-lg mb-3">
                    <img
                      src="https://images.pexels.com/photos/358220/pexels-photo-358220.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Aviación eléctrica"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  </div>
                  <h4 className="text-lg font-semibold text-[#C5A300] mb-2">Aviación Eléctrica</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Propulsión 100% eléctrica</li>
                    <li>• Cero emisiones locales</li>
                    <li>• Aviación regional sostenible</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#1F2833] to-[#0B0C10] p-6 rounded-lg border border-[#C5A300]">
              <h4 className="text-xl font-semibold text-[#C5A300] mb-4">Referencias Tecnológicas</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-[#45A29E] mb-2">Internacionales:</p>
                  <ul className="space-y-1">
                    <li>• NASA - Investigación aeroespacial</li>
                    <li>• Airbus - Innovación aeronáutica</li>
                    <li>• Boeing - Tecnología de aviación</li>
                    <li>• ICAO - Organización de Aviación Civil Internacional</li>
                    <li>• EASA - Agencia Europea de Seguridad Aérea</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-[#45A29E] mb-2">En Español:</p>
                  <ul className="space-y-1">
                    <li>• Aviación al Día - Actualidad aeronáutica</li>
                    <li>• Aviacionline - Noticias de aviación</li>
                    <li>• Aeroflap - Tecnología aeronáutica</li>
                    <li>• Transporte XXI - Industria aeroespacial</li>
                    <li>• Revista de Tecnología y Sociedad (IPN)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="conclusion" className="py-20 px-4 bg-[#0B0C10]">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center justify-center mb-12">
              <FileText className="text-[#C5A300] mr-4" size={48} />
              <h2 className="text-4xl md:text-5xl font-bold text-[#C5A300]">Conclusión</h2>
            </div>

            <div className="bg-[#1F2833] p-8 rounded-lg border-2 border-[#45A29E] mb-8">
              <h3 className="text-2xl font-semibold text-[#45A29E] mb-6 text-center">
                Integración de Ciencia, Conocimiento y Tecnología
              </h3>
              <p className="text-lg leading-relaxed mb-6">
                La aviación moderna representa uno de los logros más significativos de la humanidad,
                resultado de la convergencia armónica entre ciencia, conocimiento y tecnología. Cada vuelo
                comercial es testimonio de siglos de investigación científica, generaciones de conocimiento
                acumulado y décadas de innovación tecnológica.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                La <span className="text-[#C5A300] font-semibold">ciencia</span> proporciona los fundamentos
                teóricos que explican por qué y cómo vuelan las aeronaves, desde los principios aerodinámicos
                hasta las leyes de la física que gobiernan cada aspecto del vuelo. El
                <span className="text-[#C5A300] font-semibold"> conocimiento</span>, estructurado en niveles
                que van desde lo empírico hasta lo técnico especializado, permite formar profesionales capaces
                de operar sistemas cada vez más complejos con seguridad y eficiencia. La
                <span className="text-[#C5A300] font-semibold"> tecnología</span>, en constante evolución,
                materializa estos principios y conocimientos en aeronaves más seguras, eficientes y sostenibles.
              </p>
              <p className="text-lg leading-relaxed">
                El futuro de la aviación se construye sobre esta triple base: investigación científica rigurosa
                que expande nuestro entendimiento, formación profesional continua que asegura excelencia operativa,
                e innovación tecnológica que transforma lo teóricamente posible en realidad práctica. En México,
                instituciones como el IPN a través de la UPIIG desempeñan un papel crucial en esta misión,
                formando a las nuevas generaciones de ingenieros aeronáuticos que liderarán la industria hacia
                un futuro de movilidad aérea más segura, eficiente y sustentable.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#1F2833] to-[#0B0C10] p-6 rounded-lg border-l-4 border-[#C5A300] mb-8">
              <blockquote className="text-xl italic text-center text-[#F8F9FA] leading-relaxed">
                "La aviación no es simplemente una conquista de la ingeniería, sino la manifestación más elevada
                de cómo el conocimiento científico, aplicado con precisión técnica y potenciado por la tecnología,
                puede trascender las limitaciones naturales del ser humano y conectar al mundo."
              </blockquote>
              <p className="text-center mt-4 text-[#45A29E]">— Reflexión sobre la aviación moderna</p>
            </div>

            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/912050/pexels-photo-912050.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Avión al atardecer"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </section>

        <section id="referencias" className="py-20 px-4 bg-[#1F2833]">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-4xl md:text-5xl font-bold text-[#C5A300] mb-12 text-center">
              Referencias Bibliográficas
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-[#0B0C10] p-6 rounded-lg border border-[#45A29E]">
                <h3 className="text-2xl font-semibold text-[#C5A300] mb-4">Fuentes Internacionales</h3>
                <ul className="space-y-3 text-sm">
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">NASA</strong> - National Aeronautics and Space Administration
                    <p className="text-xs mt-1 text-gray-400">Investigación aeroespacial y desarrollo tecnológico</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">Airbus</strong> - Innovation in Aviation
                    <p className="text-xs mt-1 text-gray-400">Tecnología de aviación comercial y desarrollo de aeronaves</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">Boeing</strong> - The Boeing Company
                    <p className="text-xs mt-1 text-gray-400">Diseño, fabricación y servicios aeroespaciales</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">ICAO</strong> - International Civil Aviation Organization
                    <p className="text-xs mt-1 text-gray-400">Estándares y regulaciones de aviación civil internacional</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">EASA</strong> - European Union Aviation Safety Agency
                    <p className="text-xs mt-1 text-gray-400">Seguridad aérea y certificación aeronáutica europea</p>
                  </li>
                  <li>
                    <strong className="text-[#45A29E]">FAA</strong> - Federal Aviation Administration
                    <p className="text-xs mt-1 text-gray-400">Regulación y seguridad de aviación civil estadounidense</p>
                  </li>
                </ul>
              </div>

              <div className="bg-[#0B0C10] p-6 rounded-lg border border-[#45A29E]">
                <h3 className="text-2xl font-semibold text-[#C5A300] mb-4">Fuentes en Español</h3>
                <ul className="space-y-3 text-sm">
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">CONACYT</strong> - Consejo Nacional de Ciencia y Tecnología
                    <p className="text-xs mt-1 text-gray-400">Investigación científica y desarrollo tecnológico en México</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">INEGI</strong> - Instituto Nacional de Estadística y Geografía
                    <p className="text-xs mt-1 text-gray-400">Datos estadísticos y geográficos de México</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">IPN-UPIIG</strong> - Unidad Profesional Interdisciplinaria de Ingeniería Campus Guanajuato
                    <p className="text-xs mt-1 text-gray-400">Revista Mexicana de Ciencias Aeronáuticas</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">UNAM</strong> - Universidad Nacional Autónoma de México
                    <p className="text-xs mt-1 text-gray-400">Revista Digital Universitaria - Epistemología y Conocimiento</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">Aviación al Día</strong>
                    <p className="text-xs mt-1 text-gray-400">Portal de noticias y actualidad aeronáutica en español</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">Aviacionline</strong>
                    <p className="text-xs mt-1 text-gray-400">Medio digital especializado en aviación latinoamericana</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">Aeroflap</strong>
                    <p className="text-xs mt-1 text-gray-400">Tecnología y desarrollo aeronáutico</p>
                  </li>
                  <li className="pb-3 border-b border-[#45A29E]">
                    <strong className="text-[#45A29E]">Transporte XXI</strong>
                    <p className="text-xs mt-1 text-gray-400">Revista de industria aeroespacial y transporte</p>
                  </li>
                  <li>
                    <strong className="text-[#45A29E]">Revista de Tecnología y Sociedad</strong>
                    <p className="text-xs mt-1 text-gray-400">Instituto Politécnico Nacional - Estudios interdisciplinarios</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-[#0B0C10] border-t border-[#45A29E] py-8 px-4">
          <div className="container mx-auto max-w-6xl text-center">
            <div className="flex justify-center items-center mb-4">
              <Plane className="text-[#C5A300] mr-2" size={32} />
              <h3 className="text-2xl font-bold text-[#C5A300]">Ciencia, Conocimiento y Tecnología en la Aviación</h3>
            </div>
            <p className="text-[#45A29E] mb-2">
              Abiu Caled Maldonado Gutiérrez | Humanidades I
            </p>
            <p className="text-[#45A29E] mb-4">
              Instituto Politécnico Nacional - UPIIG | 2025
            </p>
            <p className="text-sm text-gray-500">
              Blog educativo desarrollado para el Segundo Parcial de Humanidades I
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
