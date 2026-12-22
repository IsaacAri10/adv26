/* =====================================================================
   CONTENIDO DEL CALENDARIO
   Este es el único archivo que necesitas tocar para rellenar los días.

   Tipos de día:
     mensaje    carta con fotos           titulo, texto[], fotos[]
     sobre      "abre el sobre X"         numero, titulo, texto[]
     post       algo de internet          titulo, texto[], enlace, boton, captura
     video      un vídeo                  titulo, texto[], youtube | archivo | enlace
     preguntas  para conocernos           titulo, intro, preguntas[]
     quiz       ¿cuánto me conoces?       titulo, preguntas[{p, o[], ok}], final
     memoria    juego de parejas          titulo, intro, simbolos[], premio

   Extras que valen para cualquier día:
     paquete: 3     añade al final "Abre ahora el sobre 3 del paquete"
     firma: false   quita la firma de ese día

   Fotos: guárdalas en la carpeta fotos/ y pon la ruta, p. ej. "fotos/dia01.jpg".
   Para vídeos de YouTube (pueden ser "ocultos"), pon solo el ID:
   en https://youtu.be/AbCdEf12345 el ID es "AbCdEf12345".

   Para probar en el móvil antes de diciembre, añade al final del enlace:
     #ensayo   todo abierto
     #hoy-7    simula que es 7 de diciembre
     #normal   vuelve a la fecha real
   ===================================================================== */

window.ADVIENTO = {
  anio: 2026,
  firma: "",

  dias: {
    1: { // Intro
      tipo: "mensaje",
      texto: [
        "Buenos días amor.",
        "Me imagino que después de un par de semanas ya tendrías ganas de saber lo que hay dentro de la caja... También imagino que diciéndote que no podrías abrirla hasta el 1 de diciembre, algo te habrás olido ya...",
        "Efectivamente, es un calendario de adviento. Lo primero de todo, aunque supongo que sabes como funciona, las instrucciones:",
        "     · Como has visto, en la pantalla principal de la web hay 24 sobres con su número correspondiente. Cada día se irá desbloqueando uno. En principio, se desbloquean a partir de las 00:00 de cada día, pero puedes abrirlo cuando te apetezca.",
        "     · Dentro de cada sobre habrá algo para ese día, prefiero no contarte que tipo de cosas hay para que sea más sorpresa.",
        "     · En el sobre de algunos días, te dirá que tienes que coger algo de la caja. MUY IMPORTANTE: no seas tramposa y no mires el resto de cosas que hay dentro. Lo sabré y tendremos problemas...",
        "     · Cuando termines de leer esto, puedes levantar el papel que había debajo del sobre y ver lo que hay dentro.",
        "No esperes gran cosa (que ya sabes como gasto y que futbolista no soy...) pero esperes que te guste y que se te hagan un poquito más amenos estos días tan especiales que no podemos vernos.",
        "Son nuestras primeras Navidades juntos y, aunque no podamos vernos tanto como nos gustaría, quería que tuvieras un recuerdo bonito de ellas. Tengo claro que eres la chica con la que quiero pasar todas las Navidades que me queden.",
        "Te quiero mucho Marina, eres la ilusión de mi vida."
      ]
    },

    2: { // Preguntas para conocernos mejor
      tipo: "preguntas",
      titulo: "Preguntas para conocernos mejor",
      intro: "Esta noche, en la llamada, contestamos los dos. Si quieres, puedes echarles un ojo para ir pensando una respuesta. Pasa a la siguiente cuando terminemos cada una.",
      preguntas: [
        "¿Cuál es el primer recuerdo que tienes de mí?",
        "¿Qué momento te hizo sentir por primera vez que esto iba en serio?",
        "¿Qué costumbre tuya tendría que aprender a querer alguien que viva contigo?",
        "¿Qué es lo que más te gusta de ti? ¿Y lo que menos?",
        "¿Qué es algo pequeño que hago y que te gusta mucho?",
        "¿Qué conversación crees que deberíamos tener que no hayamos tenido? "
      ]
    },

    3: { // Cosas que me gustan de ti
      tipo: "tarjetas",
      etiqueta: "Para ti",
      titulo: "Cosas que me gustan de ti",
      intro: "Buenos días amor. Como hay veces que se te olvida lo increible que eres, te voy a dejar por aquí algunas cosas que me gustan de ti. También he puesto otras que son cosas que me gustan hacer contigo, porque haces que sea especial. A ver si te entran en la cabeza de una vez...",
      contador: "puntos",
      ultima: null,
      tarjetas: [
        "Lo guapísima que eres.",
        "Tienes la sonrisa más bonita del mundo.",
        "Que me digas: 'te pienso mucho'.",
        "La paz que me transmites.",
        "Tus abrazos.",
        "Tu forma de quererme.",
        "La ilusión que le pones a todo lo que haces.",
        "Lo cariñosa que eres.",
        "Que me pongas la mano para que te la coja cuando vas andando delante de mi.",
        "Me encanta tu pelo.",
        "Eres divertidísima. Siempre me río mucho contigo y se que eres el alma de la fiesta.",
        "Tus besos.",
        "Cuando me tumbo encima tuya y me haces un masajito en la espalda.",
        "Todo tu cuerpo. Eres la chica más sexy que conozco.",
        "Hacer el amor contigo.",
        "Cuando estamos juntos y de repente vienes y me abrazas. Como cuando en casa vienes por detrás y me abrazas en la cocina.",
        "Tu manera de escucharme.",
        "Estar tumbado en la cama contigo.",
        "Las cosas tan bonitas que me haces sentir.",
        "Cuando nos besamos en los semáforos en rojo.",
        "Ir contigo a una librería.",
        "Llamarnos antes de dormir y que me cuentes qué tal te ha ido el día.",
        "Tu risa.",
        "Tienes un culo ESPECTACULAR.",
        "Eres muy empática, siempre te pones en el lugar de los demás y piensas en ellos.",
        "Que me cuentes con todo lujo de detalles cosas que te hacen muchísima ilusión. Se me cae la baba mirándote.",
        "Resumen: eres la chica más maravillosa que he conocido. Eres preciosa y tienes un corazón enorme. Eres la suerte de mi vida."
      ]
    },

    4: { // Noche de anécdotas
      tipo: "mensaje",
      texto: [
        "Buenos días amor.",
        "Una de las cosas que más me gustan de ti (como ya leiste ayer) es que me cuentes alguna anédocta como en Zaragoza cuando me contaste el viaje a Marruecos o en Lleida cuando me contaste lo del proyecto del viaje a la India con los niños del cole.",
        "Pues esta noche vamos a hacer noche de anécdotas.",
        "¿En qué consiste? Esta noche cuando nos llamemos tendremos que contarnos alguna anécdota que cumpla relacionada con los tres temas que pongo aqui debajo:",
        "· Algo que te pasó de pequeña y que tu familia sigue contando.",
        "· Un cumpleaños que recuerdes mucho (no hace falta que sea tuyo).",
        "· Un viaje que no sea el de Marruecos.",
        "Tienes tooodo el día para pensartelo, si de alguno de los temas no se te ocurre ninguna, me debes una de un tema que tú elijas.",
        "Que tengas buen día cielo, te quiero."
      ]
    },

    5: { // Cuaderno compartido
      tipo: "historia",
      bloques: [
        "Buenos días amor.",
        "Abre el paquete con el número 5, después sigue leyendo.",
        "La idea es que entre los dos vayamos escribiendo un diario o algo asi para que aunque no estemos juntos pues nos sintamos un poquito más cerca.",
        "Es fácil, cada mes (esto pues lo vamos cuadrando con las fechas en las que quedemos) uno de nosotros tendrá el cuaderno y pondrá en el lo que le apetezca: cosas que nos han pasado en esos días, cosas que nos hayan recordado al otro, fotos... Al mes siguiente, pues yo leeré lo que has puesto tú y me tocará escribir a mi.",
        "A ver qué tal sale, teniendo en cuenta mi letra y mi poco arte...",
        "Te quiero mucho"
      ]
    },

    6: { // Lista colaborativa
      tipo: "post",
      titulo: "Para cantar en el coche",
      texto: [
        "Buenos días mi amor.",
        "Se acabó la excusa de: 'no canto porque pones música que no me se' cuando vamos en el coche. He hecho esta lista de reproducción colaborativa en Spoti para que los dos vayamos metiendo canciones y asi tenerla lista para cuando hagamos algún viaje en el coche juntitos.",
        "Pulsa el botón y añade las que quieras.",
        "Te quiero muchísimo."
      ],
      enlace: "https://open.spotify.com/playlist/2dbz6slWGAP2NiNvFJI1iT?si=9c18149fe4294188&pt=67574635ca8dd0673792c21bd9299733",
      boton: "Abrir en Spotify"
    },

    7: { // Noche de poesía
        tipo: "post",
        titulo: "Noche de poesía.",
        instagram: "https://www.instagram.com/reel/DfdCgaeokDw/?obrf=MXZrYmIydWZyNTNlaw==",
        despues: ["Buenos días amor.", "Esta noche toca noche de poesías. No se si recuerdas el reel que te pasé de ir a comprar el mismo libro de poesías y escribirnos cosas dentro y luego cambiarnoslo, pues viendo ese post se me ocurrió esto.",
                  "Hoy no lo podremos hacer así, pero ese plan queda pendiente. La idea es que a lo largo del día busquemos cada uno una poesía (o varias) que nos recuerden a nosotros y esta noche en la llamada leernosla y explicarnos el por qué la hemos elegido.",
                  "Me encantaría que quedase por escrito de alguna manera en una nota o en un papelito o algo así.", "Te quiero con locura."
        ]
    },

    8: { // Preguntas sobre mi
      tipo: "quiz",
      titulo: "¿Cuánto me conoces?",
      preguntas: [
        { p: "¿Cuál es mi comida favorita?", o: ["Empanada de mi madre", "Hamburguesas", "Paella de Navalpotro", "Tortilla de patatas"], ok: 0},
        { p: "¿Cuál es mi color favorito?", o: ["Rojo", "Amarillo", "Azul", "Verde"], ok: 3 },
        { p: "¿Cuál es mi serie favorita?", o: ["Juego de Tronos", "Cómo conocí a vuestra madre", "La casa de papel", "The Big Bang Theory"], ok: 1},
        { p: "¿Qué deporte practicaba de pequeño?", o: ["Fútbol", "Atletismo", "Hockey", "Petanca"], ok: 2 },
        { p: "¿Cómo se llama mi madre?", o: ["Manuela", "Antonia", "Francisca", "Jacinta"], ok: 3 },
        { p: "Si tuviera que hacer un viaje, ¿cuál crees que haría?", o: ["Mochilero por Tailandia", "Camper por Islandia", "Todo incluido en el Caribe", "Visitar Nueva York"], ok: 1 },
        { p: "¿Qué hago cuando no sé qué cenar?", o: ["Pido algo a domicilio", "Ceno leche con cereales", "Le pregunto a mi madre", "Me voy a la cama sin cenar"], ok: 1 },
        { p: "¿Cómo se llama mi aldea?", o: ["Mures", "Venta Agramaderos", "Venta Valero", "La Pedriza"], ok: 1},
        { p: "¿De qué color es la camiseta que llevaba el día que nos liamos?", o: ["Azul marino", "Negra", "Rosa", "Gris"], ok: 0 },
        { p: "¿Cuántos tattoos tengo?", o: ["14", "11", "13", "12"], ok: 2 }
      ],
      finales: [
        { desde: 0, texto: "Si pasa esto es que no me quieres nada de nada..." },
        { desde: 4, texto: "Suspenso alto altísimo, pero ahí te quedas." },
        { desde: 5, texto: "Un 5 son 6 créditos. Aprobado justito." },
        { desde: 6, texto: "Parece que algo me escuchas, no está mal del todo." },
        { desde: 8, texto: "Notable alto. Muy bien cariño, eres la mejor." },
        { desde: 10, texto: "Matrícula!! Esto si que no me lo esperaba, te debo una cena en el restaurante que tú elijas. Te quiero mucho!" }
      ]
    },

    9: { // Temas importants que hablar en una relación
        tipo: "post",
        titulo: "¿Qué es lo más importante en una relación?",
        instagram: "https://www.instagram.com/reel/DfDJ1b1BJ8I/?vrfl=MXJ5ZGtmbTdhYXVlMw==",
        despues: ["Buenos días amor.", "El otro día me encontré este reel (que ahora tengo el algoritmo roto y solo me salen cosas así...) y me pareció un tema interesante.",
                  "Es verdad que ya hemos hablado de estás cosas alguna vez, pero me parece muy importante. Me gustaría que esta noche hablasemos del tema.",
                  "Me gustaría saber que opinas del vídeo y que piensas tú al respecto. Además, quiero que me digas si hay algún tema que para ti sea importante y aún no hayamos hablado. También tengo alguna pregunta preparada yo.",
                  "Que tengas un buen día cariño. Te quiero."
        ]
    },

    10: { // Perfume
      tipo: "memoria",
      titulo: "Memory de nosotros",
      intro: "Encuentra las seis parejas de fotos. Cuando las tengas todas, sabrás qué toca abrir.",
      fotos: ["fotos/mdz1.jpg", "fotos/ambrona.jpg", "fotos/zgz2.jpg",
              "fotos/ll3.jpg", "fotos/mdz4.jpg", "fotos/zgz1.jpg"],
      premio: "Premio desbloqueado: abre ahora el paquete del día 10."
    },

    11: { // Captura conversaciones
      tipo: "historia",
      // mano: true,   // descomenta para que el texto salga con letra a mano
      bloques: [
        "Buenos días mi amor.",
        "Hoy vamos a ver como algo que iba a ser un 'polvo de dos noches' se ha convertido en el amor de mi vida. Para ello, he buscado alguna captura de las conversaciones que hemos tenido desde que nos conocimos.",
        "Todo empezó con un mensajito para desearte buen viaje y, sinceramente, pensaba que no me responderías. Estuve toda la tarde nervioso y mirando a ver si me habías escrito.",
        { foto: "fotos/capturas/capt_01.PNG",  pie: "20/08/2026" },
        "Empezamos a hablar todos los días, me hace mucha gracia pensar que al principio cuando nos despedíamos por la noche me decías: 'mañana si te apetece hablamos'. Poco a poco fuimos conociéndonos y claro, cada vez teníamos más ganas de vernos.",
        { foto: "fotos/capturas/capt_02.JPEG", pie: "06/09/2026" },
        "¿Quién te iba a decir que ibas a tener que explicarle a un chaval de Jaén cómo es tu forma natural de decirle a alguien que te gusta?",
        { foto: "fotos/capturas/capt_03.JPEG",  pie: "11/09/2026" },
        "Ibamos descubriendo que a pesar de ser cada uno de un sitio muy diferente, coincidíamos en las cosas que son realmente importantes. Por ejemplo, en ser los dos un poco payasos:",
        { foto: "fotos/capturas/capt_05.JPEG", pie: "19/09/2026" },
        "Y, como te he dicho alguna vez, al principio todo esto me generaba muchísima curiosidad. Era un momento en el que no era capaz de abrirme con nadie y no estaba preparado para ningún tipo de relación. Pero llegaste tú, asi de repente, y todo esto empezó a cambiar. Me levantaba y quería hablar contigo, me hacías sentir muy bien, me sentía muy escuchado... Enamorarme de ti me ha salido muy natural y es lo más bonito que me ha pasado.",
        { foto: "fotos/capturas/capt_06.JPEG", pie: "23/09/2026" },
        "Cada vez nos apetecía más estar juntos y compartir momentos juntos. Este mensaje me lo enviaste el día de la boda de tu amiga, que yo estaba de festival con mis amigos en mi casa. Me hizo mucha ilusión que te acordases de mí en esos momentos y me muero de ganas de ir a una boda contigo. Te dejo que elijas mi corbata a juego con tu vestido.",
        { foto: "fotos/capturas/capt_07.JPEG", pie: "27/09/2026" },
        "La primera vez que me dijiste te quiero:",
        { foto: "fotos/capturas/capt_08.JPEG", pie: "30/09/2026" },
        "Y lo feliz que fui cuando me lo dijiste por primera vez en persona, tumbados en la cama en Zaragoza:",
        { foto: "fotos/capturas/capt_09.JPEG", pie: "15/10/2026" },
        "Y así, sin darme cuenta, ya quería que estuvieras en todos mis planes. En cualquier cosa que me proponían, yo te imaginaba ahí conmigo. Porque, como tú dijiste en este mensaje, ahora lo pienso todo en plural.",
        { foto: "fotos/capturas/capt_10.JPEG", pie: "21/10/2026" },
        "Nunca me había sentido tan escuchado y tan apoyado nunca. Sé que puedo contar contigo para cualquier cosa y que estás ahí para ayudarme siempre. Con mensajes como este es imposible no correr más rápido:",
        { foto: "fotos/capturas/capt_11.JPEG", pie: "08/11/2026" },
        "Y ahora lo quiero todo solo contigo, porque haces que todo sea especial. Me muero de ganas de estar contigo y de vivir contigo, porque eres la mujer más maravillosa que he conocido nunca.",
        { foto: "fotos/capturas/capt_12.JPEG", pie: "17/11/2026" },
        "Y poco más que añadir:",
        { foto: "fotos/capturas/capt_13.JPEG", pie: "03/12/2026" },
      ]
    },

    12: { // Libro
      tipo: "puzle",
      titulo: "Ordena la foto",
      intro: "Toca las piezas que están al lado del hueco para moverlas hasta recomponer la foto.",
      foto: "fotos/puzle.jpg",
      premio: "Lo has conseguido. Ahora puedes abrir el paquete con el número 12."
    },

    13: { // Relaciones a distancia
        tipo: "post",
        titulo: "Relación a distancia",
        instagram: "https://www.instagram.com/reel/DdZaC_4BAQo/?srtk=MTEwbW83eDF2bHp0Zg==",
        despues: ["Buenos días amor.",
                  "Hoy me gustaría hablarte de lo que me hace sentir tener esta relación a distancia contigo. No quiero que pienses que romantizo la idea o que para mi es fácil, porque como ya te he dicho alguna vez, nunca pensé que sería capaz de tener una relación asi.",
                  "Pero claro, esto era antes de conocerte a ti. He tenido la suerte de coincidir contigo, que eres espectacular en todos los sentidos posibles de la palabra. Y creo que cuando conoces a una persona como tú y además tienes la suerte de que tu también le gustas a esa persona, merece la pena todo. Porque eres la mujer con la que quiero pasar el resto de mi vida y eso está muy por encima de cualquier distancia.",
                  "Las relaciones a distancias tienen un montón de cosas malas, que todas se resumen en una: no poder estar con la persona que quieres tanto como te gustaría. A mi, por ejemplo, lo que más me duele es no poder estar contigo cuando tienes un mal día.",
                  "Sin embargo, esta relación contigo me ha enseñado algunas cosas muy buenas que han hecho a que vuelva a creer en que el amor sano si que existe:",
                  "· Una relación a distancia te obliga a elegir todos los días a tu pareja. Elegir estar juntos cuando lo más fácil sería irse.",
                  "· No dar nunca las cosas por sentadas. Me encanta que nos digamos un millón de veces al día que nos queremos y que todos los días me demuestres que me eliges a mi.",
                  "· Intentar estar presente de otras maneras. Uno de mis momentos favoritos del día es que nos llamemos por la noche y que me cuentes qué tal ha ido tu día.",
                  "· Los reencuentros son increibles. Me encanta que no dejemos de besarnos ni de mimarnos el uno al otro cuando nos vemos, estaría todo el rato en la cama o en el sofá tumbado contigo. Aunque a veces tengamos que hacer planes de personas normales...",
                  "· La comunicación. Al estar lejos cualquier problemilla puede hacerse mucho más grande, entonces es muy importante hablar cualquier cosa que te preocupe. Ya sabes que este tema a veces nos cuesta un poco, pero creo que estamos construyendo una relación en la que los dos podemos hablar de cualquier cosa que nos preocupe, sabiendo que el otro nos va a escuchar, nos va a ayudar a superar esas dudas y, sobre todo, donde no sentirnos juzgados.",
                  "Estas cosas no significan que me guste estar asi, pero si que creo que esta experiencia nos va a venir muy bien cuando por fin podamos vivir juntos. Porque los dos sabremos cuánto nos ha costado llegar hasta ese punto y valoraremos cada mañana que nos levantemos uno al lado del otro.",
                  "Ya queda un poquito menos cariño. Te quiero mucho."
        ]
    },

    14: { // Clases de catalan
      tipo: "tarjetas",
      etiqueta: "Clases de catalán",
      titulo: "Clases de catalán",
      intro: "Tenemos catalán esta noche, que tendré que poder hablar con tu madre... A continuación aparecerán una serie de frases en español que me tienes que enseñar a escribir y decir en catalán.",
      contador: "puntos",
      ultima: null,
      tarjetas: [
        "Illo",
        "Una jartá / Una mijilla",
        "Estás apollardao",
        "Estoy en la gloria bendita",
        "No me enfado, pero me da coraje",
        "Vaya bastinazo",
        "Es chominá que briegues",
        "Tu hija tiene un culo que mientras yo tenga cara no le va a faltar donde sentarse"
      ]
    },

    15: { // Hacer planes juntos
      tipo: "mensaje",
      texto: [
        "Buenos días amor.",
        "Nos ha pasado un montón de veces que nos hemos pasado algún vídeo por insta y hemos dicho: que guay, esto tenemos que hacerlo. Pero claro, se queda ahí entre los millones de reels que nos enviamos.",
        "La idea es que esto no nos vuelva a pasar. He pensado que podemos tener un botecito con papelitos de colores y en cada uno poner algún plan que nos apetezca hacer juntos. Podemos usar los colores para diferenciar planes en casa o en la calle, en el pueblo o en la montaña, planes de una tarde o para pasar un finde, o cualquier cosa que se nos ocurra.",
        "Efectivamente, aquí debería haber un paquetito con el día 15 en el que estuviese el botecito y los papelitos de colores, pero se me ha olvidado, te lo debo.",
        "Mientras tanto, podemos hacer una lista con las cosas que nos apetecería hacer juntos. Esta noche lo hablamos.",
        "Te amo mi vida."
      ]
    },

    16: { // Recuerdos
      tipo: "mensaje",
      texto: [
        "Buenos días amor.",
        "Una cosa que me gusta mucho (que igual te parece un problemita) es guardar todo tipo de recuerdos de las cosas que hago o de los sitios que visito. Por ejempl, siempre guardo un mapa turístico de las ciudades que visito.",
        "Pues ahora quiero hacerlo contigo. Eres la persona con la que quiero pasar el resto de mi vida y tengo pensado documentarlo todo, aunque suponga tener miles de cajas en casa con recuerdos juntos.",
        "La tarea de hoy consiste en pensar juntos como lo vamos a hacer. Tienes que pensarte cómo te gustaría hacerlo a ti. Te dejo algunas ideas, aunque fijo que las tuyas son mejores:",
        "· Comprar una postal en cada sitio que vayamos y hacer un álbum.",
        "· Comprar un imán para la nevera (como verás soy suuuuuuuuper original).",
        "· Posar de alguna manera especial para hacernos una foto juntos y luego montar un vídeo.",
        "Esta noche nos llamamos y me cuentas que has pensado. Que vaya muy bien el día amor, te quiero con locura.",
      ]
    },

    17: { // Crucigrama
      tipo: "sobre",
      numero: 17,
      titulo: "Esperemos que te gusten los pasatiempos...",
      texto: [
        "Ve al paquete y busca el sobre con el número 17."
      ]
    },

    18: { // Cápsula del tiempo
      tipo: "mensaje",
      texto: [
        "Buenos días amor.",
        "En la caja verás un sobre acolchado con el número 18. Tranqui, no hay nada dentro, no es que se me haya ovidado. Yo tengo otro en casa igual.",
        "Vamos a hacer una cápsula del tiempo. La idea es que cada uno escriba cosas que quieren que pasen o que esperan de 2027. Después tú me das la tuya y yo te doy la mía y el año que viene por Navidad las abrimos.",
        "Esta noche decidimos sobre qué escribir y cómo hacerlo.",
        "Te amo cariño."
      ]
    },

    19: { // Peluche
      tipo: "candado",
      titulo: "El candado",
      intro: "Para abrir el siguiente paquete necesitas una combinación de cuatro cifras. No tiene rima.",
      codigo: "3010",
      pistas: ["Es una fecha: día y mes.", "Te enfadaste porque dije que eras mi amiga.", "Te pedí que fueses mi novia."],
      premio: "Candado abierto. Ya puedes abrir el paquete del día 19."
    },

    20: { // Paseo con 10 fotos + mini álbum
      tipo: "tarjetas",
      etiqueta: "Paseo por Zaragoza",
      titulo: "10 fotos, un paseo",
      intro: "Buenos días mi amor. Hoy nos toca hacer cosas de personas normales (a partir de las 2). En cada tarjeta hay una ídea para una foto. Al final, cogemos las mejores y las ponemos en el diario para recordar estos días.",
      contador: "numeros",
      siguiente: "Siguiente foto",
      ultima: null,
      tarjetas: [
        "Una foto de los dos que no sea un selfi.",
        "Algo de color verde.",
        "Un edificio, escaparate, árbol u objeto.",
        "Una foto tuya.",
        "Una foto mía.",
        "Un detalle pequeño en el suelo, en una pared o en una ventana.",
        "Los pies de los dos, juntos, en un sitio bonito.",
        "Una foto del sitio más bonito que veáis, hecha cada uno por separado.",
        "Algo que se pueda leer: un cartel gracioso, un nombre de calle o una frase en una pared.",
        "Un momento que no hayamos planeado."
      ]
    },

    21: { // ¿Qué preferirías?
      tipo: "tarjetas",
      etiqueta: "¿Qué preferirías?",
      titulo: "¿Qué preferirías?",
      intro: "Buenos días mi amor. Esta noche, en la llamada, contestamos los dos. Pasamos tarjetas y vamos eligiendo que preferiríamos. Si se nos ocurre alguna más podemos hacerla también. Te quiero mucho.",
      contador: false,
      siguiente: "Siguiente",
      ultima: null,
      tarjetas: [
        // Para reírse
        "¿Dormir siempre con calcetines o no poder usar nunca calcetines?",
        "¿Cantar todo lo que dices durante un día o hablar en rima durante otro?",
        "¿Perder siempre el mando de la tele o perder siempre las llaves?",
        "¿Tener que contestar a todo con un refrán o con una canción?",
        "¿Un día sin hablar o un día sin móvil?",
        "¿Tener hambre siempre a las 3 de la mañana o sueño siempre a las 3 de la tarde?",

        // Para conocernos
        "¿Una noche de manta y peli o una noche de fiesta con música?",
        "¿Playa o montaña?",
        "¿Madrugar y aprovechar el día o trasnochar y dormir hasta tarde?",
        "¿Una casa grande en las afueras o un piso pequeño en el centro?",
        "¿Viajar mucho y vivir en un sitio pequeño, o viajar poco y vivir en un sitio bonito?",
        "¿Cocinar tú o que cocine yo?",
        "¿Un plan improvisado o un plan organizado con semanas de antelación?",
        "¿Una cena en un sitio elegante o un bocadillo en un banco con vistas?",
        "¿Un verano sin parar o un otoño tranquilo?",

        // Sobre nosotros
        "¿Un fin de semana juntos en una ciudad que no conocemos o una semana entera en casa sin hacer nada?",
        "¿Una videollamada de una hora cada día o un mensaje largo cada mañana?",
        "¿Una carta escrita a mano o un vídeo grabado?",
        "¿Un viaje en tren por Europa o un viaje en coche por carretera?",
        "¿Una cita sorpresa o una cita que elegimos entre los dos?",
        "¿Un regalo caro y de repente, o muchos regalos pequeños durante el año?",
        "¿Vernos cada dos semanas durante un año o vernos un mes seguido y luego tres meses sin vernos?",

        // Un poco más profundas
        "¿Saber siempre lo que piensa la otra persona o que siempre te sorprenda?",
        "¿Poder volver a un día de tu vida o poder ver un día de tu futuro?",
        "¿Tener más tiempo libre o tener más energía?",
        "¿Recordar siempre lo bueno o aprender siempre de lo malo?",
        "¿Una vida muy tranquila o una vida con muchos cambios?",
        "¿Ser muy bueno en una sola cosa o bastante bueno en muchas?",
      ]
    },

    22: { // Vídeo con fotos de cada hora
      tipo: "mensaje",
      texto: [
        "Buenos días amor.",
        "Hoy tienes que mandarme 5 fotos de cosas que te recuerden a mi y no decirme nada. Por la noche, yo te contaré por qué creo que me has pasado esa foto y tu me dirás si estás de acuerdo. Yo también te pasaré las fotos y hacemos lo mismo.",
        "Te quiero mucho cielo."
      ]
    },

    23: { // Vales
      tipo: "wordle",
      titulo: "La palabra del día",
      intro: "Adivina la palabra de 5 letras en 6 intentos. Verde: bien colocada. Amarillo: está, pero en otro sitio. Gris: no está.",
      palabra: "BESOS",
      pista: "Es lo que más me gustaría darte ahora mismo.",
      premio: "Bien jugado. Ahora puedes abrir el sobre de hoy."
    },

    24: { // Carta
      tipo: "historia",
      // mano: true,   // descomenta para que el texto salga con letra a mano
      bloques: [
        "Feliz Navidad mi amor.",
        "Ha llegado el último día y espero que hayas disfrutado un poco de este detallito (aunque algunos días hayan sido un poco caca). Mi intención era que nos sintiéramos un poquito más cerca en estos días más especiales y creo que eso si que lo he conseguido.",
        "Voy a empezar hablando de mi 2026, que ha sido un muy buen año en todos los sentidos. He hecho un montón de planes con mis amigos, mi familia sigue bien, mi hermano ha aprobado la oposición,... En lo único que estaba muy desilusionado era en el amor.",
        "Y de repente, en el momento menos pensado y en un lugar que nadie imaginaría, llegaste tú. Llegaste con tu forma de ser tan maravillosa y con esa sonrisa que no se te quita de la cara (y ese culo) para ponerlo todo patas arriba. Es que no me lo creía. ¿Cómo de increíble tiene que ser una persona para volver a hacerme creer en el amor estando a más de 400km de distancia? ¿Cómo se pasa de no querer nada con nadie a pensar en decorar nuestra casa juntos o el nombre de nuestro perrito?",
        "Ahora que ya ha pasado un poco de tiempo y te conozco mejor todo tiene sentido. He tenido la suerte de encontrar a alguien que me escucha, que se preocupa por mi, que me demuestra cada día que quiere estar conmigo y que me quiere tal y como soy sin pretender cambiar nada. Es imposible no enamorarse de alguien así. Me gustaría decirte dos cosas:",
        "Lo primero darte las gracias. Gracias por apostar por lo nuestro aunque las cosas sean difíciles. Por enseñarme lo que es querer bien y bonito, por hacerme sentir especial y por esta relación tan sana que tenemos. Gracias por escucharme y apoyarme siempre, por alegrarme los días y por poner todo de tu parte para que esto funcione. Gracias por quererme de esta manera tan tuya.",
        "Y lo segundo decirte que voy a poner todo y más de mi parte para que sigas queriendo estar aquí. Que voy a demostrarte que te elijo cada día, que no quiero nada que no sea contigo. Eres la suerte de mi vida y voy a dar todo para que tú te sientas la persona más querida del mundo. Es lo mínimo que te mereces.",
        "Eres el amor de mi vida y son las últimas navidades que vamos a pasar separados.",
        "Te amo con todo mi ser.",
        "PD: ya puedes abrir el paquete del día de hoy, espero que te guste.",
        { foto: "fotos/juntos.JPEG", pie: "Para toda la vida." },
      ]
    }
    
  }
};
