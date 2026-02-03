import { type CarreraProps, type FacultadProps } from "@src/types"

const carreras: CarreraProps[] = [
  {
    id: "systems",
    nombre: "Ingeniería en Sistemas",
    director: "Ing. Leonardo Vargas Peña",
    semestres: [
      {
        nivel: 1,
        materias: [
          {
            nombre: "Física I",
            sigla: "FIS100",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Introducción a la informática",
            sigla: "INF110",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Estructuras discretas",
            sigla: "INF119",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Inglés Técnico I",
            sigla: "LIN100",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Calculo I",
            sigla: "MAT101",
            electiva: false,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 2,
        materias: [
          {
            nombre: "Física II",
            sigla: "FIS102",
            electiva: false,
            prerequisitos: ["FIS100"]
          },
          {
            nombre: "Programación I",
            sigla: "INF120",
            electiva: false,
            prerequisitos: ["INF110"]
          },
          {
            nombre: "Álgebra Lineal",
            sigla: "MAT103",
            electiva: false,
            prerequisitos: ["INF119"]
          },
          {
            nombre: "Inglés Técnico II",
            sigla: "LIN101",
            electiva: false,
            prerequisitos: ["LIN100"]
          },
          {
            nombre: "Calculo II",
            sigla: "MAT102",
            electiva: false,
            prerequisitos: ["MAT101"]
          }
        ]
      },
      {
        nivel: 3,
        materias: [
          {
            nombre: "Física III",
            sigla: "FIS200",
            electiva: false,
            prerequisitos: ["FIS102"]
          },
          {
            nombre: "Programación II",
            sigla: "INF210",
            electiva: false,
            prerequisitos: ["INF120", "MAT103"]
          },
          {
            nombre: "Administración",
            sigla: "ADM100",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Arquitectura de Computadoras",
            sigla: "INF211",
            electiva: false,
            prerequisitos: ["INF120"]
          },
          {
            nombre: "Ecuaciones Diferenciales",
            sigla: "MAT207",
            electiva: false,
            prerequisitos: ["MAT102"]
          }
        ]
      },
      {
        nivel: 4,
        materias: [
          {
            nombre: "Probabilidades y Estadística I",
            sigla: "MAT202",
            electiva: false,
            prerequisitos: ["MAT102"]
          },
          {
            nombre: "Estructura de Datos I",
            sigla: "INF220",
            electiva: false,
            prerequisitos: ["INF210", "MAT101"]
          },
          {
            nombre: "Contabilidad",
            sigla: "ADM200",
            electiva: false,
            prerequisitos: ["ADM100"]
          },
          {
            nombre: "Programación Ensamblador",
            sigla: "INF221",
            electiva: false,
            prerequisitos: ["INF211"]
          },
          {
            nombre: "Métodos Numéricos",
            sigla: "MAT205",
            electiva: false,
            prerequisitos: ["MAT207"]
          }
        ]
      },
      {
        nivel: 5, materias: [
          {
            nombre: "Probabilidades y estadística II",
            sigla: "MAT302",
            electiva: false,
            prerequisitos: ["MAT202"]
          },
          {
            nombre: "Estructuras de datos II",
            sigla: "INF310",
            electiva: false,
            prerequisitos: ["INF220"]
          },
          {
            nombre: "Economía para la gestión",
            sigla: "ECO300",
            electiva: false,
            prerequisitos: ["ADM200"]
          },
          {
            nombre: "Organización y métodos",
            sigla: "ADM330",
            electiva: false,
            prerequisitos: ["ADM200"]
          },
          {
            nombre: "Base de datos I",
            sigla: "INF312",
            electiva: false,
            prerequisitos: ["INF220"]
          },
          {
            nombre: "Administración de recursos humanos",
            sigla: "ELC001",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Costos y presupuestos",
            sigla: "ELC002",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 6,
        materias: [
          {
            nombre: "Investigación operativa I",
            sigla: "MAT329",
            electiva: false,
            prerequisitos: ["MAT302"]
          },
          {
            nombre: "Sistemas operativos I",
            sigla: "INF323",
            electiva: false,
            prerequisitos: ["INF310"]
          },
          {
            nombre: "Finanzas para la empresa",
            sigla: "ADM320",
            electiva: false,
            prerequisitos: ["ADM330"]
          },
          {
            nombre: "Sistemas de información I",
            sigla: "INF342",
            electiva: false,
            prerequisitos: ["INF312"]
          },
          {
            nombre: "Base de datos II",
            sigla: "INF322",
            electiva: false,
            prerequisitos: ["INF312"]
          },
          {
            nombre: "Producción y marketing",
            sigla: "ELC003",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Reingeniería",
            sigla: "ELC004",
            electiva: true,
            prerequisitos: []
          }
        ]
      }
      ,
      {
        nivel: 7, materias: [
          {
            nombre: "Investigación operativa II",
            sigla: "MAT419",
            electiva: false,
            prerequisitos: ["MAT329"]
          },
          {
            nombre: "Sistemas operativos II",
            sigla: "INF413",
            electiva: false,
            prerequisitos: ["INF323"]
          },
          {
            nombre: "Sistemas para el soporte a la toma de decisiones",
            sigla: "INF432",
            electiva: false,
            prerequisitos: ["INF342", "INF322"]
          },
          {
            nombre: "Sistemas de información II",
            sigla: "INF412",
            electiva: false,
            prerequisitos: ["INF342", "INF322"]
          },
          {
            nombre: "Redes I",
            sigla: "INF433",
            electiva: false,
            prerequisitos: ["INF323"]
          },
          {
            nombre: "Ingeniería de la calidad",
            sigla: "ELC005",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Benchmarking",
            sigla: "ELC006",
            electiva: true,
            prerequisitos: []
          }
        ]
      }
      ,
      {
        nivel: 8, materias: [
          {
            nombre: "Preparación y evaluación de proyectos",
            sigla: "ECO449",
            electiva: false,
            prerequisitos: ["MAT419"]
          },
          {
            nombre: "Ingeniería de software I",
            sigla: "INF422",
            electiva: false,
            prerequisitos: ["INF412"]
          },
          {
            nombre: "Sistemas de información geográfica",
            sigla: "INF442",
            electiva: false,
            prerequisitos: ["INF412"]
          },
          {
            nombre: "Auditoría informática",
            sigla: "INF462",
            electiva: false,
            prerequisitos: ["INF412", "ADM320"]
          },
          {
            nombre: "Redes II",
            sigla: "INF423",
            electiva: false,
            prerequisitos: ["INF433"]
          },
          {
            nombre: "Introducción a la macroeconomía",
            sigla: "ELC007",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Legislación en ciencias de la computación",
            sigla: "ELC008",
            electiva: true,
            prerequisitos: []
          }
        ]
      }
      ,
      {
        nivel: 9, materias: [
          {
            nombre: "Taller de grado I",
            sigla: "INF511",
            electiva: false,
            prerequisitos: ["ECO449", "INF422", "INF442", "INF462", "INF423"]
          },
          {
            nombre: "Ingeniería de software II",
            sigla: "INF512",
            electiva: false,
            prerequisitos: ["ECO449", "INF422", "INF442", "INF462", "INF423"]
          },
          {
            nombre: "Tecnología Web",
            sigla: "INF513",
            electiva: false,
            prerequisitos: ["ECO449", "INF422", "INF442", "INF462", "INF423"]
          },
          {
            nombre: "Arquitectura de software",
            sigla: "INF552",
            electiva: false,
            prerequisitos: ["ECO449", "INF422", "INF442", "INF462", "INF423"]
          }
        ]
      }
    ]
  },
  {
    id: "informatics",
    nombre: "Ingeniería Informática",
    director: "Ing. Junior Villagomez Melgar",
    semestres: [
      {
        nivel: 1,
        materias: [
          {
            nombre: "Física I",
            sigla: "FIS100",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Introducción a la informática",
            sigla: "INF110",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Estructuras discretas",
            sigla: "INF119",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Inglés Técnico I",
            sigla: "LIN100",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Calculo I",
            sigla: "MAT101",
            electiva: false,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 2,
        materias: [
          {
            nombre: "Física II",
            sigla: "FIS102",
            electiva: false,
            prerequisitos: ["FIS100"]
          },
          {
            nombre: "Programación I",
            sigla: "INF120",
            electiva: false,
            prerequisitos: ["INF110"]
          },
          {
            nombre: "Álgebra Lineal",
            sigla: "MAT103",
            electiva: false,
            prerequisitos: ["INF119"]
          },
          {
            nombre: "Inglés Técnico II",
            sigla: "LIN101",
            electiva: false,
            prerequisitos: ["LIN100"]
          },
          {
            nombre: "Calculo II",
            sigla: "MAT102",
            electiva: false,
            prerequisitos: ["MAT101"]
          }
        ]
      },
      {
        nivel: 3,
        materias: [
          {
            nombre: "Física III",
            sigla: "FIS200",
            electiva: false,
            prerequisitos: ["FIS102"]
          },
          {
            nombre: "Programación II",
            sigla: "INF210",
            electiva: false,
            prerequisitos: ["MAT103", "INF120"]
          },
          {
            nombre: "Administración",
            sigla: "ADM100",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Arquitectura de Computadoras",
            sigla: "INF211",
            electiva: false,
            prerequisitos: ["INF120", "FIS102"]
          },
          {
            nombre: "Ecuaciones Diferenciales",
            sigla: "MAT207",
            electiva: false,
            prerequisitos: ["MAT102"]
          }
        ]
      },
      {
        nivel: 4,
        materias: [
          {
            nombre: "Probabilidades y Estadística I",
            sigla: "MAT202",
            electiva: false,
            prerequisitos: ["MAT101"]
          },
          {
            nombre: "Estructura de Datos I",
            sigla: "INF220",
            electiva: false,
            prerequisitos: ["INF210"]
          },
          {
            nombre: "Contabilidad",
            sigla: "ADM200",
            electiva: false,
            prerequisitos: ["ADM100"]
          },
          {
            nombre: "Programación Ensamblador",
            sigla: "INF221",
            electiva: false,
            prerequisitos: ["INF211"]
          },
          {
            nombre: "Métodos Numéricos",
            sigla: "MAT205",
            electiva: false,
            prerequisitos: ["MAT207"]
          }
        ]
      },
      {
        nivel: 5,
        materias: [
          {
            nombre: "Probabilidades y estadística II",
            sigla: "MAT302",
            electiva: false,
            prerequisitos: ["MAT202"]
          },
          {
            nombre: "Estructuras de datos II",
            sigla: "INF310",
            electiva: false,
            prerequisitos: ["INF220"]
          },
          {
            nombre: "Base de datos I",
            sigla: "INF312",
            electiva: false,
            prerequisitos: ["INF220"]
          },
          {
            nombre: "Prog. Lógica y funcional",
            sigla: "INF318",
            electiva: false,
            prerequisitos: ["INF220"]
          },
          {
            nombre: "Lenguajes Formales",
            sigla: "INF319",
            electiva: false,
            prerequisitos: ["INF220"]
          },
          {
            nombre: "Modelado y simulación de sistemas",
            sigla: "ELC101",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Programación gráfica",
            sigla: "ELC102",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 6,
        materias: [
          {
            nombre: "Investigación operativa I",
            sigla: "MAT329",
            electiva: false,
            prerequisitos: ["MAT302"]
          },
          {
            nombre: "Sistemas operativos I",
            sigla: "INF323",
            electiva: false,
            prerequisitos: ["INF310"]
          },
          {
            nombre: "Base de datos II",
            sigla: "INF322",
            electiva: false,
            prerequisitos: ["INF312"]
          },
          {
            nombre: "Compiladores",
            sigla: "INF329",
            electiva: false,
            prerequisitos: ["INF310", "INF319"]
          },
          {
            nombre: "Sistemas de información I",
            sigla: "INF342",
            electiva: false,
            prerequisitos: ["INF312"]
          },
          {
            nombre: "Tópicos avanzados de programación",
            sigla: "ELC103",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Programación de aplicaciones en tiempo real",
            sigla: "ELC104",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 7,
        materias: [
          {
            nombre: "Investigación operativa II",
            sigla: "MAT419",
            electiva: false,
            prerequisitos: ["MAT329"]
          },
          {
            nombre: "Sistemas operativos II",
            sigla: "INF413",
            electiva: false,
            prerequisitos: ["INF323"]
          },
          {
            nombre: "Inteligencia artificial",
            sigla: "INF418",
            electiva: false,
            prerequisitos: ["INF318", "INF310"]
          },
          {
            nombre: "Redes I",
            sigla: "INF433",
            electiva: false,
            prerequisitos: ["INF323"]
          },
          {
            nombre: "Sistemas de información II",
            sigla: "INF412",
            electiva: false,
            prerequisitos: ["INF322", "INF342"]
          },
          {
            nombre: "Sistemas distribuidos",
            sigla: "ELC105",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Interacción hombre-computador",
            sigla: "ELC106",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 8,
        materias: [
          {
            nombre: "Preparación y evaluación de proyectos",
            sigla: "ECO449",
            electiva: false,
            prerequisitos: ["MAT419"]
          },
          {
            nombre: "Ingeniería de software I",
            sigla: "INF422",
            electiva: false,
            prerequisitos: ["INF412"]
          },
          {
            nombre: "Sistemas expertos",
            sigla: "INF428",
            electiva: false,
            prerequisitos: ["INF418", "INF412"]
          },
          {
            nombre: "Redes II",
            sigla: "INF423",
            electiva: false,
            prerequisitos: ["INF433"]
          },
          {
            nombre: "Sistemas de información geográfica",
            sigla: "INF442",
            electiva: false,
            prerequisitos: ["INF412"]
          },
          {
            nombre: "Criptografía y seguridad",
            sigla: "ELC107",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Control y automatización",
            sigla: "ELC108",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 9,
        materias: [
          {
            nombre: "Taller de grado I",
            sigla: "INF511",
            electiva: false,
            prerequisitos: ["ECO449", "INF428", "INF442", "INF423", "INF422"]
          },
          {
            nombre: "Ingeniería de software II",
            sigla: "INF512",
            electiva: false,
            prerequisitos: ["ECO449", "INF428", "INF442", "INF423", "INF422"]
          },
          {
            nombre: "Tecnología Web",
            sigla: "INF513",
            electiva: false,
            prerequisitos: ["ECO449", "INF428", "INF442", "INF423", "INF422"]
          },
          {
            nombre: "Arquitectura de software",
            sigla: "INF552",
            electiva: false,
            prerequisitos: ["ECO449", "INF428", "INF442", "INF423", "INF422"]
          }
        ]
      }
    ]
  },
  {
    id: "network",
    nombre: "Ingeniería en Redes y Telecomunicaciones",
    director: "Ing. Jorge Rosales Fuentes",
    semestres: [
      {
        nivel: 1,
        materias: [
          {
            nombre: "Física I",
            sigla: "FIS100",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Introducción a la informática",
            sigla: "INF110",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Estructuras discretas",
            sigla: "INF119",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Inglés Técnico I",
            sigla: "LIN100",
            electiva: false,
            prerequisitos: []
          },
          {
            nombre: "Calculo I",
            sigla: "MAT101",
            electiva: false,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 2,
        materias: [
          {
            nombre: "Física II",
            sigla: "FIS102",
            electiva: false,
            prerequisitos: ["FIS100"]
          },
          {
            nombre: "Programación I",
            sigla: "INF120",
            electiva: false,
            prerequisitos: ["INF110"]
          },
          {
            nombre: "Álgebra Lineal",
            sigla: "MAT103",
            electiva: false,
            prerequisitos: ["INF119"]
          },
          {
            nombre: "Inglés Técnico II",
            sigla: "LIN101",
            electiva: false,
            prerequisitos: ["LIN100"]
          },
          {
            nombre: "Calculo II",
            sigla: "MAT102",
            electiva: false,
            prerequisitos: ["MAT101"]
          }
        ]
      },
      {
        nivel: 3,
        materias: [
          {
            nombre: "Teoría de campos",
            sigla: "ELT241",
            electiva: false,
            prerequisitos: ["FIS102"]
          },
          {
            nombre: "Programación II",
            sigla: "INF210",
            electiva: false,
            prerequisitos: ["INF120", "MAT103"]
          },
          {
            nombre: "Arquitectura de Computadoras",
            sigla: "INF211",
            electiva: false,
            prerequisitos: ["FIS102", "INF120"]
          },
          {
            nombre: "Análisis de circuitos",
            sigla: "RDS210",
            electiva: false,
            prerequisitos: ["FIS102"]
          },
          {
            nombre: "Ecuaciones Diferenciales",
            sigla: "MAT207",
            electiva: false,
            prerequisitos: ["MAT102"]
          }
        ]
      },
      {
        nivel: 4,
        materias: [
          {
            nombre: "Probabilidades y Estadística I",
            sigla: "MAT202",
            electiva: false,
            prerequisitos: ["MAT102"]
          },
          {
            nombre: "Estructura de Datos I",
            sigla: "INF220",
            electiva: false,
            prerequisitos: ["INF210", "MAT101"]
          },
          {
            nombre: "Programación Ensamblador",
            sigla: "INF221",
            electiva: false,
            prerequisitos: ["INF211"]
          },
          {
            nombre: "Análisis de circuitos electrónicos",
            sigla: "RDS220",
            electiva: false,
            prerequisitos: ["RDS210"]
          },
          {
            nombre: "Métodos Numéricos",
            sigla: "MAT205",
            electiva: false,
            prerequisitos: ["MAT207"]
          }
        ]
      },
      {
        nivel: 5,
        materias: [
          {
            nombre: "Probabilidades y Estadística II",
            sigla: "MAT302",
            electiva: false,
            prerequisitos: ["MAT202"]
          },
          {
            nombre: "Sistemas lógicos y digitales I",
            sigla: "ELT352",
            electiva: false,
            prerequisitos: ["RDS220"]
          },
          {
            nombre: "Señales y sistemas",
            sigla: "ELT354",
            electiva: false,
            prerequisitos: ["ELT241", "MAT207"]
          },
          {
            nombre: "Electrónica aplicada a redes",
            sigla: "RDS310",
            electiva: false,
            prerequisitos: ["RDS220"]
          },
          {
            nombre: "Base de datos I",
            sigla: "INF312",
            electiva: false,
            prerequisitos: ["INF220"]
          },
          {
            nombre: "Diseño de circuitos integrados",
            sigla: "ELC201",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Instrumentación",
            sigla: "ELC202",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 6,
        materias: [
          {
            nombre: "Investigación operativa I",
            sigla: "MAT329",
            electiva: false,
            prerequisitos: ["MAT302"]
          },
          {
            nombre: "Sistemas lógicos y digitales II",
            sigla: "ELT362",
            electiva: false,
            prerequisitos: ["ELT352"]
          },
          {
            nombre: "Sistemas operativos I",
            sigla: "INF323",
            electiva: false,
            prerequisitos: ["RDS310"]
          },
          {
            nombre: "Interpretación de sistemas y señales",
            sigla: "RDS320",
            electiva: false,
            prerequisitos: ["ELT354", "MAT205"]
          },
          {
            nombre: "Base de datos II",
            sigla: "INF322",
            electiva: false,
            prerequisitos: ["INF312"]
          },
          {
            nombre: "Sistemas de comunicación SCADA",
            sigla: "ELC203",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Televisión digital",
            sigla: "ELC204",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 7,
        materias: [
          {
            nombre: "Investigación operativa II",
            sigla: "MAT419",
            electiva: false,
            prerequisitos: ["MAT329"]
          },
          {
            nombre: "Sistemas de comunicación I",
            sigla: "ELT374",
            electiva: false,
            prerequisitos: ["ELT354", "RDS320"]
          },
          {
            nombre: "Sistemas operativos II",
            sigla: "INF413",
            electiva: false,
            prerequisitos: ["INF323"]
          },
          {
            nombre: "Redes I",
            sigla: "INF433",
            electiva: false,
            prerequisitos: ["INF323", "ELT354"]
          },
          {
            nombre: "Apps con micro procesadores",
            sigla: "RDS410",
            electiva: false,
            prerequisitos: ["ELT362", "INF221"]
          },
          {
            nombre: "Domótica",
            sigla: "ELC205",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Líneas y transmisión de antes",
            sigla: "ELC206",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 8,
        materias: [
          {
            nombre: "Preparación y evaluación de proyectos",
            sigla: "ECO449",
            electiva: false,
            prerequisitos: ["MAT419"]
          },
          {
            nombre: "Sistemas de comunicación II",
            sigla: "ELT384",
            electiva: false,
            prerequisitos: ["ELT374"]
          },
          {
            nombre: "Legislación en redes y comunicaciones",
            sigla: "RDS429",
            electiva: false,
            prerequisitos: ["INF433", "ELT374"]
          },
          {
            nombre: "Redes II",
            sigla: "INF423",
            electiva: false,
            prerequisitos: ["INF433"]
          },
          {
            nombre: "Taller de análisis y diseño de redes",
            sigla: "RDS421",
            electiva: false,
            prerequisitos: ["INF433"]
          },
          {
            nombre: "Técnicas para presentación para ingeniería",
            sigla: "ELC207",
            electiva: true,
            prerequisitos: []
          },
          {
            nombre: "Redes ADHOC",
            sigla: "ELC208",
            electiva: true,
            prerequisitos: []
          }
        ]
      },
      {
        nivel: 9,
        materias: [
          {
            nombre: "Taller de grado I",
            sigla: "INF511",
            electiva: false,
            prerequisitos: ["ECO449", "RDS421", "INF423", "RDS429", "ELT384"]
          },
          {
            nombre: "Tecnología Web",
            sigla: "INF513",
            electiva: false,
            prerequisitos: ["ECO449", "RDS421", "INF423", "RDS429", "ELT384"]
          },
          {
            nombre: "Gestión y administración de redes",
            sigla: "RDS511",
            electiva: false,
            prerequisitos: ["ECO449", "RDS421", "INF423", "RDS429", "ELT384"]
          },
          {
            nombre: "Redes inalámbricas y comunicaciones móviles",
            sigla: "RDS512",
            electiva: false,
            prerequisitos: ["ECO449", "RDS421", "INF423", "RDS429", "ELT384"]
          },
          {
            nombre: "Seguridad en redes y transmisión de datos",
            sigla: "RDS519",
            electiva: false,
            prerequisitos: ["ECO449", "RDS421", "INF423", "RDS429", "ELT384"]
          }
        ]
      }
    ]
  }
]

export const facultadDatabase: FacultadProps = {
  id: '26121987',
  nombre: 'Facultad de Ingeniería en Ciencias de la Computación, Redes y Telecomunicaciones',
  sigla: 'FICCT',
  carreras: carreras
}
