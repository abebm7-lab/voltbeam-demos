window.SITE_CONFIG = {
  modoDemo: true,
  movimiento: "completo",
  negocio: {
    nombre: "Clínica Veterinaria Nogal",
    nombreCorto: "Vet Nogal",
    giro: "Clínica veterinaria",
    ciudad: "León, Gto.",
    direccion: "Col. Jardines del Moral, León, Gto.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jardines+del+Moral+Le%C3%B3n+Guanajuato",
    telefono: "",
    horarioSemanal: [ {
      dia: 1,
      abre: "09:00",
      cierra: "20:00"
    }, {
      dia: 2,
      abre: "09:00",
      cierra: "20:00"
    }, {
      dia: 3,
      abre: "09:00",
      cierra: "20:00"
    }, {
      dia: 4,
      abre: "09:00",
      cierra: "20:00"
    }, {
      dia: 5,
      abre: "09:00",
      cierra: "20:00"
    }, {
      dia: 6,
      abre: "09:00",
      cierra: "17:00"
    }, {
      dia: 0,
      abre: "10:00",
      cierra: "14:00"
    } ]
  },
  colores: {
    fondo: "#FFFBF3",
    superficie: "#FFFFFF",
    linea: "#EADFC9",
    acento: "#2747A6",
    acentoSuave: "#FFE08A",
    texto: "#1B2238",
    textoSuave: "#5A6178"
  },
  contacto: {
    whatsapp: "524761900495",
    mensajes: {
      general: "Hola, quiero información de {negocio}.",
      cita: "Hola{soy}, quiero agendar {servicio} para {mascota} {dia}, en la {turno}.",
      urgencia: "Hola, es una urgencia: voy en camino con mi mascota.",
      vacuna: "Hola, quiero agendar la {vacuna} de mi {especie}{nombre} (le toca cerca del {fecha})."
    }
  },
  analitica: {
    metaPixelId: "",
    googleAnalyticsId: "G-0XR83L841P"
  },
  orden: [ "hero", "urgencias", "servicios", "vacunacion", "esteticaCanina", "ubicacion", "ctaFinal" ],
  secciones: {
    avisoDemo: {
      numero: "524761900495",
      texto: "Esta es una demo creada por VoltBeam.",
      enlaceTexto: "Quiero una así",
      mensaje: "Hola VoltBeam, vi la demo de la veterinaria y quiero algo así para mi negocio."
    },
    menu: {
      activo: true,
      links: [ {
        texto: "Servicios",
        ancla: "#servicios"
      }, {
        texto: "Vacunas",
        ancla: "#vacunacion"
      }, {
        texto: "Estética",
        ancla: "#estetica-canina"
      }, {
        texto: "Ubicación",
        ancla: "#ubicacion"
      } ],
      boton: "Agendar"
    },
    hero: {
      activo: true,
      titulo: "Consulta, vacunas y baño para tu mascota, sin filas.",
      subtitulo: "Elige qué necesita y cuándo, y te confirmamos por WhatsApp. Perros, gatos y más.",
      agenda: {
        titulo: "Agenda su cita",
        mascotas: [ {
          nombre: "Perro",
          icono: "dog"
        }, {
          nombre: "Gato",
          icono: "cat"
        }, {
          nombre: "Otro",
          icono: "paw-print",
          nota: "Conejos, hurones o aves: escríbenos antes para confirmar."
        } ],
        diasAMostrar: 6,
        turnosHorario: [ {
          nombre: "Mañana",
          desde: "09:00",
          hasta: "13:00"
        }, {
          nombre: "Tarde",
          desde: "13:00",
          hasta: "17:00"
        }, {
          nombre: "Noche",
          desde: "17:00",
          hasta: "20:00"
        } ],
        boton: "Pedir cita por WhatsApp",
        nota: "Te confirmamos la hora exacta por WhatsApp."
      }
    },
    urgencias: {
      activo: true,
      titulo: "¿Es una emergencia?",
      texto: "No esperes a una cita ni a que te contestemos por chat: llama o acude directo a la clínica. Si estamos cerrados, ve al hospital veterinario de urgencias más cercano.",
      senalesTitulo: "Acude de inmediato si tu mascota:",
      senales: [ "Le cuesta respirar o tiene las encías pálidas o moradas", "Convulsiona, se desmaya o no puede pararse", "Comió veneno, medicina o algo tóxico", "Fue atropellada o tiene un sangrado que no para", "Tiene el abdomen inflamado y duro, o vomita sin parar" ],
      nota: "Esta lista no sustituye la valoración de un veterinario.",
      botonLlamar: "Llamar a la clínica",
      botonCamino: "Avisar que voy en camino",
      botonMaps: "Cómo llegar"
    },
    servicios: {
      activo: true,
      titulo: "Servicios",
      subtitulo: "Precios desde. El costo final se confirma en consulta.",
      categorias: [ {
        nombre: "Consulta y prevención",
        lista: [ {
          nombre: "Consulta general",
          icono: "stethoscope",
          duracion: 30,
          precio: 350,
          especies: [ "Perro", "Gato", "Otro" ],
          descripcion: "Revisión completa y plan de cuidados."
        }, {
          nombre: "Vacunación",
          icono: "syringe",
          duracion: 20,
          precio: 280,
          especies: [ "Perro", "Gato" ],
          descripcion: "Incluye revisión antes de vacunar."
        }, {
          nombre: "Desparasitación",
          icono: "pill",
          duracion: 20,
          precio: 180,
          especies: [ "Perro", "Gato" ]
        }, {
          nombre: "Valoración para esterilización",
          icono: "clipboard-list",
          duracion: 30,
          precio: 250,
          especies: [ "Perro", "Gato" ],
          descripcion: "Te explicamos el procedimiento y el presupuesto por escrito."
        } ]
      }, {
        nombre: "Estética canina",
        lista: [ {
          nombre: "Baño",
          icono: "bath",
          duracion: 60,
          precio: 220,
          especies: [ "Perro" ]
        }, {
          nombre: "Baño y corte",
          icono: "scissors",
          duracion: 90,
          precio: 350,
          especies: [ "Perro" ]
        }, {
          nombre: "Corte de uñas",
          icono: "paw-print",
          duracion: 15,
          precio: 80,
          especies: [ "Perro", "Gato" ]
        } ]
      } ]
    },
    vacunacion: {
      activo: true,
      titulo: "¿Cuándo le toca su vacuna?",
      subtitulo: "Pon su fecha de nacimiento y te decimos las fechas aproximadas. Guarda la próxima en tu calendario.",
      aviso: "Calendario ilustrativo de ejemplo. El esquema de tu mascota lo define su veterinario según su edad, su salud y las vacunas que ya tiene.",
      esquemas: {
        Perro: [ {
          semanas: 6,
          nombre: "Primera vacuna de cachorro"
        }, {
          semanas: 9,
          nombre: "Segunda vacuna de cachorro"
        }, {
          semanas: 12,
          nombre: "Tercera vacuna de cachorro"
        }, {
          semanas: 16,
          nombre: "Vacuna antirrábica"
        }, {
          semanas: 52,
          nombre: "Refuerzo anual",
          anual: true
        } ],
        Gato: [ {
          semanas: 8,
          nombre: "Primera vacuna de gatito"
        }, {
          semanas: 12,
          nombre: "Segunda vacuna de gatito"
        }, {
          semanas: 16,
          nombre: "Vacuna antirrábica"
        }, {
          semanas: 52,
          nombre: "Refuerzo anual",
          anual: true
        } ]
      },
      botonCalendario: "Guardar la próxima en mi calendario",
      botonAgendar: "Agendar esta vacuna"
    },
    esteticaCanina: {
      activo: true,
      titulo: "Estética canina",
      subtitulo: "Sale limpio, peinado y con uñas cortas. El precio depende de su tamaño.",
      tamanos: [ "Chico", "Mediano", "Grande" ],
      tamanosDetalle: [ "hasta 10 kg", "10 a 25 kg", "más de 25 kg" ],
      servicios: [ {
        nombre: "Baño",
        precios: [ 220, 300, 420 ],
        incluye: "Shampoo según su pelo, secado, perfume y moño."
      }, {
        nombre: "Baño y corte",
        precios: [ 350, 450, 600 ],
        incluye: "Baño completo y corte a tijera o máquina."
      }, {
        nombre: "Corte de uñas",
        precios: [ 80, 80, 100 ],
        incluye: "Corte y limado."
      } ],
      nota: "Precios de ejemplo. Pelo largo con nudos puede tener costo extra; te avisamos antes.",
      boton: "Agendar estética"
    },
    ubicacion: {
      activo: true,
      titulo: "Visítanos",
      botonMaps: "Cómo llegar"
    },
    ctaFinal: {
      activo: true,
      titulo: "Tu mascota en buenas manos, a un mensaje.",
      boton: "Agendar por WhatsApp"
    }
  },
  bot: {
    activo: true,
    iaReal: {
      url: "",
      negocioId: "demo-veterinaria"
    },
    tema: "claro",
    nombre: "Vet Nogal",
    estado: "en línea",
    avatar: "",
    avatarIcono: "paw-print",
    textoBoton: "Agenda por chat",
    aviso: "Demo: así respondería el chat de la página de tu veterinaria.",
    pasoInicial: "inicio",
    pasos: {
      inicio: {
        mensajes: [ "¡Hola! 🐾 Bienvenido a {negocio}.", "¿En qué te ayudamos?" ],
        opciones: [ {
          texto: "Es una urgencia",
          ir: "urgencia"
        }, {
          texto: "Agendar cita",
          ir: "mascota"
        }, {
          texto: "Vacunas",
          ir: "vacunas"
        }, {
          texto: "Estética canina",
          ir: "estetica"
        }, {
          texto: "Horario y ubicación",
          ir: "horario"
        } ]
      },
      urgencia: {
        mensajes: [ "Si es una emergencia, no esperes respuesta por chat: llama o ven directo a la clínica 🚨", "📍 {direccion}. {horarioHoyFrase} Si estamos cerrados, ve al hospital veterinario de urgencias más cercano." ],
        opciones: [ {
          texto: "Cómo llegar",
          url: "{mapsUrl}"
        }, {
          texto: "Avisar que voy en camino",
          ir: "urgenciaQue"
        } ]
      },
      urgenciaQue: {
        mensajes: [ "En dos palabras, ¿qué le pasa? Así te esperamos preparados." ],
        entrada: {
          guardar: "que",
          placeholder: "Ej. comió chocolate",
          ir: "urgenciaCierre"
        }
      },
      urgenciaCierre: {
        mensajes: [ "Gracias. Manda el aviso y vente con cuidado." ],
        final: {
          boton: "Avisar que voy en camino",
          mensaje: "Hola, es una urgencia: voy en camino con mi mascota. Lo que pasa: {que}."
        }
      },
      mascota: {
        mensajes: [ "¡Claro! ¿Para quién es la cita?" ],
        opciones: [ {
          texto: "Perro",
          ir: "servicio",
          guardar: "mascota",
          valor: "perro",
          extra: {
            _esp: "Perro"
          }
        }, {
          texto: "Gato",
          ir: "servicio",
          guardar: "mascota",
          valor: "gato",
          extra: {
            _esp: "Gato"
          }
        }, {
          texto: "Otro",
          ir: "servicio",
          guardar: "mascota",
          valor: "mascota",
          extra: {
            _esp: "Otro"
          }
        } ]
      },
      servicio: {
        mensajes: [ "¿Qué necesita?" ],
        fuente: {
          de: "servicios",
          ir: "dia",
          guardar: "servicio"
        },
        opciones: [ {
          texto: "Consulta",
          ir: "dia",
          guardar: "servicio",
          valor: "consulta general"
        }, {
          texto: "Vacuna",
          ir: "dia",
          guardar: "servicio",
          valor: "vacunación"
        } ]
      },
      dia: {
        mensajes: [ "¿Qué día te acomoda?" ],
        fuente: {
          de: "dias",
          ir: "turno",
          guardar: "dia"
        },
        opciones: [ {
          texto: "Esta semana",
          ir: "turno",
          guardar: "dia",
          valor: "esta semana"
        } ]
      },
      turno: {
        mensajes: [ "¿En qué horario?" ],
        fuente: {
          de: "turnos",
          ir: "nombre",
          guardar: "turno"
        },
        opciones: [ {
          texto: "Mañana",
          ir: "nombre",
          guardar: "turno",
          valor: "mañana"
        }, {
          texto: "Tarde",
          ir: "nombre",
          guardar: "turno",
          valor: "tarde"
        } ]
      },
      nombre: {
        mensajes: [ "¿Cómo se llama tu {mascota}?" ],
        entrada: {
          guardar: "nombreMascota",
          placeholder: "Nombre de tu mascota",
          ir: "cierre"
        }
      },
      cierre: {
        mensajes: [ "¡Listo! ✅ Pre-agendé {servicio} para {nombreMascota}, {dia} en la {turno}.", "Toca el botón y te confirmamos la hora exacta." ],
        final: {
          boton: "Confirmar cita por WhatsApp",
          mensaje: "Hola, quiero agendar {servicio} para mi {mascota} {nombreMascota}, {dia} en la {turno}."
        }
      },
      vacunas: {
        mensajes: [ "En la página hay un calendario de ejemplo: pones su fecha de nacimiento, te dice cuándo le toca cada vacuna y guardas la próxima en tu calendario 📅", "El esquema exacto lo define el veterinario en consulta." ],
        opciones: [ {
          texto: "Ver el calendario",
          url: "#vacunacion"
        }, {
          texto: "Agendar vacuna",
          ir: "mascota"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      },
      estetica: {
        mensajes: [ "Precios según tamaño:\n{listaEstetica}", "Pelo largo con nudos puede tener costo extra; te avisamos antes." ],
        opciones: [ {
          texto: "Agendar estética",
          ir: "mascota"
        }, {
          texto: "Ver precios",
          url: "#estetica-canina"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      },
      horario: {
        mensajes: [ "📍 {direccion}", "🕐 {horarioHoyFrase}" ],
        opciones: [ {
          texto: "Abrir en Google Maps",
          url: "{mapsUrl}"
        }, {
          texto: "Agendar cita",
          ir: "mascota"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      }
    }
  }
};

window.SITE_CONFIG.avisoPrivacidad = "";
