const RAW = new Array(
  "exam|MDA #1 - Meses|Lucas esta de cumpleanos en marzo y el proximo mes estara de cumpleanos Nina. En que mes deberia anotarse Nina?|Enero: Pia y Pedro - Marzo: Lucas - Abril: ? - Mayo: Maira|Despues de marzo viene abril.|Abril.*|Mayo.|Febrero.",
  "exam|MDA #2 - Secuencias|Secuencia para hacer huevos fritos: 1. Tomar huevos, 2. Romper cascara, 3. Freir, 4. Dejar en plato. Que paso sucede ANTES de freirlos?|1. Tomar - 2. Romper cascara - 3. Freir - 4. Plato|Justo antes de freirlos se rompe la cascara.|Tomar cada huevo.|Dejar los huevos en el plato.|Romper la cascara de los huevos.*",
  "exam|MDA #3 - Tiempo|Marta fue al parque en 2024, a la biblioteca en 2025 (este ano) e ira a la playa en 2026. En que ano visito el parque?|2024: Parque - 2025 (Este ano): Biblioteca - 2026: Playa|2024 fue el ano pasado.|El ano pasado.*|El ano proximo.|En este ano.",
  "exam|MDA #4 - Convivencia|Que norma ayuda a mantener una buena convivencia en las actividades de la escuela?||Escuchar con atencion ayuda a aprender y respetar.|Arrojar basura dentro de la sala.|Escuchar con atencion a la profesora.*|Molestar a un companero cuando trabaja.",
  "exam|MDA #5 - Autocuidado|Cual de estas acciones representa autocuidado en la calle?||Siempre debemos cruzar con luz verde por el paso de cebra.|Jugar a la pelota en el borde de la calle.|Esperar la luz verde para cruzar por el paso de cebra.*|Andar en bicicleta entre los autos.",
  "exam|MDA #6 - Instituciones|En cual de estas situaciones se deberia llamar a los bomberos?|Los bomberos realizan rescates y apagan incendios.|Bomberos rescata personas atrapadas.|Cuando hay una emergencia medica.|Cuando le roban la mochila a una persona.|Cuando una persona queda encerrada en el ascensor.*",
  "exam|MDA #7 - Comunidad|Que institucion mejora la calidad de vida de los vecinos, se preocupa del aseo, iluminacion y cuidado de plazas?||La Municipalidad cuida la comuna y sus plazas.|Municipalidad.*|Hospital.|Escuela.",
  "exam|MDA #8 - Familia|Relato: Soy Juan y en estas vacaciones de invierno me cuidaron los padres de mi mama. Quienes lo cuidaron?|Cuidadores: los padres de la mama de Juan.|Los padres de tu mama o papa son tus abuelos.|Tios.|Abuelos.*|Hermanos.",
  "exam|MDA #9 - Juegos tipicos|Es una figura de papel especial sostenida por un hilo; se eleva con ayuda del viento y un carrete. Que juego tipico es?|Se eleva en el cielo con viento e hilo en carrete.|El volantin se eleva con el viento.|Tirar la cuerda.|Volantin.*|Trompo.",
  "exam|MDA #10 - Comidas tipicas|Se muele el maiz, se condimenta, se envuelve con sus propias hojas y se cuece en agua hirviendo. Que plato tipico es?|Maiz molido envuelto en sus propias hojas de choclo.|Las humitas van envueltas en hojas de choclo.|Empanada de pino.|Humitas.*|Pastel de choclo.",
  "exam|MDA #11 - Historia|Lautaro fue un lider mapuche que aprendio sobre caballos, idioma y costumbres de los espanoles para combatirlos. Cual es su aporte?|Lautaro lidero a su pueblo usando lo aprendido.|Ayudo al pueblo mapuche en la lucha.|Unio a todos los pueblos indigenas.|Fue un lider que sirvio a los espanoles.|Ayudo a su pueblo en la lucha contra los espanoles.*",
  "exam|MDA #12 - Aportes|Valeria Bravo es ingeniera y creo una calza con vibracion para mejorar el movimiento en adultos mayores. En que ambito destaca?|Ingeniera premiada en 2024 por su invento.|La ingenieria y tecnologia son parte de las ciencias.|En ciencias.*|En cultura.|En artes.",
  "exam|MDA #13 - Oceanos|Mirando el globo terraqueo frente a America del Sur, donde esta el Oceano Pacifico que bana a Chile?|Izquierda de America del Sur (Oeste) = Oceano Pacifico|El Oceano Pacifico esta a la izquierda (oeste) de Chile.|A la izquierda (oeste) de America del Sur.*|A la derecha (este) de America del Sur.|Al sur de Africa.",
  "exam|MDA #14 - Mapa|Como se llama el pais largo y angosto ubicado al suroeste de America del Sur junto al Oceano Pacifico?|Pais largo y angosto al suroeste de Sudamerica.|Ese pais largo y angosto es Chile.|Peru.|Chile.*|Argentina.",
  "exam|MDA #15 - Relieve|Que gran cadena de montanas recorre todo el borde este de Chile (entre Chile y Argentina)?|Cadena montanosa al este de nuestro pais.|La Cordillera de los Andes esta al este de Chile.|Litoral costero.|Cordillera de la Costa.|Cordillera de los Andes.*",
  "exam|MDA #16 - Paisajes|En un paisaje del sur de Chile, que elemento NATURAL con cumbre nevada se observa al fondo detras del lago?|Montana con nieve en su punta detras del lago.|El volcan es un elemento natural.|Una iglesia.|Un volcan.*|Un colegio.",
  "exam|MDA #17 - Ubicacion|En la plaza los edificios estan al fondo y los ninos juegan en los resbalines al frente. Donde estan los juegos?|Fondo: Edificios - Frente: Juegos de plaza|Los juegos estan delante de los edificios.|Detras de los edificios.|Al lado de los edificios.|Delante de los edificios.*",
  "exam|MDA #18 - Culturas|Anya celebra en octubre el Diwali o festival de las luces prendiendo lamparas de arcilla. En que pais celebran esta fiesta?|Diwali: Festival de las luces y dulces tradicionales.|El Diwali se celebra en India.|India.*|Peru.|Japon.",
  "exam|MDA #19 - Idiomas|Olivia dice Hello y vive en Australia, un pais de Oceania. Que idioma habla?|Hello! Mi nombre es Olivia Brown. Vivo en Australia.|En Australia se habla ingles.|Frances.|Aleman.|Ingles.*",
  "exam|MDA #20 - Diversidad|Al observar una foto de una familia arabe y una familia chilena, en que se diferencian principalmente?|Ambas comparten en familia, pero visten distinto.|Se diferencian en el tipo de ropa tradicional que visten.|En el tipo de ropa que visten.*|En el uso de barba en los hombres.|En que pueden tener varios hijos.",
  "extra|EXTRA #1 - Semana|Si hoy es miercoles, que dia de la semana sera manana?|Ayer: Martes - Hoy: Miercoles - Manana: ?|Despues del miercoles viene el jueves.|Jueves.*|Lunes.|Viernes.",
  "extra|EXTRA #2 - Seguridad|A que institucion acudimos si alguien se pierde en la calle o ocurre un robo?||Carabineros resguarda la seguridad.|Carabineros de Chile.*|Correo.|Biblioteca.",
  "extra|EXTRA #3 - Tradiciones|Cual es el baile nacional de Chile que se baila con panuelo en Fiestas Patrias?||La cueca es nuestro baile nacional.|La cueca.*|El tango.|La salsa.",
  "extra|EXTRA #4 - Capital|Cual es la ciudad capital de Chile?||Santiago es la capital de Chile.|Santiago.*|Lima.|Buenos Aires.",
  "extra|EXTRA #5 - Paisaje|Cual de estos elementos del paisaje fue construido por las personas (cultural)?||Un puente es construido por personas.|Un puente.*|Un rio.|Un cerro.",
  "extra|EXTRA #6 - Comidas tipicas|Se amasa harina con agua, se rellena con pino de carne, cebolla, huevo duro y aceituna, se cierra doblando los bordes y se hornea. Que plato tipico es?|Masa rellena con pino de carne, huevo y aceituna horneada.|La empanada de pino lleva masa horneada rellena de pino.|Empanada de pino.*|Humitas.|Cazuela.",
  "extra|EXTRA #7 - Comidas tipicas|Se hierve en una olla con agua un trozo de carne o pollo junto con papa, zapallo, choclo y arroz o fideos. Que plato tipico es?|Caldo caliente con presa de carne, papa, zapallo y choclo.|La cazuela es un caldo con presa de carne y verduras grandes.|Pastel de choclo.|Cazuela.*|Empanada de pino.",
  "extra|EXTRA #8 - Comidas tipicas|En una fuente de greda se pone pino de carne y pollo abajo, se cubre encima con una pasta dulce de choclo molido y se dora al horno. Que plato tipico es?|Fuente de greda con pino abajo y pasta de choclo dorada arriba.|El pastel de choclo se hornea en fuente de greda con pasta de choclo encima.|Humitas.|Cazuela.|Pastel de choclo.*"  
);

const DB = RAW.map(row => {
  const p = row.split("|");
  return {
    t: p.at(0),
    g: p.at(1),
    q: p.at(2),
    v: p.at(3),
    h: p.at(4),
    o: p.slice(5).map(opt => ({
      txt: opt.replace("*", ""),
      ok: opt.endsWith("*")
    }))
  };
});

let mode = "all", list = new Array(), idx = 0, ok = 0, bad = 0, stk = 0, sec = 0, tmr = null, lock = false, snd = true;
const MASC = new Array("Oli", "Zorro", "Puma", "Llama");
const KEYS = new Array("A", "B", "C");
const COLS = new Array("#58CC02", "#1CB0F6", "#FFC800", "#FF4B4B", "#CE82FF");
const ac = new (window.AudioContext || window.webkitAudioContext)();

function beep(f, d, t, tp) {
  if (!snd) return;
  try {
    if (ac.state === "suspended") ac.resume();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = tp || "triangle";
    o.frequency.setValueAtTime(f, ac.currentTime + t);
    g.gain.setValueAtTime(0.2, ac.currentTime + t);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + t + d);
    o.connect(g); g.connect(ac.destination);
    o.start(ac.currentTime + t); o.stop(ac.currentTime + t + d + 0.02);
  } catch (e) {}
}

function shuf(a) {
  const c = a.slice();
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = c.at(i);
    c.splice(i, 1, c.at(j));
    c.splice(j, 1, tmp);
  }
  return c;
}

function fmt(s) {
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

function conf(n) {
  const cv = document.getElementById("confetti"), cx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const p = Array.from({ length: n }, (_, i) => ({
    x: Math.random() * cv.width, y: -20 - Math.random() * 100,
    c: COLS.at(i % 5), vy: 3 + Math.random() * 4, vx: -2 + Math.random() * 4
  }));
  let f = 0;
  function lp() {
    cx.clearRect(0, 0, cv.width, cv.height);
    p.forEach(k => { k.x += k.vx; k.y += k.vy; cx.fillStyle = k.c; cx.fillRect(k.x, k.y, 9, 9); });
    if (++f < 70) requestAnimationFrame(lp); else cx.clearRect(0, 0, cv.width, cv.height);
  }
  requestAnimationFrame(lp);
}

document.getElementById("snd").onclick = () => {
  snd = !snd;
  document.getElementById("snd").textContent = snd ? "Sonido" : "Mudo";
};

document.querySelectorAll(".mcard").forEach(b => b.onclick = () => {
  document.querySelectorAll(".mcard").forEach(x => x.classList.remove("on"));
  b.classList.add("on");
  mode = b.dataset.m;
});

function start() {
  const m = MASC.at(Math.floor(Math.random() * MASC.length));
  document.getElementById("m1").textContent = m;
  document.getElementById("m2").textContent = m;
  list = mode === "exam" ? DB.filter(x => x.t === "exam") : DB.slice();
  idx = 0; ok = 0; bad = 0; stk = 0; sec = 0; lock = false;
  document.getElementById("cok").textContent = 0;
  document.getElementById("cbad").textContent = 0;
  document.getElementById("stk").textContent = 0;
  document.getElementById("s-start").classList.add("hide");
  document.getElementById("s-end").classList.add("hide");
  document.getElementById("s-quiz").classList.remove("hide");
  clearInterval(tmr);
  document.getElementById("tim").textContent = "00:00";
  tmr = setInterval(() => { sec++; document.getElementById("tim").textContent = fmt(sec); }, 1000);
  render();
}

function render() {
  lock = false;
  const dr = document.getElementById("drw");
  dr.classList.remove("show", "ok", "bad");
  const q = list.at(idx), tot = list.length;
  document.getElementById("bar").style.width = (idx / tot * 100) + "%";
  document.getElementById("tag").textContent = q.g;
  document.getElementById("pos").textContent = (idx + 1) + "/" + tot;
  document.getElementById("qt").textContent = q.q;
  document.getElementById("vis").textContent = q.v || "";
  const box = document.getElementById("opts");
  box.innerHTML = "";
  shuf(q.o).forEach((op, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.dataset.r = op.ok ? "1" : "0";
    b.innerHTML = '<span class="key">' + KEYS.at(i) + '</span><span>' + op.txt + '</span>';
    b.onclick = () => ans(b, op.ok, q);
    box.appendChild(b);
  });
}

function ans(btn, good, q) {
  if (lock) return;
  lock = true;
  document.querySelectorAll(".opt").forEach(b => b.disabled = true);
  const dr = document.getElementById("drw");
  if (good) {
    ok++; stk++;
    document.getElementById("cok").textContent = ok;
    document.getElementById("stk").textContent = stk;
    btn.classList.add("ok");
    beep(587, 0.2, 0); beep(880, 0.28, 0.1); conf(35);
    document.getElementById("dico").textContent = "OK";
    document.getElementById("dtit").textContent = "Excelente!";
    document.getElementById("dtip").textContent = stk >= 3 ? "Racha de " + stk + " seguidas!" : "Respuesta correcta!";
    dr.classList.add("ok", "show");
  } else {
    bad++; stk = 0;
    document.getElementById("cbad").textContent = bad;
    document.getElementById("stk").textContent = 0;
    btn.classList.add("bad");
    beep(200, 0.2, 0, "sawtooth"); beep(150, 0.25, 0.15, "sawtooth");
    document.querySelectorAll(".opt").forEach(b => { if (b.dataset.r === "1") b.classList.add("ok"); });
    document.getElementById("dico").textContent = "X";
    document.getElementById("dtit").textContent = "Casi! Mira la correcta";
    document.getElementById("dtip").textContent = q.h || "";
    dr.classList.add("bad", "show");
  }
  setTimeout(() => { if (++idx < list.length) render(); else end(); }, good ? 1450 : 2500);
}

function end() {
  clearInterval(tmr);
  document.getElementById("drw").classList.remove("show");
  document.getElementById("bar").style.width = "100%";
  document.getElementById("s-quiz").classList.add("hide");
  document.getElementById("s-end").classList.remove("hide");
  const tot = list.length, r = ok / tot;
  document.getElementById("fok").textContent = ok;
  document.getElementById("fbad").textContent = bad;
  document.getElementById("ftim").textContent = fmt(sec);
  document.getElementById("ffrac").textContent = ok + " buenas de " + tot;
  document.getElementById("strs").textContent = r >= 0.85 ? "3 ESTRELLAS" : (r >= 0.6 ? "2 ESTRELLAS" : "1 ESTRELLA");
  document.getElementById("etit").textContent = r >= 0.85 ? "EXPERTO EN HISTORIA!" : "Leccion Completada!";
  if (r >= 0.6) conf(90);
  beep(523, 0.2, 0); beep(659, 0.2, 0.12); beep(784, 0.2, 0.24); beep(1046, 0.35, 0.36);
}

document.getElementById("go").onclick = start;
document.getElementById("re").onclick = () => {
  document.getElementById("s-end").classList.add("hide");
  document.getElementById("s-start").classList.remove("hide");
};
