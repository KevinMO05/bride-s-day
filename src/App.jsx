import React, { useState } from "react";
import { Award, Heart, ArrowLeft } from "lucide-react";
import TextType from "./blocks/TextAnimations/TextType/TextType";

export default function RomanticLetter() {
  const [showLetter, setShowLetter] = useState(false);

  const handleShowLetter = () => {
    setShowLetter(true);
  };

  const handleGoBack = () => {
    setShowLetter(false);
  };

  // Nombres de las animaciones para los tulipanes flotantes.
  const animationNames = [
    "animate-float-one",
    "animate-float-two",
    "animate-float-three",
  ];

  // Genera 100 tulipanes con posiciones y animaciones aleatorias.
  const tulipEmojis = Array.from({ length: 100 }, () => ({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 2.5 + 0.8}rem`,
    opacity: Math.random() * 0.4 + 0.1,
    animationDuration: `${Math.random() * 8 + 7}s`,
    animationDelay: `${Math.random() * 7}s`,
    animationName:
      animationNames[Math.floor(Math.random() * animationNames.length)],
  }));

  // Componente para renderizar los tulipanes en el fondo.
  const renderTulips = () =>
    tulipEmojis.map((tulip, index) => (
      <div
        key={index}
        className={`absolute select-none ${tulip.animationName}`}
        style={{
          top: tulip.top,
          left: tulip.left,
          fontSize: tulip.size,
          opacity: tulip.opacity,
          animationDuration: tulip.animationDuration,
          animationDelay: tulip.animationDelay,
        }}
      >
        🌷
      </div>
    ));

  // Contenedor responsivo para centrar el contenido.
  const ResponsiveContainer = ({ children }) => (
    <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 max-w-screen-lg mx-auto mb-6">
      {children}
    </div>
  );

  // Componente del footer reutilizable.
  const Footer = () => (
    <footer className="w-full bg-pink-200 text-center py-3 z-10 shadow-inner mt-auto  bottom-0 left-0 right-0">

       <p className="text-sm text-rose-800 font-medium">
      © 2025 Desarrollado por{" "}
      <a
        href="https://github.com/KevinMO05"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-pink-500 text-white font-bold px-2 py-1 rounded-md shadow-sm hover:bg-pink-600 transition-colors"
      >
        KevMart.dev
      </a>
    </p>
    </footer>
  );

  if (showLetter) {
    // --- VISTA DE LA CARTA ---
    return (
      <div className=" flex flex-col bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200">
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {renderTulips()}
        </div>
        <main className="flex-grow flex items-center justify-center w-full mt-10">
          <ResponsiveContainer>
            <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 lg:p-12 border border-pink-200/50 relative overflow-hidden">
              <button
                onClick={handleGoBack}
                className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 bg-gradient-to-r from-pink-400 to-rose-400 \
                 hover:from-pink-500 hover:to-rose-500 text-white p-2 sm:p-3 rounded-full \
                 shadow-lg transform transition-all duration-300 hover:scale-105 \
                 focus:outline-none focus:ring-4 focus:ring-pink-300"
                title="Volver atrás"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-5 left-5 w-24 sm:w-32 h-24 sm:h-32 bg-pink-300 rounded-full blur-lg opacity-25"></div>
                <div className="absolute top-56 right-2 w-20 sm:w-24 h-20 sm:h-24 bg-rose-300 rounded-full blur-lg opacity-25"></div>
                <div className="absolute bottom-5 left-5 w-36 sm:w-48 h-36 sm:h-48 bg-pink-400 rounded-full blur-lg opacity-15"></div>
              </div>

              <div className="relative z-10 text-center lg:mt-2 mt-10">
                <div className="flex justify-center items-center gap-2 sm:gap-4 mb-6 sm:mb-8">
                  <Heart className="hidden sm:block w-6 sm:w-8 h-6 sm:h-8 text-pink-500 fill-current animate-pulse" />
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-rose-700 font-bold">
                    Feliz día mi amor
                  </h1>
                  <Heart className="w-6 sm:w-8 h-6 sm:h-8 text-pink-500 fill-current animate-pulse" />
                </div>

                <div className="space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                  <p className="text-base sm:text-lg md:text-xl font-medium text-rose-600">
                    Para la mujer y doctora más especial y <br /> maravillosa del
                    mundo
                  </p>

                  <div className="bg-pink-200/50 rounded-2xl p-4 sm:p-6 border border-pink-200/50">
                    <p className="mb-4">
                      Hoy es un dia especial mi amor, hoy es 1 de agosto, un dia importante para ti, cumpliendo un rol importante en esta relación, feliz día de la novia mi amor, eres la mejor novia del fucking mundo, la mas maravillosa, la que me encanta y me gusta mucho, y se que piensas igual bebé. Espero te haya gustado este pequeño y humile detalle, demostrándote mi amor en lo que mas se hacer jaja, espero si te guste mucho y bueno, el regalito en físico te lo debo para cuando nos veamos bebé. Tengo que reconocer que soy muy afortunado de tenerte como novia mi amor, eres la mejor del mundo y tengo que agradecerte por muchas cosas, por todo lo que has hecho por mi, por cuidarme, por protegerme, por ser mi apoyo en momentos difíciles, por reñirme por mi bien, por encaminarme, por siempre ayudarme a salir adelante, por hacerme feliz, y por permitirme escribir una historia juntos, a tu lado. Me siento muy afortunado de que seas mi novia, se que poco a poco vamos creciendo, vamos aprendiendo, y vamos construyendo algo para el futuro, pero algo para solo nosotros 2, aprendo mucho de mi y eres mi motivación a seguir adelante, y ya quisiera ser un poquito de lo que eres tu mi amor, eres fuerte, valiente, perseverante, que nunca se rinde y muchas cosas mas mi amor. Eres la persona mas importante en mi vida, y la persona mas especial que tengo, aprendí del pasado, implemento en el presento, y planeo el futuro de nosotros dos mi amor, porque ya no soy un niño de 15 años, priorizo nuestra relación, porque ahora estoy y quiero crear algo estable contigo, porque contigo quiero estar en el futuro, contigo quiero tener mi propia familia y muchas cosas mas mi amor. La vida me ha puesto en muchas situaciones y obstáculos difíciles, que como lección solo tengo, que se que contigo es con quiero estar y disfrutar el resto de mi vida, no somos ni seremos perfectos nunca, pero nos amamos y nos queremos tal y como somos, y eso dice mucho bebé. Eres la mejor novia del mundo bebé, gracias por todo lo que has hecho por ti, por mi, y por nosotros corazón, y te extraño mucho sinceramente, ya te quiero ver, estar a tu lado, acariciándote mientras conversamos, o comiendo alguito, o acostados bien abrazados jaja, cualquier plan pero que sea contigo sinceramente es perfecto para mi. Te amo mucho mi vida preciosa, y espero te haya gustado todo este pequeño y humilde detalle, te quiero mucho bebé, te amo💗.
                    </p>
                    <p className="font-semibold text-rose-600 text-base sm:text-lg md:text-xl">
                      Te amo más de lo que las palabras pueden expresar 🌷
                    </p>
                  </div>

                  <div className="pt-6">
                    <p className="text-base sm:text-lg font-script text-rose-700 italic">
                      Con todo mi amor,
                    </p>
                    <p className="text-xl sm:text-2xl font-script text-rose-800 font-bold mt-2">
                      Kevin♥
                    </p>
                  </div>
                  <div className="flex justify-center gap-4 mt-8">
                    <svg width="30" height="40" viewBox="0 0 40 50" className="text-pink-400">
                      <path d="M20 6 Q10 12 10 22 Q10 28 16 30 Q18 26 20 24 Q18 18 20 6 Z" fill="currentColor" opacity="0.8" />
                      <path d="M20 6 Q30 12 30 22 Q30 28 24 30 Q22 26 20 24 Q22 18 20 6 Z" fill="currentColor" opacity="0.8" />
                      <path d="M20 6 Q15 10 15 20 Q15 26 18 28 Q19 25 20 24 Q21 25 22 28 Q25 26 25 20 Q25 10 20 6 Z" fill="currentColor" opacity="0.6" />
                      <path d="M20 8 Q12 14 14 24 Q16 28 18 28 Q19 25 20 22 Q19 16 20 8 Z" fill="currentColor" opacity="0.95" />
                      <path d="M20 8 Q28 14 26 24 Q24 28 22 28 Q21 25 20 22 Q21 16 20 8 Z" fill="currentColor" opacity="0.95" />
                      <path d="M20 10 Q16 14 16 20 Q16 24 18 26 Q19 24 20 22 Q19 18 20 10 Z" fill="#000" opacity="0.1" />
                      <path d="M20 10 Q24 14 24 20 Q24 24 22 26 Q21 24 20 22 Q21 18 20 10 Z" fill="#000" opacity="0.1" />
                      <rect x="19" y="28" width="2" height="12" fill="#22c55e" opacity="0.8" />
                      <path d="M15 32 Q10 35 12 38 Q15 37 19 35" fill="#22c55e" opacity="0.7" />
                    </svg>
                    <svg width="30" height="40" viewBox="0 0 40 50" className="text-rose-400">
                      <path d="M20 6 Q10 12 10 22 Q10 28 16 30 Q18 26 20 24 Q18 18 20 6 Z" fill="currentColor" opacity="0.8" />
                      <path d="M20 6 Q30 12 30 22 Q30 28 24 30 Q22 26 20 24 Q22 18 20 6 Z" fill="currentColor" opacity="0.8" />
                      <path d="M20 6 Q15 10 15 20 Q15 26 18 28 Q19 25 20 24 Q21 25 22 28 Q25 26 25 20 Q25 10 20 6 Z" fill="currentColor" opacity="0.6" />
                      <path d="M20 8 Q12 14 14 24 Q16 28 18 28 Q19 25 20 22 Q19 16 20 8 Z" fill="currentColor" opacity="0.95" />
                      <path d="M20 8 Q28 14 26 24 Q24 28 22 28 Q21 25 20 22 Q21 16 20 8 Z" fill="currentColor" opacity="0.95" />
                      <path d="M20 10 Q16 14 16 20 Q16 24 18 26 Q19 24 20 22 Q19 18 20 10 Z" fill="#000" opacity="0.1" />
                      <path d="M20 10 Q24 14 24 20 Q24 24 22 26 Q21 24 20 22 Q21 18 20 10 Z" fill="#000" opacity="0.1" />
                      <rect x="19" y="28" width="2" height="12" fill="#22c55e" opacity="0.8" />
                      <path d="M25 32 Q30 35 28 38 Q25 37 21 35" fill="#22c55e" opacity="0.7" />
                    </svg>
                    <svg width="30" height="40" viewBox="0 0 40 50" className="text-pink-500">
                      <path d="M20 6 Q10 12 10 22 Q10 28 16 30 Q18 26 20 24 Q18 18 20 6 Z" fill="currentColor" opacity="0.8" />
                      <path d="M20 6 Q30 12 30 22 Q30 28 24 30 Q22 26 20 24 Q22 18 20 6 Z" fill="currentColor" opacity="0.8" />
                      <path d="M20 6 Q15 10 15 20 Q15 26 18 28 Q19 25 20 24 Q21 25 22 28 Q25 26 25 20 Q25 10 20 6 Z" fill="currentColor" opacity="0.6" />
                      <path d="M20 8 Q12 14 14 24 Q16 28 18 28 Q19 25 20 22 Q19 16 20 8 Z" fill="currentColor" opacity="0.95" />
                      <path d="M20 8 Q28 14 26 24 Q24 28 22 28 Q21 25 20 22 Q21 16 20 8 Z" fill="currentColor" opacity="0.95" />
                      <path d="M20 10 Q16 14 16 20 Q16 24 18 26 Q19 24 20 22 Q19 18 20 10 Z" fill="#000" opacity="0.1" />
                      <path d="M20 10 Q24 14 24 20 Q24 24 22 26 Q21 24 20 22 Q21 18 20 10 Z" fill="#000" opacity="0.1" />
                      <rect x="19" y="28" width="2" height="12" fill="#22c55e" opacity="0.8" />
                      <path d="M15 32 Q10 35 12 38 Q15 37 19 35" fill="#22c55e" opacity="0.7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </ResponsiveContainer>
        </main>
        <Footer />
      </div>
    );
  }

  // --- VISTA INICIAL ---
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200">
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {renderTulips()}
        </div>
        <main className="flex-grow flex items-center justify-center w-full mt-10">
        <ResponsiveContainer>
          <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl text-center w-full max-w-xl">
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="relative">
                <Award className="w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 text-yellow-500 filter drop-shadow-lg animate-bounce" />
                <div className="absolute inset-0">
                  <Award className="w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 text-yellow-400 animate-pulse" />
                </div>
              </div>
            </div>
            <div className="space-y-2 sm:space-y-4">
              <TextType
                text={[
                  "¡Feliz 1 de agosto!",
                  "¡Feliz Día a la Mejor Novia del Mundo!",
                ]}
                as="h1"
                typingSpeed={50}
                initialDelay={500}
                pauseDuration={2000}
                deletingSpeed={30}
                loop={true}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-pink-600"
                showCursor={true}
                cursorCharacter="|"
                cursorClassName="text-pink-600"
                cursorBlinkDuration={0.5}
                textColors={["#f472b6", "#ec4899"]}
                variableSpeed={{ min: 30, max: 70 }}
                onSentenceComplete={() => console.log("Sentence complete!")}
                startOnVisible={true}
                reverseMode={false}
              />
              <div className="flex justify-center">
                <Heart className="w-6 sm:w-8 h-6 sm:h-8 text-pink-500 fill-current animate-pulse" />
              </div>
            </div>
            <button
              onClick={handleShowLetter}
              className="mt-6 sm:mt-8 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 \
               text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-full text-base sm:text-lg shadow-lg \
               transform transition-all duration-300 hover:scale-105 hover:shadow-xl \
               focus:outline-none focus:ring-4 focus:ring-pink-300"
            >
              Abrir carta especial
            </button>
          </div>
        </ResponsiveContainer>
      </main>
      <Footer />
    </div>
  );
}
