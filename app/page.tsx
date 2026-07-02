"use client";

import { CSSProperties, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const loveData = {
  intro: {
    kicker: "Tienes una invitación especial",
    title: "Preparé un universo",
    titleSecondLine: "solo para ti",
    text: "Ponte audífonos, respira un segundo y entra cuando estés lista. Cada rincón de este lugar guarda algo de nosotras.",
    button: "Entrar a nuestro universo ♡",
    footer: "Una experiencia hecha con amor por Bea para Hila",
  },

  hero: {
    eyebrow: "Bea para Hila",
    titleLine1: "Museo de",
    titleLine2: "Nuestros",
    highlight: "3 Años",
    text: "Un pequeño universo con nuestra historia, nuestros recuerdos, nuestras cartas, nuestra canción y una última sorpresa hecha solo para ti.",
    button: "Entrar a nuestra historia ♡",
    footer: "Este es nuestro lugar en el universo.",
    phrase:
      "Nos perdimos para protegernos, pero nos encontramos porque nunca dejamos de elegirnos.",
  },

memories: [
  {
    number: "01",
    title: "Cómo empezó",
    date: "22 ABRIL 2023",
    text: "El día en que nuestras historias se cruzaron y todo cambió.",
    message:
      "Conocerte fue una de esas cosas que cambian una vida sin que uno se dé cuenta al principio. Poco a poco te convertiste en alguien indispensable para mí. Lo que vivimos fue intenso, lleno de emociones, aprendizajes, risas, lágrimas y momentos que me marcaron profundamente. Hubo días en los que sentí que podía con todo solo porque estabas ahí, y otros en los que el miedo a perderte me rompió por dentro. Aun así, si pudiera volver atrás, volvería a conocerte una y mil veces, porque amarte y tenerte en mi vida ha sido una de las experiencias más bonitas que he vivido.",
    image: "/momentos/momento-1.jpg",
  },
  {
    number: "02",
    title: "Nuestra primera llamada",
    date: "14 DICIEMBRE 2023",
    text: "Nervios, risas y una conexión que ya se sentía diferente.",
    message:
      "Todavía recuerdo nuestra primera llamada. Las dos estábamos tan nerviosas que casi ninguna quería hablar. Había silencios, risas tímidas y muchas ganas de decir cosas que no salían por los nervios. Hoy, cuando pienso en eso, no puedo evitar sonreír. Ahora podemos hablar durante horas con total naturalidad, como si siempre hubiera sido así. Es una de mis partes favoritas de nuestra historia, porque demuestra que la confianza no apareció de un día para otro; la fuimos construyendo juntas, conversación tras conversación, hasta convertir esos nervios en la tranquilidad de sentir que estamos en casa cuando nos escuchamos.",
    image: "/momentos/momento-2.jpg",
  },
  {
    number: "03",
    title: "Lo que superamos",
    date: "MUCHAS LOL",
    text: "Sobrevivimos a la distancia, al miedo y a las palabras que dolieron, eligiendo el perdón antes que el orgullo.",
    message:
      "Las dificultades nunca fueron fáciles para nosotras. Hubo momentos en los que el miedo, los malentendidos y el dolor parecían más fuertes que todo lo demás. Hubo lágrimas, silencios y días en los que pensamos que quizá no habría un después. Pero, incluso en nuestros peores momentos, siempre hubo algo que nos empujó a intentar entendernos. Aprendimos que amar también es tener conversaciones difíciles, reconocer los propios errores, pedir perdón y elegir quedarse cuando todavía vale la pena luchar por el vínculo que hemos construido.",
    image: "/momentos/momento-3.jpg",
  },
  {
    number: "04",
    title: "Lo que construimos",
    date: "HOY Y SIEMPRE",
    text: "Construimos algo tan nuestro que ya forma parte de quienes somos.",
    message:
      "Si hay algo que esta historia me ha enseñado, es que las personas más importantes no son las que nunca se equivocan, sino las que, incluso después de las tormentas, siguen eligiendo quedarse y construir contigo.\n\nGracias por cada conversación, por cada risa, por cada momento compartido y también por cada dificultad que superamos juntas, porque todas ellas hicieron que nuestro vínculo fuera más fuerte. Gracias por llegar a mi vida y por convertirte en una parte tan importante de ella.\n\nNo sé qué nos deparará el futuro, pero sí sé que conocerte ha sido uno de los regalos más bonitos que la vida me ha dado. Y, mientras podamos seguir caminando juntas, siempre elegiré cuidar lo que hemos construido, porque tú siempre serás alguien profundamente especial para mí.",
    image: "/momentos/momento-4.jpg",
  },
],

  reasons: [
    "Tu risa ilumina mis días",
    "Tu manera de siempre recordar las cosas",
    "Tu paciencia conmigo",
    "La forma en que me apoyas y escuchas",
    "Cómo me haces sentir segura y que puedo con todo",
    "No hay nadie como tú",
  ],

  letters: [
    {
      title: "dudes de ti",
      text: "Para recordarte lo increíble que eres.",
      icon: "💎",
      message:
        "Si algún día vuelves a dudar de ti, quiero que recuerdes algo que quizá a veces olvidas: eres mucho más de lo que alcanzas a ver. Eres una persona con un corazón enorme, capaz de hacer sentir bien a quienes te rodean solo siendo tú.\n\nNo dejes que un mal día, un error o una inseguridad te hagan creer que vales menos. Yo he tenido la suerte de conocerte de verdad, y por eso sé que eres fuerte, valiente y profundamente especial.\n\nOjalá algún día puedas mirarte con los mismos ojos con los que yo te miro. Estoy segura de que entonces entenderías por qué eres tan importante para mí.\n\nY hasta que llegue ese día, si alguna vez olvidas cuánto vales, déjame recordártelo las veces que haga falta.",
    },
    {
      title: "estés triste",
      text: "Para recordarte que no estás sola.",
      icon: "☁️",
      message:
        "Si hoy sientes que el mundo pesa demasiado, no olvides que no tienes que cargar con todo tú sola. Está bien estar triste, está bien sentir que algunos días cuestan más que otros. Eso no te hace débil; te hace humana.\n\nQuiero que recuerdes que, incluso en tus días más grises, sigues siendo esa persona increíble que tanto quiero. Un día difícil no define quién eres ni borra todo lo bonito que hay en ti.\n\nOjalá pudiera abrazarte cada vez que la tristeza aparezca, pero mientras tanto quiero que estas palabras lo hagan por mí: no estás sola. Aquí estoy, y voy a seguir aquí, acompañándote, escuchándote y recordándote que esta tormenta también va a pasar.\n\nDescansa, respira y sé amable contigo. Mañana volverá a salir el sol, y cuando lo haga, espero que recuerdes que siempre habrá alguien que cree profundamente en ti.",
    },
    {
      title: "pienses que no te amo",
      text: "Mi dramática hermosa, deja de creer esas ideas lesitas.",
      icon: "💗",
      message:
        "Si algún día llegas a pensar que ya no te amo, quiero que leas esto con calma.\n\nSi mi amor hubiera sido pasajero, no habría resistido todo lo que vivimos. No habría permanecido después de las dificultades, de los silencios, de los miedos ni de las lágrimas. Pero aquí sigue.\n\nQuizá no siempre encuentre las palabras perfectas o no siempre sepa demostrarte todo lo que siento, pero eso nunca significará que te quiera menos.\n\nTú eres una persona profundamente importante para mí. Te elegí cuando todo era fácil, y también te elegí cuando las cosas se complicaron. Porque amarte nunca ha dependido de que todo salga perfecto; ha dependido de quién eres y del lugar que ocupas en mi corazón.\n\nAsí que, si alguna vez la duda aparece, no le creas antes que a mí.\n\nPorque, incluso cuando no sepa cómo decirlo, mi corazón seguirá encontrando la misma respuesta:\n\nTe quiero, te elijo y me siento inmensamente agradecida de tenerte en mi vida.",
    },
    {
      title: "estés enojada conmigo",
      text: "No sé qué tan enojada estés conmigo, pero sí sé que lo último que quiero es hacerte daño.",
      icon: "🫶",
      message:
        "Lo primero que quiero decirte es que lo siento. Si estás leyendo esto, probablemente hice algo que te lastimó, y créeme cuando te digo que nunca ha sido mi intención.\n\nNo voy a pedirte que dejes de estar enojada ni a decirte que no fue para tanto. Solo quiero que sepas que me importa cómo te sientes, que quiero entenderte y que, si me equivoqué, haré todo lo posible por repararlo.\n\nEres demasiado importante para mí como para dejar que el orgullo hable por encima de nosotras.\n\nCuando estés lista, aquí voy a estar. Porque prefiero tener una conversación difícil contigo que perder la oportunidad de seguir construyendo lo nuestro.\n\nY, por si no te lo he dicho suficiente...\n\nLo siento.",
    },
  ],

 gallery: [
  "/fotos/foto-1.jpg",
  "/fotos/foto-2.jpg",
  "/fotos/foto-3.jpg",
  "/fotos/foto-4.jpg",
  "/fotos/foto-5.jpg",
  "/fotos/foto-6.jpg",
  "/fotos/foto-7.jpg",
  "/fotos/foto-8.jpg",
  "/fotos/foto-9.jpg",
  "/fotos/foto-10.jpg",
  "/fotos/foto-11.jpg",
  "/fotos/foto-12.jpg",
],

  music: {
    eyebrow: "Nuestra banda sonora",
    title: "Die For You",
    artist: "The Weeknd",
    text: "“Even though we're going through it.”",
    audioFile: "/cancion.mp3.mp3",
  },

  surprise: {
    eyebrow: "Algo especial",
    title: "Tu sorpresa final",
    text: "Preparé una última parte para cerrar este recorrido como se merece.",
    ticketTitle: "Una noche de Roblox en llamadita",
    ticketSubtitle: "Incluye jueguito, risas, llamada y mucho amor",
    ticketFooter: "Válido para cuando quieras escaparte conmigo un ratito",
    modalTitleLine1: "Tengo una invitación",
    modalTitleLine2: "preparada para ti",
    passTitle: "Roblox en llamadita",
    passSubtitle:
      "Para la persona que convirtió mis días en un lugar más bonito",
    finalLetter:
      "No sé si algún día voy a encontrar las palabras suficientes para describir todo lo que siento por ti, porque siento que cualquier intento siempre se queda corto.\n\nLlegaste a mi vida sin hacer ruido y, sin darme cuenta, te convertiste en una parte de ella que hoy no puedo imaginar ausente. Nunca planeé que alguien significara tanto para mí, pero apareciste tú, y poco a poco hiciste de mi corazón un lugar donde siempre tendrías un espacio.\n\nGracias por cada conversación, por cada risa, por cada llamada, incluso por aquella primera en la que las dos estábamos tan nerviosas que casi no hablábamos. Si alguien me hubiera dicho que un día podríamos pasar horas conversando con total naturalidad, probablemente no lo habría creído. Hoy, esos momentos son algunos de mis favoritos.\n\nTambién quiero darte las gracias por las dificultades. Sé que suena extraño, pero fueron ellas las que me enseñaron cuánto significas para mí. Hubo momentos en los que tuve miedo de perderte, momentos en los que pensé que quizá nuestra historia había terminado, y descubrí un dolor que jamás había sentido. Fue ahí cuando entendí que no eras una persona más en mi vida. Eras tú. Y no había nadie que pudiera ocupar el lugar que ocupabas en mi corazón.\n\nCuando volvimos a encontrarnos, no solo recuperé a alguien importante. Recuperé una parte de mí que sentía perdida. Volvió la calma, volvieron las ganas de sonreír y volví a sentir que el mundo tenía color. Desde entonces comprendí que tu presencia tiene una forma muy especial de hacerme sentir en casa.\n\nAdmiro tantas cosas de ti que podría escribir páginas enteras. Admiro tu forma de ser, tu corazón, tu manera de ver el mundo y hasta esas pequeñas cosas que quizá tú ni siquiera notas de ti misma. Me haces sentir orgullosa de conocerte.\n\nLo único que quiero es que seas feliz. Quiero estar a tu lado para celebrar tus logros, abrazarte cuando tengas un mal día, reírme contigo por tonterías, escucharte cuando necesites desahogarte y recordarte, una y otra vez, lo increíble que eres cuando tú no logres verlo.\n\nNo quiero que pienses que espero una relación perfecta. No la quiero. Lo que quiero es seguir construyendo contigo, seguir aprendiendo, seguir hablando cuando algo duela, seguir pidiéndonos perdón cuando sea necesario y seguir eligiéndonos cada día.\n\nPorque eso es lo que siempre haré: elegirte.\n\nSi algún día dudas de cuánto significas para mí, vuelve a esta carta. Quiero que recuerdes que hubo alguien que encontró en ti un hogar. Alguien que aprendió que el amor también es paciencia, comprensión, confianza y decisión. Alguien que descubrió que una persona podía devolverle el color a los días con solo estar presente.\n\nNo sé qué nos traerá el futuro, pero sí sé una cosa con absoluta certeza: conocerte ha sido uno de los regalos más bonitos que la vida me ha dado.\n\nY si pudiera volver al momento en que nuestras vidas se cruzaron por primera vez, volvería a elegir conocerte. Volvería a vivir cada risa, cada llamada, cada conversación, incluso las dificultades, porque todas ellas me llevaron hasta este momento, donde puedo mirarte con el corazón lleno y decirte, sin ninguna duda:\n\nGracias por existir.\n\nTe quiero con todo mi corazón, mi amor. Hoy, mañana y en cada versión de mi vida en la que tenga la suerte de encontrarte.\n\nY después de todo esto, después de cada palabra y cada recuerdo, quiero invitarte a algo muy nuestro:\n\n¿Jugamos Roblox en llamadita?\n\nQuiero que sea como esas veces en las que el mundo se vuelve chiquitito y solo existimos nosotras dos, riéndonos, molestándonos, hablando de cualquier cosa y creando otro recuerdo más para guardar aquí.\n\nNo tiene que ser perfecto ni planeado. Solo quiero compartir ese momento contigo, escucharte, jugar juntas y sentir otra vez esa tranquilidad bonita de tenerte cerca, aunque sea a través de una pantalla.\n\nAsí que esta es mi invitación oficial:\n\nUna llamadita.\nRoblox.\nNosotras.\nY otro recuerdo más para nuestro museo.",
  },

  accepted: {
    kicker: "Invitación aceptada",
    titleLine1: "Misión cumplida:",
    titleLine2: "otro recuerdo juntas",
    text: "La invitación quedó oficialmente aceptada. Ahora solo falta elegir el juego, entrar a Roblox, hacer llamadita y crear otro recuerdo para este museo.",
    badges: ["Roblox", "Llamadita", "Risas", "Nosotras"],
    button: "Cerrar con amor ♡",
  },
};

export default function Home() {
  const pageRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [entered, setEntered] = useState(false);
  const [openLetter, setOpenLetter] = useState<string | null>(null);
  const [openMemory, setOpenMemory] = useState<number | null>(null);
  const [openChapter, setOpenChapter] = useState<number | null>(null);
  const [openSurprise, setOpenSurprise] = useState(false);
  const [dateAccepted, setDateAccepted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const selectedLetter = loveData.letters.find(
    (letter) => letter.title === openLetter
  );

  const enterExperience = () => {
    gsap.to(".intro-screen", {
      opacity: 0,
      scale: 1.08,
      duration: 0.9,
      ease: "power3.inOut",
      onComplete: () => setEntered(true),
    });
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setIsMusicPlaying(true);
    } catch {
      setIsMusicPlaying(false);
      alert(
        "Agrega el archivo Die For You como public/cancion.mp3 para reproducir la música."
      );
    }
  };

  const acceptDate = () => {
    setDateAccepted(true);

    setTimeout(() => {
      gsap.fromTo(
        ".love-rain span",
        {
          y: 80,
          opacity: 0,
          scale: 0.4,
          rotate: 0,
        },
        {
          y: -420,
          opacity: 1,
          scale: "random(0.8, 1.6)",
          rotate: "random(-45, 45)",
          duration: "random(2.4, 4.2)",
          stagger: 0.035,
          ease: "power2.out",
        }
      );
    }, 80);
  };

  const closeSurprise = () => {
    setOpenSurprise(false);
    setDateAccepted(false);
  };

  useGSAP(
    () => {
      gsap.from(".nav", {
        y: -28,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".hero-content > *", {
        y: 44,
        opacity: 0,
        duration: 1,
        stagger: 0.16,
        ease: "power3.out",
        delay: 0.2,
      });

      gsap.from(".heart-universe", {
        scale: 0.45,
        opacity: 0,
        rotate: -12,
        duration: 1.7,
        ease: "elastic.out(1, 0.55)",
        delay: 0.25,
      });

      gsap.to(".floating", {
        y: -18,
        rotate: 4,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".orbit-one", {
        rotate: 360,
        duration: 12,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".orbit-two", {
        rotate: -360,
        duration: 16,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".particle-heart", {
        scale: 1.06,
        duration: 1.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".particle-heart span", {
        x: "random(-8, 8)",
        y: "random(-8, 8)",
        duration: "random(1.2, 2.6)",
        repeat: -1,
        yoyo: true,
        stagger: 0.015,
        ease: "sine.inOut",
      });

      gsap.to(".portal", {
        scaleX: 1.12,
        scaleY: 0.88,
        opacity: 0.75,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".particle", {
        y: -45,
        x: "random(-18, 18)",
        opacity: "random(0.25, 0.9)",
        duration: "random(2.5, 5)",
        repeat: -1,
        yoyo: true,
        stagger: 0.04,
        ease: "sine.inOut",
      });

      gsap.utils.toArray<HTMLElement>(".section, .final-section").forEach(
        (section) => {
          gsap.from(section, {
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
            y: 80,
            opacity: 0,
            duration: 0.95,
            ease: "power3.out",
          });
        }
      );

      gsap.utils
        .toArray<HTMLElement>(".memory-card, .letter-card, .photo-tile")
        .forEach((card) => {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
            y: 34,
            opacity: 0,
            scale: 0.94,
            duration: 0.7,
            ease: "power3.out",
          });
        });
    },
    { scope: pageRef }
  );

  return (
    <main ref={pageRef} className="love-page">
      <audio ref={audioRef} src={loveData.music.audioFile} loop preload="auto" />

      {!entered && (
        <section className="intro-screen">
          <div className="intro-stars">
            {Array.from({ length: 28 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>

          <div className="intro-card">
            <div className="intro-orb">
              <span>♡</span>
            </div>

            <p className="intro-kicker">{loveData.intro.kicker}</p>

            <h2>
              {loveData.intro.title}
              <br />
              {loveData.intro.titleSecondLine}
            </h2>

            <p className="intro-text">{loveData.intro.text}</p>

            <button onClick={enterExperience}>{loveData.intro.button}</button>

            <small>{loveData.intro.footer}</small>
          </div>
        </section>
      )}

      <div className="glow glow-pink" />
      <div className="glow glow-blue" />
      <div className="glow glow-purple" />

      {Array.from({ length: 60 }).map((_, index) => {
        const style = {
          "--x": `${Math.random() * 100}%`,
          "--y": `${Math.random() * 100}%`,
          "--delay": `${Math.random() * 4}s`,
        } as CSSProperties;

        return <span key={index} className="particle" style={style} />;
      })}

      <nav className="nav">
        <div className="brand">♡ Bea & Hila</div>

        <div className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#historia">Historia</a>
          <a href="#cartas">Cartas</a>
          <a href="#musica">Música</a>
          <a href="#sorpresa">Sorpresa</a>
        </div>

        <button onClick={toggleMusic}>
          {isMusicPlaying ? "Pausar música ♡" : "Música ♫"}
        </button>
      </nav>

      <section id="inicio" className="hero">
        <div className="hero-content">
          <p className="eyebrow">{loveData.hero.eyebrow}</p>

          <h1>
            {loveData.hero.titleLine1}
            <br />
            {loveData.hero.titleLine2}{" "}
            <span>{loveData.hero.highlight}</span>
          </h1>

          <p className="hero-text">{loveData.hero.text}</p>

          <p className="hero-phrase">“{loveData.hero.phrase}”</p>

          <a className="primary-button" href="#historia">
            {loveData.hero.button}
          </a>
        </div>

        <div className="heart-stage">
          <div className="heart-universe floating">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="particle-heart">
              {Array.from({ length: 90 }).map((_, index) => {
                const angle = Math.random() * Math.PI * 2;
                const radius = Math.random();

                const x = 16 * Math.pow(Math.sin(angle), 3) * radius;

                const y =
                  -(
                    13 * Math.cos(angle) -
                    5 * Math.cos(2 * angle) -
                    2 * Math.cos(3 * angle) -
                    Math.cos(4 * angle)
                  ) * radius;

                const style = {
                  "--heart-x": `${x * 9}px`,
                  "--heart-y": `${y * 9}px`,
                  "--heart-delay": `${Math.random() * 2}s`,
                  "--heart-size": `${3 + Math.random() * 5}px`,
                } as CSSProperties;

                return <span key={index} style={style} />;
              })}

              <div className="heart-outline">♡</div>
            </div>

            <div className="portal" />
          </div>

          <p>{loveData.hero.footer}</p>
        </div>
      </section>

      <section id="historia" className="section">
        <div className="section-title">
          <p>Capítulo por capítulo</p>
          <h2>Nuestro viaje</h2>
        </div>

        <div className="memory-grid">
          {loveData.memories.map((memory, index) => (
            <button
              className="memory-card"
              key={memory.number}
              onClick={() => setOpenChapter(index)}
            >
              <div className="memory-photo-wrap">
  <img
    src={memory.image}
    alt={memory.title}
    className="memory-photo"
  />
  <div className="memory-photo-overlay" />
  <span className="memory-number-badge">{memory.number}</span>
</div>

              <h3>{memory.title}</h3>
              <p>{memory.text}</p>
              <small>{memory.date}</small>
              <em>Presiona para leerlo ♡</em>
            </button>
          ))}
        </div>
      </section>

      <section className="section constellation-section">
        <div>
          <p className="eyebrow">Infinitas razones</p>
          <h2>Cosas que amo de ti</h2>
          <p className="muted">
            Cada estrella guarda una razón por la que eres tan especial.
          </p>
        </div>

        <div className="constellation">
          <div className="center-heart floating">♡</div>

          {loveData.reasons.map((reason, index) => (
            <div className={`reason reason-${index + 1}`} key={reason}>
              <span>♡</span>
              <p>{reason}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="cartas" className="section">
        <div className="section-title">
          <p>Mensajes secretos</p>
          <h2>Cartas para abrir cuando...</h2>
        </div>

        <div className="letter-grid">
          {loveData.letters.map((letter) => (
            <button
              className="letter-card"
              key={letter.title}
              onClick={() => setOpenLetter(letter.title)}
            >
              <span>{letter.icon}</span>
              <h3>{letter.title}</h3>
              <p>{letter.text}</p>
              <small>Abrir carta</small>
            </button>
          ))}
        </div>
      </section>

      <section id="musica" className="section music-section">
        <div>
          <p className="eyebrow">{loveData.music.eyebrow}</p>
          <h2>{loveData.music.title}</h2>
          <p className="muted">
            {loveData.music.artist} — {loveData.music.text}
          </p>
        </div>

        <div className="music-player">
          <div className="album">♪</div>

          <div className="wave">
            {Array.from({ length: 42 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>

          <button onClick={toggleMusic}>{isMusicPlaying ? "❚❚" : "▶"}</button>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <p>Pequeños instantes</p>
          <h2>Nuestro mural de recuerdos</h2>
        </div>

        <div className="gallery">
          {loveData.gallery.map((image, index) => (
            <button
              className={`photo-tile tile-${index + 1}`}
              key={image}
              onClick={() => setOpenMemory(index)}
            >
              <img src={image} alt={`Recuerdo ${index + 1} de Bea y Hila`} />
            </button>
          ))}
        </div>
      </section>

      <section id="sorpresa" className="final-section">
        <div>
          <p className="eyebrow">{loveData.surprise.eyebrow}</p>
          <h2>{loveData.surprise.title}</h2>
          <p className="muted">{loveData.surprise.text}</p>
        </div>

        <div className="ticket floating">
          <div className="ticket-glow" />
          <span>Ticket exclusivo</span>
          <strong>{loveData.surprise.ticketTitle}</strong>
          <small>{loveData.surprise.ticketSubtitle}</small>

          <div className="ticket-footer">
            <p>{loveData.surprise.ticketFooter}</p>
            <b>♡</b>
          </div>
        </div>

        <button className="primary-button" onClick={() => setOpenSurprise(true)}>
          Abrir mi sorpresa ♡
        </button>
      </section>

      {openSurprise && (
        <div className="modal-bg" onClick={closeSurprise}>
          <div
            className="surprise-modal final-letter-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={closeSurprise}>
              ×
            </button>

            <div className="surprise-confetti">
              {Array.from({ length: 24 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>

            {!dateAccepted ? (
              <>
                <p className="surprise-kicker">Carta final</p>

                <h3>
                  {loveData.surprise.modalTitleLine1}
                  <br />
                  {loveData.surprise.modalTitleLine2}
                </h3>

                <div className="golden-ticket">
                  <div className="golden-ticket-left">
                    <span>LOVE PASS</span>
                    <strong>{loveData.surprise.passTitle}</strong>
                    <small>{loveData.surprise.passSubtitle}</small>
                  </div>

                  <div className="golden-ticket-right">
                    <b>♡</b>
                    <p>VIP</p>
                  </div>
                </div>

                <div className="final-letter">
                  {loveData.surprise.finalLetter
                    .split("\n\n")
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>

                <div className="surprise-details">
                  <div>
                    <span>Incluye</span>
                    <p>Roblox, llamada, risas y un ratito solo para nosotras.</p>
                  </div>

                  <div>
                    <span>Regla</span>
                    <p>Tú eliges el juego y yo pongo las ganas de estar contigo.</p>
                  </div>

                  <div>
                    <span>Válido</span>
                    <p>Para cualquier día en que quieras que nos encontremos en nuestro mundito.</p>
                  </div>
                </div>

                <button className="accept-button" onClick={acceptDate}>
                  Acepto jugar contigo ♡
                </button>
              </>
            ) : (
              <div className="accepted-state">
                <div className="love-rain">
                  {Array.from({ length: 42 }).map((_, index) => (
                    <span key={index}>♡</span>
                  ))}
                </div>

                <div className="accepted-heart">♡</div>

                <p className="surprise-kicker">{loveData.accepted.kicker}</p>

                <h3>
                  {loveData.accepted.titleLine1}
                  <br />
                  {loveData.accepted.titleLine2}
                </h3>

                <p className="accepted-text">{loveData.accepted.text}</p>

                <div className="accepted-badges">
                  {loveData.accepted.badges.map((badge) => (
                    <span key={badge}>{badge}</span>
                  ))}
                </div>

                <button className="accept-button" onClick={closeSurprise}>
                  {loveData.accepted.button}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {openMemory !== null && (
        <div className="modal-bg" onClick={() => setOpenMemory(null)}>
          <div className="memory-modal photo-modal" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpenMemory(null)}>×</button>

            <img
              src={loveData.gallery[openMemory]}
              alt={`Recuerdo ${openMemory + 1} de Bea y Hila`}
            />

            <p>Un pedacito de nuestra historia</p>
          </div>
        </div>
      )}

      {openChapter !== null && (
        <div className="modal-bg" onClick={() => setOpenChapter(null)}>
          <div className="chapter-modal" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpenChapter(null)}>×</button>

            <p>{loveData.memories[openChapter].date}</p>
            <h3>{loveData.memories[openChapter].title}</h3>

            <div>
              {loveData.memories[openChapter].message
                .split("\n\n")
                .map((paragraph, index) => (
                  <span key={index}>{paragraph}</span>
                ))}
            </div>
          </div>
        </div>
      )}

      {openLetter && (
        <div className="modal-bg" onClick={() => setOpenLetter(null)}>
          <div className="letter-modal" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpenLetter(null)}>×</button>

            <p>Para cuando {openLetter}...</p>

            <h3>Quería que leyeras esto</h3>

            <div className="letter-text">
              {selectedLetter?.message.split("\n\n").map((paragraph, index) => (
                <span key={index}>{paragraph}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}