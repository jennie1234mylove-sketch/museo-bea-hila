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
    footer: "Una experiencia hecha con amor por Sofi y Lyn",
  },

  hero: {
    eyebrow: "Sofi y Lyn",
    titleLine1: "Museo de",
    titleLine2: "Nuestros",
    highlight: "5 meses",
    text: "Un pequeño universo con nuestra historia, nuestros recuerdos, nuestras cartas, nuestra canción y una última sorpresa hecha solo para ti.",
    button: "Entrar a nuestra historia ♡",
    footer: "Este es nuestro lugar en el universo.",
    phrase:
      "Siempre nos elegimos, incluso en las buenas y en las malas.",
  },

memories: [
  {
    number: "01",
    title: "Cómo empezó",
    date: "17 FEBRERO 2025",
    text: "El día en que nuestras historias se cruzaron y todo cambió.",
    message:
      "Nos conocimos en el team, donde tú eras Lookmhee y yo Tangkwa, siempre te creías la mejor o la más pro, que claramente no eras y siempre flopeabas. Recuerdo que siempre peleabamos de broma, y me caías mal💗 pero igual me caías bien. Luego te cambiaste a jennie y tu forma de ser cambio y te volviste más tranquila, al inicio me sorprendió, luego me acostumbré. Ya cuando eras Lookmhee te había agarrado cariño, entonces nunca se fue el cariño que tenía hacia ti, luego empezamos a hablar y me agradas te aún más y te quería más, entonces me gustaste y esperaba tus mensajes todo el día. Un día me pediste ser tu novia y me acuerdo que te quedaste dormida....pero aquí estamos...ya 5 meses...",
    image: "/momentos/momento-1.jpg",
  },
  {
    number: "02",
    title: "Nuestro primer boblocs",
    date: "NO RECUERDOJEJE",
    text: "Nervios, risas y una conexión que ya se sentía diferente.",
    message:
      "El momento que más me ha gustado es cuando jugamos roblox por primera vez, siempre jugábamos free fire y yo odiaba jugar free fire...pero como significaba jugar contigo, entonces lo aceptaba y la terminaba pasando muy bien...pero como me encanta el Roblox, cuando aceptaste jugar fue épico, aún que eres malísima en todos los juegos, aún así me encanta jugar contigo.",
    image: "/momentos/momento-2.jpg",
  },
  {
    number: "03",
    title: "Lo que superamos",
    date: "MENOS MAL NO MUCHAS",
    text: "Sobreviviendo...",
    message:
      "No hemos tenido ninguna discusión tan fuerte, si nos hemos enojado con la otra, no puedo asegurar que nunca vamos a tener alguna discusión fuerte, pero me gusta que podamos hablar las cosas, creo logramos comunicarnos bien, puede que nos falte un poco, pero me alegro que podamos ser sinceras con la otra cuando algo nos molesta.",
    image: "/momentos/momento-3.jpg",
  },
  {
    number: "04",
    title: "Lo que construimos",
    date: "HOY Y SIEMPRE",
    text: "Construimos algo tan nuestro que ya forma parte de quienes somos.",
    message:
      "Gracias por cada conversación, cada risa, por cada momento compartido, todo lo que llevamos y hacemos, nos llevan a qué nuestro vínculo sea más fuerte. Gracias por llegar a mi vida y por convertirte en una parte importante de ella.,",
    image: "/momentos/momento-4.jpg",
  },
],

  reasons: [
    "Tu voz",
    "Como me haces sentir segura y que puedo contodo",
    "Tu paciencia conmigo",
    "Tu manera de siempre recordar las cosas",
    "No hay nadie como tú",
    "La forma en que me apoyas y ecuchas",
  ],

  letters: [
    {
      title: "dudes de ti",
      text: "Para recordarte lo increíble que eres.",
      icon: "💗",
      message:
        "Si algún dí­a llegas a dudar de ti, quiero que recuerdes algo que quizás a veces puedes llegar a olvidar: eres mucho más de lo que alcanzas a ver. Eres una persona con un corazón enorme, capaz de hacer sentir bien a quienes te rodean solo siendo tú. No dejes que un mal dí­a, un error o una inseguridad te hagan creer que vales menos. Yo he tenido suerte de conocerte, y por eso sé que eres fuerte, valientes y muy muy especial. Ojalá algún día puedas mirarte con los mismos ojos con los que te miro yo. Estoy segura de que entonces entenderí­as por qué eres tan importante para mí­. Y hasta que llegue ese dí, si alguna vez olvidas cuánto vales, déjame recordartelo las veces que hagan falta.",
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
      text: "Deja de creer esas ideas lesitas.",
      icon: "💗",
      message:
        "Si algún día llegas a pensar que ya no te amo, quiero que leas esto con calma. Si mi amor fuera solo algo pasajero, no creo que estaríamos aquí. Quizás no siempre encuentre las palabras perfectas o no siempre sepa demostrarte todo lo que siento, pero eso nunca significará que te quiera menos. Tu eres una persona muy muy importante para mí. Te elegí cuando todo era fácil, y también te voy a elegir cuando las cosas se compliquen. Porque amarte nunca ha dependido de que todo salga perfecto; ha dependiendo de quién eres y del lugar que ocupas en mi corazón. Así que, si alguna vez la duda aparece, no la creas antes que a mí. Porque, incluso cuando no sepa cómo decirlo, mi corazón seguirá encontrando la misma respuesta: Te amo, te elijo y me siento inmensamente agradecida de tenerte en mi vida.",
    },
    {
      title: "estés enojada conmigo",
      text: "No sé qué tan enojada estés conmigo, pero sí sé que lo último que quiero es hacerte daño.",
      icon: "💜",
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
    title: "Start a war",
    artist: "JENNIE",
    text: "Oh, if I need do anything for you.",
    audioFile: "/cancion.mp3.mp3",
  },

  surprise: {
    eyebrow: "Algo especial",
    title: "Tu sorpresa final",
    text: "Preparé una última parte para cerrar este recorrido como se merece.",
    ticketTitle: "Una noche de Roblox en llamadita",
    ticketSubtitle: "Incluye jueguito, risas, llamada y mucho amor",
    ticketFooter: "Noche de rolox",
    modalTitleLine1: "Tengo una invitación",
    modalTitleLine2: "preparada para ti",
    passTitle: "Roblox en llamadita",
    passSubtitle:
      "Para la persona que convirtió mis días en un lugar más bonito",
    finalLetter:
      "Amor hoy cumplimos 5 meses, estos meses se han pasado volando. No sé si algún día voy a encontrar las palabras suficientes para describir todo lo que siento por ti, porque siento que cualquier intento siempre se queda corto. Llegaste a mi vida y sin darme cuenta te convertiste en una parte de ella que hoy no puedo imaginar ausente. Nunca planeé que alguien significara tanto para mí, pero apareciste tú, Y a poco a poco hiciste de mi corazón un lugar donde siempre tendrías un espacio.  Gracias por cada conversación, por cada risa, por cada momento que pasamos. Si alguien me hubiera dicho que un día podriamos pasar horas conversando con total naturalidad probablemente no lo habría creído. Hoy, esos momentos son algunos de mis favoritos. También quiero darte las gracias por aguantarme. Sé que suena extraño, pero gracias a eso me enseñan y me doy cuenta cuánto significas para mí. Hay momentos en el que tengo miedo de perderte o decepcionarte. Ahí me doy cuenta que no eres solo una persona más en mi vida. Eres tú. Y no hay nadie que pueda ocupar el lugar que ocupas en mi corazón. Admiro tantas cosas de ti que podría escribir páginas enteras. Admiro tu forma de ser, tu corazón, tu manera de ver el mundo y hasta esas pequeñas cosas que quizás tú ni siquiera no te haces misma. Me hace sentir orgullosa de conocerte. Lo único que quiero es que sea feliz quiero estar a tu lado para celebrar tus logros, estar ahi cuando tengas un mal día, reírme contigo por tonterías, escucharte cuando necesites desahogarte y recordarte, una y otra vez, lo increíble que eres cuando tú no logras verlo.  No quiero que pienses que espero una relación perfecta. No la quiero. Lo que quiero es seguir construyendo contigo, seguir aprendiendo, seguir hablando cuando algo duela, pedirnos perdón cuando sea necesario y seguir eligiéndonos cada día. Porque eso es lo que siempre haré: elegirte. Según día dudas de cuánto significa para mí vuelve a esta carta. Creo que recuerdes que hubo alguien que encontró en tu un hogar. Alguien que aprendió que el amor también es paciencia, comprensión, confianza y decisión. Alguien que descubrió que una persona podia devolverle la felicidad a sus días solo con estar presente. No sé que nos traerá el futuro, pero sí sé una cosa con absoluta certeza, conocerte ha sido uno de los regalos más bonitos que la vida me ha dado.  Y si pudiera volver al momento en que nuestra vida se cruzaron por primera vez, volvería a elegir conocerte. Volvería a vivir cada risa, cada conversación, cada juego, cada leseo. Todas ellas me llevaron hasta este momento donde puedo mirarte con el corazón lleno y decirte sin ninguna duda.  Gracias por existir. Te amo con todo mi corazón, mi amorcito. Hoy, mañana y en cada versión de mi vida en la que tengas suerte de encontrarte. Gracias por estos 5 meses, han sido lo mejor.",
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
        "Agrega el archivo Start a war como public/cancion.mp3 para reproducir la música."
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
        <div className="brand">♡ Sofi y Lyn </div>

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
              <img src={image} alt={`Recuerdo ${index + 1} de Sofi y Lyn`} />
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
                    <p>Una noche robloxiana bien kul🤤.</p>
                  </div>

                  <div>
                    <span>Regla</span>
                    <p>Tu eliges el juego porque yo no sé ke jugar.</p>
                  </div>

                  <div>
                    <span><Valido></Valido></span>
                    <p>Para cualquier dia que quieras.</p>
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
              alt={`Recuerdo ${openMemory + 1} de Sofi y Lyn`}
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
