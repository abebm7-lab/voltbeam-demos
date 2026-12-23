window.SITE_CONFIG = {
  modoDemo: true,
  movimiento: "completo",
  negocio: {
    nombre: "Clínica Dental Alba",
    nombreCorto: "Dental Alba",
    giro: "Odontología general y estética",
    ciudad: "León, Gto.",
    direccion: "Col. Jardines del Moral, León, Gto.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jardines+del+Moral+Le%C3%B3n+Guanajuato",
    horario: [ {
      dias: "Lunes a viernes",
      horas: "9:00 a.m. a 8:00 p.m."
    }, {
      dias: "Sábado",
      horas: "9:00 a.m. a 2:00 p.m."
    } ],
    horarioCorto: "lunes a viernes de 9 a 8, sábados de 9 a 2",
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
      cierra: "14:00"
    } ],
    logo: "",
    logoIcono: "smile"
  },
  colores: {
    fondo: "#F5F8F8",
    superficie: "#FFFFFF",
    linea: "#DCE6E6",
    acento: "#0F7C7A",
    acentoSuave: "#E2F1EF",
    texto: "#0E2A2E",
    textoSuave: "#55707A"
  },
  contacto: {
    whatsapp: "524761900495",
    whatsappVisible: "476 190 0495",
    telefono: "",
    mensajes: {
      general: "Hola, quiero información sobre sus tratamientos.",
      cita: "Hola, quiero agendar una cita de {tratamiento} para {dia}, en la {turno}.",
      tratamiento: "Hola, quiero información sobre {tratamiento}.",
      urgencia: "Hola, tengo una urgencia dental y necesito cita hoy."
    }
  },
  analitica: {
    metaPixelId: "",
    googleAnalyticsId: "G-0XR83L841P"
  },
  orden: [ "hero", "necesidad", "confianza", "tratamientos", "financiamiento", "porque", "antesDespues", "doctora", "proceso", "testimonios", "faq", "ubicacion", "ctaFinal" ],
  secciones: {
    avisoDemo: {
      numero: "524761900495",
      texto: "Esta es una demo creada por VoltBeam.",
      enlaceTexto: "Quiero una así",
      mensaje: "Hola VoltBeam, vi la demo del consultorio dental y quiero algo así para mi negocio."
    },
    menu: {
      activo: true,
      links: [ {
        texto: "Tratamientos",
        ancla: "#tratamientos"
      }, {
        texto: "Nosotros",
        ancla: "#doctora"
      }, {
        texto: "Ubicación",
        ancla: "#ubicacion"
      } ],
      boton: "Agendar cita"
    },
    hero: {
      activo: true,
      titulo: "Una sonrisa sana, sin esperas ni sorpresas.",
      subtitulo: "Agenda tu valoración en un minuto por WhatsApp. Te decimos el costo antes de empezar cualquier tratamiento.",
      agenda: {
        titulo: "Agenda tu cita",
        tratamientos: [ "Valoración general", "Limpieza dental", "Blanqueamiento", "Ortodoncia", "Resinas", "Otro" ],
        diasAMostrar: 6,
        turnosHorario: [ {
          nombre: "Mañana",
          desde: "09:00",
          hasta: "14:00"
        }, {
          nombre: "Tarde",
          desde: "14:00",
          hasta: "20:00"
        } ],
        dias: [ "Hoy", "Mañana", "Esta semana", "Sábado" ],
        turnos: [ "Mañana", "Tarde" ],
        boton: "Pedir cita por WhatsApp",
        nota: "Te confirmamos la hora exacta por WhatsApp.",
        sonrisa: true
      },
      botonUrgencia: "¿Dolor fuerte? Atención el mismo día",
      botonNecesidad: "¿Qué necesitas?",
      sellos: [ {
        icono: "receipt-text",
        texto: "Presupuesto antes de empezar"
      }, {
        icono: "calendar-check",
        texto: "Tu cita te la confirmamos por WhatsApp"
      } ]
    },
    necesidad: {
      activo: true,
      etiqueta: "Te orientamos",
      titulo: "¿Qué necesitas?",
      subtitulo: "Elige lo que más se parece a tu caso y te decimos qué cita pedir.",
      nota: "Orientación general, no es un diagnóstico. En tu valoración te confirmamos el tratamiento y el costo.",
      avisoUrgencia: "Si tienes fiebre alta o la inflamación te dificulta respirar o tragar, acude de inmediato a urgencias de un hospital.",
      botonUrgente: "Escribir ahora",
      botonAgendar: "Agendar esta cita",
      botonPreguntar: "Preguntar por WhatsApp",
      mensaje: "Hola, quiero agendar {tratamiento}. Mi caso: {caso}.",
      mensajeUrgente: "Hola, tengo una urgencia dental ({caso}) y necesito cita hoy.",
      opciones: [ {
        texto: "Me duele",
        sub: "Dolor, golpe o inflamación",
        icono: "siren",
        urgente: true,
        pregunta: "¿Cómo es?",
        opciones: [ {
          texto: "Dolor fuerte que no se quita",
          tratamiento: "Valoración de urgencia",
          urgente: true,
          porque: "Te damos prioridad el mismo día. Escríbenos y te decimos a qué hora venir."
        }, {
          texto: "Se me rompió un diente",
          tratamiento: "Valoración de urgencia",
          urgente: true,
          porque: "Guarda el pedazo si lo tienes y escríbenos: lo vemos hoy."
        }, {
          texto: "Inflamación en la encía o cara",
          tratamiento: "Valoración de urgencia",
          urgente: true,
          porque: "La inflamación necesita revisión pronto. Escríbenos y te damos lugar."
        }, {
          texto: "Molestia con frío o dulce",
          tratamiento: "Resinas",
          porque: "Suele ser una caries pequeña o desgaste. En la valoración lo confirmamos y, si hace falta, se cura con resina."
        } ]
      }, {
        texto: "Limpieza o revisión",
        sub: "Chequeo de rutina",
        icono: "sparkles",
        pregunta: "¿Cuándo fue tu última limpieza?",
        opciones: [ {
          texto: "Hace menos de 6 meses",
          tratamiento: "Valoración general",
          porque: "Una revisión rápida para confirmar que todo sigue bien."
        }, {
          texto: "Hace más de 6 meses",
          tratamiento: "Limpieza dental",
          porque: "Retiramos sarro y pulimos. Se recomienda cada 6 meses."
        }, {
          texto: "No me acuerdo",
          tratamiento: "Limpieza dental",
          porque: "Empezamos con limpieza y revisión completa."
        } ]
      }, {
        texto: "Mejorar mi sonrisa",
        sub: "Color, forma o alineación",
        icono: "smile",
        pregunta: "¿Qué te gustaría cambiar?",
        opciones: [ {
          texto: "El color (más blanco)",
          tratamiento: "Blanqueamiento",
          porque: "Varios tonos más claro en una sesión, después de revisar que tus dientes estén sanos."
        }, {
          texto: "Dientes chuecos",
          tratamiento: "Ortodoncia",
          porque: "Brackets o alineadores; en la valoración vemos cuál te conviene y el plan de pagos."
        }, {
          texto: "Una mancha o desgaste",
          tratamiento: "Resinas",
          porque: "Resinas del color de tu diente para corregir forma y manchas."
        } ]
      }, {
        texto: "Para mi hijo o hija",
        sub: "Primera visita o revisión",
        icono: "baby",
        pregunta: "¿Qué edad tiene?",
        opciones: [ {
          texto: "Menos de 6 años",
          tratamiento: "Odontopediatría",
          porque: "Primera visita tranquila, sin prisas, para que se acostumbre."
        }, {
          texto: "De 6 a 12 años",
          tratamiento: "Odontopediatría",
          porque: "Revisión, limpieza y selladores si hacen falta."
        }, {
          texto: "Tiene dolor",
          tratamiento: "Valoración de urgencia",
          urgente: true,
          porque: "Escríbenos y le damos prioridad el mismo día."
        } ]
      } ]
    },
    confianza: {
      activo: true,
      puntos: [ {
        icono: "clock",
        texto: "Urgencias el mismo día"
      }, {
        icono: "credit-card",
        texto: "Tarjeta y meses sin intereses"
      }, {
        icono: "receipt-text",
        texto: "Presupuesto claro antes de empezar"
      }, {
        icono: "car",
        texto: "Estacionamiento"
      } ]
    },
    tratamientos: {
      activo: true,
      titulo: "Tratamientos",
      subtitulo: "Precios de referencia. El costo final se confirma en tu valoración.",
      mostrarPrecios: true,
      lista: [ {
        icono: "sparkles",
        nombre: "Limpieza dental",
        descripcion: "Retiro de sarro y pulido. Recomendada cada 6 meses.",
        precio: "Desde $600"
      }, {
        icono: "sun",
        nombre: "Blanqueamiento",
        descripcion: "Hasta varios tonos más claro en una sesión en consultorio.",
        precio: "Desde $2,800"
      }, {
        icono: "layers",
        nombre: "Resinas",
        descripcion: "Curaciones del color de tu diente, sin amalgamas.",
        precio: "Desde $700"
      }, {
        icono: "align-center",
        nombre: "Ortodoncia",
        descripcion: "Brackets metálicos, estéticos o alineadores.",
        precio: "Desde $1,200 al mes"
      }, {
        icono: "shield-plus",
        nombre: "Endodoncia",
        descripcion: "Tratamiento de conductos para salvar tu diente.",
        precio: "Desde $3,500"
      }, {
        icono: "baby",
        nombre: "Odontopediatría",
        descripcion: "Atención paciente y sin miedo para niñas y niños.",
        precio: "Desde $500"
      } ]
    },
    financiamiento: {
      activo: true,
      titulo: "Paga a meses sin intereses",
      subtitulo: "Elige un tratamiento y ve cuánto pagarías al mes.",
      meses: [ 3, 6, 9, 12 ],
      tratamientos: [ {
        nombre: "Ortodoncia (inicio)",
        monto: 8500
      }, {
        nombre: "Endodoncia",
        monto: 3500
      }, {
        nombre: "Blanqueamiento",
        monto: 2800
      }, {
        nombre: "Resinas (3 piezas)",
        monto: 2100
      } ],
      nota: "Montos de ejemplo. Los meses sin intereses dependen de tu banco y del monto mínimo de cada promoción.",
      boton: "Preguntar por meses sin intereses",
      mensaje: "Hola, me interesa {tratamiento} ({monto}) a {meses} meses sin intereses ({mensualidad} al mes). ¿Con qué tarjetas aplica?"
    },
    antesDespues: {
      activo: true,
      titulo: "Así cambia una sonrisa",
      subtitulo: "Desliza para comparar un blanqueamiento.",
      etiquetaAntes: "Antes",
      etiquetaDespues: "Después",
      imagenAntes: "",
      imagenDespues: "",
      aviso: "Ilustración, no es una foto de paciente."
    },
    porque: {
      activo: true,
      titulo: "Lo que nuestros pacientes valoran",
      lista: [ {
        titulo: "Sabes cuánto vas a pagar",
        texto: "Te damos un presupuesto por escrito antes de empezar. Sin cargos extra a mitad del tratamiento."
      }, {
        titulo: "Citas que sí se respetan",
        texto: "Llegas a tu hora y te atendemos. La hora te la confirmamos por WhatsApp, con la ubicación."
      }, {
        titulo: "Sin dolor y sin regaños",
        texto: "Anestesia cuidadosa y un trato amable, aunque tengas años sin ir al dentista."
      } ]
    },
    doctora: {
      activo: true,
      titulo: "Te atiende",
      nombre: "Dra. Mariana Alba",
      especialidad: "Cirujana dentista · Odontología estética",
      cedula: "",
      foto: "",
      texto: "Más de diez años cuidando sonrisas en León. Me gusta explicar cada paso para que decidas con calma y sin presión.",
      puntos: [ "Atención personalizada", "Equipo esterilizado en cada cita", "Dudas por WhatsApp" ]
    },
    proceso: {
      activo: true,
      titulo: "Agendar es así de fácil",
      pasos: [ {
        titulo: "Elige tratamiento y día",
        texto: "En la agenda de esta página. ¿Dudas de precio u horario? Pregúntale al chat."
      }, {
        titulo: "Mándala por WhatsApp",
        texto: "Tu solicitud nos llega completa: tratamiento, día y turno."
      }, {
        titulo: "Te confirmamos la hora",
        texto: "Te respondemos por WhatsApp con la hora exacta y la ubicación."
      } ]
    },
    testimonios: {
      activo: false,
      titulo: "Pacientes contentos",
      lista: [ {
        nombre: "Paciente de ejemplo",
        detalle: "Limpieza y resinas",
        texto: "Me explicaron todo antes de empezar y el precio fue el mismo que me dijeron. Agendé por WhatsApp a las 11 de la noche."
      }, {
        nombre: "Paciente de ejemplo",
        detalle: "Ortodoncia",
        texto: "Me confirmaron la hora por WhatsApp y me atendieron puntual."
      }, {
        nombre: "Paciente de ejemplo",
        detalle: "Urgencia",
        texto: "Me dolía muchísimo una muela y me dieron cita ese mismo día."
      } ]
    },
    faq: {
      activo: true,
      titulo: "Preguntas frecuentes",
      lista: [ {
        pregunta: "¿Cuánto cuesta la valoración?",
        respuesta: "La valoración incluye revisión y plan de tratamiento con presupuesto por escrito. Pregunta el costo vigente por WhatsApp."
      }, {
        pregunta: "¿Atienden urgencias?",
        respuesta: "Sí. Si tienes dolor fuerte, inflamación o un diente roto, escríbenos y te damos prioridad el mismo día."
      }, {
        pregunta: "¿Aceptan tarjeta?",
        respuesta: "Sí, aceptamos tarjetas de débito y crédito, y meses sin intereses en tratamientos seleccionados."
      }, {
        pregunta: "¿Atienden a niños?",
        respuesta: "Sí, tenemos atención para niñas y niños con un trato paciente para que pierdan el miedo."
      } ]
    },
    ubicacion: {
      activo: true,
      titulo: "Visítanos",
      botonMaps: "Cómo llegar"
    },
    ctaFinal: {
      activo: true,
      titulo: "Tu próxima cita está a un mensaje.",
      subtitulo: "Elige día y turno aquí; te confirmamos la hora por WhatsApp.",
      boton: "Agendar por WhatsApp"
    }
  },
  bot: {
    activo: true,
    iaReal: {
      url: "",
      negocioId: "demo-dental"
    },
    tema: "claro",
    nombre: "Sofi · Dental Alba",
    estado: "en línea",
    avatar: "",
    avatarIcono: "smile",
    textoBoton: "Agenda por chat",
    aviso: "Demo: así respondería el chat de la página de tu consultorio.",
    pasoInicial: "inicio",
    pasos: {
      inicio: {
        mensajes: [ "¡Hola! 👋 Soy Sofi, la asistente de {negocio}.", "¿En qué te puedo ayudar?" ],
        opciones: [ {
          texto: "Agendar una cita",
          ir: "tratamiento"
        }, {
          texto: "Tengo una urgencia",
          ir: "urgencia"
        }, {
          texto: "Precios",
          ir: "precios"
        }, {
          texto: "Horario y ubicación",
          ir: "horario"
        } ]
      },
      tratamiento: {
        mensajes: [ "Con gusto. ¿Qué tratamiento te interesa?" ],
        opciones: [ {
          texto: "Valoración general",
          ir: "primeraVez",
          guardar: "tratamiento",
          valor: "valoración general"
        }, {
          texto: "Limpieza dental",
          ir: "primeraVez",
          guardar: "tratamiento",
          valor: "limpieza dental"
        }, {
          texto: "Blanqueamiento",
          ir: "primeraVez",
          guardar: "tratamiento",
          valor: "blanqueamiento"
        }, {
          texto: "Ortodoncia",
          ir: "primeraVez",
          guardar: "tratamiento",
          valor: "ortodoncia"
        }, {
          texto: "Otro",
          ir: "primeraVez",
          guardar: "tratamiento",
          valor: "valoración general"
        } ]
      },
      primeraVez: {
        mensajes: [ "¿Es tu primera vez con nosotros?" ],
        opciones: [ {
          texto: "Sí, primera vez",
          ir: "dia",
          guardar: "paciente",
          valor: "paciente nuevo"
        }, {
          texto: "Ya soy paciente",
          ir: "dia",
          guardar: "paciente",
          valor: "paciente registrado"
        } ]
      },
      dia: {
        mensajes: [ "Perfecto. ¿Qué día te acomoda?" ],
        fuente: {
          de: "dias",
          ir: "turno",
          guardar: "dia"
        },
        opciones: [ {
          texto: "Hoy",
          ir: "turno",
          guardar: "dia",
          valor: "hoy"
        }, {
          texto: "Mañana",
          ir: "turno",
          guardar: "dia",
          valor: "mañana"
        }, {
          texto: "Esta semana",
          ir: "turno",
          guardar: "dia",
          valor: "esta semana"
        }, {
          texto: "Sábado",
          ir: "turno",
          guardar: "dia",
          valor: "el sábado"
        } ]
      },
      turno: {
        mensajes: [ "¿En qué horario te queda mejor?" ],
        fuente: {
          de: "turnos",
          ir: "nombre",
          guardar: "turno"
        },
        opciones: [ {
          texto: "Mañana (9 a 1)",
          ir: "nombre",
          guardar: "turno",
          valor: "mañana"
        }, {
          texto: "Tarde (2 a 8)",
          ir: "nombre",
          guardar: "turno",
          valor: "tarde"
        } ]
      },
      nombre: {
        mensajes: [ "Ya casi. ¿A nombre de quién apartamos la cita?" ],
        entrada: {
          guardar: "nombre",
          placeholder: "Nombre y apellido",
          ir: "cierre"
        }
      },
      cierre: {
        mensajes: [ "Listo, {nombre} ✅", "Pre-agendé tu {tratamiento} para {dia} en la {turno}. Toca el botón y una recepcionista te confirma la hora exacta." ],
        final: {
          boton: "Confirmar cita por WhatsApp",
          mensaje: "Hola, soy {nombre} ({paciente}). Quiero agendar {tratamiento} para {dia} en la {turno}."
        }
      },
      urgencia: {
        mensajes: [ "Siento mucho la molestia 😟 ¿Qué es lo que tienes?" ],
        opciones: [ {
          texto: "Dolor fuerte",
          ir: "urgenciaDatos",
          guardar: "urgencia",
          valor: "dolor fuerte"
        }, {
          texto: "Se me rompió un diente",
          ir: "urgenciaDatos",
          guardar: "urgencia",
          valor: "se me rompió un diente"
        }, {
          texto: "Inflamación",
          ir: "urgenciaDatos",
          guardar: "urgencia",
          valor: "inflamación"
        }, {
          texto: "Otra cosa",
          ir: "urgenciaDatos",
          guardar: "urgencia",
          valor: "otra molestia"
        } ]
      },
      urgenciaDatos: {
        mensajes: [ "Te damos prioridad hoy mismo.", "Importante: si tienes fiebre alta o la inflamación te dificulta respirar o tragar, acude de inmediato a urgencias de un hospital.", "¿Cuál es tu nombre?" ],
        entrada: {
          guardar: "nombre",
          placeholder: "Tu nombre",
          ir: "urgenciaCierre"
        }
      },
      urgenciaCierre: {
        mensajes: [ "Gracias, {nombre}. Avísanos por WhatsApp y te damos el primer espacio disponible de hoy." ],
        final: {
          boton: "Pedir cita de urgencia",
          mensaje: "Hola, soy {nombre}. Tengo una urgencia dental ({urgencia}) y necesito cita hoy."
        }
      },
      precios: {
        mensajes: [ "Estos son precios de referencia:\n• Limpieza desde $600\n• Resinas desde $700\n• Blanqueamiento desde $2,800\n• Ortodoncia desde $1,200 al mes", "El costo final te lo damos por escrito en tu valoración, antes de empezar." ],
        opciones: [ {
          texto: "Agendar valoración",
          ir: "primeraVez",
          guardar: "tratamiento",
          valor: "valoración general"
        }, {
          texto: "Ver otra cosa",
          ir: "inicio"
        } ]
      },
      horario: {
        mensajes: [ "📍 Estamos en {direccion}", "🕘 Atendemos {horario}." ],
        opciones: [ {
          texto: "Abrir en Google Maps",
          url: "{mapsUrl}"
        }, {
          texto: "Agendar una cita",
          ir: "tratamiento"
        }, {
          texto: "Ver otra cosa",
          ir: "inicio"
        } ]
      }
    }
  }
};

window.SITE_CONFIG.avisoPrivacidad = "";
