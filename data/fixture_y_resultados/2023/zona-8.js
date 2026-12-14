// data/fixture_y_resultados/2025/zona-8.js
// Zona 8 - Temporada 2025
// Liga Prado: Torneo Inicial (Grupo A y Grupo B). Resultados en null = todavía sin cargar (gl = goles local, gv = goles visitante).

const ZONA_8_DB = {
  zona: "Zona 8",
  ligas: [

    //liga prado
    {},
        //liga palermo
    {
      id: "palermo",
      nombre: "Liga Palermo",
      escudo: "ruta/de/tu/imagen/palermo.png", // <--- Agrega la ruta aquí
      puntosPG: 2,
      ultimaActualizacion: "23/11/2026",
      series: [
        // ================= TORNEO PREPARACIÓN - FASE 1 - GRUPO A =================
        {
          id: "prep-f1-a",
          nombre: "Torneo Preparación - Fase 1 - Grupo A",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Poco Sitio",
            "Est. de la Unión",
            "Don Bosco",
            "Nvo. Amanecer",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                    { local: "Don Bosco", visitante: "Nvo. Amanecer", gl: 0, gv: 6 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Don Bosco", gl: 2, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Nvo. Amanecer", gl: 5, gv: 1 },
                    { local: "Don Bosco", visitante: "Est. de la Unión", gl: 0, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Est. de la Unión", gl: 5, gv: 1 },
                    { local: "Don Bosco", visitante: "Nvo. Amanecer", gl: 8, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Don Bosco", gl: 2, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Nvo. Amanecer", gl: 8, gv: 0 },
                    { local: "Don Bosco", visitante: "Est. de la Unión", gl: 2, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                    { local: "Don Bosco", visitante: "Nvo. Amanecer", gl: 7, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Don Bosco", gl: 0, gv: 3 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Nvo. Amanecer", gl: 5, gv: 0 },
                    { local: "Don Bosco", visitante: "Est. de la Unión", gl: 4, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Est. de la Unión", gl: 2, gv: 1 },
                    { local: "Don Bosco", visitante: "Nvo. Amanecer", gl: 7, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Don Bosco", gl: 3, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 6 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Nvo. Amanecer", gl: 4, gv: 0 },
                    { local: "Don Bosco", visitante: "Est. de la Unión", gl: 1, gv: 3 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Est. de la Unión", gl: 2, gv: 1 },
                    { local: "Don Bosco", visitante: "Nvo. Amanecer", gl: 8, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Don Bosco", gl: 0, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Nvo. Amanecer", gl: 3, gv: 1 },
                    { local: "Don Bosco", visitante: "Est. de la Unión", gl: 3, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Est. de la Unión", gl: 2, gv: 1 },
                    { local: "Don Bosco", visitante: "Nvo. Amanecer", gl: 8, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Don Bosco", gl: 1, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 2, gv: 4 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Nvo. Amanecer", gl: 4, gv: 2 },
                    { local: "Don Bosco", visitante: "Est. de la Unión", gl: 4, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Est. de la Unión", gl: 3, gv: 0 },
                    { local: "Don Bosco", visitante: "Nvo. Amanecer", gl: 8, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Don Bosco", gl: 1, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 3 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Nvo. Amanecer", gl: 4, gv: 0 },
                    { local: "Don Bosco", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Est. de la Unión", gl: 1, gv: 3 },
                    { local: "Don Bosco", visitante: "Nvo. Amanecer", gl: 5, gv: 3 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Don Bosco", gl: 1, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 5 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Poco Sitio", visitante: "Nvo. Amanecer", gl: 4, gv: 2 },
                    { local: "Don Bosco", visitante: "Est. de la Unión", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 1 - GRUPO B =================
        {
          id: "prep-f1-b",
          nombre: "Torneo Preparación - Fase 1 - Grupo B",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Enrique López",
            "Urunday",
            "Uruguay Buceo",
            "Nueva Palmira",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Enrique López", visitante: "Urunday", gl: 1, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Nueva Palmira", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Urunday", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                    { local: "Enrique López", visitante: "Nueva Palmira", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Urunday", visitante: "Nueva Palmira", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "Enrique López", visitante: "Uruguay Buceo", gl: 2, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Enrique López", visitante: "Urunday", gl: 4, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Nueva Palmira", gl: 1, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Urunday", visitante: "Uruguay Buceo", gl: 3, gv: 1 },
                    { local: "Enrique López", visitante: "Nueva Palmira", gl: 1, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Urunday", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                    { local: "Enrique López", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Enrique López", visitante: "Urunday", gl: 2, gv: 2 },
                    { local: "Uruguay Buceo", visitante: "Nueva Palmira", gl: 8, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Urunday", visitante: "Uruguay Buceo", gl: 8, gv: 0 },
                    { local: "Enrique López", visitante: "Nueva Palmira", gl: 5, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Urunday", visitante: "Nueva Palmira", gl: 3, gv: 1 },
                    { local: "Enrique López", visitante: "Uruguay Buceo", gl: 4, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Enrique López", visitante: "Urunday", gl: 1, gv: 2 },
                    { local: "Uruguay Buceo", visitante: "Nueva Palmira", gl: 8, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Urunday", visitante: "Uruguay Buceo", gl: 2, gv: 1 },
                    { local: "Enrique López", visitante: "Nueva Palmira", gl: 3, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Urunday", visitante: "Nueva Palmira", gl: 8, gv: 1 },
                    { local: "Enrique López", visitante: "Uruguay Buceo", gl: 3, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Enrique López", visitante: "Urunday", gl: 1, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Nueva Palmira", gl: 1, gv: 3 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Urunday", visitante: "Uruguay Buceo", gl: 7, gv: 1 },
                    { local: "Enrique López", visitante: "Nueva Palmira", gl: 2, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Urunday", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                    { local: "Enrique López", visitante: "Uruguay Buceo", gl: 4, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Enrique López", visitante: "Urunday", gl: 2, gv: 6 },
                    { local: "Uruguay Buceo", visitante: "Nueva Palmira", gl: 4, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Urunday", visitante: "Uruguay Buceo", gl: 3, gv: 3 },
                    { local: "Enrique López", visitante: "Nueva Palmira", gl: 2, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Urunday", visitante: "Nueva Palmira", gl: 6, gv: 0 },
                    { local: "Enrique López", visitante: "Uruguay Buceo", gl: 1, gv: 3 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Enrique López", visitante: "Urunday", gl: 2, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Urunday", visitante: "Uruguay Buceo", gl: 1, gv: 1 },
                    { local: "Enrique López", visitante: "Nueva Palmira", gl: 6, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Urunday", visitante: "Nueva Palmira", gl: 5, gv: 0 },
                    { local: "Enrique López", visitante: "Uruguay Buceo", gl: 5, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Enrique López", visitante: "Urunday", gl: 0, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Nueva Palmira", gl: 6, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Urunday", visitante: "Uruguay Buceo", gl: 5, gv: 2 },
                    { local: "Enrique López", visitante: "Nueva Palmira", gl: 8, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Urunday", visitante: "Nueva Palmira", gl: 9, gv: 1 },
                    { local: "Enrique López", visitante: "Uruguay Buceo", gl: 9, gv: 1 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 1 - GRUPO C =================
        {
          id: "prep-f1-c",
          nombre: "Torneo Preparación - Fase 1 - Grupo C",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Mirador",
            "Unión Vecinal",
            "La Picada",
            "Intermezzo",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Mirador", visitante: "Unión Vecinal", gl: 2, gv: 1 },
                    { local: "La Picada", visitante: "Intermezzo", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Intermezzo", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "La Picada", visitante: "Mirador", gl: 1, gv: 4 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "La Picada", gl: 3, gv: 1 },
                    { local: "Mirador", visitante: "Intermezzo", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Mirador", visitante: "Unión Vecinal", gl: null, gv: null }, // sin dato en la planilla
                    { local: "La Picada", visitante: "Intermezzo", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Intermezzo", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "La Picada", visitante: "Mirador", gl: 3, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "La Picada", gl: 3, gv: 0 },
                    { local: "Mirador", visitante: "Intermezzo", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Mirador", visitante: "Unión Vecinal", gl: 4, gv: 1 },
                    { local: "La Picada", visitante: "Intermezzo", gl: 4, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Intermezzo", gl: 7, gv: 0 },
                    { local: "La Picada", visitante: "Mirador", gl: 0, gv: 2 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "La Picada", gl: 3, gv: 1 },
                    { local: "Mirador", visitante: "Intermezzo", gl: 8, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Mirador", visitante: "Unión Vecinal", gl: 1, gv: 1 },
                    { local: "La Picada", visitante: "Intermezzo", gl: 3, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Intermezzo", gl: 3, gv: 0 },
                    { local: "La Picada", visitante: "Mirador", gl: 2, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "La Picada", gl: 0, gv: 1 },
                    { local: "Mirador", visitante: "Intermezzo", gl: 4, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Mirador", visitante: "Unión Vecinal", gl: 0, gv: 2 },
                    { local: "La Picada", visitante: "Intermezzo", gl: 3, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Intermezzo", gl: 8, gv: 0 },
                    { local: "La Picada", visitante: "Mirador", gl: 1, gv: 3 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "La Picada", gl: 1, gv: 4 },
                    { local: "Mirador", visitante: "Intermezzo", gl: 3, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Mirador", visitante: "Unión Vecinal", gl: 1, gv: 8 },
                    { local: "La Picada", visitante: "Intermezzo", gl: 6, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Intermezzo", gl: 6, gv: 3 },
                    { local: "La Picada", visitante: "Mirador", gl: 2, gv: 2 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "La Picada", gl: 2, gv: 5 },
                    { local: "Mirador", visitante: "Intermezzo", gl: 6, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Mirador", visitante: "Unión Vecinal", gl: 1, gv: 4 },
                    { local: "La Picada", visitante: "Intermezzo", gl: 1, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Intermezzo", gl: 6, gv: 3 },
                    { local: "La Picada", visitante: "Mirador", gl: 0, gv: 3 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "La Picada", gl: 2, gv: 0 },
                    { local: "Mirador", visitante: "Intermezzo", gl: 8, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Mirador", visitante: "Unión Vecinal", gl: 2, gv: 3 },
                    { local: "La Picada", visitante: "Intermezzo", gl: 4, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "La Picada", visitante: "Mirador", gl: 0, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "La Picada", gl: 3, gv: 2 },
                    { local: "Mirador", visitante: "Intermezzo", gl: 7, gv: 4 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 1 - GRUPO D =================
        {
          id: "prep-f1-d",
          nombre: "Torneo Preparación - Fase 1 - Grupo D",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Dep. Oriental",
            "Dryco",
            "Carabelas",
            "Maeso",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Dryco", gl: 0, gv: 2 },
                    { local: "Carabelas", visitante: "Maeso", gl: 2, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Carabelas", visitante: "Dep. Oriental", gl: 0, gv: 0 },
                    { local: "Maeso", visitante: "Dryco", gl: 1, gv: 2 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Maeso", visitante: "Dep. Oriental", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Carabelas", gl: 0, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Dryco", gl: 3, gv: 1 },
                    { local: "Carabelas", visitante: "Maeso", gl: 4, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Carabelas", visitante: "Dep. Oriental", gl: 6, gv: 0 },
                    { local: "Maeso", visitante: "Dryco", gl: 0, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Maeso", visitante: "Dep. Oriental", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Carabelas", gl: 0, gv: 5 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Dryco", gl: 2, gv: 1 },
                    { local: "Carabelas", visitante: "Maeso", gl: 2, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Carabelas", visitante: "Dep. Oriental", gl: 1, gv: 1 },
                    { local: "Maeso", visitante: "Dryco", gl: 5, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Maeso", visitante: "Dep. Oriental", gl: 1, gv: 3 },
                    { local: "Dryco", visitante: "Carabelas", gl: 0, gv: 5 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Dryco", gl: 8, gv: 0 },
                    { local: "Carabelas", visitante: "Maeso", gl: 3, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Carabelas", visitante: "Dep. Oriental", gl: 0, gv: 1 },
                    { local: "Maeso", visitante: "Dryco", gl: 5, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Maeso", visitante: "Dep. Oriental", gl: 0, gv: 0 },
                    { local: "Dryco", visitante: "Carabelas", gl: 0, gv: 7 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Dryco", gl: 0, gv: 0 },
                    { local: "Carabelas", visitante: "Maeso", gl: null, gv: null }, // pendiente (celeste en la planilla)
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Carabelas", visitante: "Dep. Oriental", gl: 3, gv: 0 },
                    { local: "Maeso", visitante: "Dryco", gl: 3, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Maeso", visitante: "Dep. Oriental", gl: 2, gv: 2 },
                    { local: "Dryco", visitante: "Carabelas", gl: 0, gv: 4 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Dryco", gl: 3, gv: 1 },
                    { local: "Carabelas", visitante: "Maeso", gl: null, gv: null }, // pendiente (celeste en la planilla)
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Carabelas", visitante: "Dep. Oriental", gl: 3, gv: 1 },
                    { local: "Maeso", visitante: "Dryco", gl: 3, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Maeso", visitante: "Dep. Oriental", gl: 2, gv: 0 },
                    { local: "Dryco", visitante: "Carabelas", gl: 0, gv: 6 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Dryco", gl: 1, gv: 1 },
                    { local: "Carabelas", visitante: "Maeso", gl: 1, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Carabelas", visitante: "Dep. Oriental", gl: 1, gv: 5 },
                    { local: "Maeso", visitante: "Dryco", gl: 3, gv: 3 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Maeso", visitante: "Dep. Oriental", gl: 4, gv: 3 },
                    { local: "Dryco", visitante: "Carabelas", gl: 2, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Dryco", gl: 1, gv: 1 },
                    { local: "Carabelas", visitante: "Maeso", gl: 0, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Carabelas", visitante: "Dep. Oriental", gl: 1, gv: 1 },
                    { local: "Maeso", visitante: "Dryco", gl: 1, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Maeso", visitante: "Dep. Oriental", gl: 1, gv: 0 },
                    { local: "Dryco", visitante: "Carabelas", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 1 - GRUPO E =================
        {
          id: "prep-f1-e",
          nombre: "Torneo Preparación - Fase 1 - Grupo E",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Alas Rojas",
            "R. del Reducto",
            "Nuevo América",
            "Sur2000",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "Nuevo América", visitante: "Sur2000", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "Sur2000", visitante: "R. del Reducto", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 6, gv: 0 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 2, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 3, gv: 1 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 3, gv: 1 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 2, gv: 1 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 0, gv: 2 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 5, gv: 2 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 4, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 8, gv: 0 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 5, gv: 0 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 8, gv: 0 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 2, gv: 2 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 1, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 4, gv: 1 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 1, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 4, gv: 1 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 0, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 3, gv: 4 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 6, gv: 1 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 4, gv: 2 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 0, gv: 4 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 0, gv: 1 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 1, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 0, gv: 4 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 1, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 1, gv: 1 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 2, gv: 1 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 1 - GRUPO F =================
        {
          id: "prep-f1-f",
          nombre: "Torneo Preparación - Fase 1 - Grupo F",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "La Escalinata",
            "Euskal Erria",
            "Est. del Sur",
            "Aebu",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "La Escalinata", visitante: "Euskal Erria", gl: 3, gv: 0 },
                    { local: "Est. del Sur", visitante: "Aebu", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "La Escalinata", visitante: "Aebu", gl: 5, gv: 1 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 0, gv: 2 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Est. del Sur", visitante: "La Escalinata", gl: 1, gv: 7 },
                    { local: "Aebu", visitante: "Euskal Erria", gl: 1, gv: 5 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "La Escalinata", visitante: "Euskal Erria", gl: 7, gv: 0 },
                    { local: "Est. del Sur", visitante: "Aebu", gl: 8, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "La Escalinata", visitante: "Aebu", gl: 3, gv: 1 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 3, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Est. del Sur", visitante: "La Escalinata", gl: 0, gv: 0 },
                    { local: "Aebu", visitante: "Euskal Erria", gl: 2, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "La Escalinata", visitante: "Euskal Erria", gl: 2, gv: 2 },
                    { local: "Est. del Sur", visitante: "Aebu", gl: 4, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "La Escalinata", visitante: "Aebu", gl: 3, gv: 0 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 1, gv: 2 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Est. del Sur", visitante: "La Escalinata", gl: 2, gv: 4 },
                    { local: "Aebu", visitante: "Euskal Erria", gl: 4, gv: 3 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "La Escalinata", visitante: "Euskal Erria", gl: 2, gv: 1 },
                    { local: "Est. del Sur", visitante: "Aebu", gl: 6, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "La Escalinata", visitante: "Aebu", gl: 7, gv: 2 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 0, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Est. del Sur", visitante: "La Escalinata", gl: 0, gv: 0 },
                    { local: "Aebu", visitante: "Euskal Erria", gl: 3, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "La Escalinata", visitante: "Euskal Erria", gl: 6, gv: 1 },
                    { local: "Est. del Sur", visitante: "Aebu", gl: 3, gv: 2 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "La Escalinata", visitante: "Aebu", gl: 9, gv: 1 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 0, gv: 3 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Est. del Sur", visitante: "La Escalinata", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Euskal Erria", gl: 0, gv: 6 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "La Escalinata", visitante: "Euskal Erria", gl: 2, gv: 1 },
                    { local: "Est. del Sur", visitante: "Aebu", gl: 2, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "La Escalinata", visitante: "Aebu", gl: 3, gv: 1 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 3, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Est. del Sur", visitante: "La Escalinata", gl: 1, gv: 0 },
                    { local: "Aebu", visitante: "Euskal Erria", gl: 0, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "La Escalinata", visitante: "Euskal Erria", gl: 2, gv: 0 },
                    { local: "Est. del Sur", visitante: "Aebu", gl: 3, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "La Escalinata", visitante: "Aebu", gl: 9, gv: 1 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 3, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Est. del Sur", visitante: "La Escalinata", gl: 0, gv: 3 },
                    { local: "Aebu", visitante: "Euskal Erria", gl: 3, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "La Escalinata", visitante: "Euskal Erria", gl: 3, gv: 0 },
                    { local: "Est. del Sur", visitante: "Aebu", gl: 3, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "La Escalinata", visitante: "Aebu", gl: 3, gv: 2 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 1, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "Est. del Sur", visitante: "La Escalinata", gl: 1, gv: 1 },
                    { local: "Aebu", visitante: "Euskal Erria", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 1 - GRUPO G =================
        {
          id: "prep-f1-g",
          nombre: "Torneo Preparación - Fase 1 - Grupo G",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Terremoto",
            "Rayo Rojo",
            "La Rinconada",
            "Exploradores",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 0, gv: 2 },
                    { local: "La Rinconada", visitante: "Exploradores", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 1, gv: 0 },
                    { local: "La Rinconada", visitante: "Rayo Rojo", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "La Rinconada", visitante: "Terremoto", gl: 6, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 8, gv: 0 },
                    { local: "La Rinconada", visitante: "Exploradores", gl: 6, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 5, gv: 0 },
                    { local: "La Rinconada", visitante: "Rayo Rojo", gl: 8, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "La Rinconada", visitante: "Terremoto", gl: 3, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 0, gv: 3 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "La Rinconada", visitante: "Exploradores", gl: 3, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 1, gv: 2 },
                    { local: "La Rinconada", visitante: "Rayo Rojo", gl: 2, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "La Rinconada", visitante: "Terremoto", gl: 8, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 4, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 0, gv: 4 },
                    { local: "La Rinconada", visitante: "Exploradores", gl: 1, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 0, gv: 3 },
                    { local: "La Rinconada", visitante: "Rayo Rojo", gl: 1, gv: 2 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "La Rinconada", visitante: "Terremoto", gl: 5, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 2, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 0, gv: 4 },
                    { local: "La Rinconada", visitante: "Exploradores", gl: 3, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 0, gv: 1 },
                    { local: "La Rinconada", visitante: "Rayo Rojo", gl: 6, gv: 1 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "La Rinconada", visitante: "Terremoto", gl: 6, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 0, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 2, gv: 3 },
                    { local: "La Rinconada", visitante: "Exploradores", gl: 3, gv: 1 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 2, gv: 2 },
                    { local: "La Rinconada", visitante: "Rayo Rojo", gl: 7, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "La Rinconada", visitante: "Terremoto", gl: 4, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 2, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 0, gv: 0 },
                    { local: "La Rinconada", visitante: "Exploradores", gl: 2, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 0, gv: 1 },
                    { local: "La Rinconada", visitante: "Rayo Rojo", gl: 2, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "La Rinconada", visitante: "Terremoto", gl: 4, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 1, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 1,
                  partidos: [
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 2, gv: 1 },
                    { local: "La Rinconada", visitante: "Exploradores", gl: 0, gv: 0 },
                  ],
                },
                {
                  num: 2,
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 7, gv: 0 },
                    { local: "La Rinconada", visitante: "Rayo Rojo", gl: 4, gv: 0 },
                  ],
                },
                {
                  num: 3,
                  partidos: [
                    { local: "La Rinconada", visitante: "Terremoto", gl: 7, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 3, gv: 0 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 2 - GRUPO 1 =================
        // Fase 2: por ahora solo la Fecha 4 (la primera de la Fase 2). Faltan las Fechas 5 y 6.
        {
          id: "prep-f2-1",
          nombre: "Torneo Preparación - Fase 2 - Grupo 1",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Unión Vecinal",
            "Poco Sitio",
            "La Rinconada",
            "Alas Rojas",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Poco Sitio", gl: 1, gv: 2 },
                    { local: "La Rinconada", visitante: "Alas Rojas", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Poco Sitio", gl: 1, gv: 4 },
                    { local: "La Rinconada", visitante: "Alas Rojas", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Poco Sitio", gl: 1, gv: 1 },
                    { local: "La Rinconada", visitante: "Alas Rojas", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Poco Sitio", gl: 1, gv: 6 },
                    { local: "La Rinconada", visitante: "Alas Rojas", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Poco Sitio", gl: 1, gv: 0 },
                    { local: "La Rinconada", visitante: "Alas Rojas", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Poco Sitio", gl: 4, gv: 0 },
                    { local: "La Rinconada", visitante: "Alas Rojas", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Poco Sitio", gl: 6, gv: 1 },
                    { local: "La Rinconada", visitante: "Alas Rojas", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Unión Vecinal", visitante: "Poco Sitio", gl: 2, gv: 0 },
                    { local: "La Rinconada", visitante: "Alas Rojas", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 2 - GRUPO 2 =================
        // Fase 2: por ahora solo la Fecha 4 (la primera de la Fase 2). Faltan las Fechas 5 y 6.
        {
          id: "prep-f2-2",
          nombre: "Torneo Preparación - Fase 2 - Grupo 2",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Urunday",
            "Carabelas",
            "La Escalinata",
            "Don Bosco",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Urunday", visitante: "Carabelas", gl: null, gv: null }, // sin dato en la planilla
                    { local: "La Escalinata", visitante: "Don Bosco", gl: 2, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Urunday", visitante: "Carabelas", gl: 0, gv: 4 },
                    { local: "La Escalinata", visitante: "Don Bosco", gl: 2, gv: 3 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Urunday", visitante: "Carabelas", gl: 2, gv: 1 },
                    { local: "La Escalinata", visitante: "Don Bosco", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Urunday", visitante: "Carabelas", gl: 3, gv: 1 },
                    { local: "La Escalinata", visitante: "Don Bosco", gl: 6, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Urunday", visitante: "Carabelas", gl: 2, gv: 2 },
                    { local: "La Escalinata", visitante: "Don Bosco", gl: 2, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Urunday", visitante: "Carabelas", gl: 3, gv: 8 },
                    { local: "La Escalinata", visitante: "Don Bosco", gl: 3, gv: 4 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Urunday", visitante: "Carabelas", gl: 1, gv: 2 },
                    { local: "La Escalinata", visitante: "Don Bosco", gl: 1, gv: 3 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Urunday", visitante: "Carabelas", gl: null, gv: null }, // sin dato en la planilla
                    { local: "La Escalinata", visitante: "Don Bosco", gl: 2, gv: 1 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 2 - GRUPO 3 =================
        // Fase 2: por ahora solo la Fecha 4 (la primera de la Fase 2). Faltan las Fechas 5 y 6.
        {
          id: "prep-f2-3",
          nombre: "Torneo Preparación - Fase 2 - Grupo 3",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Enrique López",
            "Maeso",
            "Est. del Sur",
            "Est. de la Unión",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Enrique López", visitante: "Maeso", gl: 1, gv: 0 },
                    { local: "Est. del Sur", visitante: "Est. de la Unión", gl: 0, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Enrique López", visitante: "Maeso", gl: 1, gv: 0 },
                    { local: "Est. del Sur", visitante: "Est. de la Unión", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Enrique López", visitante: "Maeso", gl: 0, gv: 3 },
                    { local: "Est. del Sur", visitante: "Est. de la Unión", gl: 3, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Enrique López", visitante: "Maeso", gl: 0, gv: 2 },
                    { local: "Est. del Sur", visitante: "Est. de la Unión", gl: 1, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Enrique López", visitante: "Maeso", gl: 3, gv: 2 },
                    { local: "Est. del Sur", visitante: "Est. de la Unión", gl: 3, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Enrique López", visitante: "Maeso", gl: 0, gv: 4 },
                    { local: "Est. del Sur", visitante: "Est. de la Unión", gl: 4, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Enrique López", visitante: "Maeso", gl: 1, gv: 3 },
                    { local: "Est. del Sur", visitante: "Est. de la Unión", gl: 0, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Enrique López", visitante: "Maeso", gl: null, gv: null }, // sin dato en la planilla
                    { local: "Est. del Sur", visitante: "Est. de la Unión", gl: 1, gv: 3 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 2 - GRUPO 4 =================
        // Fase 2: por ahora solo la Fecha 4 (la primera de la Fase 2). Faltan las Fechas 5 y 6.
        {
          id: "prep-f2-4",
          nombre: "Torneo Preparación - Fase 2 - Grupo 4",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Mirador",
            "Sur2000",
            "Rayo Rojo",
            "Uruguay Buceo",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Mirador", visitante: "Sur2000", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Mirador", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Mirador", visitante: "Sur2000", gl: 7, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 3, gv: 3 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Mirador", visitante: "Sur2000", gl: 1, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 0, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Mirador", visitante: "Sur2000", gl: 4, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Mirador", visitante: "Sur2000", gl: 6, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Mirador", visitante: "Sur2000", gl: 8, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 2, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Mirador", visitante: "Sur2000", gl: 4, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 0, gv: 2 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 2 - GRUPO 5 =================
        // Fase 2: por ahora solo la Fecha 4 (la primera de la Fase 2). Faltan las Fechas 5 y 6.
        {
          id: "prep-f2-5",
          nombre: "Torneo Preparación - Fase 2 - Grupo 5",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "La Picada",
            "Nuevo América",
            "Exploradores",
            "Nvo. Amanecer",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "La Picada", visitante: "Nuevo América", gl: 3, gv: 3 },
                    { local: "Exploradores", visitante: "Nvo. Amanecer", gl: 0, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "La Picada", visitante: "Nuevo América", gl: 7, gv: 0 },
                    { local: "Exploradores", visitante: "Nvo. Amanecer", gl: 2, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "La Picada", visitante: "Nuevo América", gl: 6, gv: 0 },
                    { local: "Exploradores", visitante: "Nvo. Amanecer", gl: 4, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "La Picada", visitante: "Nuevo América", gl: 3, gv: 1 },
                    { local: "Exploradores", visitante: "Nvo. Amanecer", gl: 3, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "La Picada", visitante: "Nuevo América", gl: 7, gv: 0 },
                    { local: "Exploradores", visitante: "Nvo. Amanecer", gl: 3, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "La Picada", visitante: "Nuevo América", gl: 6, gv: 0 },
                    { local: "Exploradores", visitante: "Nvo. Amanecer", gl: 5, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "La Picada", visitante: "Nuevo América", gl: 4, gv: 2 },
                    { local: "Exploradores", visitante: "Nvo. Amanecer", gl: 2, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "La Picada", visitante: "Nuevo América", gl: 1, gv: 0 },
                    { local: "Exploradores", visitante: "Nvo. Amanecer", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 2 - GRUPO 6 =================
        // Fase 2: por ahora solo la Fecha 4 (la primera de la Fase 2). Faltan las Fechas 5 y 6.
        {
          id: "prep-f2-6",
          nombre: "Torneo Preparación - Fase 2 - Grupo 6",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Dep. Oriental",
            "Euskal Erria",
            "Nueva Palmira",
            "Intermezzo",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Euskal Erria", gl: null, gv: null }, // sin dato en la planilla
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Euskal Erria", gl: 4, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Euskal Erria", gl: null, gv: null }, // sin dato en la planilla
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 1, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Euskal Erria", gl: 0, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 5, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Euskal Erria", gl: null, gv: null }, // sin dato en la planilla
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Euskal Erria", gl: 2, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 3, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dep. Oriental", visitante: "Euskal Erria", gl: null, gv: null }, // sin dato en la planilla
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
              ],
            },
          ],
        },
        // ================= TORNEO PREPARACIÓN - FASE 2 - GRUPO 7 =================
        // Fase 2: por ahora solo la Fecha 4 (la primera de la Fase 2). Faltan las Fechas 5 y 6.
        {
          id: "prep-f2-7",
          nombre: "Torneo Preparación - Fase 2 - Grupo 7",
          torneoUnico: true, // sin Apertura/Clausura
          clubes: [
            "Dryco",
            "R. del Reducto",
            "Aebu",
            "Terremoto",
          ],
          categorias: [
            {
              id: "2017",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dryco", visitante: "R. del Reducto", gl: 2, gv: 0 }, // W.O. (celda amarilla)
                    { local: "Aebu", visitante: "Terremoto", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
              ],
            },
            {
              id: "2016",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dryco", visitante: "R. del Reducto", gl: 3, gv: 1 },
                    { local: "Aebu", visitante: "Terremoto", gl: 0, gv: 5 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dryco", visitante: "R. del Reducto", gl: 2, gv: 0 },
                    { local: "Aebu", visitante: "Terremoto", gl: 2, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dryco", visitante: "R. del Reducto", gl: 1, gv: 0 },
                    { local: "Aebu", visitante: "Terremoto", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dryco", visitante: "R. del Reducto", gl: 3, gv: 0 },
                    { local: "Aebu", visitante: "Terremoto", gl: 2, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dryco", visitante: "R. del Reducto", gl: 2, gv: 1 },
                    { local: "Aebu", visitante: "Terremoto", gl: 0, gv: 5 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dryco", visitante: "R. del Reducto", gl: 6, gv: 1 },
                    { local: "Aebu", visitante: "Terremoto", gl: 2, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              fechas: [
                {
                  num: 4,
                  partidos: [
                    { local: "Dryco", visitante: "R. del Reducto", gl: 5, gv: 0 },
                    { local: "Aebu", visitante: "Terremoto", gl: null, gv: null }, // sin dato en la planilla
                  ],
                },
              ],
            },
          ],
        },
        // ================= SERIE NEGRA (Apertura: fechas 1-9 · Clausura: fechas 10-18) =================
        {
          id: "palermo-negra",
          nombre: "Serie Negra",
          clubes: [
            "Mirador",
            "Est. del Sur",
            "La Picada",
            "Exploradores",
            "Euskal Erria",
            "Terremoto",
            "Rayo Rojo",
            "Uruguay Buceo",
            "Dryco",
          ],
          categorias: [
            {
              id: "2017",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: La Picada)
                {
                  num: 1,
                  libre: "La Picada",
                  partidos: [
                    { local: "Exploradores", visitante: "Terremoto", gl: 0, gv: 5 },
                    { local: "Dryco", visitante: "Rayo Rojo", gl: 3, gv: 0 },
                    { local: "Est. del Sur", visitante: "Mirador", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "Uruguay Buceo", gl: 1, gv: 2 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Uruguay Buceo)
                {
                  num: 2,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Mirador", visitante: "Euskal Erria", gl: 3, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Est. del Sur", gl: 0, gv: 0 },
                    { local: "Terremoto", visitante: "Dryco", gl: 2, gv: 2 },
                    { local: "La Picada", visitante: "Exploradores", gl: 1, gv: 0 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Exploradores)
                {
                  num: 3,
                  libre: "Exploradores",
                  partidos: [
                    { local: "Dryco", visitante: "La Picada", gl: 2, gv: 2 },
                    { local: "Est. del Sur", visitante: "Terremoto", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "Rayo Rojo", gl: 2, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Mirador", gl: 0, gv: 0 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Mirador)
                {
                  num: 4,
                  libre: "Mirador",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 1, gv: 2 },
                    { local: "Terremoto", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "La Picada", visitante: "Est. del Sur", gl: 2, gv: 2 },
                    { local: "Exploradores", visitante: "Dryco", gl: 0, gv: 1 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Dryco)
                {
                  num: 5,
                  libre: "Dryco",
                  partidos: [
                    { local: "Est. del Sur", visitante: "Exploradores", gl: 4, gv: 1 },
                    { local: "Euskal Erria", visitante: "La Picada", gl: 2, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Terremoto", gl: 1, gv: 1 },
                    { local: "Mirador", visitante: "Rayo Rojo", gl: 2, gv: 0 },
                  ],
                },
                //fecha 6 (Apertura) (libre: Rayo Rojo)
                {
                  num: 6,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Terremoto", visitante: "Mirador", gl: 3, gv: 1 },
                    { local: "La Picada", visitante: "Uruguay Buceo", gl: 1, gv: 2 },
                    { local: "Exploradores", visitante: "Euskal Erria", gl: 0, gv: 8 },
                    { local: "Dryco", visitante: "Est. del Sur", gl: 0, gv: 1 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Est. del Sur)
                {
                  num: 7,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Dryco", gl: 0, gv: 4 },
                    { local: "Uruguay Buceo", visitante: "Exploradores", gl: 3, gv: 0 },
                    { local: "Mirador", visitante: "La Picada", gl: 5, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Terremoto", gl: 1, gv: 4 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Terremoto)
                {
                  num: 8,
                  libre: "Terremoto",
                  partidos: [
                    { local: "La Picada", visitante: "Rayo Rojo", gl: 3, gv: 1 },
                    { local: "Exploradores", visitante: "Mirador", gl: 0, gv: 2 },
                    { local: "Dryco", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 0, gv: 2 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Euskal Erria)
                {
                  num: 9,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Mirador", visitante: "Dryco", gl: 3, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Est. del Sur", gl: 1, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 2, gv: 0 },
                    { local: "Terremoto", visitante: "La Picada", gl: 0, gv: 0 },
                  ],
                },
                //fecha 10 (Clausura) (libre: La Picada)
                {
                  num: 10,
                  libre: "La Picada",
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 4, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Dryco", gl: 1, gv: 2 },
                    { local: "Mirador", visitante: "Est. del Sur", gl: 3, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Euskal Erria", gl: 1, gv: 1 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Uruguay Buceo)
                {
                  num: 11,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Mirador", gl: 3, gv: 1 },
                    { local: "Est. del Sur", visitante: "Rayo Rojo", gl: 3, gv: 0 },
                    { local: "Dryco", visitante: "Terremoto", gl: 2, gv: 1 },
                    { local: "Exploradores", visitante: "La Picada", gl: 0, gv: 3 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Exploradores)
                {
                  num: 12,
                  libre: "Exploradores",
                  partidos: [
                    { local: "La Picada", visitante: "Dryco", gl: 1, gv: 0 },
                    { local: "Terremoto", visitante: "Est. del Sur", gl: 1, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Euskal Erria", gl: 0, gv: 0 },
                    { local: "Mirador", visitante: "Uruguay Buceo", gl: 3, gv: 1 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Mirador)
                {
                  num: 13,
                  libre: "Mirador",
                  partidos: [
                    { local: "Uruguay Buceo", visitante: "Rayo Rojo", gl: 2, gv: 0 },
                    { local: "Euskal Erria", visitante: "Terremoto", gl: 1, gv: 1 },
                    { local: "Est. del Sur", visitante: "La Picada", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Exploradores", gl: 3, gv: 2 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Dryco)
                {
                  num: 14,
                  libre: "Dryco",
                  partidos: [
                    { local: "Exploradores", visitante: "Est. del Sur", gl: 0, gv: 1 },
                    { local: "La Picada", visitante: "Euskal Erria", gl: 3, gv: 3 },
                    { local: "Terremoto", visitante: "Uruguay Buceo", gl: 0, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Mirador", gl: 0, gv: 2 },
                  ],
                },
                //fecha 15 (Clausura) (libre: Rayo Rojo)
                {
                  num: 15,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Mirador", visitante: "Terremoto", gl: 6, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "La Picada", gl: 2, gv: 1 },
                    { local: "Euskal Erria", visitante: "Exploradores", gl: 6, gv: 0 },
                    { local: "Est. del Sur", visitante: "Dryco", gl: 1, gv: 0 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Est. del Sur)
                {
                  num: 16,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Dryco", visitante: "Euskal Erria", gl: 0, gv: 0 },
                    { local: "Exploradores", visitante: "Uruguay Buceo", gl: 0, gv: 8 },
                    { local: "La Picada", visitante: "Mirador", gl: 3, gv: 3 },
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 0, gv: 1 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Terremoto)
                {
                  num: 17,
                  libre: "Terremoto",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "La Picada", gl: 1, gv: 0 },
                    { local: "Mirador", visitante: "Exploradores", gl: 5, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Dryco", gl: 4, gv: 0 },
                    { local: "Euskal Erria", visitante: "Est. del Sur", gl: 5, gv: 0 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Euskal Erria)
                {
                  num: 18,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Dryco", visitante: "Mirador", gl: 0, gv: 3 },
                    { local: "Est. del Sur", visitante: "Uruguay Buceo", gl: 1, gv: 2 },
                    { local: "Exploradores", visitante: "Rayo Rojo", gl: 1, gv: 4 },
                    { local: "La Picada", visitante: "Terremoto", gl: 0, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: La Picada)
                {
                  num: 1,
                  libre: "La Picada",
                  partidos: [
                    { local: "Exploradores", visitante: "Terremoto", gl: 2, gv: 4 },
                    { local: "Dryco", visitante: "Rayo Rojo", gl: 3, gv: 0 },
                    { local: "Est. del Sur", visitante: "Mirador", gl: 1, gv: 1 },
                    { local: "Euskal Erria", visitante: "Uruguay Buceo", gl: 0, gv: 2 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Uruguay Buceo)
                {
                  num: 2,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Mirador", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Est. del Sur", gl: 1, gv: 4 },
                    { local: "Terremoto", visitante: "Dryco", gl: 1, gv: 1 },
                    { local: "La Picada", visitante: "Exploradores", gl: 2, gv: 1 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Exploradores)
                {
                  num: 3,
                  libre: "Exploradores",
                  partidos: [
                    { local: "Dryco", visitante: "La Picada", gl: 1, gv: 2 },
                    { local: "Est. del Sur", visitante: "Terremoto", gl: 1, gv: 1 },
                    { local: "Euskal Erria", visitante: "Rayo Rojo", gl: 3, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Mirador", gl: 2, gv: 0 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Mirador)
                {
                  num: 4,
                  libre: "Mirador",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 1, gv: 2 },
                    { local: "Terremoto", visitante: "Euskal Erria", gl: 6, gv: 0 },
                    { local: "La Picada", visitante: "Est. del Sur", gl: 3, gv: 0 },
                    { local: "Exploradores", visitante: "Dryco", gl: 1, gv: 0 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Dryco)
                {
                  num: 5,
                  libre: "Dryco",
                  partidos: [
                    { local: "Est. del Sur", visitante: "Exploradores", gl: 2, gv: 0 },
                    { local: "Euskal Erria", visitante: "La Picada", gl: 0, gv: 5 },
                    { local: "Uruguay Buceo", visitante: "Terremoto", gl: 0, gv: 6 },
                    { local: "Mirador", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                  ],
                },
                //fecha 6 (Apertura) (libre: Rayo Rojo)
                {
                  num: 6,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Terremoto", visitante: "Mirador", gl: 3, gv: 0 },
                    { local: "La Picada", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                    { local: "Exploradores", visitante: "Euskal Erria", gl: 3, gv: 0 },
                    { local: "Dryco", visitante: "Est. del Sur", gl: 1, gv: 2 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Est. del Sur)
                {
                  num: 7,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Dryco", gl: 0, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Exploradores", gl: 1, gv: 3 },
                    { local: "Mirador", visitante: "La Picada", gl: 0, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Terremoto", gl: 0, gv: 1 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Terremoto)
                {
                  num: 8,
                  libre: "Terremoto",
                  partidos: [
                    { local: "La Picada", visitante: "Rayo Rojo", gl: 5, gv: 0 },
                    { local: "Exploradores", visitante: "Mirador", gl: 2, gv: 2 },
                    { local: "Dryco", visitante: "Uruguay Buceo", gl: 2, gv: 0 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 2, gv: 0 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Euskal Erria)
                {
                  num: 9,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Mirador", visitante: "Dryco", gl: 1, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Est. del Sur", gl: 1, gv: 4 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 0, gv: 4 },
                    { local: "Terremoto", visitante: "La Picada", gl: 2, gv: 0 },
                  ],
                },
                //fecha 10 (Clausura) (libre: La Picada)
                {
                  num: 10,
                  libre: "La Picada",
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 6, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Dryco", gl: 1, gv: 2 },
                    { local: "Mirador", visitante: "Est. del Sur", gl: 1, gv: 2 },
                    { local: "Uruguay Buceo", visitante: "Euskal Erria", gl: 1, gv: 3 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Uruguay Buceo)
                {
                  num: 11,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Mirador", gl: 3, gv: 2 },
                    { local: "Est. del Sur", visitante: "Rayo Rojo", gl: 8, gv: 0 },
                    { local: "Dryco", visitante: "Terremoto", gl: 2, gv: 1 },
                    { local: "Exploradores", visitante: "La Picada", gl: 1, gv: 2 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Exploradores)
                {
                  num: 12,
                  libre: "Exploradores",
                  partidos: [
                    { local: "La Picada", visitante: "Dryco", gl: 2, gv: 0 },
                    { local: "Terremoto", visitante: "Est. del Sur", gl: 2, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Euskal Erria", gl: 0, gv: 2 },
                    { local: "Mirador", visitante: "Uruguay Buceo", gl: 2, gv: 4 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Mirador)
                {
                  num: 13,
                  libre: "Mirador",
                  partidos: [
                    { local: "Uruguay Buceo", visitante: "Rayo Rojo", gl: 2, gv: 0 },
                    { local: "Euskal Erria", visitante: "Terremoto", gl: 0, gv: 4 },
                    { local: "Est. del Sur", visitante: "La Picada", gl: 0, gv: 2 },
                    { local: "Dryco", visitante: "Exploradores", gl: 2, gv: 3 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Dryco)
                {
                  num: 14,
                  libre: "Dryco",
                  partidos: [
                    { local: "Exploradores", visitante: "Est. del Sur", gl: 1, gv: 0 },
                    { local: "La Picada", visitante: "Euskal Erria", gl: 2, gv: 0 },
                    { local: "Terremoto", visitante: "Uruguay Buceo", gl: 8, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Mirador", gl: 1, gv: 1 },
                  ],
                },
                //fecha 15 (Clausura) (libre: Rayo Rojo)
                {
                  num: 15,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Mirador", visitante: "Terremoto", gl: 0, gv: 4 },
                    { local: "Uruguay Buceo", visitante: "La Picada", gl: 0, gv: 0 },
                    { local: "Euskal Erria", visitante: "Exploradores", gl: 0, gv: 4 },
                    { local: "Est. del Sur", visitante: "Dryco", gl: 2, gv: 3 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Est. del Sur)
                {
                  num: 16,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Dryco", visitante: "Euskal Erria", gl: 1, gv: 0 },
                    { local: "Exploradores", visitante: "Uruguay Buceo", gl: 2, gv: 1 },
                    { local: "La Picada", visitante: "Mirador", gl: 1, gv: 0 },
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 3, gv: 0 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Terremoto)
                {
                  num: 17,
                  libre: "Terremoto",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "La Picada", gl: 0, gv: 4 },
                    { local: "Mirador", visitante: "Exploradores", gl: 1, gv: 5 },
                    { local: "Uruguay Buceo", visitante: "Dryco", gl: 1, gv: 1 },
                    { local: "Euskal Erria", visitante: "Est. del Sur", gl: 1, gv: 1 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Euskal Erria)
                {
                  num: 18,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Dryco", visitante: "Mirador", gl: 2, gv: 0 },
                    { local: "Est. del Sur", visitante: "Uruguay Buceo", gl: 5, gv: 0 },
                    { local: "Exploradores", visitante: "Rayo Rojo", gl: 3, gv: 0 },
                    { local: "La Picada", visitante: "Terremoto", gl: 0, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: La Picada)
                {
                  num: 1,
                  libre: "La Picada",
                  partidos: [
                    { local: "Exploradores", visitante: "Terremoto", gl: 0, gv: 0 },
                    { local: "Dryco", visitante: "Rayo Rojo", gl: 0, gv: 5 },
                    { local: "Est. del Sur", visitante: "Mirador", gl: 1, gv: 4 },
                    { local: "Euskal Erria", visitante: "Uruguay Buceo", gl: 1, gv: 1 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Uruguay Buceo)
                {
                  num: 2,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Mirador", visitante: "Euskal Erria", gl: 1, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Est. del Sur", gl: 0, gv: 0 },
                    { local: "Terremoto", visitante: "Dryco", gl: 2, gv: 1 },
                    { local: "La Picada", visitante: "Exploradores", gl: 0, gv: 2 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Exploradores)
                {
                  num: 3,
                  libre: "Exploradores",
                  partidos: [
                    { local: "Dryco", visitante: "La Picada", gl: 0, gv: 1 },
                    { local: "Est. del Sur", visitante: "Terremoto", gl: 2, gv: 2 },
                    { local: "Euskal Erria", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Mirador", gl: 0, gv: 3 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Mirador)
                {
                  num: 4,
                  libre: "Mirador",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 3, gv: 1 },
                    { local: "Terremoto", visitante: "Euskal Erria", gl: 0, gv: 2 },
                    { local: "La Picada", visitante: "Est. del Sur", gl: 1, gv: 3 },
                    { local: "Exploradores", visitante: "Dryco", gl: 4, gv: 2 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Dryco)
                {
                  num: 5,
                  libre: "Dryco",
                  partidos: [
                    { local: "Est. del Sur", visitante: "Exploradores", gl: 3, gv: 0 },
                    { local: "Euskal Erria", visitante: "La Picada", gl: 3, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Terremoto", gl: 0, gv: 0 },
                    { local: "Mirador", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                  ],
                },
                //fecha 6 (Apertura) (libre: Rayo Rojo)
                {
                  num: 6,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Terremoto", visitante: "Mirador", gl: 2, gv: 0 },
                    { local: "La Picada", visitante: "Uruguay Buceo", gl: 3, gv: 0 },
                    { local: "Exploradores", visitante: "Euskal Erria", gl: 1, gv: 2 },
                    { local: "Dryco", visitante: "Est. del Sur", gl: 0, gv: 2 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Est. del Sur)
                {
                  num: 7,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Dryco", gl: 8, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Exploradores", gl: 1, gv: 2 },
                    { local: "Mirador", visitante: "La Picada", gl: 5, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Terremoto", gl: 4, gv: 0 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Terremoto)
                {
                  num: 8,
                  libre: "Terremoto",
                  partidos: [
                    { local: "La Picada", visitante: "Rayo Rojo", gl: 1, gv: 2 },
                    { local: "Exploradores", visitante: "Mirador", gl: 2, gv: 6 },
                    { local: "Dryco", visitante: "Uruguay Buceo", gl: 1, gv: 2 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 3, gv: 2 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Euskal Erria)
                {
                  num: 9,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Mirador", visitante: "Dryco", gl: 7, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Est. del Sur", gl: 0, gv: 4 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 4, gv: 1 },
                    { local: "Terremoto", visitante: "La Picada", gl: 0, gv: 1 },
                  ],
                },
                //fecha 10 (Clausura) (libre: La Picada)
                {
                  num: 10,
                  libre: "La Picada",
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 0, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Dryco", gl: 1, gv: 2 },
                    { local: "Mirador", visitante: "Est. del Sur", gl: 3, gv: 4 },
                    { local: "Uruguay Buceo", visitante: "Euskal Erria", gl: 0, gv: 6 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Uruguay Buceo)
                {
                  num: 11,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Mirador", gl: 1, gv: 2 },
                    { local: "Est. del Sur", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Terremoto", gl: 0, gv: 2 },
                    { local: "Exploradores", visitante: "La Picada", gl: 3, gv: 1 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Exploradores)
                {
                  num: 12,
                  libre: "Exploradores",
                  partidos: [
                    { local: "La Picada", visitante: "Dryco", gl: 3, gv: 0 },
                    { local: "Terremoto", visitante: "Est. del Sur", gl: 0, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "Mirador", visitante: "Uruguay Buceo", gl: 8, gv: 0 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Mirador)
                {
                  num: 13,
                  libre: "Mirador",
                  partidos: [
                    { local: "Uruguay Buceo", visitante: "Rayo Rojo", gl: 0, gv: 0 },
                    { local: "Euskal Erria", visitante: "Terremoto", gl: 2, gv: 0 },
                    { local: "Est. del Sur", visitante: "La Picada", gl: 2, gv: 0 },
                    { local: "Dryco", visitante: "Exploradores", gl: 2, gv: 1 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Dryco)
                {
                  num: 14,
                  libre: "Dryco",
                  partidos: [
                    { local: "Exploradores", visitante: "Est. del Sur", gl: 2, gv: 1 },
                    { local: "La Picada", visitante: "Euskal Erria", gl: 2, gv: 2 },
                    { local: "Terremoto", visitante: "Uruguay Buceo", gl: 3, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Mirador", gl: 1, gv: 4 },
                  ],
                },
                //fecha 15 (Clausura) (libre: Rayo Rojo)
                {
                  num: 15,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Mirador", visitante: "Terremoto", gl: 0, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "La Picada", gl: 1, gv: 3 },
                    { local: "Euskal Erria", visitante: "Exploradores", gl: 1, gv: 0 },
                    { local: "Est. del Sur", visitante: "Dryco", gl: 3, gv: 2 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Est. del Sur)
                {
                  num: 16,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Dryco", visitante: "Euskal Erria", gl: 0, gv: 5 },
                    { local: "Exploradores", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                    { local: "La Picada", visitante: "Mirador", gl: 2, gv: 3 },
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 0, gv: 3 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Terremoto)
                {
                  num: 17,
                  libre: "Terremoto",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "La Picada", gl: 3, gv: 3 },
                    { local: "Mirador", visitante: "Exploradores", gl: 2, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Dryco", gl: 3, gv: 2 },
                    { local: "Euskal Erria", visitante: "Est. del Sur", gl: 1, gv: 2 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Euskal Erria)
                {
                  num: 18,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Dryco", visitante: "Mirador", gl: 2, gv: 2 },
                    { local: "Est. del Sur", visitante: "Uruguay Buceo", gl: 4, gv: 0 },
                    { local: "Exploradores", visitante: "Rayo Rojo", gl: 2, gv: 2 },
                    { local: "La Picada", visitante: "Terremoto", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: La Picada)
                {
                  num: 1,
                  libre: "La Picada",
                  partidos: [
                    { local: "Exploradores", visitante: "Terremoto", gl: 2, gv: 1 },
                    { local: "Dryco", visitante: "Rayo Rojo", gl: 0, gv: 3 },
                    { local: "Est. del Sur", visitante: "Mirador", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "Uruguay Buceo", gl: 1, gv: 1 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Uruguay Buceo)
                {
                  num: 2,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Mirador", visitante: "Euskal Erria", gl: 1, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Est. del Sur", gl: 3, gv: 2 },
                    { local: "Terremoto", visitante: "Dryco", gl: 2, gv: 1 },
                    { local: "La Picada", visitante: "Exploradores", gl: 0, gv: 3 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Exploradores)
                {
                  num: 3,
                  libre: "Exploradores",
                  partidos: [
                    { local: "Dryco", visitante: "La Picada", gl: 2, gv: 4 },
                    { local: "Est. del Sur", visitante: "Terremoto", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "Rayo Rojo", gl: 1, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Mirador", gl: 2, gv: 0 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Mirador)
                {
                  num: 4,
                  libre: "Mirador",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 4, gv: 0 },
                    { local: "Terremoto", visitante: "Euskal Erria", gl: 0, gv: 1 },
                    { local: "La Picada", visitante: "Est. del Sur", gl: 3, gv: 2 },
                    { local: "Exploradores", visitante: "Dryco", gl: 7, gv: 1 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Dryco)
                {
                  num: 5,
                  libre: "Dryco",
                  partidos: [
                    { local: "Est. del Sur", visitante: "Exploradores", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "La Picada", gl: 1, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Terremoto", gl: 3, gv: 1 },
                    { local: "Mirador", visitante: "Rayo Rojo", gl: 1, gv: 4 },
                  ],
                },
                //fecha 6 (Apertura) (libre: Rayo Rojo)
                {
                  num: 6,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Terremoto", visitante: "Mirador", gl: 1, gv: 4 },
                    { local: "La Picada", visitante: "Uruguay Buceo", gl: 1, gv: 1 },
                    { local: "Exploradores", visitante: "Euskal Erria", gl: 3, gv: 0 },
                    { local: "Dryco", visitante: "Est. del Sur", gl: 1, gv: 3 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Est. del Sur)
                {
                  num: 7,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Dryco", gl: 2, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Exploradores", gl: 2, gv: 3 },
                    { local: "Mirador", visitante: "La Picada", gl: 1, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Terremoto", gl: 8, gv: 0 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Terremoto)
                {
                  num: 8,
                  libre: "Terremoto",
                  partidos: [
                    { local: "La Picada", visitante: "Rayo Rojo", gl: 1, gv: 3 },
                    { local: "Exploradores", visitante: "Mirador", gl: 0, gv: 2 },
                    { local: "Dryco", visitante: "Uruguay Buceo", gl: 0, gv: 3 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 2, gv: 1 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Euskal Erria)
                {
                  num: 9,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Mirador", visitante: "Dryco", gl: 3, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Est. del Sur", gl: 2, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 4, gv: 2 },
                    { local: "Terremoto", visitante: "La Picada", gl: 1, gv: 5 },
                  ],
                },
                //fecha 10 (Clausura) (libre: La Picada)
                {
                  num: 10,
                  libre: "La Picada",
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 0, gv: 6 },
                    { local: "Rayo Rojo", visitante: "Dryco", gl: 5, gv: 1 },
                    { local: "Mirador", visitante: "Est. del Sur", gl: 5, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Euskal Erria", gl: 0, gv: 0 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Uruguay Buceo)
                {
                  num: 11,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Mirador", gl: 3, gv: 1 },
                    { local: "Est. del Sur", visitante: "Rayo Rojo", gl: 1, gv: 3 },
                    { local: "Dryco", visitante: "Terremoto", gl: 2, gv: 1 },
                    { local: "Exploradores", visitante: "La Picada", gl: 4, gv: 0 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Exploradores)
                {
                  num: 12,
                  libre: "Exploradores",
                  partidos: [
                    { local: "La Picada", visitante: "Dryco", gl: 2, gv: 1 },
                    { local: "Terremoto", visitante: "Est. del Sur", gl: 1, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Euskal Erria", gl: 5, gv: 0 },
                    { local: "Mirador", visitante: "Uruguay Buceo", gl: 2, gv: 2 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Mirador)
                {
                  num: 13,
                  libre: "Mirador",
                  partidos: [
                    { local: "Uruguay Buceo", visitante: "Rayo Rojo", gl: 4, gv: 2 },
                    { local: "Euskal Erria", visitante: "Terremoto", gl: 3, gv: 2 },
                    { local: "Est. del Sur", visitante: "La Picada", gl: 0, gv: 4 },
                    { local: "Dryco", visitante: "Exploradores", gl: 0, gv: 3 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Dryco)
                {
                  num: 14,
                  libre: "Dryco",
                  partidos: [
                    { local: "Exploradores", visitante: "Est. del Sur", gl: 5, gv: 1 },
                    { local: "La Picada", visitante: "Euskal Erria", gl: 0, gv: 2 },
                    { local: "Terremoto", visitante: "Uruguay Buceo", gl: 0, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Mirador", gl: 3, gv: 0 },
                  ],
                },
                //fecha 15 (Clausura) (libre: Rayo Rojo)
                {
                  num: 15,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Mirador", visitante: "Terremoto", gl: 0, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "La Picada", gl: 2, gv: 0 },
                    { local: "Euskal Erria", visitante: "Exploradores", gl: 1, gv: 2 },
                    { local: "Est. del Sur", visitante: "Dryco", gl: 3, gv: 0 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Est. del Sur)
                {
                  num: 16,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Dryco", visitante: "Euskal Erria", gl: 3, gv: 3 },
                    { local: "Exploradores", visitante: "Uruguay Buceo", gl: 2, gv: 1 },
                    { local: "La Picada", visitante: "Mirador", gl: 5, gv: 2 },
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 0, gv: 2 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Terremoto)
                {
                  num: 17,
                  libre: "Terremoto",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "La Picada", gl: 5, gv: 1 },
                    { local: "Mirador", visitante: "Exploradores", gl: 0, gv: 3 },
                    { local: "Uruguay Buceo", visitante: "Dryco", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "Est. del Sur", gl: 3, gv: 0 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Euskal Erria)
                {
                  num: 18,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Dryco", visitante: "Mirador", gl: 1, gv: 3 },
                    { local: "Est. del Sur", visitante: "Uruguay Buceo", gl: 0, gv: 1 },
                    { local: "Exploradores", visitante: "Rayo Rojo", gl: 2, gv: 0 },
                    { local: "La Picada", visitante: "Terremoto", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: La Picada)
                {
                  num: 1,
                  libre: "La Picada",
                  partidos: [
                    { local: "Exploradores", visitante: "Terremoto", gl: 8, gv: 0 },
                    { local: "Dryco", visitante: "Rayo Rojo", gl: 2, gv: 2 },
                    { local: "Est. del Sur", visitante: "Mirador", gl: 3, gv: 6 },
                    { local: "Euskal Erria", visitante: "Uruguay Buceo", gl: 4, gv: 2 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Uruguay Buceo)
                {
                  num: 2,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Mirador", visitante: "Euskal Erria", gl: 4, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Est. del Sur", gl: 1, gv: 2 },
                    { local: "Terremoto", visitante: "Dryco", gl: 1, gv: 1 },
                    { local: "La Picada", visitante: "Exploradores", gl: 2, gv: 2 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Exploradores)
                {
                  num: 3,
                  libre: "Exploradores",
                  partidos: [
                    { local: "Dryco", visitante: "La Picada", gl: 3, gv: 2 },
                    { local: "Est. del Sur", visitante: "Terremoto", gl: 3, gv: 2 },
                    { local: "Euskal Erria", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Mirador", gl: 2, gv: 2 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Mirador)
                {
                  num: 4,
                  libre: "Mirador",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 3, gv: 1 },
                    { local: "Terremoto", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "La Picada", visitante: "Est. del Sur", gl: 4, gv: 2 },
                    { local: "Exploradores", visitante: "Dryco", gl: 1, gv: 1 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Dryco)
                {
                  num: 5,
                  libre: "Dryco",
                  partidos: [
                    { local: "Est. del Sur", visitante: "Exploradores", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "La Picada", gl: 0, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Terremoto", gl: 0, gv: 3 },
                    { local: "Mirador", visitante: "Rayo Rojo", gl: 0, gv: 5 },
                  ],
                },
                //fecha 6 (Apertura) (libre: Rayo Rojo)
                {
                  num: 6,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Terremoto", visitante: "Mirador", gl: 2, gv: 2 },
                    { local: "La Picada", visitante: "Uruguay Buceo", gl: 4, gv: 0 },
                    { local: "Exploradores", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Est. del Sur", gl: 2, gv: 1 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Est. del Sur)
                {
                  num: 7,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Dryco", gl: 4, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Exploradores", gl: 0, gv: 0 },
                    { local: "Mirador", visitante: "La Picada", gl: 0, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Terremoto", gl: 1, gv: 1 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Terremoto)
                {
                  num: 8,
                  libre: "Terremoto",
                  partidos: [
                    { local: "La Picada", visitante: "Rayo Rojo", gl: 2, gv: 2 },
                    { local: "Exploradores", visitante: "Mirador", gl: 0, gv: 0 },
                    { local: "Dryco", visitante: "Uruguay Buceo", gl: 1, gv: 1 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 0, gv: 0 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Euskal Erria)
                {
                  num: 9,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Mirador", visitante: "Dryco", gl: 5, gv: 2 },
                    { local: "Uruguay Buceo", visitante: "Est. del Sur", gl: 1, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 1, gv: 2 },
                    { local: "Terremoto", visitante: "La Picada", gl: 0, gv: 3 },
                  ],
                },
                //fecha 10 (Clausura) (libre: La Picada)
                {
                  num: 10,
                  libre: "La Picada",
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 1, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Dryco", gl: 3, gv: 1 },
                    { local: "Mirador", visitante: "Est. del Sur", gl: 2, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Euskal Erria", gl: 2, gv: 5 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Uruguay Buceo)
                {
                  num: 11,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Mirador", gl: 1, gv: 0 },
                    { local: "Est. del Sur", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Terremoto", gl: 2, gv: 1 },
                    { local: "Exploradores", visitante: "La Picada", gl: 0, gv: 3 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Exploradores)
                {
                  num: 12,
                  libre: "Exploradores",
                  partidos: [
                    { local: "La Picada", visitante: "Dryco", gl: 1, gv: 0 },
                    { local: "Terremoto", visitante: "Est. del Sur", gl: 0, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Euskal Erria", gl: 0, gv: 5 },
                    { local: "Mirador", visitante: "Uruguay Buceo", gl: 6, gv: 2 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Mirador)
                {
                  num: 13,
                  libre: "Mirador",
                  partidos: [
                    { local: "Uruguay Buceo", visitante: "Rayo Rojo", gl: 1, gv: 0 },
                    { local: "Euskal Erria", visitante: "Terremoto", gl: 0, gv: 0 },
                    { local: "Est. del Sur", visitante: "La Picada", gl: 2, gv: 1 },
                    { local: "Dryco", visitante: "Exploradores", gl: 0, gv: 1 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Dryco)
                {
                  num: 14,
                  libre: "Dryco",
                  partidos: [
                    { local: "Exploradores", visitante: "Est. del Sur", gl: 2, gv: 2 },
                    { local: "La Picada", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "Terremoto", visitante: "Uruguay Buceo", gl: 0, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Mirador", gl: 4, gv: 0 },
                  ],
                },
                //fecha 15 (Clausura) (libre: Rayo Rojo)
                {
                  num: 15,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Mirador", visitante: "Terremoto", gl: 5, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "La Picada", gl: 0, gv: 4 },
                    { local: "Euskal Erria", visitante: "Exploradores", gl: 1, gv: 0 },
                    { local: "Est. del Sur", visitante: "Dryco", gl: 1, gv: 0 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Est. del Sur)
                {
                  num: 16,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Dryco", visitante: "Euskal Erria", gl: 2, gv: 1 },
                    { local: "Exploradores", visitante: "Uruguay Buceo", gl: 3, gv: 1 },
                    { local: "La Picada", visitante: "Mirador", gl: 0, gv: 0 },
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 0, gv: 3 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Terremoto)
                {
                  num: 17,
                  libre: "Terremoto",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "La Picada", gl: 1, gv: 0 },
                    { local: "Mirador", visitante: "Exploradores", gl: 2, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Dryco", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "Est. del Sur", gl: 3, gv: 1 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Euskal Erria)
                {
                  num: 18,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Dryco", visitante: "Mirador", gl: 3, gv: 3 },
                    { local: "Est. del Sur", visitante: "Uruguay Buceo", gl: 2, gv: 0 },
                    { local: "Exploradores", visitante: "Rayo Rojo", gl: 0, gv: 0 },
                    { local: "La Picada", visitante: "Terremoto", gl: 1, gv: 2 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: La Picada)
                {
                  num: 1,
                  libre: "La Picada",
                  partidos: [
                    { local: "Exploradores", visitante: "Terremoto", gl: 3, gv: 5 },
                    { local: "Dryco", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "Est. del Sur", visitante: "Mirador", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "Uruguay Buceo", gl: 0, gv: 2 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Uruguay Buceo)
                {
                  num: 2,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Mirador", visitante: "Euskal Erria", gl: 8, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Est. del Sur", gl: 3, gv: 5 },
                    { local: "Terremoto", visitante: "Dryco", gl: 7, gv: 0 },
                    { local: "La Picada", visitante: "Exploradores", gl: 0, gv: 1 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Exploradores)
                {
                  num: 3,
                  libre: "Exploradores",
                  partidos: [
                    { local: "Dryco", visitante: "La Picada", gl: 0, gv: 2 },
                    { local: "Est. del Sur", visitante: "Terremoto", gl: 3, gv: 0 },
                    { local: "Euskal Erria", visitante: "Rayo Rojo", gl: 1, gv: 6 },
                    { local: "Uruguay Buceo", visitante: "Mirador", gl: 0, gv: 3 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Mirador)
                {
                  num: 4,
                  libre: "Mirador",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 6, gv: 2 },
                    { local: "Terremoto", visitante: "Euskal Erria", gl: 9, gv: 1 },
                    { local: "La Picada", visitante: "Est. del Sur", gl: 3, gv: 0 },
                    { local: "Exploradores", visitante: "Dryco", gl: 2, gv: 2 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Dryco)
                {
                  num: 5,
                  libre: "Dryco",
                  partidos: [
                    { local: "Est. del Sur", visitante: "Exploradores", gl: 2, gv: 0 },
                    { local: "Euskal Erria", visitante: "La Picada", gl: 1, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Terremoto", gl: 1, gv: 2 },
                    { local: "Mirador", visitante: "Rayo Rojo", gl: 2, gv: 4 },
                  ],
                },
                //fecha 6 (Apertura) (libre: Rayo Rojo)
                {
                  num: 6,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Terremoto", visitante: "Mirador", gl: 4, gv: 1 },
                    { local: "La Picada", visitante: "Uruguay Buceo", gl: 2, gv: 2 },
                    { local: "Exploradores", visitante: "Euskal Erria", gl: 5, gv: 1 },
                    { local: "Dryco", visitante: "Est. del Sur", gl: 1, gv: 3 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Est. del Sur)
                {
                  num: 7,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Dryco", gl: 2, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Exploradores", gl: 3, gv: 0 },
                    { local: "Mirador", visitante: "La Picada", gl: 3, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Terremoto", gl: 3, gv: 2 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Terremoto)
                {
                  num: 8,
                  libre: "Terremoto",
                  partidos: [
                    { local: "La Picada", visitante: "Rayo Rojo", gl: 2, gv: 1 },
                    { local: "Exploradores", visitante: "Mirador", gl: 0, gv: 2 },
                    { local: "Dryco", visitante: "Uruguay Buceo", gl: 1, gv: 6 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 1, gv: 1 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Euskal Erria)
                {
                  num: 9,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Mirador", visitante: "Dryco", gl: 2, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Est. del Sur", gl: 0, gv: 4 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 5, gv: 2 },
                    { local: "Terremoto", visitante: "La Picada", gl: 3, gv: 1 },
                  ],
                },
                //fecha 10 (Clausura) (libre: La Picada)
                {
                  num: 10,
                  libre: "La Picada",
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 1, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Dryco", gl: 2, gv: 0 },
                    { local: "Mirador", visitante: "Est. del Sur", gl: 2, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Euskal Erria", gl: 4, gv: 1 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Uruguay Buceo)
                {
                  num: 11,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Mirador", gl: 1, gv: 0 },
                    { local: "Est. del Sur", visitante: "Rayo Rojo", gl: 3, gv: 0 },
                    { local: "Dryco", visitante: "Terremoto", gl: 2, gv: 5 },
                    { local: "Exploradores", visitante: "La Picada", gl: 3, gv: 0 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Exploradores)
                {
                  num: 12,
                  libre: "Exploradores",
                  partidos: [
                    { local: "La Picada", visitante: "Dryco", gl: 4, gv: 2 },
                    { local: "Terremoto", visitante: "Est. del Sur", gl: 2, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Euskal Erria", gl: 6, gv: 0 },
                    { local: "Mirador", visitante: "Uruguay Buceo", gl: 4, gv: 0 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Mirador)
                {
                  num: 13,
                  libre: "Mirador",
                  partidos: [
                    { local: "Uruguay Buceo", visitante: "Rayo Rojo", gl: 2, gv: 2 },
                    { local: "Euskal Erria", visitante: "Terremoto", gl: 2, gv: 4 },
                    { local: "Est. del Sur", visitante: "La Picada", gl: 2, gv: 4 },
                    { local: "Dryco", visitante: "Exploradores", gl: 0, gv: 3 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Dryco)
                {
                  num: 14,
                  libre: "Dryco",
                  partidos: [
                    { local: "Exploradores", visitante: "Est. del Sur", gl: 3, gv: 0 },
                    { local: "La Picada", visitante: "Euskal Erria", gl: 3, gv: 0 },
                    { local: "Terremoto", visitante: "Uruguay Buceo", gl: 4, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Mirador", gl: 0, gv: 4 },
                  ],
                },
                //fecha 15 (Clausura) (libre: Rayo Rojo)
                {
                  num: 15,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Mirador", visitante: "Terremoto", gl: 1, gv: 4 },
                    { local: "Uruguay Buceo", visitante: "La Picada", gl: 0, gv: 3 },
                    { local: "Euskal Erria", visitante: "Exploradores", gl: 1, gv: 3 },
                    { local: "Est. del Sur", visitante: "Dryco", gl: 3, gv: 1 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Est. del Sur)
                {
                  num: 16,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Dryco", visitante: "Euskal Erria", gl: 1, gv: 2 },
                    { local: "Exploradores", visitante: "Uruguay Buceo", gl: 3, gv: 0 },
                    { local: "La Picada", visitante: "Mirador", gl: 1, gv: 3 },
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 3, gv: 1 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Terremoto)
                {
                  num: 17,
                  libre: "Terremoto",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "La Picada", gl: 2, gv: 0 },
                    { local: "Mirador", visitante: "Exploradores", gl: 5, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Dryco", gl: 2, gv: 1 },
                    { local: "Euskal Erria", visitante: "Est. del Sur", gl: 0, gv: 1 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Euskal Erria)
                {
                  num: 18,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Dryco", visitante: "Mirador", gl: 1, gv: 1 },
                    { local: "Est. del Sur", visitante: "Uruguay Buceo", gl: 6, gv: 2 },
                    { local: "Exploradores", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "La Picada", visitante: "Terremoto", gl: 0, gv: 3 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: La Picada)
                {
                  num: 1,
                  libre: "La Picada",
                  partidos: [
                    { local: "Exploradores", visitante: "Terremoto", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Rayo Rojo", gl: 4, gv: 3 },
                    { local: "Est. del Sur", visitante: "Mirador", gl: 1, gv: 0 },
                    { local: "Euskal Erria", visitante: "Uruguay Buceo", gl: 3, gv: 2 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Uruguay Buceo)
                {
                  num: 2,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Mirador", visitante: "Euskal Erria", gl: 4, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Est. del Sur", gl: 0, gv: 2 },
                    { local: "Terremoto", visitante: "Dryco", gl: 0, gv: 2 },
                    { local: "La Picada", visitante: "Exploradores", gl: 0, gv: 2 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Exploradores)
                {
                  num: 3,
                  libre: "Exploradores",
                  partidos: [
                    { local: "Dryco", visitante: "La Picada", gl: 1, gv: 3 },
                    { local: "Est. del Sur", visitante: "Terremoto", gl: 5, gv: 0 },
                    { local: "Euskal Erria", visitante: "Rayo Rojo", gl: 2, gv: 3 },
                    { local: "Uruguay Buceo", visitante: "Mirador", gl: 0, gv: 5 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Mirador)
                {
                  num: 4,
                  libre: "Mirador",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                    { local: "Terremoto", visitante: "Euskal Erria", gl: 0, gv: 1 },
                    { local: "La Picada", visitante: "Est. del Sur", gl: 0, gv: 0 },
                    { local: "Exploradores", visitante: "Dryco", gl: 1, gv: 0 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Dryco)
                {
                  num: 5,
                  libre: "Dryco",
                  partidos: [
                    { local: "Est. del Sur", visitante: "Exploradores", gl: 2, gv: 0 },
                    { local: "Euskal Erria", visitante: "La Picada", gl: 1, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Terremoto", gl: 0, gv: 0 },
                    { local: "Mirador", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                  ],
                },
                //fecha 6 (Apertura) (libre: Rayo Rojo)
                {
                  num: 6,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Terremoto", visitante: "Mirador", gl: 0, gv: 2 },
                    { local: "La Picada", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                    { local: "Exploradores", visitante: "Euskal Erria", gl: 3, gv: 2 },
                    { local: "Dryco", visitante: "Est. del Sur", gl: 0, gv: 2 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Est. del Sur)
                {
                  num: 7,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Dryco", gl: 2, gv: 4 },
                    { local: "Uruguay Buceo", visitante: "Exploradores", gl: 1, gv: 1 },
                    { local: "Mirador", visitante: "La Picada", gl: 1, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Terremoto", gl: 5, gv: 0 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Terremoto)
                {
                  num: 8,
                  libre: "Terremoto",
                  partidos: [
                    { local: "La Picada", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "Exploradores", visitante: "Mirador", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Uruguay Buceo", gl: 7, gv: 2 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 1, gv: 0 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Euskal Erria)
                {
                  num: 9,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Mirador", visitante: "Dryco", gl: 3, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Est. del Sur", gl: 1, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 3, gv: 0 },
                    { local: "Terremoto", visitante: "La Picada", gl: 0, gv: 3 },
                  ],
                },
                //fecha 10 (Clausura) (libre: La Picada)
                {
                  num: 10,
                  libre: "La Picada",
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 0, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Dryco", gl: 3, gv: 0 },
                    { local: "Mirador", visitante: "Est. del Sur", gl: 3, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Euskal Erria", gl: 0, gv: 0 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Uruguay Buceo)
                {
                  num: 11,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Mirador", gl: 3, gv: 5 },
                    { local: "Est. del Sur", visitante: "Rayo Rojo", gl: 3, gv: 1 },
                    { local: "Dryco", visitante: "Terremoto", gl: 1, gv: 0 },
                    { local: "Exploradores", visitante: "La Picada", gl: 0, gv: 1 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Exploradores)
                {
                  num: 12,
                  libre: "Exploradores",
                  partidos: [
                    { local: "La Picada", visitante: "Dryco", gl: 1, gv: 1 },
                    { local: "Terremoto", visitante: "Est. del Sur", gl: 0, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Euskal Erria", gl: 3, gv: 1 },
                    { local: "Mirador", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Mirador)
                {
                  num: 13,
                  libre: "Mirador",
                  partidos: [
                    { local: "Uruguay Buceo", visitante: "Rayo Rojo", gl: 0, gv: 3 },
                    { local: "Euskal Erria", visitante: "Terremoto", gl: 3, gv: 0 },
                    { local: "Est. del Sur", visitante: "La Picada", gl: 2, gv: 1 },
                    { local: "Dryco", visitante: "Exploradores", gl: 2, gv: 2 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Dryco)
                {
                  num: 14,
                  libre: "Dryco",
                  partidos: [
                    { local: "Exploradores", visitante: "Est. del Sur", gl: 0, gv: 3 },
                    { local: "La Picada", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "Terremoto", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Mirador", gl: 2, gv: 3 },
                  ],
                },
                //fecha 15 (Clausura) (libre: Rayo Rojo)
                {
                  num: 15,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Mirador", visitante: "Terremoto", gl: 3, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "La Picada", gl: 1, gv: 0 },
                    { local: "Euskal Erria", visitante: "Exploradores", gl: 2, gv: 4 },
                    { local: "Est. del Sur", visitante: "Dryco", gl: 1, gv: 0 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Est. del Sur)
                {
                  num: 16,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Dryco", visitante: "Euskal Erria", gl: 5, gv: 3 },
                    { local: "Exploradores", visitante: "Uruguay Buceo", gl: 2, gv: 0 },
                    { local: "La Picada", visitante: "Mirador", gl: 0, gv: 2 },
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 1, gv: 2 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Terremoto)
                {
                  num: 17,
                  libre: "Terremoto",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "La Picada", gl: 0, gv: 1 },
                    { local: "Mirador", visitante: "Exploradores", gl: 4, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Dryco", gl: 1, gv: 0 },
                    { local: "Euskal Erria", visitante: "Est. del Sur", gl: 1, gv: 4 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Euskal Erria)
                {
                  num: 18,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Dryco", visitante: "Mirador", gl: 0, gv: 2 },
                    { local: "Est. del Sur", visitante: "Uruguay Buceo", gl: 4, gv: 1 },
                    { local: "Exploradores", visitante: "Rayo Rojo", gl: 0, gv: 1 },
                    { local: "La Picada", visitante: "Terremoto", gl: 0, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: La Picada)
                {
                  num: 1,
                  libre: "La Picada",
                  partidos: [
                    { local: "Exploradores", visitante: "Terremoto", gl: 2, gv: 2 },
                    { local: "Dryco", visitante: "Rayo Rojo", gl: 2, gv: 1 },
                    { local: "Est. del Sur", visitante: "Mirador", gl: 3, gv: 1 },
                    { local: "Euskal Erria", visitante: "Uruguay Buceo", gl: 0, gv: 0 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Uruguay Buceo)
                {
                  num: 2,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Mirador", visitante: "Euskal Erria", gl: 5, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Est. del Sur", gl: 0, gv: 2 },
                    { local: "Terremoto", visitante: "Dryco", gl: 0, gv: 1 },
                    { local: "La Picada", visitante: "Exploradores", gl: 2, gv: 1 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Exploradores)
                {
                  num: 3,
                  libre: "Exploradores",
                  partidos: [
                    { local: "Dryco", visitante: "La Picada", gl: 4, gv: 1 },
                    { local: "Est. del Sur", visitante: "Terremoto", gl: 0, gv: 0 },
                    { local: "Euskal Erria", visitante: "Rayo Rojo", gl: 2, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Mirador", gl: 1, gv: 1 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Mirador)
                {
                  num: 4,
                  libre: "Mirador",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "Uruguay Buceo", gl: 1, gv: 3 },
                    { local: "Terremoto", visitante: "Euskal Erria", gl: 0, gv: 1 },
                    { local: "La Picada", visitante: "Est. del Sur", gl: 1, gv: 2 },
                    { local: "Exploradores", visitante: "Dryco", gl: 0, gv: 3 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Dryco)
                {
                  num: 5,
                  libre: "Dryco",
                  partidos: [
                    { local: "Est. del Sur", visitante: "Exploradores", gl: 0, gv: 1 },
                    { local: "Euskal Erria", visitante: "La Picada", gl: 1, gv: 1 },
                    { local: "Uruguay Buceo", visitante: "Terremoto", gl: 0, gv: 1 },
                    { local: "Mirador", visitante: "Rayo Rojo", gl: 2, gv: 0 },
                  ],
                },
                //fecha 6 (Apertura) (libre: Rayo Rojo)
                {
                  num: 6,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Terremoto", visitante: "Mirador", gl: 1, gv: 3 },
                    { local: "La Picada", visitante: "Uruguay Buceo", gl: 0, gv: 2 },
                    { local: "Exploradores", visitante: "Euskal Erria", gl: 0, gv: 1 },
                    { local: "Dryco", visitante: "Est. del Sur", gl: 3, gv: 0 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Est. del Sur)
                {
                  num: 7,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Dryco", gl: 1, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Exploradores", gl: 1, gv: 0 },
                    { local: "Mirador", visitante: "La Picada", gl: 1, gv: 3 },
                    { local: "Rayo Rojo", visitante: "Terremoto", gl: 0, gv: 1 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Terremoto)
                {
                  num: 8,
                  libre: "Terremoto",
                  partidos: [
                    { local: "La Picada", visitante: "Rayo Rojo", gl: 3, gv: 2 },
                    { local: "Exploradores", visitante: "Mirador", gl: 1, gv: 8 },
                    { local: "Dryco", visitante: "Uruguay Buceo", gl: 1, gv: 3 },
                    { local: "Est. del Sur", visitante: "Euskal Erria", gl: 3, gv: 2 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Euskal Erria)
                {
                  num: 9,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Mirador", visitante: "Dryco", gl: 1, gv: 2 },
                    { local: "Uruguay Buceo", visitante: "Est. del Sur", gl: 2, gv: 2 },
                    { local: "Rayo Rojo", visitante: "Exploradores", gl: 0, gv: 0 },
                    { local: "Terremoto", visitante: "La Picada", gl: 2, gv: 4 },
                  ],
                },
                //fecha 10 (Clausura) (libre: La Picada)
                {
                  num: 10,
                  libre: "La Picada",
                  partidos: [
                    { local: "Terremoto", visitante: "Exploradores", gl: 1, gv: 0 },
                    { local: "Rayo Rojo", visitante: "Dryco", gl: 4, gv: 0 },
                    { local: "Mirador", visitante: "Est. del Sur", gl: 6, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Euskal Erria", gl: 1, gv: 0 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Uruguay Buceo)
                {
                  num: 11,
                  libre: "Uruguay Buceo",
                  partidos: [
                    { local: "Euskal Erria", visitante: "Mirador", gl: 1, gv: 2 },
                    { local: "Est. del Sur", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                    { local: "Dryco", visitante: "Terremoto", gl: 1, gv: 2 },
                    { local: "Exploradores", visitante: "La Picada", gl: 0, gv: 1 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Exploradores)
                {
                  num: 12,
                  libre: "Exploradores",
                  partidos: [
                    { local: "La Picada", visitante: "Dryco", gl: 3, gv: 0 },
                    { local: "Terremoto", visitante: "Est. del Sur", gl: 1, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Euskal Erria", gl: 1, gv: 1 },
                    { local: "Mirador", visitante: "Uruguay Buceo", gl: 2, gv: 1 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Mirador)
                {
                  num: 13,
                  libre: "Mirador",
                  partidos: [
                    { local: "Uruguay Buceo", visitante: "Rayo Rojo", gl: 1, gv: 0 },
                    { local: "Euskal Erria", visitante: "Terremoto", gl: 2, gv: 0 },
                    { local: "Est. del Sur", visitante: "La Picada", gl: 2, gv: 2 },
                    { local: "Dryco", visitante: "Exploradores", gl: 1, gv: 2 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Dryco)
                {
                  num: 14,
                  libre: "Dryco",
                  partidos: [
                    { local: "Exploradores", visitante: "Est. del Sur", gl: 0, gv: 1 },
                    { local: "La Picada", visitante: "Euskal Erria", gl: 1, gv: 4 },
                    { local: "Terremoto", visitante: "Uruguay Buceo", gl: 1, gv: 1 },
                    { local: "Rayo Rojo", visitante: "Mirador", gl: 0, gv: 5 },
                  ],
                },
                //fecha 15 (Clausura) (libre: Rayo Rojo)
                {
                  num: 15,
                  libre: "Rayo Rojo",
                  partidos: [
                    { local: "Mirador", visitante: "Terremoto", gl: 1, gv: 2 },
                    { local: "Uruguay Buceo", visitante: "La Picada", gl: 0, gv: 0 },
                    { local: "Euskal Erria", visitante: "Exploradores", gl: 1, gv: 2 },
                    { local: "Est. del Sur", visitante: "Dryco", gl: 1, gv: 0 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Est. del Sur)
                {
                  num: 16,
                  libre: "Est. del Sur",
                  partidos: [
                    { local: "Dryco", visitante: "Euskal Erria", gl: 2, gv: 0 },
                    { local: "Exploradores", visitante: "Uruguay Buceo", gl: 1, gv: 0 },
                    { local: "La Picada", visitante: "Mirador", gl: 3, gv: 4 },
                    { local: "Terremoto", visitante: "Rayo Rojo", gl: 1, gv: 1 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Terremoto)
                {
                  num: 17,
                  libre: "Terremoto",
                  partidos: [
                    { local: "Rayo Rojo", visitante: "La Picada", gl: 0, gv: 1 },
                    { local: "Mirador", visitante: "Exploradores", gl: 1, gv: 0 },
                    { local: "Uruguay Buceo", visitante: "Dryco", gl: 1, gv: 4 },
                    { local: "Euskal Erria", visitante: "Est. del Sur", gl: 2, gv: 0 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Euskal Erria)
                {
                  num: 18,
                  libre: "Euskal Erria",
                  partidos: [
                    { local: "Dryco", visitante: "Mirador", gl: 0, gv: 2 },
                    { local: "Est. del Sur", visitante: "Uruguay Buceo", gl: 1, gv: 1 },
                    { local: "Exploradores", visitante: "Rayo Rojo", gl: 4, gv: 1 },
                    { local: "La Picada", visitante: "Terremoto", gl: 1, gv: 0 },
                  ],
                },
              ],
            },
          ],
        },
        // ================= SERIE BLANCA (Apertura: fechas 1-9 · Clausura: fechas 10-18) =================
        {
          id: "palermo-blanca",
          nombre: "Serie Blanca",
          clubes: [
            "Est. de la Unión",
            "Nueva Palmira",
            "Aebu",
            "Alas Rojas",
            "Intermezzo",
            "R. del Reducto",
            "Sur2000",
            "Nuevo América",
            "Nvo. Amanecer",
          ],
          categorias: [
            {
              id: "2017",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: Aebu)
                {
                  num: 1,
                  libre: "Aebu",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nvo. Amanecer", gl: 5, gv: 1 },
                    { local: "Est. de la Unión", visitante: "R. del Reducto", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Intermezzo", gl: 2, gv: 0 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Nueva Palmira)
                {
                  num: 2,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Sur2000", gl: 0, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Aebu", visitante: "Alas Rojas", gl: 0, gv: 2 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Alas Rojas)
                {
                  num: 3,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Aebu", gl: 2, gv: 1 },
                    { local: "Sur2000", visitante: "Nvo. Amanecer", gl: 0, gv: 2 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Intermezzo)
                {
                  num: 4,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "Aebu", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "Est. de la Unión", gl: 3, gv: 1 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Est. de la Unión)
                {
                  num: 5,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Sur2000", visitante: "Alas Rojas", gl: 0, gv: 2 },
                    { local: "Nuevo América", visitante: "Aebu", gl: 0, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Nvo. Amanecer", gl: 0, gv: 2 },
                  ],
                },
                //fecha 6 (Apertura) (libre: R. del Reducto)
                {
                  num: 6,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "Aebu", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Sur2000", gl: 2, gv: 0 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Sur2000)
                {
                  num: 7,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Nuevo América", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Alas Rojas", gl: 0, gv: 2 },
                    { local: "Intermezzo", visitante: "Aebu", gl: 0, gv: 2 },
                    { local: "R. del Reducto", visitante: "Nvo. Amanecer", gl: 0, gv: 2 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Nvo. Amanecer)
                {
                  num: 8,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "Aebu", visitante: "R. del Reducto", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Nuevo América", gl: 2, gv: 0 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Nuevo América)
                {
                  num: 9,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Intermezzo", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Sur2000", gl: 0, gv: 2 },
                    { local: "R. del Reducto", visitante: "Alas Rojas", gl: 0, gv: 4 },
                    { local: "Nvo. Amanecer", visitante: "Aebu", gl: 3, gv: 1 },
                  ],
                },
                //fecha 10 (Clausura) (libre: Aebu)
                {
                  num: 10,
                  libre: "Aebu",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Alas Rojas", gl: 1, gv: 6 },
                    { local: "R. del Reducto", visitante: "Est. de la Unión", gl: 0, gv: 5 },
                    { local: "Intermezzo", visitante: "Sur2000", gl: 0, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Nuevo América", gl: 2, gv: 0 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Nueva Palmira)
                {
                  num: 11,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Nuevo América", visitante: "Intermezzo", gl: 0, gv: 2 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 0, gv: 8 },
                    { local: "Est. de la Unión", visitante: "Nvo. Amanecer", gl: 3, gv: 1 },
                    { local: "Alas Rojas", visitante: "Aebu", gl: 2, gv: 0 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Alas Rojas)
                {
                  num: 12,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Aebu", visitante: "Est. de la Unión", gl: 0, gv: 6 },
                    { local: "Nvo. Amanecer", visitante: "Sur2000", gl: 5, gv: 0 },
                    { local: "R. del Reducto", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "Intermezzo", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Intermezzo)
                {
                  num: 13,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nueva Palmira", visitante: "R. del Reducto", gl: 0, gv: 1 },
                    { local: "Nuevo América", visitante: "Nvo. Amanecer", gl: 0, gv: 2 },
                    { local: "Sur2000", visitante: "Aebu", gl: 0, gv: 5 },
                    { local: "Est. de la Unión", visitante: "Alas Rojas", gl: 2, gv: 0 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Est. de la Unión)
                {
                  num: 14,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 8, gv: 0 },
                    { local: "Aebu", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "Nueva Palmira", gl: 4, gv: 1 },
                    { local: "R. del Reducto", visitante: "Intermezzo", gl: 3, gv: 0 },
                  ],
                },
                //fecha 15 (Clausura) (libre: R. del Reducto)
                {
                  num: 15,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nvo. Amanecer", gl: 1, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Aebu", gl: 2, gv: 0 },
                    { local: "Nuevo América", visitante: "Alas Rojas", gl: 0, gv: 2 },
                    { local: "Sur2000", visitante: "Est. de la Unión", gl: 0, gv: 5 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Sur2000)
                {
                  num: 16,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nueva Palmira", gl: 0, gv: 2 },
                    { local: "Aebu", visitante: "Intermezzo", gl: 3, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "R. del Reducto", gl: 2, gv: 0 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Nvo. Amanecer)
                {
                  num: 17,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Aebu", gl: 2, gv: 0 },
                    { local: "Intermezzo", visitante: "Alas Rojas", gl: 0, gv: 8 },
                    { local: "Nueva Palmira", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 2 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Nuevo América)
                {
                  num: 18,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Nueva Palmira", gl: 1, gv: 1 },
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 4, gv: 0 },
                    { local: "Aebu", visitante: "Nvo. Amanecer", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2016",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: Aebu)
                {
                  num: 1,
                  libre: "Aebu",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nvo. Amanecer", gl: 5, gv: 1 },
                    { local: "Est. de la Unión", visitante: "R. del Reducto", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "Nuevo América", visitante: "Nueva Palmira", gl: 0, gv: 2 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Nueva Palmira)
                {
                  num: 2,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nuevo América", gl: 0, gv: 2 },
                    { local: "R. del Reducto", visitante: "Sur2000", gl: 1, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Aebu", visitante: "Alas Rojas", gl: 1, gv: 4 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Alas Rojas)
                {
                  num: 3,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Aebu", gl: 3, gv: 0 },
                    { local: "Sur2000", visitante: "Nvo. Amanecer", gl: 0, gv: 0 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 2, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 2, gv: 0 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Intermezzo)
                {
                  num: 4,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Nueva Palmira", gl: 0, gv: 4 },
                    { local: "Nvo. Amanecer", visitante: "Nuevo América", gl: 1, gv: 8 },
                    { local: "Aebu", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "Est. de la Unión", gl: 2, gv: 2 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Est. de la Unión)
                {
                  num: 5,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Sur2000", visitante: "Alas Rojas", gl: 0, gv: 1 },
                    { local: "Nuevo América", visitante: "Aebu", gl: 1, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Nvo. Amanecer", gl: 6, gv: 1 },
                    { local: "Intermezzo", visitante: "R. del Reducto", gl: 0, gv: 2 },
                  ],
                },
                //fecha 6 (Apertura) (libre: R. del Reducto)
                {
                  num: 6,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "Aebu", visitante: "Nueva Palmira", gl: 0, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 4, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Sur2000", gl: 2, gv: 0 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Sur2000)
                {
                  num: 7,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Nuevo América", visitante: "Est. de la Unión", gl: 1, gv: 4 },
                    { local: "Nueva Palmira", visitante: "Alas Rojas", gl: 0, gv: 1 },
                    { local: "Intermezzo", visitante: "Aebu", gl: 0, gv: 2 },
                    { local: "R. del Reducto", visitante: "Nvo. Amanecer", gl: 0, gv: 2 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Nvo. Amanecer)
                {
                  num: 8,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "Aebu", visitante: "R. del Reducto", gl: 2, gv: 2 },
                    { local: "Alas Rojas", visitante: "Intermezzo", gl: 3, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Nueva Palmira", gl: 0, gv: 1 },
                    { local: "Sur2000", visitante: "Nuevo América", gl: 1, gv: 3 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Nuevo América)
                {
                  num: 9,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Intermezzo", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Sur2000", gl: 2, gv: 1 },
                    { local: "R. del Reducto", visitante: "Alas Rojas", gl: 0, gv: 5 },
                    { local: "Nvo. Amanecer", visitante: "Aebu", gl: 1, gv: 1 },
                  ],
                },
                //fecha 10 (Clausura) (libre: Aebu)
                {
                  num: 10,
                  libre: "Aebu",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Alas Rojas", gl: 0, gv: 2 },
                    { local: "R. del Reducto", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Intermezzo", visitante: "Sur2000", gl: 1, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Nuevo América", gl: 3, gv: 3 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Nueva Palmira)
                {
                  num: 11,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Nuevo América", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 0, gv: 1 },
                    { local: "Est. de la Unión", visitante: "Nvo. Amanecer", gl: 8, gv: 0 },
                    { local: "Alas Rojas", visitante: "Aebu", gl: 2, gv: 0 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Alas Rojas)
                {
                  num: 12,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Aebu", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Sur2000", gl: 0, gv: 3 },
                    { local: "R. del Reducto", visitante: "Nuevo América", gl: 1, gv: 1 },
                    { local: "Intermezzo", visitante: "Nueva Palmira", gl: 1, gv: 3 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Intermezzo)
                {
                  num: 13,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nueva Palmira", visitante: "R. del Reducto", gl: 2, gv: 0 },
                    { local: "Nuevo América", visitante: "Nvo. Amanecer", gl: 4, gv: 0 },
                    { local: "Sur2000", visitante: "Aebu", gl: 2, gv: 3 },
                    { local: "Est. de la Unión", visitante: "Alas Rojas", gl: 0, gv: 0 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Est. de la Unión)
                {
                  num: 14,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 2, gv: 1 },
                    { local: "Aebu", visitante: "Nuevo América", gl: 3, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Nueva Palmira", gl: 0, gv: 4 },
                    { local: "R. del Reducto", visitante: "Intermezzo", gl: 5, gv: 2 },
                  ],
                },
                //fecha 15 (Clausura) (libre: R. del Reducto)
                {
                  num: 15,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nvo. Amanecer", gl: 4, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Aebu", gl: 4, gv: 1 },
                    { local: "Nuevo América", visitante: "Alas Rojas", gl: 1, gv: 4 },
                    { local: "Sur2000", visitante: "Est. de la Unión", gl: 0, gv: 3 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Sur2000)
                {
                  num: 16,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Nuevo América", gl: 0, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nueva Palmira", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Intermezzo", gl: 1, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "R. del Reducto", gl: 0, gv: 4 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Nvo. Amanecer)
                {
                  num: 17,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Aebu", gl: 1, gv: 1 },
                    { local: "Intermezzo", visitante: "Alas Rojas", gl: 1, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Est. de la Unión", gl: 1, gv: 2 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 2, gv: 1 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Nuevo América)
                {
                  num: 18,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Intermezzo", gl: 4, gv: 0 },
                    { local: "Sur2000", visitante: "Nueva Palmira", gl: 0, gv: 6 },
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Nvo. Amanecer", gl: 2, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2015",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: Aebu)
                {
                  num: 1,
                  libre: "Aebu",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nvo. Amanecer", gl: 3, gv: 3 },
                    { local: "Est. de la Unión", visitante: "R. del Reducto", gl: 2, gv: 1 },
                    { local: "Sur2000", visitante: "Intermezzo", gl: 0, gv: 0 },
                    { local: "Nuevo América", visitante: "Nueva Palmira", gl: 0, gv: 3 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Nueva Palmira)
                {
                  num: 2,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nuevo América", gl: 1, gv: 1 },
                    { local: "R. del Reducto", visitante: "Sur2000", gl: 6, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                    { local: "Aebu", visitante: "Alas Rojas", gl: 4, gv: 0 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Alas Rojas)
                {
                  num: 3,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Aebu", gl: 0, gv: 1 },
                    { local: "Sur2000", visitante: "Nvo. Amanecer", gl: 0, gv: 0 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 0, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 1, gv: 0 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Intermezzo)
                {
                  num: 4,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Nueva Palmira", gl: 2, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Nuevo América", gl: 2, gv: 1 },
                    { local: "Aebu", visitante: "Sur2000", gl: 8, gv: 0 },
                    { local: "Alas Rojas", visitante: "Est. de la Unión", gl: 5, gv: 0 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Est. de la Unión)
                {
                  num: 5,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Sur2000", visitante: "Alas Rojas", gl: 0, gv: 1 },
                    { local: "Nuevo América", visitante: "Aebu", gl: 0, gv: 8 },
                    { local: "Nueva Palmira", visitante: "Nvo. Amanecer", gl: 1, gv: 2 },
                    { local: "Intermezzo", visitante: "R. del Reducto", gl: 0, gv: 2 },
                  ],
                },
                //fecha 6 (Apertura) (libre: R. del Reducto)
                {
                  num: 6,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Intermezzo", gl: 1, gv: 1 },
                    { local: "Aebu", visitante: "Nueva Palmira", gl: 2, gv: 1 },
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 5, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Sur2000", gl: 3, gv: 1 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Sur2000)
                {
                  num: 7,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Nuevo América", visitante: "Est. de la Unión", gl: 1, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Alas Rojas", gl: 2, gv: 1 },
                    { local: "Intermezzo", visitante: "Aebu", gl: 0, gv: 6 },
                    { local: "R. del Reducto", visitante: "Nvo. Amanecer", gl: 4, gv: 1 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Nvo. Amanecer)
                {
                  num: 8,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "Aebu", visitante: "R. del Reducto", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "Intermezzo", gl: 1, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Nueva Palmira", gl: 1, gv: 1 },
                    { local: "Sur2000", visitante: "Nuevo América", gl: 1, gv: 0 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Nuevo América)
                {
                  num: 9,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Intermezzo", visitante: "Est. de la Unión", gl: 0, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Sur2000", gl: 1, gv: 0 },
                    { local: "R. del Reducto", visitante: "Alas Rojas", gl: 0, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Aebu", gl: 0, gv: 2 },
                  ],
                },
                //fecha 10 (Clausura) (libre: Aebu)
                {
                  num: 10,
                  libre: "Aebu",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Alas Rojas", gl: 1, gv: 2 },
                    { local: "R. del Reducto", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                    { local: "Intermezzo", visitante: "Sur2000", gl: 0, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Nuevo América", gl: 3, gv: 1 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Nueva Palmira)
                {
                  num: 11,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Nuevo América", visitante: "Intermezzo", gl: 0, gv: 2 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 1, gv: 5 },
                    { local: "Est. de la Unión", visitante: "Nvo. Amanecer", gl: 0, gv: 0 },
                    { local: "Alas Rojas", visitante: "Aebu", gl: 3, gv: 2 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Alas Rojas)
                {
                  num: 12,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Aebu", visitante: "Est. de la Unión", gl: 3, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "R. del Reducto", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "Intermezzo", visitante: "Nueva Palmira", gl: 0, gv: 4 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Intermezzo)
                {
                  num: 13,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nueva Palmira", visitante: "R. del Reducto", gl: 0, gv: 0 },
                    { local: "Nuevo América", visitante: "Nvo. Amanecer", gl: 0, gv: 1 },
                    { local: "Sur2000", visitante: "Aebu", gl: 0, gv: 7 },
                    { local: "Est. de la Unión", visitante: "Alas Rojas", gl: 1, gv: 4 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Est. de la Unión)
                {
                  num: 14,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 1, gv: 0 },
                    { local: "Aebu", visitante: "Nuevo América", gl: 3, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Nueva Palmira", gl: 1, gv: 2 },
                    { local: "R. del Reducto", visitante: "Intermezzo", gl: 3, gv: 0 },
                  ],
                },
                //fecha 15 (Clausura) (libre: R. del Reducto)
                {
                  num: 15,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nvo. Amanecer", gl: 1, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Aebu", gl: 0, gv: 2 },
                    { local: "Nuevo América", visitante: "Alas Rojas", gl: 1, gv: 0 },
                    { local: "Sur2000", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Sur2000)
                {
                  num: 16,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Nuevo América", gl: 0, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nueva Palmira", gl: 0, gv: 2 },
                    { local: "Aebu", visitante: "Intermezzo", gl: 3, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "R. del Reducto", gl: 0, gv: 0 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Nvo. Amanecer)
                {
                  num: 17,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Aebu", gl: 0, gv: 3 },
                    { local: "Intermezzo", visitante: "Alas Rojas", gl: 1, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Est. de la Unión", gl: 2, gv: 0 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 0 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Nuevo América)
                {
                  num: 18,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Intermezzo", gl: 1, gv: 0 },
                    { local: "Sur2000", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 2, gv: 1 },
                    { local: "Aebu", visitante: "Nvo. Amanecer", gl: 2, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2014",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: Aebu)
                {
                  num: 1,
                  libre: "Aebu",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nvo. Amanecer", gl: 3, gv: 1 },
                    { local: "Est. de la Unión", visitante: "R. del Reducto", gl: 3, gv: 0 },
                    { local: "Sur2000", visitante: "Intermezzo", gl: 1, gv: 0 },
                    { local: "Nuevo América", visitante: "Nueva Palmira", gl: 0, gv: 5 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Nueva Palmira)
                {
                  num: 2,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nuevo América", gl: 0, gv: 0 },
                    { local: "R. del Reducto", visitante: "Sur2000", gl: 0, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Alas Rojas", gl: 1, gv: 0 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Alas Rojas)
                {
                  num: 3,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Aebu", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Nvo. Amanecer", gl: 3, gv: 0 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 0, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 3, gv: 0 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Intermezzo)
                {
                  num: 4,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Nueva Palmira", gl: 1, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Nuevo América", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Sur2000", gl: 4, gv: 3 },
                    { local: "Alas Rojas", visitante: "Est. de la Unión", gl: 0, gv: 5 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Est. de la Unión)
                {
                  num: 5,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Sur2000", visitante: "Alas Rojas", gl: 7, gv: 0 },
                    { local: "Nuevo América", visitante: "Aebu", gl: 0, gv: 4 },
                    { local: "Nueva Palmira", visitante: "Nvo. Amanecer", gl: 1, gv: 0 },
                    { local: "Intermezzo", visitante: "R. del Reducto", gl: 1, gv: 0 },
                  ],
                },
                //fecha 6 (Apertura) (libre: R. del Reducto)
                {
                  num: 6,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Intermezzo", gl: 2, gv: 2 },
                    { local: "Aebu", visitante: "Nueva Palmira", gl: 2, gv: 1 },
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 4, gv: 2 },
                    { local: "Est. de la Unión", visitante: "Sur2000", gl: 2, gv: 2 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Sur2000)
                {
                  num: 7,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Nuevo América", visitante: "Est. de la Unión", gl: 1, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Alas Rojas", gl: 2, gv: 1 },
                    { local: "Intermezzo", visitante: "Aebu", gl: 1, gv: 1 },
                    { local: "R. del Reducto", visitante: "Nvo. Amanecer", gl: 3, gv: 0 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Nvo. Amanecer)
                {
                  num: 8,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "Aebu", visitante: "R. del Reducto", gl: 3, gv: 0 },
                    { local: "Alas Rojas", visitante: "Intermezzo", gl: 2, gv: 2 },
                    { local: "Est. de la Unión", visitante: "Nueva Palmira", gl: 2, gv: 1 },
                    { local: "Sur2000", visitante: "Nuevo América", gl: 5, gv: 1 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Nuevo América)
                {
                  num: 9,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Intermezzo", visitante: "Est. de la Unión", gl: 1, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Sur2000", gl: 0, gv: 1 },
                    { local: "R. del Reducto", visitante: "Alas Rojas", gl: 1, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Aebu", gl: 0, gv: 7 },
                  ],
                },
                //fecha 10 (Clausura) (libre: Aebu)
                {
                  num: 10,
                  libre: "Aebu",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Alas Rojas", gl: 1, gv: 2 },
                    { local: "R. del Reducto", visitante: "Est. de la Unión", gl: 0, gv: 0 },
                    { local: "Intermezzo", visitante: "Sur2000", gl: 2, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Nuevo América", gl: 4, gv: 1 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Nueva Palmira)
                {
                  num: 11,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Nuevo América", visitante: "Intermezzo", gl: 0, gv: 2 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 0, gv: 1 },
                    { local: "Est. de la Unión", visitante: "Nvo. Amanecer", gl: 4, gv: 0 },
                    { local: "Alas Rojas", visitante: "Aebu", gl: 4, gv: 2 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Alas Rojas)
                {
                  num: 12,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Aebu", visitante: "Est. de la Unión", gl: 3, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Sur2000", gl: 0, gv: 3 },
                    { local: "R. del Reducto", visitante: "Nuevo América", gl: 1, gv: 0 },
                    { local: "Intermezzo", visitante: "Nueva Palmira", gl: 1, gv: 1 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Intermezzo)
                {
                  num: 13,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nueva Palmira", visitante: "R. del Reducto", gl: 0, gv: 1 },
                    { local: "Nuevo América", visitante: "Nvo. Amanecer", gl: 1, gv: 0 },
                    { local: "Sur2000", visitante: "Aebu", gl: 1, gv: 1 },
                    { local: "Est. de la Unión", visitante: "Alas Rojas", gl: 3, gv: 1 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Est. de la Unión)
                {
                  num: 14,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 2, gv: 1 },
                    { local: "Aebu", visitante: "Nuevo América", gl: 1, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "Nueva Palmira", gl: 0, gv: 3 },
                    { local: "R. del Reducto", visitante: "Intermezzo", gl: 0, gv: 2 },
                  ],
                },
                //fecha 15 (Clausura) (libre: R. del Reducto)
                {
                  num: 15,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nvo. Amanecer", gl: 4, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Aebu", gl: 2, gv: 1 },
                    { local: "Nuevo América", visitante: "Alas Rojas", gl: 0, gv: 2 },
                    { local: "Sur2000", visitante: "Est. de la Unión", gl: 2, gv: 2 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Sur2000)
                {
                  num: 16,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Nuevo América", gl: 5, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nueva Palmira", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Intermezzo", gl: 4, gv: 4 },
                    { local: "Nvo. Amanecer", visitante: "R. del Reducto", gl: 1, gv: 0 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Nvo. Amanecer)
                {
                  num: 17,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Aebu", gl: 0, gv: 1 },
                    { local: "Intermezzo", visitante: "Alas Rojas", gl: 0, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Est. de la Unión", gl: 2, gv: 1 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 7 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Nuevo América)
                {
                  num: 18,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Intermezzo", gl: 2, gv: 1 },
                    { local: "Sur2000", visitante: "Nueva Palmira", gl: 3, gv: 1 },
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 3, gv: 2 },
                    { local: "Aebu", visitante: "Nvo. Amanecer", gl: 4, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2013",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: Aebu)
                {
                  num: 1,
                  libre: "Aebu",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nvo. Amanecer", gl: 3, gv: 1 },
                    { local: "Est. de la Unión", visitante: "R. del Reducto", gl: 1, gv: 0 },
                    { local: "Sur2000", visitante: "Intermezzo", gl: 3, gv: 2 },
                    { local: "Nuevo América", visitante: "Nueva Palmira", gl: 0, gv: 8 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Nueva Palmira)
                {
                  num: 2,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "R. del Reducto", visitante: "Sur2000", gl: 0, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Aebu", visitante: "Alas Rojas", gl: 0, gv: 3 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Alas Rojas)
                {
                  num: 3,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Aebu", gl: 3, gv: 0 },
                    { local: "Sur2000", visitante: "Nvo. Amanecer", gl: 1, gv: 0 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 0, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 8, gv: 0 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Intermezzo)
                {
                  num: 4,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Nueva Palmira", gl: 0, gv: 5 },
                    { local: "Nvo. Amanecer", visitante: "Nuevo América", gl: 2, gv: 2 },
                    { local: "Aebu", visitante: "Sur2000", gl: 4, gv: 0 },
                    { local: "Alas Rojas", visitante: "Est. de la Unión", gl: 1, gv: 0 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Est. de la Unión)
                {
                  num: 5,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Sur2000", visitante: "Alas Rojas", gl: 0, gv: 7 },
                    { local: "Nuevo América", visitante: "Aebu", gl: 0, gv: 8 },
                    { local: "Nueva Palmira", visitante: "Nvo. Amanecer", gl: 7, gv: 0 },
                    { local: "Intermezzo", visitante: "R. del Reducto", gl: 2, gv: 0 },
                  ],
                },
                //fecha 6 (Apertura) (libre: R. del Reducto)
                {
                  num: 6,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Intermezzo", gl: 1, gv: 1 },
                    { local: "Aebu", visitante: "Nueva Palmira", gl: 1, gv: 1 },
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 6, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Sur2000", gl: 1, gv: 0 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Sur2000)
                {
                  num: 7,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Nuevo América", visitante: "Est. de la Unión", gl: 0, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Alas Rojas", gl: 3, gv: 1 },
                    { local: "Intermezzo", visitante: "Aebu", gl: 1, gv: 1 },
                    { local: "R. del Reducto", visitante: "Nvo. Amanecer", gl: 2, gv: 0 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Nvo. Amanecer)
                {
                  num: 8,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "Aebu", visitante: "R. del Reducto", gl: 3, gv: 0 },
                    { local: "Alas Rojas", visitante: "Intermezzo", gl: 3, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Nueva Palmira", gl: 0, gv: 3 },
                    { local: "Sur2000", visitante: "Nuevo América", gl: 2, gv: 0 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Nuevo América)
                {
                  num: 9,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Intermezzo", visitante: "Est. de la Unión", gl: 2, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "R. del Reducto", visitante: "Alas Rojas", gl: 0, gv: 3 },
                    { local: "Nvo. Amanecer", visitante: "Aebu", gl: 1, gv: 2 },
                  ],
                },
                //fecha 10 (Clausura) (libre: Aebu)
                {
                  num: 10,
                  libre: "Aebu",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Alas Rojas", gl: 1, gv: 3 },
                    { local: "R. del Reducto", visitante: "Est. de la Unión", gl: 1, gv: 5 },
                    { local: "Intermezzo", visitante: "Sur2000", gl: 1, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Nuevo América", gl: 8, gv: 0 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Nueva Palmira)
                {
                  num: 11,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Nuevo América", visitante: "Intermezzo", gl: 0, gv: 2 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 1, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Nvo. Amanecer", gl: 2, gv: 2 },
                    { local: "Alas Rojas", visitante: "Aebu", gl: 0, gv: 0 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Alas Rojas)
                {
                  num: 12,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Aebu", visitante: "Est. de la Unión", gl: 1, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Sur2000", gl: 1, gv: 1 },
                    { local: "R. del Reducto", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "Intermezzo", visitante: "Nueva Palmira", gl: 0, gv: 3 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Intermezzo)
                {
                  num: 13,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nueva Palmira", visitante: "R. del Reducto", gl: 4, gv: 0 },
                    { local: "Nuevo América", visitante: "Nvo. Amanecer", gl: 1, gv: 4 },
                    { local: "Sur2000", visitante: "Aebu", gl: 0, gv: 1 },
                    { local: "Est. de la Unión", visitante: "Alas Rojas", gl: 1, gv: 0 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Est. de la Unión)
                {
                  num: 14,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "Aebu", visitante: "Nuevo América", gl: 4, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Nueva Palmira", gl: 1, gv: 3 },
                    { local: "R. del Reducto", visitante: "Intermezzo", gl: 0, gv: 2 },
                  ],
                },
                //fecha 15 (Clausura) (libre: R. del Reducto)
                {
                  num: 15,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nvo. Amanecer", gl: 1, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Aebu", gl: 4, gv: 3 },
                    { local: "Nuevo América", visitante: "Alas Rojas", gl: 0, gv: 5 },
                    { local: "Sur2000", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Sur2000)
                {
                  num: 16,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Nuevo América", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nueva Palmira", gl: 0, gv: 5 },
                    { local: "Aebu", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "R. del Reducto", gl: 1, gv: 3 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Nvo. Amanecer)
                {
                  num: 17,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Aebu", gl: 0, gv: 3 },
                    { local: "Intermezzo", visitante: "Alas Rojas", gl: 0, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Est. de la Unión", gl: 2, gv: 1 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 0 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Nuevo América)
                {
                  num: 18,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Intermezzo", gl: 1, gv: 1 },
                    { local: "Sur2000", visitante: "Nueva Palmira", gl: 0, gv: 3 },
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 4, gv: 0 },
                    { local: "Aebu", visitante: "Nvo. Amanecer", gl: 3, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2012",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: Aebu)
                {
                  num: 1,
                  libre: "Aebu",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nvo. Amanecer", gl: 2, gv: 0 },
                    { local: "Est. de la Unión", visitante: "R. del Reducto", gl: 1, gv: 2 },
                    { local: "Sur2000", visitante: "Intermezzo", gl: 1, gv: 4 },
                    { local: "Nuevo América", visitante: "Nueva Palmira", gl: 1, gv: 1 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Nueva Palmira)
                {
                  num: 2,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nuevo América", gl: 4, gv: 2 },
                    { local: "R. del Reducto", visitante: "Sur2000", gl: 4, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 3 },
                    { local: "Aebu", visitante: "Alas Rojas", gl: 2, gv: 2 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Alas Rojas)
                {
                  num: 3,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Aebu", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Nvo. Amanecer", gl: 2, gv: 0 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 1, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 0, gv: 4 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Intermezzo)
                {
                  num: 4,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Nueva Palmira", gl: 1, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Nuevo América", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Sur2000", gl: 0, gv: 2 },
                    { local: "Alas Rojas", visitante: "Est. de la Unión", gl: 3, gv: 2 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Est. de la Unión)
                {
                  num: 5,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Sur2000", visitante: "Alas Rojas", gl: 1, gv: 3 },
                    { local: "Nuevo América", visitante: "Aebu", gl: 1, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Nvo. Amanecer", gl: 2, gv: 1 },
                    { local: "Intermezzo", visitante: "R. del Reducto", gl: 3, gv: 2 },
                  ],
                },
                //fecha 6 (Apertura) (libre: R. del Reducto)
                {
                  num: 6,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Intermezzo", gl: 0, gv: 5 },
                    { local: "Aebu", visitante: "Nueva Palmira", gl: 1, gv: 3 },
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 5, gv: 1 },
                    { local: "Est. de la Unión", visitante: "Sur2000", gl: 0, gv: 0 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Sur2000)
                {
                  num: 7,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Nuevo América", visitante: "Est. de la Unión", gl: 1, gv: 0 },
                    { local: "Nueva Palmira", visitante: "Alas Rojas", gl: 2, gv: 2 },
                    { local: "Intermezzo", visitante: "Aebu", gl: 4, gv: 1 },
                    { local: "R. del Reducto", visitante: "Nvo. Amanecer", gl: 3, gv: 1 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Nvo. Amanecer)
                {
                  num: 8,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "Aebu", visitante: "R. del Reducto", gl: 1, gv: 3 },
                    { local: "Alas Rojas", visitante: "Intermezzo", gl: 3, gv: 4 },
                    { local: "Est. de la Unión", visitante: "Nueva Palmira", gl: 3, gv: 0 },
                    { local: "Sur2000", visitante: "Nuevo América", gl: 1, gv: 2 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Nuevo América)
                {
                  num: 9,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Intermezzo", visitante: "Est. de la Unión", gl: 3, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Sur2000", gl: 0, gv: 2 },
                    { local: "R. del Reducto", visitante: "Alas Rojas", gl: 2, gv: 4 },
                    { local: "Nvo. Amanecer", visitante: "Aebu", gl: 1, gv: 1 },
                  ],
                },
                //fecha 10 (Clausura) (libre: Aebu)
                {
                  num: 10,
                  libre: "Aebu",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Alas Rojas", gl: 1, gv: 1 },
                    { local: "R. del Reducto", visitante: "Est. de la Unión", gl: 3, gv: 1 },
                    { local: "Intermezzo", visitante: "Sur2000", gl: 4, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Nuevo América", gl: 2, gv: 0 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Nueva Palmira)
                {
                  num: 11,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Nuevo América", visitante: "Intermezzo", gl: 1, gv: 1 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 2, gv: 2 },
                    { local: "Est. de la Unión", visitante: "Nvo. Amanecer", gl: 3, gv: 0 },
                    { local: "Alas Rojas", visitante: "Aebu", gl: 1, gv: 3 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Alas Rojas)
                {
                  num: 12,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Aebu", visitante: "Est. de la Unión", gl: 2, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "Sur2000", gl: 0, gv: 2 },
                    { local: "R. del Reducto", visitante: "Nuevo América", gl: 0, gv: 2 },
                    { local: "Intermezzo", visitante: "Nueva Palmira", gl: 3, gv: 1 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Intermezzo)
                {
                  num: 13,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nueva Palmira", visitante: "R. del Reducto", gl: 3, gv: 1 },
                    { local: "Nuevo América", visitante: "Nvo. Amanecer", gl: 3, gv: 1 },
                    { local: "Sur2000", visitante: "Aebu", gl: 4, gv: 0 },
                    { local: "Est. de la Unión", visitante: "Alas Rojas", gl: 2, gv: 3 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Est. de la Unión)
                {
                  num: 14,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 1, gv: 3 },
                    { local: "Aebu", visitante: "Nuevo América", gl: 1, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Nueva Palmira", gl: 0, gv: 2 },
                    { local: "R. del Reducto", visitante: "Intermezzo", gl: 2, gv: 4 },
                  ],
                },
                //fecha 15 (Clausura) (libre: R. del Reducto)
                {
                  num: 15,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nvo. Amanecer", gl: 5, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Aebu", gl: 3, gv: 3 },
                    { local: "Nuevo América", visitante: "Alas Rojas", gl: 2, gv: 3 },
                    { local: "Sur2000", visitante: "Est. de la Unión", gl: 2, gv: 3 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Sur2000)
                {
                  num: 16,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Nuevo América", gl: 5, gv: 1 },
                    { local: "Alas Rojas", visitante: "Nueva Palmira", gl: 0, gv: 2 },
                    { local: "Aebu", visitante: "Intermezzo", gl: 1, gv: 5 },
                    { local: "Nvo. Amanecer", visitante: "R. del Reducto", gl: 0, gv: 3 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Nvo. Amanecer)
                {
                  num: 17,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Aebu", gl: 0, gv: 2 },
                    { local: "Intermezzo", visitante: "Alas Rojas", gl: 6, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Est. de la Unión", gl: 3, gv: 6 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 0, gv: 1 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Nuevo América)
                {
                  num: 18,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Intermezzo", gl: 1, gv: 2 },
                    { local: "Sur2000", visitante: "Nueva Palmira", gl: 2, gv: 5 },
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 1, gv: 3 },
                    { local: "Aebu", visitante: "Nvo. Amanecer", gl: 1, gv: 1 },
                  ],
                },
              ],
            },
            {
              id: "2011",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: Aebu)
                {
                  num: 1,
                  libre: "Aebu",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nvo. Amanecer", gl: 4, gv: 2 },
                    { local: "Est. de la Unión", visitante: "R. del Reducto", gl: 3, gv: 1 },
                    { local: "Sur2000", visitante: "Intermezzo", gl: 1, gv: 3 },
                    { local: "Nuevo América", visitante: "Nueva Palmira", gl: 2, gv: 3 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Nueva Palmira)
                {
                  num: 2,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nuevo América", gl: 3, gv: 5 },
                    { local: "R. del Reducto", visitante: "Sur2000", gl: 3, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 2, gv: 3 },
                    { local: "Aebu", visitante: "Alas Rojas", gl: 8, gv: 1 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Alas Rojas)
                {
                  num: 3,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Aebu", gl: 3, gv: 2 },
                    { local: "Sur2000", visitante: "Nvo. Amanecer", gl: 2, gv: 4 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 6, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 0, gv: 0 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Intermezzo)
                {
                  num: 4,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Nueva Palmira", gl: 1, gv: 3 },
                    { local: "Nvo. Amanecer", visitante: "Nuevo América", gl: 0, gv: 3 },
                    { local: "Aebu", visitante: "Sur2000", gl: 6, gv: 0 },
                    { local: "Alas Rojas", visitante: "Est. de la Unión", gl: 0, gv: 8 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Est. de la Unión)
                {
                  num: 5,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Sur2000", visitante: "Alas Rojas", gl: 2, gv: 6 },
                    { local: "Nuevo América", visitante: "Aebu", gl: 7, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Nvo. Amanecer", gl: 4, gv: 1 },
                    { local: "Intermezzo", visitante: "R. del Reducto", gl: 4, gv: 1 },
                  ],
                },
                //fecha 6 (Apertura) (libre: R. del Reducto)
                {
                  num: 6,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Intermezzo", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Nueva Palmira", gl: 5, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 1, gv: 7 },
                    { local: "Est. de la Unión", visitante: "Sur2000", gl: 7, gv: 0 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Sur2000)
                {
                  num: 7,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Nuevo América", visitante: "Est. de la Unión", gl: 1, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Alas Rojas", gl: 4, gv: 0 },
                    { local: "Intermezzo", visitante: "Aebu", gl: 4, gv: 3 },
                    { local: "R. del Reducto", visitante: "Nvo. Amanecer", gl: 5, gv: 0 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Nvo. Amanecer)
                {
                  num: 8,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "Aebu", visitante: "R. del Reducto", gl: 5, gv: 1 },
                    { local: "Alas Rojas", visitante: "Intermezzo", gl: 3, gv: 6 },
                    { local: "Est. de la Unión", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Nuevo América", gl: 2, gv: 7 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Nuevo América)
                {
                  num: 9,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Intermezzo", visitante: "Est. de la Unión", gl: 0, gv: 7 },
                    { local: "Nueva Palmira", visitante: "Sur2000", gl: 3, gv: 0 },
                    { local: "R. del Reducto", visitante: "Alas Rojas", gl: 3, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Aebu", gl: 0, gv: 3 },
                  ],
                },
                //fecha 10 (Clausura) (libre: Aebu)
                {
                  num: 10,
                  libre: "Aebu",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Alas Rojas", gl: 2, gv: 1 },
                    { local: "R. del Reducto", visitante: "Est. de la Unión", gl: 0, gv: 5 },
                    { local: "Intermezzo", visitante: "Sur2000", gl: 1, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Nuevo América", gl: 2, gv: 6 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Nueva Palmira)
                {
                  num: 11,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Nuevo América", visitante: "Intermezzo", gl: 3, gv: 4 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 0, gv: 4 },
                    { local: "Est. de la Unión", visitante: "Nvo. Amanecer", gl: 6, gv: 0 },
                    { local: "Alas Rojas", visitante: "Aebu", gl: 0, gv: 8 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Alas Rojas)
                {
                  num: 12,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Aebu", visitante: "Est. de la Unión", gl: 0, gv: 4 },
                    { local: "Nvo. Amanecer", visitante: "Sur2000", gl: 1, gv: 4 },
                    { local: "R. del Reducto", visitante: "Nuevo América", gl: 2, gv: 5 },
                    { local: "Intermezzo", visitante: "Nueva Palmira", gl: 0, gv: 2 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Intermezzo)
                {
                  num: 13,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nueva Palmira", visitante: "R. del Reducto", gl: 2, gv: 0 },
                    { local: "Nuevo América", visitante: "Nvo. Amanecer", gl: 9, gv: 1 },
                    { local: "Sur2000", visitante: "Aebu", gl: 2, gv: 9 },
                    { local: "Est. de la Unión", visitante: "Alas Rojas", gl: 1, gv: 0 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Est. de la Unión)
                {
                  num: 14,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 4, gv: 0 },
                    { local: "Aebu", visitante: "Nuevo América", gl: 6, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Nueva Palmira", gl: 1, gv: 4 },
                    { local: "R. del Reducto", visitante: "Intermezzo", gl: 1, gv: 2 },
                  ],
                },
                //fecha 15 (Clausura) (libre: R. del Reducto)
                {
                  num: 15,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nvo. Amanecer", gl: 3, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Aebu", gl: 2, gv: 1 },
                    { local: "Nuevo América", visitante: "Alas Rojas", gl: 4, gv: 2 },
                    { local: "Sur2000", visitante: "Est. de la Unión", gl: 0, gv: 8 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Sur2000)
                {
                  num: 16,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Nuevo América", gl: 0, gv: 6 },
                    { local: "Alas Rojas", visitante: "Nueva Palmira", gl: 0, gv: 2 },
                    { local: "Aebu", visitante: "Intermezzo", gl: 6, gv: 2 },
                    { local: "Nvo. Amanecer", visitante: "R. del Reducto", gl: 2, gv: 4 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Nvo. Amanecer)
                {
                  num: 17,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Aebu", gl: 1, gv: 3 },
                    { local: "Intermezzo", visitante: "Alas Rojas", gl: 6, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Est. de la Unión", gl: 0, gv: 3 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 9, gv: 1 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Nuevo América)
                {
                  num: 18,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Intermezzo", gl: 7, gv: 2 },
                    { local: "Sur2000", visitante: "Nueva Palmira", gl: 1, gv: 1 },
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 4, gv: 0 },
                    { local: "Aebu", visitante: "Nvo. Amanecer", gl: 4, gv: 0 },
                  ],
                },
              ],
            },
            {
              id: "2010",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura) (libre: Aebu)
                {
                  num: 1,
                  libre: "Aebu",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Nvo. Amanecer", gl: 0, gv: 2 },
                    { local: "Est. de la Unión", visitante: "R. del Reducto", gl: 3, gv: 1 },
                    { local: "Sur2000", visitante: "Intermezzo", gl: 0, gv: 1 },
                    { local: "Nuevo América", visitante: "Nueva Palmira", gl: 1, gv: 0 },
                  ],
                },
                //fecha 2 (Apertura) (libre: Nueva Palmira)
                {
                  num: 2,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nuevo América", gl: 5, gv: 2 },
                    { local: "R. del Reducto", visitante: "Sur2000", gl: 1, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "Est. de la Unión", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Alas Rojas", gl: 8, gv: 0 },
                  ],
                },
                //fecha 3 (Apertura) (libre: Alas Rojas)
                {
                  num: 3,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Aebu", gl: 5, gv: 2 },
                    { local: "Sur2000", visitante: "Nvo. Amanecer", gl: 2, gv: 5 },
                    { local: "Nuevo América", visitante: "R. del Reducto", gl: 2, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Intermezzo", gl: 1, gv: 3 },
                  ],
                },
                //fecha 4 (Apertura) (libre: Intermezzo)
                {
                  num: 4,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Nueva Palmira", gl: 0, gv: 7 },
                    { local: "Nvo. Amanecer", visitante: "Nuevo América", gl: 1, gv: 0 },
                    { local: "Aebu", visitante: "Sur2000", gl: 1, gv: 0 },
                    { local: "Alas Rojas", visitante: "Est. de la Unión", gl: 1, gv: 5 },
                  ],
                },
                //fecha 5 (Apertura) (libre: Est. de la Unión)
                {
                  num: 5,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Sur2000", visitante: "Alas Rojas", gl: 2, gv: 1 },
                    { local: "Nuevo América", visitante: "Aebu", gl: 0, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Nvo. Amanecer", gl: 1, gv: 1 },
                    { local: "Intermezzo", visitante: "R. del Reducto", gl: 3, gv: 2 },
                  ],
                },
                //fecha 6 (Apertura) (libre: R. del Reducto)
                {
                  num: 6,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Intermezzo", gl: 0, gv: 1 },
                    { local: "Aebu", visitante: "Nueva Palmira", gl: 1, gv: 0 },
                    { local: "Alas Rojas", visitante: "Nuevo América", gl: 2, gv: 1 },
                    { local: "Est. de la Unión", visitante: "Sur2000", gl: 5, gv: 1 },
                  ],
                },
                //fecha 7 (Apertura) (libre: Sur2000)
                {
                  num: 7,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Nuevo América", visitante: "Est. de la Unión", gl: 1, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Alas Rojas", gl: 4, gv: 2 },
                    { local: "Intermezzo", visitante: "Aebu", gl: 7, gv: 1 },
                    { local: "R. del Reducto", visitante: "Nvo. Amanecer", gl: 2, gv: 2 },
                  ],
                },
                //fecha 8 (Apertura) (libre: Nvo. Amanecer)
                {
                  num: 8,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "Aebu", visitante: "R. del Reducto", gl: 2, gv: 0 },
                    { local: "Alas Rojas", visitante: "Intermezzo", gl: 3, gv: 3 },
                    { local: "Est. de la Unión", visitante: "Nueva Palmira", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Nuevo América", gl: 1, gv: 0 },
                  ],
                },
                //fecha 9 (Apertura) (libre: Nuevo América)
                {
                  num: 9,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Intermezzo", visitante: "Est. de la Unión", gl: 1, gv: 1 },
                    { local: "Nueva Palmira", visitante: "Sur2000", gl: 1, gv: 0 },
                    { local: "R. del Reducto", visitante: "Alas Rojas", gl: 3, gv: 0 },
                    { local: "Nvo. Amanecer", visitante: "Aebu", gl: 3, gv: 2 },
                  ],
                },
                //fecha 10 (Clausura) (libre: Aebu)
                {
                  num: 10,
                  libre: "Aebu",
                  partidos: [
                    { local: "Nvo. Amanecer", visitante: "Alas Rojas", gl: 2, gv: 0 },
                    { local: "R. del Reducto", visitante: "Est. de la Unión", gl: 0, gv: 3 },
                    { local: "Intermezzo", visitante: "Sur2000", gl: 2, gv: 3 },
                    { local: "Nueva Palmira", visitante: "Nuevo América", gl: 1, gv: 1 },
                  ],
                },
                //fecha 11 (Clausura) (libre: Nueva Palmira)
                {
                  num: 11,
                  libre: "Nueva Palmira",
                  partidos: [
                    { local: "Nuevo América", visitante: "Intermezzo", gl: 3, gv: 1 },
                    { local: "Sur2000", visitante: "R. del Reducto", gl: 3, gv: 1 },
                    { local: "Est. de la Unión", visitante: "Nvo. Amanecer", gl: 0, gv: 1 },
                    { local: "Alas Rojas", visitante: "Aebu", gl: 1, gv: 2 },
                  ],
                },
                //fecha 12 (Clausura) (libre: Alas Rojas)
                {
                  num: 12,
                  libre: "Alas Rojas",
                  partidos: [
                    { local: "Aebu", visitante: "Est. de la Unión", gl: 5, gv: 6 },
                    { local: "Nvo. Amanecer", visitante: "Sur2000", gl: 1, gv: 1 },
                    { local: "R. del Reducto", visitante: "Nuevo América", gl: 1, gv: 1 },
                    { local: "Intermezzo", visitante: "Nueva Palmira", gl: 3, gv: 0 },
                  ],
                },
                //fecha 13 (Clausura) (libre: Intermezzo)
                {
                  num: 13,
                  libre: "Intermezzo",
                  partidos: [
                    { local: "Nueva Palmira", visitante: "R. del Reducto", gl: 5, gv: 0 },
                    { local: "Nuevo América", visitante: "Nvo. Amanecer", gl: 0, gv: 2 },
                    { local: "Sur2000", visitante: "Aebu", gl: 2, gv: 7 },
                    { local: "Est. de la Unión", visitante: "Alas Rojas", gl: 7, gv: 1 },
                  ],
                },
                //fecha 14 (Clausura) (libre: Est. de la Unión)
                {
                  num: 14,
                  libre: "Est. de la Unión",
                  partidos: [
                    { local: "Alas Rojas", visitante: "Sur2000", gl: 2, gv: 0 },
                    { local: "Aebu", visitante: "Nuevo América", gl: 0, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "Nueva Palmira", gl: 1, gv: 4 },
                    { local: "R. del Reducto", visitante: "Intermezzo", gl: 0, gv: 3 },
                  ],
                },
                //fecha 15 (Clausura) (libre: R. del Reducto)
                {
                  num: 15,
                  libre: "R. del Reducto",
                  partidos: [
                    { local: "Intermezzo", visitante: "Nvo. Amanecer", gl: 4, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Aebu", gl: 2, gv: 2 },
                    { local: "Nuevo América", visitante: "Alas Rojas", gl: 4, gv: 0 },
                    { local: "Sur2000", visitante: "Est. de la Unión", gl: 0, gv: 3 },
                  ],
                },
                //fecha 16 (Clausura) (libre: Sur2000)
                {
                  num: 16,
                  libre: "Sur2000",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Nuevo América", gl: 3, gv: 1 },
                    { local: "Alas Rojas", visitante: "Nueva Palmira", gl: 0, gv: 2 },
                    { local: "Aebu", visitante: "Intermezzo", gl: 3, gv: 1 },
                    { local: "Nvo. Amanecer", visitante: "R. del Reducto", gl: 4, gv: 1 },
                  ],
                },
                //fecha 17 (Clausura) (libre: Nvo. Amanecer)
                {
                  num: 17,
                  libre: "Nvo. Amanecer",
                  partidos: [
                    { local: "R. del Reducto", visitante: "Aebu", gl: 0, gv: 8 },
                    { local: "Intermezzo", visitante: "Alas Rojas", gl: 6, gv: 2 },
                    { local: "Nueva Palmira", visitante: "Est. de la Unión", gl: 2, gv: 5 },
                    { local: "Nuevo América", visitante: "Sur2000", gl: 1, gv: 1 },
                  ],
                },
                //fecha 18 (Clausura) (libre: Nuevo América)
                {
                  num: 18,
                  libre: "Nuevo América",
                  partidos: [
                    { local: "Est. de la Unión", visitante: "Intermezzo", gl: 2, gv: 0 },
                    { local: "Sur2000", visitante: "Nueva Palmira", gl: 2, gv: 3 },
                    { local: "Alas Rojas", visitante: "R. del Reducto", gl: 4, gv: 1 },
                    { local: "Aebu", visitante: "Nvo. Amanecer", gl: 5, gv: 2 },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    //liga paso molino
    {},
    //liga uruguaya
    {},
    //liga piedras blancas
    {},
    
  ],
};
