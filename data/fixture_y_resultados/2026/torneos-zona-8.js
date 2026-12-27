// data/fixture_y_resultados/2026/torneos-zona-8.js
// Torneos de la Zona 8 que agrupan clubes de varias ligas (se leen aparte de zona-8.js).
// Un torneo aparece en el selector cuando tiene al menos una serie.

const TORNEOS_ZONA_8 = {
  etiqueta: "Torneos FIFI", // título del grupo en el selector de Liga
  torneos_fifi: [
    // ================= COPA DE CAMPEONES (por categorías) =================
    {
      id: "copa-campeones",
      nombre: "Copa de Campeones",
      puntosPG: 2,
      ultimaActualizacion: "7/12/2026",
      // Cada categoría tiene sus propios clubes y grupos: cada serie pertenece a UNA categoría
      // (campo "categoria") y trae directamente sus "fechas". No lleva "categorias".
      // Para sumar otra categoría (ej. 2019) se agregan sus series acá con id "2019-serie-1", etc.
      porCategoria: true,
      series: [
        // ---- 2020 · FASE DE GRUPOS ----
        //serie 1 lista
        {
          id: "2020-serie-1",
          nombre: "Serie 1",
          torneoUnico: true, // grupo único: sin Apertura/Clausura
          clubes: [
            "Aviación Lezica",
            "Pablan",
            "Independiente Lezica",
            "3 de Abril",
            "Santa Catalina",
          ],
          categoria: "2020",
          fechas: [
                  
                {
                  num: 1,
                  partidos: [
                    {
                      local: "Santa Catalina",
                      visitante: "Pablan",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "3 de Abril",
                      visitante: "Independiente Lezica",
                      gl: 0,
                      gv: 3,
                    },

                  ]
                },
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Aviación Lezica",
                      visitante: "Independiente Lezica",
                      gl: 3,
                      gv: 5,
                    },
                    {
                      local: "Santa Catalina",
                      visitante: "3 de Abril",
                      gl: 0,
                      gv: 1,
                    },

                  ]
                },
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Pablan",
                      visitante: "3 de Abril",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Aviación Lezica",
                      visitante: "Santa Catalina",
                      gl: 3,
                      gv: 2,
                    },

                  ]
                },
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Independiente Lezica",
                      visitante: "Santa Catalina",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "Pablan",
                      visitante: "Aviación Lezica",
                      gl: 3,
                      gv: 2,
                    },

                  ]
                },
                {
                  num: 5,
                  partidos: [
                    {
                      local: "3 de Abril",
                      visitante: "Aviación Lezica",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Independiente Lezica",
                      visitante: "Pablan",
                      gl: 2,
                      gv: 1,
                    },

                  ]
                },
          ]
        },
        //serie 2 lista
        {
          id: "2020-serie-2",
          nombre: "Serie 2",
          torneoUnico: true, // grupo único: sin Apertura/Clausura
          clubes: [
            "Urreta",
            "Euskal Erria",
            "Enrique López",
            "Terremoto",
            "Maeso",
          ],
          categoria: "2020",
          fechas: [
                //lista
                {
                  num: 1,
                  partidos: [
                    {
                      local: "Maeso",
                      visitante: "Euskal Erria",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Terremoto",
                      visitante: "Enrique López",
                      gl: 3,
                      gv: 4,
                    },  
                  ]
                },
                //lista
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urreta",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Terremoto",
                      gl: 2,
                      gv: 1,
                    },

                  ]
                },
                //lista
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Euskal Erria",
                      visitante: "Terremoto",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Urreta",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 2,
                    },

                  ]
                },
                //lista
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Euskal Erria",
                      visitante: "Urreta",
                      gl: 3,
                      gv: 3,
                    },

                  ]
                },
                //lista
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Terremoto",
                      visitante: "Urreta",
                      gl: 4,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Euskal Erria",
                      gl: 1,
                      gv: 2,
                    },

                  ]
                },
          ]
        },
        //serie 3 lista
        {
          id: "2020-serie-3",
          nombre: "Serie 3",
          torneoUnico: true, // grupo único: sin Apertura/Clausura
          clubes: [
            "Ciclón del Cerrito",
            "Cosmos Corinto",
            "Carabelas",
            "Dep. Oriental",
            "Nuevo Juventud",
          ],
          categoria: "2020",
          fechas: [
                //lista
                {
                    num: 1,
                    partidos: [
                      {
                        local: "Nuevo Juventud",
                        visitante: "Cosmos Corinto",
                        gl: 3,
                        gv: 0,
                      },
                      {
                        local: "Dep. Oriental",
                        visitante: "Carabelas",
                        gl: 1,
                        gv: 5,
                      },

                    ]
                },
                //lista  
                {
                      num: 2,
                      partidos: [
                        {
                          local: "Ciclón del Cerrito",
                          visitante: "Carabelas",
                          gl: 0,
                          gv: 2,
                        },
                        {
                          local: "Nuevo Juventud",
                          visitante: "Dep. Oriental",
                          gl: 6,
                          gv: 3,
                        },

                      ]
                },  
                {
                      num: 3,
                      partidos: [
                        {
                          local: "Cosmos Corinto",
                          visitante: "Dep. Oriental",
                          gl: 2,
                          gv: 0,
                        },
                        {
                          local: "Ciclón del Cerrito",
                          visitante: "Nuevo Juventud",
                          gl: 0,
                          gv: 1,
                        },

                      ]
                },
                {
                      num: 4,
                      partidos: [
                        {
                          local: "Carabelas",
                          visitante: "Nuevo Juventud",
                          gl: 0,
                          gv: 2,
                        },
                        {
                          local: "Cosmos Corinto",
                          visitante: "Ciclón del Cerrito",
                          gl: 0,
                          gv: 0,
                        },

                      ]
                },
                {
                      num: 5,
                      partidos: [
                        {
                          local: "Carabelas",
                          visitante: "Cosmos Corinto",
                          gl: 0,
                          gv: 0,
                        },
                        {
                          local: "Dep. Oriental",
                          visitante: "Ciclón del Cerrito",
                          gl: 0,
                          gv: 1,
                        },

                      ]
                },  
          ],
        },
        //serie 4 lista
        {
          id: "2020-serie-4",
          nombre: "Serie 4",
          torneoUnico: true, // grupo único: sin Apertura/Clausura
          clubes: [
            "Celtic Jrs.",
            "Montevideo Belgrano",//tomo el lugar de La Tentacion invitada inicialmente
            "Toledo Chico",
            "Juana de América",
            "Ombú Jrs.",
          ],
          categoria: "2020",
          fechas: [
            //lista
                {
                      num: 1,
                      partidos: [
                        {
                          local: "Ombú Jrs.",
                          visitante: "Montevideo Belgrano",
                          gl: 3,
                          gv: 2,
                        },
                        {
                          local: "Juana de América",
                          visitante: "Toledo Chico",
                          gl: 1,
                          gv: 6,
                        },
                      ]
                }, 
                //lista           
                {
                      num: 2,
                      partidos: [
                        {
                          local: "Celtic Jrs.",
                          visitante: "Toledo Chico",
                          gl: 4,
                          gv: 1,
                        },
                        {
                          local: "Ombú Jrs.",
                          visitante: "Juana de América",
                          gl: 3,
                          gv: 0,
                        },

                      ]
                },
                //lista
                {
                      num: 3,
                      partidos: [
                        {
                          local: "Montevideo Belgrano",
                          visitante: "Juana de América",
                          gl: 8,
                          gv: 0,
                        },
                        {
                          local: "Celtic Jrs.",
                          visitante: "Ombú Jrs.",
                          gl: 2,
                          gv: 0,
                        },

                      ]
                },  
                //lista          
                {
                      num: 4,
                      partidos: [
                        {
                          local: "Toledo Chico",
                          visitante: "Ombú Jrs.",
                          gl: 2,
                          gv: 0,
                        },
                        {
                          local: "Montevideo Belgrano",
                          visitante: "Celtic Jrs.",
                          gl: 0,
                          gv: 1,
                        },

                      ]
                },
                //lista
                {
                      num: 5,
                      partidos: [
                        {
                          local: "Juana de América",
                          visitante: "Celtic Jrs.",
                          gl: 0,
                          gv: 11,
                        },
                        {
                          local: "Toledo Chico",
                          visitante: "Montevideo Belgrano",
                          gl: 0,
                          gv: 2,
                        },

                      ]
                },                            
              ],
        },
        //serie5 lista
        {
          id: "2020-serie-5",
          nombre: "Serie 5",
          torneoUnico: true, // grupo único: sin Apertura/Clausura
          clubes: [
            "Estrella del Norte",
            "Covicenova",
            "Zorzal",
            "Holanda",
            "Los Magos",
          ],
          categoria: "2020",
          fechas: [
                //lista
                {
                      num: 1,
                      partidos: [
                        {
                          local: "Los Magos",
                          visitante: "Covicenova",
                          gl: 0,
                          gv: 6,
                        },
                        {
                          local: "Holanda",
                          visitante: "Zorzal",
                          gl: 1,
                          gv: 8,
                        },
                      ]
                },     
                //lista       
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Estrella del Norte",
                      visitante: "Zorzal",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "Los Magos",
                      visitante: "Holanda",
                      gl: 0,
                      gv: 5,
                    },

                  ]
                },
                //lista
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Covicenova",
                      visitante: "Holanda",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Estrella del Norte",
                      visitante: "Los Magos",
                      gl: 6,
                      gv: 0,
                    },

                  ]
                },
                //lista
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Zorzal",
                      visitante: "Los Magos",
                      gl: 11,
                      gv: 0,
                    },
                    {
                      local: "Covicenova",
                      visitante: "Estrella del Norte",
                      gl: 0,
                      gv: 2,
                    },

                  ]
                },
                //lista
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Holanda",
                      visitante: "Estrella del Norte",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Zorzal",
                      visitante: "Covicenova",
                      gl: 5,
                      gv: 0,
                    },

                  ]
                },                  
          ],
        },
        //serie 6
        {
          id: "2020-serie-6",
          nombre: "Serie 6",
          torneoUnico: true, // grupo único: sin Apertura/Clausura
          clubes: [
            "Est. del Sur",
            "Mirador",
            "La Escalinata",
            "Alas Rojas",
            "Don Bosco",
            "Exploradores",
          ],
          categoria: "2020",
          fechas: [
                  
                  //lista
                  {
                      num: 1,
                      partidos: [
                        {
                          local: "Est. del Sur",
                          visitante: "Exploradores",
                          gl: 7,
                          gv: 3,
                        },
                        {
                          local: "Don Bosco",
                          visitante: "Mirador",
                          gl: 0,
                          gv: 1,
                        },
                        {
                          local: "Alas Rojas",
                          visitante: "La Escalinata",
                          gl: 2,
                          gv: 1,
                        },

                      ]
                  },    
                  //lista
                  {
                      num: 2,
                      partidos: [
                        {
                          local: "Est. del Sur",
                          visitante: "La Escalinata",
                          gl: 2,
                          gv: 4,
                        },
                        {
                          local: "Mirador",
                          visitante: "Exploradores",
                          gl: 9,
                          gv: 0,
                        },
                        {
                          local: "Don Bosco",
                          visitante: "Alas Rojas",
                          gl: 0,
                          gv: 2,
                        },

                      ]
                  },  
                  //lista
                  {
                      num: 3,
                      partidos: [
                        {
                          local: "Mirador",
                          visitante: "Alas Rojas",
                          gl: 2,
                          gv: 2,
                        },
                        {
                          local: "La Escalinata",
                          visitante: "Exploradores",
                          gl: 5,
                          gv: 1,
                        },
                        {
                          local: "Est. del Sur",
                          visitante: "Don Bosco",
                          gl: 2,
                          gv: 0,
                        },

                      ]
                  },  
                  //lista                
                  {
                      num: 4,
                      partidos: [
                        {
                          local: "La Escalinata",
                          visitante: "Don Bosco",
                          gl: 0,
                          gv: 0,
                        },
                        {
                          local: "Alas Rojas",
                          visitante: "Exploradores",
                          gl: 6,
                          gv: 0,
                        },
                        {
                          local: "Mirador",
                          visitante: "Est. del Sur",
                          gl: 2,
                          gv: 1,
                        },

                      ]
                  },  
                  //lista                
                  {
                      num: 5,
                      partidos: [
                         {
                          local: "Alas Rojas",
                          visitante: "Est. del Sur",
                          gl: 0,
                          gv: 1,
                        },
                        {
                          local: "Don Bosco",
                          visitante: "Exploradores",
                          gl: 6,
                          gv: 0,
                        },
                        {
                          local: "La Escalinata",
                          visitante: "Mirador",
                          gl: 1,
                          gv: 2,
                        },
                      ]
                  },                  
          ],
        },
        //serie 7 lista
        {
          id: "2020-serie-7",
          nombre: "Serie 7",
          torneoUnico: true, // grupo único: sin Apertura/Clausura
          clubes: [
            "Siete Estrellas",
            "La Lata",
            "La Rinconada",
            "La Picada",
            "Dryco",
          ],
          categoria: "2020",
          fechas: [
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Lata",
                      visitante: "Dryco",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Picada",
                      gl: 2,
                      gv: 0,
                    },

                  ]
                },
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Siete Estrellas",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 7,
                    },
                    {
                      local: "Dryco",
                      visitante: "La Picada",
                      gl: 0,
                      gv: 4,
                    },

                  ]
                },
                {
                  num: 3,
                  partidos: [
                    {
                      local: "La Lata",
                      visitante: "La Picada",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Siete Estrellas",
                      visitante: "Dryco",
                      gl: 1,
                      gv: 1,
                    },

                  ]
                },
                {
                  num: 4,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Dryco",
                      gl: 8,
                      gv: 0,
                    },
                    {
                      local: "La Lata",
                      visitante: "Siete Estrellas",
                      gl: 0,
                      gv: 0,
                    },

                  ]
                },
                {
                  num: 5,
                  partidos: [
                    {
                      local: "La Picada",
                      visitante: "Siete Estrellas",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Lata",
                      gl: 2,
                      gv: 0,
                    },

                  ]
                },
          ]
        },
       
        {
          id: "2020-fase-final", nombre: "Fase Final", tipo: "llave", categoria: "2020",
          // Siembra del cuadro oficial: 1 a 7 = primeros de grupo, 8 a 14 = segundos, 15 y 16 = mejores terceros.
          // Se ordenan por PROMEDIO de puntos por partido (la Serie 6 juega 5 partidos y las demás 4), luego diferencia
          // de gol y goles a favor. Con esta regla las tablas reproducen los 16 números del cuadro oficial.
          siembra: { porPartido: true },
          rondas: [
            { 
              nombre: "Octavos de Final", 
              partidos: [
                { id: "O1", local: { seed: 1 },  visitante: { seed: 15 },gl:2,gv:0   },
                { id: "O2", local: { seed: 5 },  visitante: { seed: 12 },gl:6,gv:0  },
                { id: "O3", local: { seed: 4 },  visitante: { seed: 13 },gl:4,gv:1  },
                { id: "O4", local: { seed: 8 },  visitante: { seed: 9 },gl:0,gv:4  },
                { id: "O5", local: { seed: 10 }, visitante: { seed: 7 },gl:1,gv:2 },
                { id: "O6", local: { seed: 14 }, visitante: { seed: 3 },gl:1,gv:2 },
                { id: "O7", local: { seed: 11 }, visitante: { seed: 6 },gl:0,gv:7 },
                { id: "O8", local: { seed: 2 },  visitante: { seed: 16 }, gl:1,gv:2 },
              ] 
            },
            { 
              nombre: "Cuartos de final", 
              partidos: [
                { id: "C1", local: { ganador: "O1" }, visitante: {  ganador: "O2" },gl:"3(4)",gv:"3(2)"},// 4 a 2 en penales
                { id: "C2", local: { ganador: "O3" }, visitante: {  ganador: "O4" },gl:"1(2)",gv:"1(4)"},// 2 a 4 en penales
                { id: "C3", local: { ganador: "O5" }, visitante: {  ganador: "O6" },gl:0,gv:2},
                { id: "C4", local: { ganador: "O7" }, visitante: {  ganador: "O8" },gl:0,gv:1},

              ] 
            },
            { 
              nombre: "Semifinal", 
              partidos: [
                { id: "S1", local: { ganador: "C1" }, visitante: { ganador: "C2" },gl:2,gv:3 },
                { id: "S2", local: { ganador: "C3" }, visitante: { ganador: "C4" },gl:0,gv:1 },
                
              ] 
            },
            { 
              nombre: "Final", 
              partidos: [
                { id: "F1", local: { ganador: "S1" }, visitante: { ganador: "S2" },gl:1,gv:2},
                { id: "T1", titulo: "Tercer puesto", local: { perdedor: "S1" }, visitante: { perdedor: "S2" }, gl: 1, gv: 1, ganaPen: "Celtic Jrs." }, // 1-1 y ganó Celtic en los penales (se desconoce el marcador de los penales)
              ] 
            },
          ],
        },
        // ---- 2019 · FASE DE GRUPOS ----
        {
          id: "2019-serie-1",
          nombre: "Serie 1",
          torneoUnico: true, // grupo único: sin Apertura/Clausura
          clubes: [
            "Enrique López",
            "Siete Estrellas",
            "Málaga",
            "3 de Abril",
          ],
          categoria: "2019",
          fechas: [
                  
                {
                  num: 1,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "3 de Abril",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Siete Estrellas",
                      visitante: "Málaga",
                      gl: null,
                      gv: null,
                    },

                  ]
                },
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Málaga",
                      gl: null,
                      gv: null,
                    },
                    {
                      local: "3 de Abril",
                      visitante: "Siete Estrellas",
                      gl: 2,
                      gv: 3,
                    },

                  ]
                },
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Siete Estrellas",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "Málaga",
                      visitante: "3 de Abril",
                      gl: null,
                      gv: null,
                    },

                  ]
                },
          
          ]
        },
        // ---- 2018 · FASE DE GRUPOS ----
        // ---- 2017 · FASE DE GRUPOS ----
        // ---- 2016 · FASE DE GRUPOS ----
        // ---- 2015 · FASE DE GRUPOS ----
        // ---- 2014 · FASE DE GRUPOS ----
        // ---- 2013 · FASE DE GRUPOS ----
        
        // ---- 2020 · FASE FINAL: Copa Oro y Copa Plata (llaves) ----
        // Pendiente: se agregan cuando esté definido el formato.
      ],
    },

    // ================= METROPOLITANO =================
    { id: "metropolitano", nombre: "Metropolitano", series: [] },
  ],
};
