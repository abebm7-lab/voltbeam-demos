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
    googleAnalyticsId: ""
  },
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
      etiqueta: "León, Gto. · Webs y asistentes de IA",
      titulo: "Tu negocio contesta WhatsApp aunque tú estés dormido.",
      subtitulo: "Creamos tu página web y un asistente con inteligencia artificial que responde dudas, cotiza y agenda citas por WhatsApp, las 24 horas.",
      subtituloMovil: "Página web + asistente con IA que responde, cotiza y agenda por WhatsApp 24/7.",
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
          texto: "Hola, ¿tienen lugar mañana?",
          hora: "2:14 a.m."
        }, {
          de: "bot",
          texto: "¡Hola! Sí 😊 Mañana tenemos 10:00 a.m. o 4:30 p.m. ¿Cuál te acomoda?",
          hora: "2:14 a.m."
        }, {
          de: "cliente",
          texto: "4:30 porfa",
          hora: "2:15 a.m."
        }, {
          de: "bot",
          texto: "Listo, quedó apartada a las 4:30 p.m. ✅ Te mando recordatorio mañana a mediodía.",
          hora: "2:15 a.m."
        } ],
        pie: "Mientras dormías, una cita quedó agendada."
      },
      chatsDemos: [ {
        pestana: "Dentista",
        nombreNegocio: "Clínica Dental Alba",
        icono: "smile",
        color: "#0F7C7A",
        url: "./demos/consultorio-dental/",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, ¿tienen lugar mañana para limpieza?",
          hora: "11:42 p.m."
        }, {
          de: "bot",
          texto: "¡Hola! Sí 😊 Mañana tengo 10:00 a.m. o 4:30 p.m. La limpieza es desde $600. ¿Cuál te acomoda?",
          hora: "11:42 p.m."
        }, {
          de: "cliente",
          texto: "4:30 porfa",
          hora: "11:43 p.m."
        }, {
          de: "bot",
          texto: "Listo ✅ Quedó apartada a las 4:30 p.m. Un día antes te mando recordatorio con la ubicación.",
          hora: "11:43 p.m."
        } ]
      }, {
        pestana: "Restaurante",
        nombreNegocio: "Comal 47",
        icono: "utensils",
        color: "#D6006F",
        url: "./demos/restaurante/",
        mensajes: [ {
          de: "cliente",
          texto: "¿Siguen abiertos? Quiero 3 de pastor y una horchata",
          hora: "9:18 p.m."
        }, {
          de: "bot",
          texto: "¡Claro! 🌮 3 de pastor + horchata = $101. ¿Para recoger o a domicilio?",
          hora: "9:18 p.m."
        }, {
          de: "cliente",
          texto: "A domicilio, Madero 123",
          hora: "9:19 p.m."
        }, {
          de: "bot",
          texto: "Anotado ✅ Te confirmo el envío y sale en 30 a 40 minutos.",
          hora: "9:19 p.m."
        } ]
      }, {
        pestana: "Taller",
        nombreNegocio: "MotorLab León",
        icono: "wrench",
        color: "#FF5B14",
        url: "./demos/taller-mecanico/",
        mensajes: [ {
          de: "cliente",
          texto: "Mi carro rechina al frenar, ¿cuánto sale?",
          hora: "7:05 a.m."
        }, {
          de: "bot",
          texto: "Suele ser balatas ⚠️ En un sedán, frenos delanteros van de $900 a $1,700 con mano de obra. ¿Lo traes mañana?",
          hora: "7:05 a.m."
        }, {
          de: "cliente",
          texto: "Sí, en la mañana",
          hora: "7:06 a.m."
        }, {
          de: "bot",
          texto: "Listo ✅ Te esperamos a las 9:00 a.m. Antes de cambiar nada te mandamos fotos de la pieza.",
          hora: "7:06 a.m."
        } ]
      }, {
        pestana: "Zapatería",
        nombreNegocio: "Calzado Arroyo",
        icono: "footprints",
        color: "#7A3416",
        url: "./demos/calzado/",
        mensajes: [ {
          de: "cliente",
          texto: "¿Tienen el botín Alameda en miel? Es para mi tienda, quiero 12 pares",
          hora: "10:37 p.m."
        }, {
          de: "bot",
          texto: "¡Sí lo manejamos! Con 12 pares surtidos ya te toca mayoreo: $790 el par, $9,480 en total. ¿Recoges en León o te lo enviamos?",
          hora: "10:37 p.m."
        }, {
          de: "cliente",
          texto: "Envío a Querétaro",
          hora: "10:38 p.m."
        }, {
          de: "bot",
          texto: "Va ✅ Te confirmo existencias por talla y el costo del envío antes de pagar.",
          hora: "10:38 p.m."
        } ]
      }, {
        pestana: "Estética",
        nombreNegocio: "Estudio Olmo",
        icono: "scissors",
        color: "#5E2A3F",
        url: "./demos/estetica/",
        mensajes: [ {
          de: "cliente",
          texto: "¿Tienen lugar con Toño el sábado para corte y barba?",
          hora: "8:12 a.m."
        }, {
          de: "bot",
          texto: "¡Hola! Toño tiene lugar el sábado en la mañana o en la tarde. Corte y barba van en el paquete Caballero completo: $300. ¿Cuál te acomoda?",
          hora: "8:12 a.m."
        }, {
          de: "cliente",
          texto: "En la tarde",
          hora: "8:13 a.m."
        }, {
          de: "bot",
          texto: "Listo ✅ Te aparto el sábado en la tarde con Toño y te confirmo la hora exacta por aquí.",
          hora: "8:13 a.m."
        } ]
      }, {
        pestana: "Veterinaria",
        nombreNegocio: "Vet Nogal",
        icono: "paw-print",
        color: "#2747A6",
        url: "./demos/veterinaria/",
        mensajes: [ {
          de: "cliente",
          texto: "Hola, ¿cuánto cuesta bañar a mi perrita? Es mediana",
          hora: "9:47 p.m."
        }, {
          de: "bot",
          texto: "¡Hola! 🐾 El baño para tamaño mediano es de $300 e incluye secado, perfume y moño. ¿Qué día la traes?",
          hora: "9:47 p.m."
        }, {
          de: "cliente",
          texto: "El sábado en la mañana",
          hora: "9:48 p.m."
        }, {
          de: "bot",
          texto: "Listo ✅ La aparto el sábado en la mañana y te confirmo la hora exacta por aquí.",
          hora: "9:48 p.m."
        } ]
      } ],
      pieDemos: "Conversaciones de ejemplo de nuestras demos.",
      abrirDemoTexto: "Abrir esta demo"
    },
    contraste: {
      activo: true,
      etiqueta: "Ejemplo ilustrativo",
      titulo: "Son las 2:14 a.m. y alguien quiere agendar.",
      subtitulo: "Mismo cliente, misma pregunta. Solo cambia una cosa.",
      sin: {
        boton: "Sin asistente",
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
        boton: "Con asistente",
        eventos: [ {
          hora: "2:14 a.m.",
          de: "cliente",
          texto: "Hola, ¿tienen lugar mañana temprano?"
        }, {
          hora: "2:14 a.m.",
          de: "negocio",
          texto: "¡Hola! Sí: 9:00 o 10:30 a.m. ¿Cuál te aparto?",
          nota: "Responde el asistente, en segundos"
        }, {
          hora: "2:15 a.m.",
          de: "cliente",
          texto: "9:00 porfa"
        }, {
          hora: "2:15 a.m.",
          de: "negocio",
          texto: "Listo ✅ Quedó a las 9:00. Te mando la ubicación."
        } ],
        resultado: {
          icono: "calendar-check",
          texto: "Cita agendada mientras dormías"
        }
      },
      nota: "Ejemplo ilustrativo. El asistente responde solo con la información de tu negocio."
    },
    comoFunciona: {
      activo: true,
      titulo: "Así trabaja tu asistente",
      subtitulo: "Del mensaje a la cita, sin que tengas que estar pegado al celular.",
      pasos: [ {
        titulo: "Tu cliente escribe",
        texto: "A cualquier hora, desde tu página o directo a tu WhatsApp.",
        pantalla: {
          tipo: "cliente",
          texto: "Hola, ¿tienen lugar mañana? ¿Cuánto cuesta?",
          hora: "2:14 a.m."
        }
      }, {
        titulo: "El asistente responde",
        texto: "Con tus precios, horarios y reglas. Si no sabe algo o es delicado, te pasa la conversación.",
        pantalla: {
          tipo: "bot",
          texto: "¡Hola! Sí, mañana a las 9:00 o 10:30. La consulta es desde $350. ¿Te la aparto?",
          hora: "2:14 a.m."
        }
      }, {
        titulo: "Te llega la cita",
        texto: "Te avisa por WhatsApp con los datos del cliente para que solo confirmes.",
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
        puntos: [ "Respuesta en segundos, también fines de semana", "Dudas frecuentes resueltas sin que muevas un dedo", "Citas y cotizaciones listas cuando abres el teléfono", "Seguimiento automático a cada interesado" ]
      }
    },
    servicios: {
      activo: true,
      titulo: "Lo que hacemos",
      subtitulo: "Dos piezas que funcionan solas o juntas.",
      lista: [ {
        icono: "globe",
        titulo: "Página web que vende",
        descripcion: "Una página rápida, pensada para celular, con tus servicios claros y botones que llevan directo a tu WhatsApp.",
        puntos: [ "Lista en días, no meses", "Pensada para verse en el celular", "Lista para Google y Facebook" ],
        boton: "Cotizar página web"
      }, {
        icono: "bot",
        titulo: "Asistente de IA en WhatsApp",
        descripcion: "Un asistente entrenado con la información de tu negocio que responde, filtra curiosos de clientes reales y agenda.",
        puntos: [ "Atiende 24/7", "Agenda citas y toma pedidos", "Te pasa la conversación cuando hace falta" ],
        boton: "Cotizar asistente",
        destacado: true
      }, {
        icono: "repeat",
        titulo: "Seguimiento y recordatorios",
        descripcion: "Mensajes automáticos para confirmar citas, recordar pagos y volver a contactar a quien no cerró.",
        puntos: [ "Menos citas perdidas", "Recupera ventas olvidadas", "Sin hojas de Excel" ],
        boton: "Cotizar seguimiento"
      } ]
    },
    demos: {
      activo: true,
      titulo: "Pruébalo antes de decidir",
      subtitulo: "Seis giros, seis estilos distintos. Ábrelas en tu celular: cada una trae sus propias herramientas y su asistente.",
      botonBot: "Probar el asistente de VoltBeam",
      selector: true,
      lista: [ {
        activo: true,
        nombre: "Consultorio dental",
        captura: "./assets/demo-dental.webp",
        capturaLarga: "./assets/demo-dental-larga.webp",
        color: "#0F7C7A",
        descripcion: "Sitio + asistente que agenda valoraciones, atiende urgencias y responde precios.",
        url: "./demos/consultorio-dental/",
        nicho: "Dental",
        tambienPara: "consultorios médicos, fisioterapia, nutrición y psicología.",
        destacados: [ "Agenda por WhatsApp con día y horario", "«¿Qué necesitas?» que orienta y separa las urgencias", "Asistente que responde precios, horarios y ubicación" ],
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
        descripcion: "Publicamos, revisamos las conversaciones reales y afinamos las respuestas contigo."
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
        nombre: "Atención 24/7",
        precio: "",
        para: "Para no perder ni un mensaje.",
        incluye: [ "Asistente de IA en WhatsApp", "Respuestas con la info de tu negocio", "Agenda o toma de pedidos", "Aviso cuando un cliente necesita a una persona" ],
        boton: "Cotizar Atención 24/7",
        destacado: true,
        etiquetaDestacado: "El más pedido"
      }, {
        nombre: "Crecimiento",
        precio: "",
        para: "Página + asistente + seguimiento.",
        incluye: [ "Todo lo de Presencia y Atención 24/7", "Recordatorios y seguimiento automático", "Reporte mensual de conversaciones", "Ajustes continuos" ],
        boton: "Cotizar Crecimiento"
      } ],
      botonPrueba: "O pide tu demo gratis",
      comparativa: {
        titulo: "¿Qué incluye cada opción?",
        filas: [ {
          texto: "Página web pensada para celular",
          en: [ true, false, true ]
        }, {
          texto: "Botón a WhatsApp con mensaje listo",
          en: [ true, false, true ]
        }, {
          texto: "Ubicación, horarios y vista previa para Facebook",
          en: [ true, false, true ]
        }, {
          texto: "Asistente de IA que contesta las 24 horas",
          en: [ false, true, true ]
        }, {
          texto: "Agenda citas o toma pedidos",
          en: [ false, true, true ]
        }, {
          texto: "Te avisa cuando un cliente necesita a una persona",
          en: [ false, true, true ]
        }, {
          texto: "Recordatorios y seguimiento automático",
          en: [ false, false, true ]
        }, {
          texto: "Reporte mensual de conversaciones",
          en: [ false, false, true ]
        } ]
      }
    },
    testimonios: {
      activo: false,
      titulo: "Lo que dicen nuestros clientes",
      lista: [ {
        nombre: "Nombre del cliente",
        negocio: "Negocio, colonia",
        texto: "Testimonio real del cliente.",
        fuente: "",
        enlace: ""
      } ]
    },
    sobre: {
      activo: true,
      titulo: "Hechos en León, para negocios de León",
      texto: "VoltBeam nace en León. Aquí se vende por WhatsApp, por recomendación y con atención rápida. Por eso no hay plantillas genéricas: cada página y cada asistente se arma con la forma de hablar y de trabajar de tu negocio.",
      puntos: [ {
        icono: "map-pin",
        texto: "Atención en León"
      }, {
        icono: "message-circle",
        texto: "Trato directo por WhatsApp"
      }, {
        icono: "shield-check",
        texto: "Tú apruebas cada respuesta del asistente"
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
        respuesta: "Depende de lo que necesites: una página sola, el asistente o las dos cosas. Después de ver tu demo te mandamos una cotización por WhatsApp, sin compromiso."
      }, {
        pregunta: "¿Necesito saber de tecnología?",
        respuesta: "No. En VoltBeam configuramos todo y te enseñamos lo básico en una llamada corta."
      }, {
        pregunta: "¿El asistente puede equivocarse?",
        respuesta: "Puede pasar, por eso lo entrenamos solo con tu información, revisamos conversaciones y hacemos que te pase el chat cuando no sabe algo."
      }, {
        pregunta: "¿Uso mi mismo número de WhatsApp?",
        respuesta: "Depende de tu caso. Lo revisamos contigo antes de empezar para no afectar tu operación."
      }, {
        pregunta: "¿Cuánto tarda?",
        respuesta: "Una página sencilla puede quedar en pocos días. El asistente depende de cuánta información tenga tu negocio."
      } ]
    },
    contacto: {
      activo: true,
      titulo: "Cuéntanos de tu negocio",
      subtitulo: "Llena esto en 30 segundos y te abrimos WhatsApp con tu mensaje listo.",
      giros: [ "Clínica o consultorio", "Taller", "Restaurante o comida", "Zapatería o calzado", "Estética o barbería", "Tienda o comercio", "Servicios profesionales", "Otro" ],
      necesidades: [ "Página web", "Asistente de WhatsApp", "Las dos", "Todavía no sé" ],
      boton: "Abrir WhatsApp con mi mensaje",
      mensaje: "Hola VoltBeam, soy {nombre} de {negocio} ({giro}). Me interesa: {necesidad}. {comentario}"
    },
    ctaFinal: {
      activo: true,
      titulo: "Tu próximo cliente ya te está escribiendo.",
      subtitulo: "Pide tu demo y ve el asistente funcionando con el nombre de tu negocio.",
      boton: {
        texto: "Pide tu demo gratis",
        mensaje: "prueba"
      }
    },
    footer: {
      activo: true,
      texto: "Páginas web y asistentes de IA para negocios locales."
    }
  },
  bot: {
    activo: true,
    iaReal: {
      url: "",
      negocioId: "voltbeam"
    },
    nombre: "Asistente VoltBeam",
    estado: "en línea",
    avatar: "./assets/logo-mark.png",
    textoBoton: "Prueba el asistente",
    aviso: "Simulación: así respondería un asistente de VoltBeam.",
    abrirSolo: false,
    pasoInicial: "inicio",
    pasos: {
      inicio: {
        mensajes: [ "¡Hola! 👋 Soy el asistente de VoltBeam.", "Así contestaría un asistente en tu negocio. Para empezar, ¿qué tipo de negocio tienes?" ],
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
          texto: "Se me olvida dar seguimiento",
          ir: "volumen",
          guardar: "problema",
          valor: "se me olvida dar seguimiento"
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
        mensajes: [ "Entendido: {giro}, con {volumen} mensajes al día, y el reto es que {problema}.", "Eso lo resuelve un asistente que conteste al instante, aparte lo que necesitas saber y te deje la cita o el pedido listo.", "¿Qué te gustaría hacer?" ],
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
        mensajes: [ "Va, sin presión 🙂", "Si quieres ver casos completos, abre alguna demo: cada una trae su propio asistente." ],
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
