window.SITE_CONFIG = {
  modoDemo: true,
  movimiento: "completo",
  negocio: {
    nombre: "Estudio Olmo",
    giro: "Estética y barbería",
    ciudad: "León, Gto.",
    direccion: "Col. Jardines del Moral, León, Gto.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jardines+del+Moral+Le%C3%B3n+Guanajuato",
    telefono: "",
    horarioSemanal: [ {
      dia: 2,
      abre: "10:00",
      cierra: "20:00"
    }, {
      dia: 3,
      abre: "10:00",
      cierra: "20:00"
    }, {
      dia: 4,
      abre: "10:00",
      cierra: "20:00"
    }, {
      dia: 5,
      abre: "10:00",
      cierra: "21:00"
    }, {
      dia: 6,
      abre: "09:00",
      cierra: "19:00"
    }, {
      dia: 0,
      abre: "10:00",
      cierra: "15:00"
    } ]
  },
  colores: {
    fondo: "#FAF6F2",
    superficie: "#FFFFFF",
    linea: "#E6DAD1",
    acento: "#5E2A3F",
    acentoSuave: "#F2E3DA",
    texto: "#241A1E",
    textoSuave: "#6B5A60"
  },
  contacto: {
    whatsapp: "524761900495",
    mensajes: {
      general: "Hola, quiero información de {negocio}.",
      cita: "Hola{soy}, quiero agendar {servicio} con {estilista} {dia}, en la {turno}.",
      paquete: "Hola, me interesa el paquete {paquete} ({precio}).",
      reagendar: "Hola, necesito reagendar o cancelar mi cita."
    }
  },
  analitica: {
    metaPixelId: "",
    googleAnalyticsId: ""
  },
  orden: [ "hero", "servicios", "equipo", "paquetes", "lealtad", "politicas", "ubicacion", "ctaFinal" ],
  secciones: {
    avisoDemo: {
      numero: "524761900495",
      texto: "Esta es una demo creada por VoltBeam.",
      enlaceTexto: "Quiero una así",
      mensaje: "Hola VoltBeam, vi la demo de la estética y barbería y quiero algo así para mi negocio."
    },
    menu: {
      activo: true,
      links: [ {
        texto: "Servicios",
        ancla: "#servicios"
      }, {
        texto: "Equipo",
        ancla: "#equipo"
      }, {
        texto: "Paquetes",
        ancla: "#paquetes"
      }, {
        texto: "Ubicación",
        ancla: "#ubicacion"
      } ],
      boton: "Agendar"
    },
    hero: {
      activo: true,
      titulo: "Tu lugar, tu estilista, tu hora.",
      subtitulo: "Corte, color, barba y uñas. Elige con quién y cuándo, y te confirmamos por WhatsApp.",
      agenda: {
        titulo: "Agenda tu cita",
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
          hasta: "21:00"
        } ],
        sinPreferencia: "Sin preferencia",
        boton: "Pedir cita por WhatsApp",
        nota: "Te confirmamos la hora exacta por WhatsApp."
      }
    },
    servicios: {
      activo: true,
      titulo: "Servicios",
      subtitulo: "Precios desde. El costo final depende del largo y el estado del cabello.",
      categorias: [ {
        nombre: "Cabello",
        lista: [ {
          nombre: "Corte de dama",
          duracion: 60,
          precio: 280,
          descripcion: "Incluye lavado y secado."
        }, {
          nombre: "Peinado o planchado",
          duracion: 45,
          precio: 250
        }, {
          nombre: "Color completo",
          duracion: 120,
          precio: 950,
          descripcion: "Con diagnóstico previo del cabello."
        }, {
          nombre: "Mechas o balayage",
          duracion: 180,
          precio: 1800
        } ]
      }, {
        nombre: "Barbería",
        lista: [ {
          nombre: "Corte de caballero",
          duracion: 40,
          precio: 180
        }, {
          nombre: "Barba con toalla caliente",
          duracion: 30,
          precio: 150
        }, {
          nombre: "Corte infantil",
          duracion: 30,
          precio: 140,
          descripcion: "Hasta 12 años."
        } ]
      }, {
        nombre: "Uñas y cejas",
        lista: [ {
          nombre: "Manicure en gel",
          duracion: 60,
          precio: 320
        }, {
          nombre: "Pedicure spa",
          duracion: 60,
          precio: 380
        }, {
          nombre: "Diseño de cejas",
          duracion: 30,
          precio: 160
        } ]
      } ]
    },
    equipo: {
      activo: true,
      titulo: "Elige con quién",
      subtitulo: "Cada quien tiene su especialidad. Si te da igual, te asignamos a quien tenga lugar.",
      lista: [ {
        nombre: "Fer",
        rol: "Estilista · color",
        categorias: [ "Cabello" ],
        dias: [ 2, 3, 4, 5, 6 ],
        texto: "Balayage, rubios y cortes con movimiento."
      }, {
        nombre: "Majo",
        rol: "Estilista · corte",
        categorias: [ "Cabello", "Uñas y cejas" ],
        dias: [ 3, 4, 5, 6, 0 ],
        texto: "Cortes en capas, peinados para evento y cejas."
      }, {
        nombre: "Toño",
        rol: "Barbero",
        categorias: [ "Barbería" ],
        dias: [ 2, 3, 4, 5, 6 ],
        texto: "Fades, clásicos y barba con navaja."
      }, {
        nombre: "Isra",
        rol: "Barbero",
        categorias: [ "Barbería" ],
        dias: [ 4, 5, 6, 0 ],
        texto: "Diseños y corte infantil con paciencia."
      }, {
        nombre: "Caro",
        rol: "Uñas",
        categorias: [ "Uñas y cejas" ],
        dias: [ 2, 3, 5, 6 ],
        texto: "Gel, diseño sencillo y pedicure spa."
      } ]
    },
    paquetes: {
      activo: true,
      titulo: "Paquetes",
      lista: [ {
        nombre: "Novia",
        precio: "Desde $3,900",
        duracion: 240,
        incluye: [ "Prueba de peinado y maquillaje", "Peinado y maquillaje el día del evento", "Manicure en gel" ],
        nota: "Con anticipo para apartar la fecha."
      }, {
        nombre: "Caballero completo",
        precio: "$300",
        duracion: 70,
        incluye: [ "Corte de caballero", "Barba con toalla caliente", "Lavado y peinado" ],
        destacado: true
      }, {
        nombre: "Mamá e hija",
        precio: "$520",
        duracion: 90,
        incluye: [ "Corte de dama", "Corte infantil", "Peinado sencillo para las dos" ]
      } ],
      boton: "Agendar este paquete"
    },
    lealtad: {
      activo: true,
      titulo: "Tu sexta visita tiene premio",
      texto: "Cada visita suma un sello. En la sexta, tu servicio va con descuento.",
      visitas: 6,
      premio: "50 % de descuento en tu sexto corte",
      nota: "Ejemplo ilustrativo: el negocio define las condiciones."
    },
    politicas: {
      activo: true,
      titulo: "Para que tu cita salga perfecta",
      lista: [ {
        icono: "calendar-days",
        titulo: "Cancelar o cambiar",
        texto: "Avísanos con al menos 3 horas de anticipación por WhatsApp y te movemos la cita sin problema."
      }, {
        icono: "clock",
        titulo: "Retrasos",
        texto: "Tenemos 10 minutos de tolerancia. Después, puede que se acorte el servicio o haya que reagendar."
      }, {
        icono: "wallet",
        titulo: "Anticipos",
        texto: "Servicios de más de 2 horas (color, mechas, novia) se apartan con anticipo."
      } ],
      boton: "Reagendar o cancelar"
    },
    ubicacion: {
      activo: true,
      titulo: "Visítanos",
      botonMaps: "Cómo llegar"
    },
    ctaFinal: {
      activo: true,
      titulo: "¿Lista o listo para el cambio?",
      boton: "Agendar por WhatsApp"
    }
  },
  bot: {
    activo: true,
    tema: "claro",
    nombre: "Estudio Olmo",
    estado: "en línea",
    avatar: "",
    avatarIcono: "scissors",
    textoBoton: "Agenda por chat",
    aviso: "Demo: así respondería el asistente de tu estética.",
    pasoInicial: "inicio",
    pasos: {
      inicio: {
        mensajes: [ "¡Hola! ✨ Bienvenida o bienvenido a {negocio}.", "¿Qué se te ofrece?" ],
        opciones: [ {
          texto: "Agendar cita",
          ir: "servicio"
        }, {
          texto: "Precios",
          ir: "precios"
        }, {
          texto: "Paquetes",
          ir: "paquetes"
        }, {
          texto: "Reagendar o cancelar",
          ir: "cambio"
        }, {
          texto: "Horario y ubicación",
          ir: "horario"
        } ]
      },
      servicio: {
        mensajes: [ "¿Qué te vas a hacer?" ],
        fuente: {
          de: "servicios",
          ir: "estilista",
          guardar: "servicio"
        },
        opciones: [ {
          texto: "Corte de dama",
          ir: "estilista",
          guardar: "servicio",
          valor: "corte de dama"
        }, {
          texto: "Corte de caballero",
          ir: "estilista",
          guardar: "servicio",
          valor: "corte de caballero"
        }, {
          texto: "Color",
          ir: "estilista",
          guardar: "servicio",
          valor: "color"
        }, {
          texto: "Uñas",
          ir: "estilista",
          guardar: "servicio",
          valor: "uñas"
        } ]
      },
      estilista: {
        mensajes: [ "¿Con quién te gustaría?" ],
        fuente: {
          de: "estilistas",
          ir: "dia",
          guardar: "estilista"
        },
        opciones: [ {
          texto: "Sin preferencia",
          ir: "dia",
          guardar: "estilista",
          valor: "quien tenga lugar"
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
        }, {
          texto: "Fin de semana",
          ir: "turno",
          guardar: "dia",
          valor: "el fin de semana"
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
        mensajes: [ "¿A nombre de quién la apartamos?" ],
        entrada: {
          guardar: "nombre",
          placeholder: "Tu nombre",
          ir: "cierre"
        }
      },
      cierre: {
        mensajes: [ "Listo, {nombre} ✅ Pre-agendé tu {servicio} con {estilista}, {dia} en la {turno}.", "Toca el botón y te confirmamos la hora exacta." ],
        final: {
          boton: "Confirmar cita por WhatsApp",
          mensaje: "Hola, soy {nombre}. Quiero agendar {servicio} con {estilista}, {dia} en la {turno}."
        }
      },
      precios: {
        mensajes: [ "Estos son precios desde:\n{listaPrecios}", "El precio final depende del largo y el estado del cabello; te lo decimos antes de empezar." ],
        opciones: [ {
          texto: "Agendar cita",
          ir: "servicio"
        }, {
          texto: "Paquetes",
          ir: "paquetes"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      },
      paquetes: {
        mensajes: [ "Tenemos estos paquetes:\n{listaPaquetes}" ],
        opciones: [ {
          texto: "Ver paquetes",
          url: "#paquetes"
        }, {
          texto: "Agendar cita",
          ir: "servicio"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      },
      cambio: {
        mensajes: [ "Claro. ¿Qué necesitas?" ],
        opciones: [ {
          texto: "Cambiar de día u hora",
          ir: "cambioNombre",
          guardar: "cambio",
          valor: "cambiar mi cita de día u hora"
        }, {
          texto: "Cancelar mi cita",
          ir: "cambioNombre",
          guardar: "cambio",
          valor: "cancelar mi cita"
        } ]
      },
      cambioNombre: {
        mensajes: [ "{politicaCambio}", "¿A nombre de quién está la cita?" ],
        entrada: {
          guardar: "nombre",
          placeholder: "Tu nombre",
          ir: "cambioCierre"
        }
      },
      cambioCierre: {
        mensajes: [ "Gracias, {nombre}. Mándanos el mensaje y lo vemos al momento." ],
        final: {
          boton: "Enviar por WhatsApp",
          mensaje: "Hola, soy {nombre}. Quiero {cambio}."
        }
      },
      horario: {
        mensajes: [ "📍 {direccion}", "🕐 {horarioHoyFrase}" ],
        opciones: [ {
          texto: "Abrir en Google Maps",
          url: "{mapsUrl}"
        }, {
          texto: "Agendar cita",
          ir: "servicio"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      }
    }
  }
};
