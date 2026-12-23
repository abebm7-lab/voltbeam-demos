window.SITE_CONFIG = {
  movimiento: "completo",
  marca: {
    nombre: "VoltBeam",
    nombreParte1: "Volt",
    nombreParte2: "Beam",
    logo: "./assets/logo-mark.png",
    firma: "VoltBeam",
    ciudad: "León, Guanajuato",
    colores: {
      fondo: "#000000",
      superficie: "#111113",
      linea: "#2A2A2F",
      acento: "#D79024",
      acentoSuave: "#F2B653",
      texto: "#F5F4F0",
      textoSuave: "#A3A3AB"
    }
  },
  contacto: {
    whatsapp: "524761900495",
    whatsappVisible: "476 190 0495",
    correo: "",
    redes: {
      facebook: "",
      instagram: "",
      tiktok: ""
    },
    mensajes: {
      general: "Hola VoltBeam, vi su página y quiero más información para mi negocio.",
      prueba: "Hola VoltBeam, quiero mi demo gratis con el nombre de mi negocio.",
      cotizar: "Hola VoltBeam, quiero cotizar: {servicio}.",
      demos: "Hola VoltBeam, vi la demo de {demo} y me interesa algo así para mi negocio."
    }
  },
  analitica: {
    metaPixelId: "",
    googleAnalyticsId: "G-0XR83L841P"
  },
  legal: {
    domicilio: ""
  },
  avisoPrivacidad: "./privacidad.html",
  orden: [ "hero", "contraste", "demos", "comoFunciona", "problema", "servicios", "calculadora", "proceso", "paquetes", "testimonios", "faq", "sobre", "contacto", "ctaFinal" ],
  secciones: {
    menu: {
      activo: true,
      links: [ {
        texto: "Demos",
        ancla: "#demos"
      }, {
        texto: "Servicios",
        ancla: "#servicios"
      }, {
        texto: "Calculadora",
        ancla: "#calculadora"
      }, {
        texto: "Preguntas",
        ancla: "#faq"
      }, {
        texto: "Contacto",
        ancla: "#contacto"
      } ],
      boton: {
        texto: "Demo gratis",
        mensaje: "prueba"
      }
    },
    hero: {
      activo: true,
      etiqueta: "León, Gto. · Páginas web para negocios",
      titulo: "Tu página agenda y toma pedidos aunque tú estés dormido.",
      subtitulo: "Creamos tu página web: tus clientes ven tus servicios y precios, eligen día y hora o arman su pedido, y te llega completo por WhatsApp.",
      subtituloMovil: "Tus clientes agendan o piden desde tu página y te llega completo por WhatsApp.",
      barraMovil: true,
      botonPrincipal: {
        texto: "Pide tu demo gratis",
        mensaje: "prueba"
      },
      botonSecundario: {
        texto: "Ver demos",
        ancla: "#demos"
      },
      notaBajoBotones: "Te armamos una demo con el nombre, los servicios y los colores de tu negocio. Sin costo y sin compromiso.",
      chatEjemplo: {
        nombreNegocio: "Tu negocio",
        estado: "en línea",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, soy Ana. Quiero agendar corte y color el sábado 12 de diciembre, en la tarde.",
          hora: "2:14 a.m."
        }, {
          de: "bot",
          texto: "¡Hola Ana! Te esperamos el sábado a las 4:30 p.m. ✅",
          hora: "8:05 a.m."
        } ],
        pie: "Mientras dormías, te llegó una cita completa."
      },
      chatsDemos: [ {
        pestana: "Dentista",
        nombreNegocio: "Clínica Dental Alba",
        icono: "smile",
        color: "#0F7C7A",
        url: "./demos/consultorio-dental/",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, soy Laura. Quiero agendar una limpieza dental el martes 15 de diciembre, en la tarde.",
          hora: "11:42 p.m."
        }, {
          de: "bot",
          texto: "¡Hola Laura! Te esperamos el martes a las 4:30 p.m. ✅ Un día antes te mandamos la ubicación.",
          hora: "8:05 a.m."
        } ]
      }, {
        pestana: "Restaurante",
        nombreNegocio: "Comal 47",
        icono: "utensils",
        color: "#D6006F",
        url: "./demos/restaurante/",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, quiero hacer un pedido: 3 tacos de pastor y 1 agua de horchata. A domicilio: Madero 123.",
          hora: "9:18 p.m."
        }, {
          de: "bot",
          texto: "¡Va! 🌮 Sale en 30 a 40 minutos.",
          hora: "9:20 p.m."
        } ]
      }, {
        pestana: "Taller",
        nombreNegocio: "MotorLab León",
        icono: "wrench",
        color: "#FF5B14",
        url: "./demos/taller-mecanico/",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, quiero una revisión: rechina al frenar. Auto: Chevrolet Aveo 2015.",
          hora: "11:58 p.m."
        }, {
          de: "bot",
          texto: "Buenos días. Tráelo hoy a las 9:00 a.m.; antes de cambiar nada te mandamos fotos de la pieza.",
          hora: "8:02 a.m."
        } ]
      }, {
        pestana: "Zapatería",
        nombreNegocio: "Calzado Arroyo",
        icono: "footprints",
        color: "#7A3416",
        url: "./demos/calzado/",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, quiero hacer un pedido para mi tienda: Botín Alameda, color miel, 12 pares surtidos, precio de mayoreo. Envío a Querétaro.",
          hora: "10:37 p.m."
        }, {
          de: "bot",
          texto: "¡Gracias! Te confirmamos existencias por talla y el costo del envío antes de pagar.",
          hora: "9:10 a.m."
        } ]
      }, {
        pestana: "Estética",
        nombreNegocio: "Estudio Olmo",
        icono: "scissors",
        color: "#5E2A3F",
        url: "./demos/estetica/",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, soy Ana. Quiero agendar mechas o balayage con Majo el sábado 12 de diciembre, en la tarde.",
          hora: "11:04 p.m."
        }, {
          de: "bot",
          texto: "¡Hola Ana! Majo te espera el sábado a la 1:00 p.m. ✅",
          hora: "9:15 a.m."
        } ]
      }, {
        pestana: "Veterinaria",
        nombreNegocio: "Vet Nogal",
        icono: "paw-print",
        color: "#2747A6",
        url: "./demos/veterinaria/",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, quiero agendar baño para perro mediano el sábado 12 de diciembre, en la mañana. Mascota: Luna.",
          hora: "9:47 p.m."
        }, {
          de: "bot",
          texto: "¡Listo! Te esperamos con Luna el sábado a las 10:00 a.m. 🐾",
          hora: "8:30 a.m."
        } ]
      } ],
      pieDemos: "Así te llegan citas y pedidos desde nuestras demos (datos de ejemplo).",
      abrirDemoTexto: "Abrir esta demo"
    },
    contraste: {
      activo: true,
      etiqueta: "Ejemplo ilustrativo",
      titulo: "Son las 2:14 a.m. y alguien quiere agendar.",
      subtitulo: "Mismo cliente, misma hora. Solo cambia tu página.",
      sin: {
        boton: "Solo WhatsApp",
        eventos: [ {
          hora: "2:14 a.m.",
          de: "cliente",
          texto: "Hola, ¿tienen lugar mañana temprano?"
        }, {
          hora: "2:15 a.m.",
          de: "nadie",
          texto: "Nadie contesta. Todos duermen."
        }, {
          hora: "9:40 a.m.",
          de: "negocio",
          texto: "¡Buen día! Sí, tenemos a las 10:00."
        }, {
          hora: "9:41 a.m.",
          de: "cliente",
          texto: "Gracias, ya agendé en otro lado."
        } ],
        resultado: {
          icono: "x",
          texto: "Cliente perdido"
        }
      },
      con: {
        boton: "Con tu página",
        eventos: [ {
          hora: "2:14 a.m.",
          de: "cliente",
          texto: "Hola, soy Laura. Quiero agendar una consulta mañana a las 10:30 a.m.",
          nota: "Lo eligió en tu página: servicio, día y hora"
        }, {
          hora: "8:05 a.m.",
          de: "negocio",
          texto: "¡Buen día, Laura! Te esperamos a las 10:30 ✅",
          nota: "Tú solo confirmas"
        } ],
        resultado: {
          icono: "calendar-check",
          texto: "Cita lista para confirmar al despertar"
        }
      },
      nota: "Ejemplo ilustrativo. Tu página arma la cita con los datos del cliente; tú la confirmas."
    },
    comoFunciona: {
      activo: true,
      titulo: "Así te llega una cita",
      subtitulo: "Del mensaje a la cita, sin que tengas que estar pegado al celular.",
      pasos: [ {
        titulo: "Tu cliente entra a tu página",
        texto: "A cualquier hora, desde Google, Facebook o el enlace que le mandas.",
        pantalla: {
          tipo: "cliente",
          texto: "Hola, ¿tienen lugar mañana? ¿Cuánto cuesta?",
          hora: "2:14 a.m."
        }
      }, {
        titulo: "Tu página le resuelve",
        texto: "Ve tus precios y horarios, el chat de la página contesta lo básico y él elige día y hora.",
        pantalla: {
          tipo: "bot",
          texto: "La consulta es desde $350. Elige día y hora y te la mandamos por WhatsApp.",
          hora: "2:14 a.m."
        }
      }, {
        titulo: "Te llega la cita",
        texto: "Llega a tu WhatsApp con los datos del cliente para que solo confirmes.",
        pantalla: {
          tipo: "aviso",
          titulo: "Nueva cita por confirmar",
          texto: "Laura · mañana 9:00 a.m. · consulta"
        }
      } ]
    },
    problema: {
      activo: false,
      titulo: "Cada mensaje sin contestar es un cliente que se va con la competencia.",
      subtitulo: "Tus clientes escriben a cualquier hora y esperan respuesta en minutos, no al día siguiente.",
      columnaHoy: {
        titulo: "Hoy",
        puntos: [ "Contestas tarde porque estás atendiendo", "Repites precios y horarios veinte veces al día", "Los mensajes de la noche se pierden", "No das seguimiento a quien preguntó y no compró" ]
      },
      columnaSolucion: {
        titulo: "Con VoltBeam",
        puntos: [ "Tus precios y horarios a la vista, también fines de semana", "Las dudas de siempre resueltas en tu página", "Citas y cotizaciones listas cuando abres el teléfono", "Cada cita o pedido te llega completo por WhatsApp" ]
      }
    },
    servicios: {
      activo: true,
      titulo: "Lo que hacemos",
      subtitulo: "Tu página, con o sin agenda y pedidos.",
      lista: [ {
        icono: "globe",
        titulo: "Página web que vende",
        descripcion: "Una página rápida, pensada para celular, con tus servicios claros y botones que llevan directo a tu WhatsApp.",
        puntos: [ "Lista en días, no meses", "Pensada para verse en el celular", "Lista para Google y Facebook" ],
        boton: "Cotizar página web"
      }, {
        icono: "calendar-check",
        titulo: "Agenda y pedidos en tu página",
        descripcion: "Tus clientes eligen servicio, día y hora, o arman su pedido, y te llega completo por WhatsApp para que solo confirmes.",
        puntos: [ "Funciona aunque estés ocupado o dormido", "Chat que responde precios y horarios", "Sin apps ni sistemas nuevos" ],
        boton: "Cotizar agenda o pedidos",
        destacado: true
      }, {
        icono: "bot",
        titulo: "Asistente con IA en WhatsApp (piloto)",
        descripcion: "Lo estamos probando antes de venderlo. Todavía no tiene fecha ni precio; si te interesa, te avisamos cuando esté listo.",
        puntos: [ "En pruebas", "Contestaría con la información de tu negocio" ],
        boton: "Avísame cuando esté",
        mensaje: "Hola VoltBeam, me interesa el asistente con IA en WhatsApp (piloto). Avísenme cuando esté listo."
      } ]
    },
    demos: {
      activo: true,
      titulo: "Pruébalo antes de decidir",
      subtitulo: "Seis giros, seis estilos distintos. Ábrelas en tu celular: cada una trae sus propias herramientas y su chat.",
      botonBot: "Probar el chat de VoltBeam",
      selector: true,
      lista: [ {
        activo: true,
        nombre: "Consultorio dental",
        captura: "./assets/demo-dental.webp",
        capturaLarga: "./assets/demo-dental-larga.webp",
        color: "#0F7C7A",
        descripcion: "Sitio con agenda de valoraciones, aviso de urgencias y chat que responde precios.",
        url: "./demos/consultorio-dental/",
        nicho: "Dental",
        tambienPara: "consultorios médicos, fisioterapia, nutrición y psicología.",
        destacados: [ "Agenda por WhatsApp con día y horario", "«¿Qué necesitas?» que orienta y separa las urgencias", "Chat que responde precios, horarios y ubicación" ],
        icono: "smile",
        etiqueta: "Disponible"
      }, {
        activo: true,
        nombre: "Restaurante",
        captura: "./assets/demo-restaurante.webp",
        capturaLarga: "./assets/demo-restaurante-larga.webp",
        color: "#D6006F",
        descripcion: "Menú con carrito que manda el pedido a WhatsApp, promo del día y reservaciones.",
        url: "./demos/restaurante/",
        nicho: "Restaurante",
        tambienPara: "cafeterías, pastelerías, cocinas económicas y comida a domicilio.",
        destacados: [ "Menú con buscador, filtros y opciones por platillo", "Pedido con total que llega desglosado a WhatsApp", "Promo del día y reservaciones" ],
        icono: "utensils",
        etiqueta: "Disponible"
      }, {
        activo: true,
        nombre: "Taller mecánico",
        captura: "./assets/demo-taller.webp",
        capturaLarga: "./assets/demo-taller-larga.webp",
        color: "#FF5B14",
        descripcion: "Cotizador en línea, diagnóstico por síntoma y seguimiento de la reparación.",
        url: "./demos/taller-mecanico/",
        nicho: "Taller",
        tambienPara: "llanteras, eléctrico automotriz, hojalatería y pintura.",
        destacados: [ "Cotizador por servicio con rango de precio", "Diagnóstico por síntoma que pide marca, modelo y año", "Seguimiento de la reparación con folio" ],
        icono: "wrench",
        etiqueta: "Disponible"
      }, {
        activo: true,
        nombre: "Zapatería y calzado",
        captura: "./assets/demo-calzado.webp",
        capturaLarga: "./assets/demo-calzado-larga.webp",
        color: "#7A3416",
        descripcion: "Catálogo con talla y color, precio de mayoreo automático y pedido desglosado a WhatsApp.",
        url: "./demos/calzado/",
        nicho: "Calzado",
        tambienPara: "zapaterías, boutiques de ropa y venta por mayoreo.",
        destacados: [ "Catálogo filtrado por talla y estilo", "Apartar por WhatsApp con modelo, talla y color", "Precio de mayoreo que cambia solo en la bolsa" ],
        icono: "footprints",
        etiqueta: "Disponible"
      }, {
        activo: true,
        nombre: "Estética y barbería",
        captura: "./assets/demo-estetica.webp",
        capturaLarga: "./assets/demo-estetica-larga.webp",
        color: "#5E2A3F",
        descripcion: "Agenda con estilista, días y horarios reales, paquetes y tarjeta de lealtad.",
        url: "./demos/estetica/",
        nicho: "Estética",
        tambienPara: "barberías, spas, uñas y pestañas.",
        destacados: [ "Agenda con estilista, día y horario", "«¿Qué te quieres hacer?» que recomienda el servicio", "Galería antes y después y tarjeta de lealtad" ],
        icono: "scissors",
        etiqueta: "Disponible"
      }, {
        activo: true,
        nombre: "Veterinaria",
        captura: "./assets/demo-veterinaria.webp",
        capturaLarga: "./assets/demo-veterinaria-larga.webp",
        color: "#2747A6",
        descripcion: "Agenda por tipo de mascota, aviso de urgencias honesto y calendario de vacunas con recordatorio.",
        url: "./demos/veterinaria/",
        nicho: "Veterinaria",
        tambienPara: "estéticas caninas, pensiones y tiendas de mascotas.",
        destacados: [ "Citas según el tipo de mascota", "Calculadora orientativa de la próxima vacuna", "Aviso claro de qué hacer en una urgencia" ],
        icono: "paw-print",
        etiqueta: "Disponible"
      } ]
    },
    calculadora: {
      activo: true,
      titulo: "¿Cuánto te cuesta contestar tarde?",
      subtitulo: "Pon tus números. Es una estimación con tus propios datos, no una promesa.",
      valores: {
        mensajesDia: 20,
        perdidos: 30,
        cierre: 20,
        ticket: 600
      },
      diasMes: 30,
      textoResultado: "podrías estar dejando ir cada mes",
      boton: "Enviarme este cálculo por WhatsApp",
      botonCompartir: "Compartir resultado",
      mensaje: "Hola VoltBeam, hice el cálculo: recibo {mensajesDia} mensajes al día, contesto tarde o nunca como el {perdidos}%, de esos compraría el {cierre}% y mi venta promedio es de ${ticket}. Estimo ${resultado} al mes. ¿Cómo me pueden ayudar?"
    },
    proceso: {
      activo: true,
      titulo: "Cómo trabajamos",
      pasos: [ {
        titulo: "Platicamos por WhatsApp",
        descripcion: "Nos cuentas cómo atiendes hoy y qué te preguntan más tus clientes."
      }, {
        titulo: "Te mandamos una demo",
        descripcion: "Armamos una prueba con el nombre y los servicios de tu negocio para que la veas funcionando."
      }, {
        titulo: "Lanzamos y ajustamos",
        descripcion: "Publicamos tu página, la pruebas con tus clientes y ajustamos contigo lo que haga falta."
      } ]
    },
    paquetes: {
      activo: true,
      titulo: "Elige por dónde empezar",
      subtitulo: "Cada negocio es distinto. Cotizamos según lo que de verdad necesitas.",
      mostrarPrecios: false,
      lista: [ {
        nombre: "Presencia",
        precio: "",
        para: "Para que te encuentren y te escriban.",
        incluye: [ "Página web de una sección", "Botón directo a WhatsApp", "Ubicación y horarios", "Lista para compartir en Facebook" ],
        boton: "Cotizar Presencia"
      }, {
        nombre: "Página que agenda",
        precio: "",
        para: "Para que te agenden o te pidan sin que tengas que contestar.",
        incluye: [ "Todo lo de Presencia", "Agenda con día y horario, o pedido con carrito", "La cita o el pedido te llega completo por WhatsApp", "Chat en tu página con tus precios y horarios" ],
        boton: "Cotizar Página que agenda",
        destacado: true,
        etiquetaDestacado: ""
      }, {
        nombre: "Siempre al día",
        precio: "",
        para: "Página que agenda + cambios cada mes.",
        incluye: [ "Todo lo de Página que agenda", "Cambios de precios, menú o promociones cada mes", "Secciones nuevas cuando las necesites", "Soporte directo por WhatsApp" ],
        boton: "Cotizar Siempre al día"
      } ],
      botonPrueba: "O pide tu demo gratis",
      comparativa: {
        titulo: "¿Qué incluye cada opción?",
        filas: [ {
          texto: "Página web pensada para celular",
          en: [ true, true, true ]
        }, {
          texto: "Botón a WhatsApp con mensaje listo",
          en: [ true, true, true ]
        }, {
          texto: "Ubicación, horarios y vista previa para Facebook",
          en: [ true, true, true ]
        }, {
          texto: "Agenda de citas o pedidos con carrito",
          en: [ false, true, true ]
        }, {
          texto: "Te llega completo por WhatsApp",
          en: [ false, true, true ]
        }, {
          texto: "Chat en la página con tus precios y horarios",
          en: [ false, true, true ]
        }, {
          texto: "Cambios de precios, menú o promociones cada mes",
          en: [ false, false, true ]
        }, {
          texto: "Secciones nuevas cuando las necesites",
          en: [ false, false, true ]
        } ]
      }
    },
    sobre: {
      activo: true,
      titulo: "Hechos en León, para negocios de León",
      texto: "VoltBeam nace en León. Aquí se vende por WhatsApp, por recomendación y con atención rápida. Por eso no hay plantillas genéricas: cada página se arma con la forma de hablar y de trabajar de tu negocio.",
      puntos: [ {
        icono: "map-pin",
        texto: "Atención en León"
      }, {
        icono: "message-circle",
        texto: "Trato directo por WhatsApp"
      }, {
        icono: "shield-check",
        texto: "Tú confirmas cada cita y cada pedido"
      } ]
    },
    faq: {
      activo: true,
      titulo: "Preguntas frecuentes",
      lista: [ {
        pregunta: "¿Qué incluye la demo gratis?",
        respuesta: "Una demo como las de esta página, con el nombre, los servicios y los colores de tu negocio, para que la veas funcionando en tu celular. No tiene costo ni te compromete a nada."
      }, {
        pregunta: "¿Cuánto cuesta?",
        respuesta: "Depende de lo que necesites: una página sencilla o una que agenda y toma pedidos. Después de ver tu demo te mandamos una cotización por WhatsApp, sin compromiso."
      }, {
        pregunta: "¿Necesito saber de tecnología?",
        respuesta: "No. En VoltBeam configuramos todo y te enseñamos lo básico en una llamada corta."
      }, {
        pregunta: "¿Y el asistente con IA en WhatsApp?",
        respuesta: "Está en piloto: lo estamos probando antes de venderlo. Si te interesa, dínoslo y te avisamos cuando esté listo."
      }, {
        pregunta: "¿Uso mi mismo número de WhatsApp?",
        respuesta: "Sí. Los botones, las citas y los pedidos de tu página llegan a tu número de siempre."
      }, {
        pregunta: "¿Cuánto tarda?",
        respuesta: "Una página sencilla puede quedar en pocos días; con agenda o pedidos depende de cuántos servicios o productos tengas."
      } ]
    },
    contacto: {
      activo: true,
      titulo: "Cuéntanos de tu negocio",
      subtitulo: "Llena esto en 30 segundos y te abrimos WhatsApp con tu mensaje listo.",
      giros: [ "Clínica o consultorio", "Taller", "Restaurante o comida", "Zapatería o calzado", "Estética o barbería", "Tienda o comercio", "Servicios profesionales", "Otro" ],
      necesidades: [ "Página web", "Página con agenda o pedidos", "Asistente con IA (piloto)", "Todavía no sé" ],
      boton: "Abrir WhatsApp con mi mensaje",
      mensaje: "Hola VoltBeam, soy {nombre} de {negocio} ({giro}). Me interesa: {necesidad}. {comentario}"
    },
    ctaFinal: {
      activo: true,
      titulo: "Tu próximo cliente ya te está escribiendo.",
      subtitulo: "Pide tu demo y ve tu página funcionando con el nombre de tu negocio.",
      boton: {
        texto: "Pide tu demo gratis",
        mensaje: "prueba"
      }
    },
    footer: {
      activo: true,
      texto: "Páginas web que agendan y toman pedidos, para negocios de León."
    }
  },
  bot: {
    activo: true,
    iaReal: {
      url: "",
      negocioId: "voltbeam"
    },
    nombre: "Chat VoltBeam",
    estado: "en línea",
    avatar: "./assets/logo-mark.png",
    textoBoton: "Prueba el chat",
    aviso: "Simulación: así contestaría el chat de tu página.",
    abrirSolo: false,
    pasoInicial: "inicio",
    pasos: {
      inicio: {
        mensajes: [ "¡Hola! 👋 Soy el chat de VoltBeam.", "Así contestaría el chat de tu página. Para empezar, ¿qué tipo de negocio tienes?" ],
        opciones: [ {
          texto: "Clínica o consultorio",
          ir: "dolor",
          guardar: "giro"
        }, {
          texto: "Taller",
          ir: "dolor",
          guardar: "giro"
        }, {
          texto: "Restaurante o comida",
          ir: "dolor",
          guardar: "giro"
        }, {
          texto: "Zapatería o calzado",
          ir: "dolor",
          guardar: "giro"
        }, {
          texto: "Estética o barbería",
          ir: "dolor",
          guardar: "giro"
        }, {
          texto: "Tienda o comercio",
          ir: "dolor",
          guardar: "giro"
        }, {
          texto: "Otro",
          ir: "dolor",
          guardar: "giro"
        } ]
      },
      dolor: {
        mensajes: [ "Va. ¿Qué es lo que más te quita ventas hoy?" ],
        opciones: [ {
          texto: "Contesto tarde",
          ir: "volumen",
          guardar: "problema",
          valor: "contesto tarde"
        }, {
          texto: "Me preguntan lo mismo todo el día",
          ir: "volumen",
          guardar: "problema",
          valor: "me preguntan lo mismo todo el día"
        }, {
          texto: "Se me pierden citas o pedidos",
          ir: "volumen",
          guardar: "problema",
          valor: "se me pierden citas o pedidos entre tantos mensajes"
        }, {
          texto: "No tengo página web",
          ir: "volumen",
          guardar: "problema",
          valor: "no tengo página web"
        } ]
      },
      volumen: {
        mensajes: [ "¿Cuántos mensajes nuevos te llegan al día, más o menos?" ],
        opciones: [ {
          texto: "Menos de 10",
          ir: "propuesta",
          guardar: "volumen",
          valor: "menos de 10"
        }, {
          texto: "10 a 30",
          ir: "propuesta",
          guardar: "volumen"
        }, {
          texto: "30 a 100",
          ir: "propuesta",
          guardar: "volumen"
        }, {
          texto: "Más de 100",
          ir: "propuesta",
          guardar: "volumen",
          valor: "más de 100"
        } ]
      },
      propuesta: {
        mensajes: [ "Entendido: {giro}, con {volumen} mensajes al día, y el reto es que {problema}.", "Eso lo resuelve una página donde tus clientes vean tus precios, agenden o pidan solos, y te llegue todo completo por WhatsApp.", "¿Qué te gustaría hacer?" ],
        opciones: [ {
          texto: "Quiero mi demo gratis",
          ir: "nombre",
          guardar: "interes",
          valor: "Quiero mi demo gratis"
        }, {
          texto: "Quiero una cotización",
          ir: "nombre",
          guardar: "interes",
          valor: "Quiero una cotización"
        }, {
          texto: "Solo estoy viendo",
          ir: "viendo"
        } ]
      },
      viendo: {
        mensajes: [ "Va, sin presión 🙂", "Si quieres ver casos completos, abre alguna demo: cada una trae su propio chat." ],
        opciones: [ {
          texto: "Demo dental",
          url: "./demos/consultorio-dental/"
        }, {
          texto: "Demo restaurante",
          url: "./demos/restaurante/"
        }, {
          texto: "Demo taller",
          url: "./demos/taller-mecanico/"
        }, {
          texto: "Demo zapatería",
          url: "./demos/calzado/"
        }, {
          texto: "Demo estética",
          url: "./demos/estetica/"
        }, {
          texto: "Demo veterinaria",
          url: "./demos/veterinaria/"
        }, {
          texto: "Mejor sí quiero mi demo",
          ir: "nombre",
          guardar: "interes",
          valor: "Quiero mi demo gratis"
        } ]
      },
      nombre: {
        mensajes: [ "¡Perfecto! ¿Cómo te llamas?" ],
        entrada: {
          guardar: "nombre",
          placeholder: "Tu nombre",
          ir: "negocio"
        }
      },
      negocio: {
        mensajes: [ "Mucho gusto, {nombre}. ¿Cómo se llama tu negocio?" ],
        entrada: {
          guardar: "negocio",
          placeholder: "Ej. Estética Laura",
          ir: "cierre"
        }
      },
      cierre: {
        mensajes: [ "Gracias. Ya tengo todo lo de {negocio} 🙌", "Toca el botón y te abro WhatsApp con tu resumen. Ahí te atiende una persona de VoltBeam." ],
        final: {
          boton: "Enviar resumen por WhatsApp",
          mensaje: "Hola VoltBeam, soy {nombre} de {negocio} (giro: {giro}). Recibo {volumen} mensajes al día y mi reto es que {problema}. {interes}."
        }
      }
    }
  }
};

window.SITE_CONFIG.avisoPrivacidad = "";
