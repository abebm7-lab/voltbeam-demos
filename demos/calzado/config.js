window.SITE_CONFIG = {
  modoDemo: true,
  movimiento: "completo",
  negocio: {
    nombre: "Calzado Arroyo",
    lema: "Calzado de León, directo del taller.",
    tipo: "Fábrica y tienda de calzado",
    direccion: "Zona Piel, León, Gto.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Zona+Piel+Le%C3%B3n+Guanajuato",
    telefono: "",
    horario: [ {
      dia: 1,
      abre: "10:00",
      cierra: "19:00"
    }, {
      dia: 2,
      abre: "10:00",
      cierra: "19:00"
    }, {
      dia: 3,
      abre: "10:00",
      cierra: "19:00"
    }, {
      dia: 4,
      abre: "10:00",
      cierra: "19:00"
    }, {
      dia: 5,
      abre: "10:00",
      cierra: "19:00"
    }, {
      dia: 6,
      abre: "10:00",
      cierra: "17:00"
    }, {
      dia: 0,
      abre: "11:00",
      cierra: "15:00"
    } ]
  },
  colores: {
    fondo: "#F7F2EA",
    superficie: "#EEE5D8",
    linea: "#D9CBB8",
    acento: "#7A3416",
    acentoSuave: "#D9B48A",
    mayoreo: "#2E5B4E",
    texto: "#231A15",
    textoSuave: "#66574B"
  },
  contacto: {
    whatsapp: "524761900495",
    mensajes: {
      general: "Hola, quiero información de {negocio}.",
      mayoreo: "Hola, quiero información para comprar por mayoreo en {negocio}.",
      pedidoInicio: "Hola, quiero hacer un pedido:"
    }
  },
  analitica: {
    metaPixelId: "",
    googleAnalyticsId: "G-0XR83L841P"
  },
  orden: [ "hero", "categorias", "catalogo", "mayoreo", "envios", "ubicacion", "ctaFinal" ],
  secciones: {
    avisoDemo: {
      numero: "524761900495",
      texto: "Esta es una demo creada por VoltBeam.",
      enlaceTexto: "Quiero una así",
      mensaje: "Hola VoltBeam, vi la demo de la zapatería y quiero algo así para mi negocio."
    },
    hero: {
      activo: true,
      sello: "Hecho en León",
      titulo: "Calzado de León, directo del taller.",
      subtitulo: "Menudeo y mayoreo. Eliges modelo, talla y color, y tu pedido nos llega por WhatsApp ya desglosado.",
      botonCatalogo: "Ver catálogo",
      botonMayoreo: "Precios de mayoreo"
    },
    categorias: {
      activo: true,
      titulo: "¿Qué buscas?"
    },
    catalogo: {
      activo: true,
      titulo: "Catálogo",
      nota: "Precios en pesos, IVA incluido.",
      buscador: true,
      filtros: [ "Piel", "Nuevo" ],
      guiaTallas: "Talla mexicana: mide tu pie del talón a la punta, en centímetros. Si quedas entre dos, elige la mayor.",
      coloresHex: {
        Negro: "#1E1B19",
        "Café": "#5B3A24",
        Miel: "#B0703A",
        Vino: "#6A1E2B",
        Blanco: "#F3EFE8",
        Hueso: "#E3D7C3",
        "Azul marino": "#1F2A44",
        Gris: "#7A7A78",
        Nude: "#D8B49A",
        Amarillo: "#C99A2E"
      },
      categorias: [ {
        nombre: "Dama",
        icono: "sparkles",
        tallas: [ 22, 22.5, 23, 23.5, 24, 24.5, 25, 25.5, 26, 27 ],
        modelos: [ {
          clave: "CA-101",
          nombre: "Zapatilla Lucía",
          descripcion: "Tacón de 7 cm, piel napa y plantilla acojinada.",
          precio: 749,
          precioMayoreo: 540,
          colores: [ "Negro", "Nude", "Vino" ],
          ilustracion: "tacon",
          etiquetas: [ "Piel" ]
        }, {
          clave: "CA-114",
          nombre: "Botín Alameda",
          descripcion: "Tacón bajo de bloque, cierre lateral.",
          precio: 1090,
          precioMayoreo: 790,
          colores: [ "Negro", "Miel" ],
          ilustracion: "botin",
          etiquetas: [ "Piel", "Nuevo" ]
        }, {
          clave: "CA-120",
          nombre: "Flat Romina",
          descripcion: "Para todo el día, suela flexible.",
          precio: 589,
          precioMayoreo: 420,
          colores: [ "Negro", "Nude", "Blanco" ],
          ilustracion: "flat"
        } ]
      }, {
        nombre: "Caballero",
        icono: "briefcase",
        tallas: [ 25, 25.5, 26, 26.5, 27, 27.5, 28, 29, 30 ],
        modelos: [ {
          clave: "CA-201",
          nombre: "Choclo Ejecutivo",
          descripcion: "Piel de res, suela de hule cosida.",
          precio: 990,
          precioMayoreo: 710,
          colores: [ "Negro", "Café" ],
          ilustracion: "choclo",
          etiquetas: [ "Piel" ]
        }, {
          clave: "CA-207",
          nombre: "Mocasín Bajío",
          descripcion: "Sin agujetas, forro de piel.",
          precio: 890,
          precioMayoreo: 640,
          colores: [ "Café", "Miel", "Negro" ],
          ilustracion: "mocasin",
          etiquetas: [ "Piel" ]
        }, {
          clave: "CA-230",
          nombre: "Tenis Urbano",
          descripcion: "Casual, ligero, suela de goma.",
          precio: 690,
          precioMayoreo: 495,
          colores: [ "Blanco", "Negro", "Azul marino" ],
          ilustracion: "tenis",
          etiquetas: [ "Nuevo" ]
        } ]
      }, {
        nombre: "Escolar",
        icono: "graduation-cap",
        tallas: [ 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26 ],
        modelos: [ {
          clave: "CA-301",
          nombre: "Escolar Clásico",
          descripcion: "Agujeta, puntera reforzada.",
          precio: 479,
          precioMayoreo: 345,
          colores: [ "Negro" ],
          ilustracion: "choclo"
        }, {
          clave: "CA-305",
          nombre: "Escolar Merceditas",
          descripcion: "Correa con hebilla, suela antiderrapante.",
          precio: 459,
          precioMayoreo: 330,
          colores: [ "Negro", "Azul marino" ],
          ilustracion: "escolar"
        }, {
          clave: "CA-320",
          nombre: "Tenis Escolar",
          descripcion: "Blanco para educación física, con velcro.",
          precio: 399,
          precioMayoreo: 285,
          colores: [ "Blanco" ],
          ilustracion: "tenis"
        } ]
      }, {
        nombre: "Industrial y botas",
        icono: "hammer",
        tallas: [ 25, 26, 27, 28, 29, 30 ],
        modelos: [ {
          clave: "CA-401",
          nombre: "Bota Industrial",
          descripcion: "Con casquillo, suela de poliuretano.",
          precio: 1290,
          precioMayoreo: 950,
          colores: [ "Café", "Negro" ],
          ilustracion: "bota",
          etiquetas: [ "Piel" ]
        }, {
          clave: "CA-408",
          nombre: "Bota de Trabajo Ligera",
          descripcion: "Sin casquillo, para taller o campo.",
          precio: 1050,
          precioMayoreo: 760,
          colores: [ "Miel", "Café" ],
          ilustracion: "bota",
          etiquetas: [ "Piel" ]
        } ]
      } ]
    },
    mayoreo: {
      activo: true,
      minimoPares: 12,
      contar: "total",
      titulo: "Cómo comprar por mayoreo",
      subtitulo: "Para tiendas, venta por catálogo, uniformes o empresas.",
      pasos: [ {
        titulo: "Arma tu pedido",
        texto: "Desde 12 pares surtidos: combina modelos, tallas y colores. El precio de mayoreo se aplica solo en tu bolsa."
      }, {
        titulo: "Te confirmamos por WhatsApp",
        texto: "Revisamos existencias, tiempos y el total. Si algo falta, te proponemos un cambio."
      }, {
        titulo: "Pagas y apartamos",
        texto: "Transferencia o depósito. Los pedidos sobre medida llevan anticipo."
      }, {
        titulo: "Recoges o te lo enviamos",
        texto: "En la tienda o por paquetería a cualquier ciudad."
      } ],
      nota: "¿Buscas corridas completas o un modelo con tu marca? Pregúntanos.",
      boton: "Cotizar mayoreo"
    },
    envios: {
      activo: true,
      titulo: "Enviamos a otras ciudades",
      texto: "Mandamos por paquetería a todo México. El costo depende del destino y de cuántos pares lleves, y te lo decimos por WhatsApp antes de pagar.",
      puntos: [ "En León puedes recoger en tienda sin costo.", "Te mandamos la guía de rastreo por WhatsApp.", "Cambios de talla dentro de los 7 días, con el calzado sin usar." ],
      ciudadesTitulo: "Enviamos seguido a",
      ciudades: [ "Guadalajara", "Querétaro", "Aguascalientes", "San Luis Potosí", "Ciudad de México", "Monterrey" ]
    },
    pedido: {
      tiposEntrega: [ "Recoger en tienda", "Envío por paquetería" ],
      notaEnvio: "El costo del envío se cotiza por WhatsApp antes de pagar.",
      pedirFactura: true,
      recordarCarrito: true,
      boton: "Enviar pedido por WhatsApp"
    },
    ubicacion: {
      activo: true,
      titulo: "Visítanos en la tienda",
      botonMaps: "Cómo llegar"
    },
    ctaFinal: {
      activo: true,
      titulo: "¿Ya tienes tu talla?",
      boton: "Armar mi pedido"
    }
  },
  bot: {
    activo: true,
    iaReal: {
      url: "",
      negocioId: "demo-calzado"
    },
    tema: "claro",
    nombre: "Calzado Arroyo",
    estado: "en línea",
    avatar: "",
    avatarIcono: "footprints",
    textoBoton: "Pregúntanos",
    aviso: "Demo: así respondería el chat de la página de tu zapatería.",
    pasoInicial: "inicio",
    pasos: {
      inicio: {
        mensajes: [ "¡Hola! 👋 Bienvenido a {negocio}.", "¿En qué te ayudo?" ],
        opciones: [ {
          texto: "Tallas y colores",
          ir: "tallas"
        }, {
          texto: "Precio de mayoreo",
          ir: "mayoreo"
        }, {
          texto: "Envíos",
          ir: "envios"
        }, {
          texto: "Quiero hacer un pedido",
          ir: "pedido"
        }, {
          texto: "Horario y ubicación",
          ir: "horario"
        } ]
      },
      tallas: {
        mensajes: [ "Manejamos dama del {tallasDama}, caballero del {tallasCaballero} y escolar del {tallasEscolar}.", "Los colores cambian por modelo: en el catálogo ves los de cada uno." ],
        opciones: [ {
          texto: "¿Cómo sé mi talla?",
          ir: "guiaTalla"
        }, {
          texto: "Ver catálogo",
          url: "#catalogo"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      },
      guiaTalla: {
        mensajes: [ "Mide tu pie del talón a la punta del dedo más largo, en centímetros: ese número es tu talla mexicana 📏", "Si quedas entre dos, elige la mayor. Y si no te queda, la cambiamos dentro de los 7 días sin usar." ],
        opciones: [ {
          texto: "Ver catálogo",
          url: "#catalogo"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      },
      mayoreo: {
        mensajes: [ "Desde {minimoPares} pares surtidos aplica el precio de mayoreo: puedes combinar modelos, tallas y colores.", "Cada modelo del catálogo trae sus dos precios, y la bolsa te avisa cuántos pares te faltan." ],
        opciones: [ {
          texto: "Cotizar mayoreo",
          ir: "mayoreoPares"
        }, {
          texto: "Ver catálogo",
          url: "#catalogo"
        }, {
          texto: "Envíos",
          ir: "envios"
        } ]
      },
      mayoreoPares: {
        mensajes: [ "¡Va! ¿Cuántos pares más o menos?" ],
        opciones: [ {
          texto: "12 a 24",
          ir: "mayoreoUso",
          guardar: "pares"
        }, {
          texto: "25 a 60",
          ir: "mayoreoUso",
          guardar: "pares"
        }, {
          texto: "Más de 60",
          ir: "mayoreoUso",
          guardar: "pares"
        } ]
      },
      mayoreoUso: {
        mensajes: [ "¿Para qué es?" ],
        opciones: [ {
          texto: "Para mi tienda",
          ir: "mayoreoCiudad",
          guardar: "uso",
          valor: "para surtir mi tienda"
        }, {
          texto: "Venta por catálogo o redes",
          ir: "mayoreoCiudad",
          guardar: "uso",
          valor: "para venta por catálogo o redes"
        }, {
          texto: "Uniformes o empresa",
          ir: "mayoreoCiudad",
          guardar: "uso",
          valor: "para uniformes de empresa o escuela"
        } ]
      },
      mayoreoCiudad: {
        mensajes: [ "¿A qué ciudad sería el envío? (o escribe León si recoges)" ],
        entrada: {
          guardar: "ciudad",
          placeholder: "Ciudad",
          ir: "mayoreoNombre"
        }
      },
      mayoreoNombre: {
        mensajes: [ "¿A nombre de quién?" ],
        entrada: {
          guardar: "nombre",
          placeholder: "Tu nombre o tu negocio",
          ir: "mayoreoCierre"
        }
      },
      mayoreoCierre: {
        mensajes: [ "Listo, {nombre} 🙌 Mándanos la solicitud y te contestamos con existencias y precios para {pares} pares." ],
        final: {
          boton: "Enviar solicitud de mayoreo",
          mensaje: "Hola, soy {nombre}. Quiero cotizar mayoreo: {pares} pares, {uso}. Envío a: {ciudad}."
        }
      },
      envios: {
        mensajes: [ "Enviamos por paquetería a todo México 📦", "El costo depende del destino y de cuántos pares lleves; te lo decimos antes de pagar. En León puedes recoger en tienda." ],
        opciones: [ {
          texto: "Quiero hacer un pedido",
          ir: "pedido"
        }, {
          texto: "Precio de mayoreo",
          ir: "mayoreo"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      },
      pedido: {
        mensajes: [ "Lo más rápido es armarlo en el catálogo: eliges modelo, talla, color y pares, y me llega todo desglosado aquí.", "Si llegas a {minimoPares} pares, la bolsa te cambia solita al precio de mayoreo." ],
        opciones: [ {
          texto: "Abrir el catálogo",
          url: "#catalogo"
        }, {
          texto: "Tallas y colores",
          ir: "tallas"
        } ]
      },
      horario: {
        mensajes: [ "📍 {direccion}", "🕐 {horarioHoyFrase}" ],
        opciones: [ {
          texto: "Abrir en Google Maps",
          url: "{mapsUrl}"
        }, {
          texto: "Envíos",
          ir: "envios"
        }, {
          texto: "Otra cosa",
          ir: "inicio"
        } ]
      }
    }
  }
};

window.SITE_CONFIG.avisoPrivacidad = "";
