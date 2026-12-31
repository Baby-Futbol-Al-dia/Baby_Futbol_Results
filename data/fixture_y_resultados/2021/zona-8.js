// data/fixture_y_resultados/2021/zona-8.js
// Zona 8 - Temporada 2021 - Liga Palermo, Apertura y Clausura (categorías 2008 a 2015)
// Fuente: https://miradorbf.webnode.com.uy/contactanos/apertura/
// gl/gv en null = sin dato

const ZONA_8_DB = {
  zona: "Zona 8",
  ligas: [
    //liga palermo
    {
      id: "palermo",
      nombre: "Liga Palermo",
      podio: true, // medallas en Apertura y Clausura
      puntosPG: 2,
      ultimaActualizacion: "31/12/2026",
      series: [
        {
          id: "palermo-r",
          nombre: "Serie ROJA",
          clubes: [
            "La Escalinata",
            "Urunday",
            "La Rinconada",
            "Don Bosco",
            "Maeso",
            "Unión Vecinal",
            "Est. del Sur",
            "Est. de la Unión",
            "Enrique López",
            "Mirador",
          ],
          categorias: [
            {
              id: "2008",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura)
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Escalinata",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Est. de la Unión",
                      gl: 4,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 2 (Apertura)
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Maeso",
                      gl: null,
                      gv: null,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 3 (Apertura)
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Don Bosco",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
                //fecha 4 (Apertura)
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. del Sur",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 5 (Apertura)
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Mirador",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Enrique López",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. del Sur",
                      gl: 4,
                      gv: 2,
                    },
                  ],
                },
                //fecha 6 (Apertura)
                {
                  num: 6,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Urunday",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 7 (Apertura)
                {
                  num: 7,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Mirador",
                      gl: 6,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Enrique López",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 8 (Apertura)
                {
                  num: 8,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 9 (Apertura)
                {
                  num: 9,
                  partidos: [
                    {
                      local: "Mirador",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 10 (Clausura)
                {
                  num: 10,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Est. del Sur",
                      gl: 7,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Enrique López",
                      gl: 4,
                      gv: 1,
                    },
                  ],
                },
                //fecha 11 (Clausura)
                {
                  num: 11,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 4,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 3,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 12 (Clausura)
                {
                  num: 12,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Escalinata",
                      gl: 4,
                      gv: 2,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 3,
                    },
                  ],
                },
                //fecha 13 (Clausura)
                {
                  num: 13,
                  partidos: [
                    {
                      local: "Est. del Sur",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 3,
                    },
                  ],
                },
                //fecha 14 (Clausura)
                {
                  num: 14,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Maeso",
                      gl: 5,
                      gv: 1,
                    },
                  ],
                },
                //fecha 15 (Clausura)
                {
                  num: 15,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Enrique López",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 16 (Clausura)
                {
                  num: 16,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 17 (Clausura)
                {
                  num: 17,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 18 (Clausura)
                {
                  num: 18,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                  ],
                },
              ],
            },
            {
              id: "2009",
              campeones: { apertura: "Mirador", clausura: "Mirador" },
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura)
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Escalinata",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Don Bosco",
                      gl: 8,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Unión Vecinal",
                      gl: 5,
                      gv: 3,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Est. de la Unión",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 4,
                    },
                  ],
                },
                //fecha 2 (Apertura)
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Enrique López",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Rinconada",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 5,
                    },
                  ],
                },
                //fecha 3 (Apertura)
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Don Bosco",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Unión Vecinal",
                      gl: 8,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. de la Unión",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 5,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Enrique López",
                      gl: 3,
                      gv: 2,
                    },
                  ],
                },
                //fecha 4 (Apertura)
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. del Sur",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 0,
                    },
                  ],
                },
                //fecha 5 (Apertura)
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Enrique López",
                      gl: 8,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 0,
                    },
                  ],
                },
                //fecha 6 (Apertura)
                {
                  num: 6,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Unión Vecinal",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 5,
                    },
                    {
                      local: "Urunday",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 7 (Apertura)
                {
                  num: 7,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Maeso",
                      gl: 3,
                      gv: 2,
                    },
                  ],
                },
                //fecha 8 (Apertura)
                {
                  num: 8,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. de la Unión",
                      gl: 6,
                      gv: 1,
                    },
                  ],
                },
                //fecha 9 (Apertura)
                {
                  num: 9,
                  partidos: [
                    {
                      local: "Mirador",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 10 (Clausura)
                {
                  num: 10,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Escalinata",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 7,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "Enrique López",
                      gl: 8,
                      gv: 0,
                    },
                  ],
                },
                //fecha 11 (Clausura)
                {
                  num: 11,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. de la Unión",
                      gl: 6,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 1,
                    },
                  ],
                },
                //fecha 12 (Clausura)
                {
                  num: 12,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "Maeso",
                      gl: 7,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 13 (Clausura)
                {
                  num: 13,
                  partidos: [
                    {
                      local: "Est. del Sur",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Enrique López",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. de la Unión",
                      gl: 8,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 14 (Clausura)
                {
                  num: 14,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Escalinata",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 1,
                    },
                  ],
                },
                //fecha 15 (Clausura)
                {
                  num: 15,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Enrique López",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 6,
                    },
                  ],
                },
                //fecha 16 (Clausura)
                {
                  num: 16,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Unión Vecinal",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Don Bosco",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Escalinata",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
                //fecha 17 (Clausura)
                {
                  num: 17,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Urunday",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Enrique López",
                      gl: 6,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 6,
                    },
                  ],
                },
                //fecha 18 (Clausura)
                {
                  num: 18,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Don Bosco",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
              ],
            },
            {
              id: "2010",
              campeones: { apertura: "Mirador" },
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura)
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Escalinata",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Don Bosco",
                      gl: 4,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Unión Vecinal",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 3,
                    },
                  ],
                },
                //fecha 2 (Apertura)
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. del Sur",
                      gl: 5,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 5,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 5,
                    },
                  ],
                },
                //fecha 3 (Apertura)
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Don Bosco",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 4,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. de la Unión",
                      gl: 8,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Mirador",
                      gl: 4,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 7,
                    },
                  ],
                },
                //fecha 4 (Apertura)
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Don Bosco",
                      gl: 4,
                      gv: 1,
                    },
                  ],
                },
                //fecha 5 (Apertura)
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 4,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. del Sur",
                      gl: 5,
                      gv: 2,
                    },
                  ],
                },
                //fecha 6 (Apertura)
                {
                  num: 6,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Escalinata",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Urunday",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "Mirador",
                      visitante: "Don Bosco",
                      gl: 4,
                      gv: 1,
                    },
                  ],
                },
                //fecha 7 (Apertura)
                {
                  num: 7,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 4,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Maeso",
                      gl: 4,
                      gv: 1,
                    },
                  ],
                },
                //fecha 8 (Apertura)
                {
                  num: 8,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                  ],
                },
                //fecha 9 (Apertura)
                {
                  num: 9,
                  partidos: [
                    {
                      local: "Mirador",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "La Rinconada",
                      gl: 3,
                      gv: 1,
                    },
                  ],
                },
                //fecha 10 (Clausura)
                {
                  num: 10,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 4,
                    },
                  ],
                },
                //fecha 11 (Clausura)
                {
                  num: 11,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Don Bosco",
                      gl: 5,
                      gv: 2,
                    },
                  ],
                },
                //fecha 12 (Clausura)
                {
                  num: 12,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Don Bosco",
                      gl: 5,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Mirador",
                      visitante: "Maeso",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 4,
                    },
                  ],
                },
                //fecha 13 (Clausura)
                {
                  num: 13,
                  partidos: [
                    {
                      local: "Est. del Sur",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 6,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. de la Unión",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
                //fecha 14 (Clausura)
                {
                  num: 14,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
                //fecha 15 (Clausura)
                {
                  num: 15,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 16 (Clausura)
                {
                  num: 16,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Don Bosco",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 4,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
                //fecha 17 (Clausura)
                {
                  num: 17,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Urunday",
                      gl: 7,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 5,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 3,
                    },
                  ],
                },
                //fecha 18 (Clausura)
                {
                  num: 18,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. de la Unión",
                      gl: 8,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "Don Bosco",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 2,
                    },
                  ],
                },
              ],
            },
            {
              id: "2011",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura)
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Escalinata",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 0,
                    },
                  ],
                },
                //fecha 2 (Apertura)
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 5,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 5,
                    },
                  ],
                },
                //fecha 3 (Apertura)
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Don Bosco",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Unión Vecinal",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 0,
                    },
                  ],
                },
                //fecha 4 (Apertura)
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 7,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 5 (Apertura)
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 4,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 0,
                    },
                  ],
                },
                //fecha 6 (Apertura)
                {
                  num: 6,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Urunday",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 2,
                    },
                  ],
                },
                //fecha 7 (Apertura)
                {
                  num: 7,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 3,
                    },
                  ],
                },
                //fecha 8 (Apertura)
                {
                  num: 8,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 0,
                    },
                  ],
                },
                //fecha 9 (Apertura)
                {
                  num: 9,
                  partidos: [
                    {
                      local: "Mirador",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 1,
                    },
                  ],
                },
                //fecha 10 (Clausura)
                {
                  num: 10,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 5,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 11 (Clausura)
                {
                  num: 11,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Unión Vecinal",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 0,
                    },
                  ],
                },
                //fecha 12 (Clausura)
                {
                  num: 12,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Don Bosco",
                      gl: 5,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 5,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                  ],
                },
                //fecha 13 (Clausura)
                {
                  num: 13,
                  partidos: [
                    {
                      local: "Est. del Sur",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 6,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 4,
                    },
                  ],
                },
                //fecha 14 (Clausura)
                {
                  num: 14,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 5,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 3,
                    },
                  ],
                },
                //fecha 15 (Clausura)
                {
                  num: 15,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Enrique López",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 16 (Clausura)
                {
                  num: 16,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. de la Unión",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 6,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 3,
                    },
                  ],
                },
                //fecha 17 (Clausura)
                {
                  num: 17,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 18 (Clausura)
                {
                  num: 18,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 0,
                    },
                  ],
                },
              ],
            },
            {
              id: "2012",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura)
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Escalinata",
                      visitante: "Urunday",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Don Bosco",
                      gl: 6,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 2 (Apertura)
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 6,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 0,
                    },
                  ],
                },
                //fecha 3 (Apertura)
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Don Bosco",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. de la Unión",
                      gl: 8,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 2,
                    },
                  ],
                },
                //fecha 4 (Apertura)
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 2,
                    },
                  ],
                },
                //fecha 5 (Apertura)
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Enrique López",
                      gl: 6,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 6 (Apertura)
                {
                  num: 6,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Urunday",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Mirador",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 3,
                    },
                  ],
                },
                //fecha 7 (Apertura)
                {
                  num: 7,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Maeso",
                      gl: 5,
                      gv: 1,
                    },
                  ],
                },
                //fecha 8 (Apertura)
                {
                  num: 8,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Unión Vecinal",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 3,
                    },
                  ],
                },
                //fecha 9 (Apertura)
                {
                  num: 9,
                  partidos: [
                    {
                      local: "Mirador",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 4,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 3,
                    },
                  ],
                },
                //fecha 10 (Clausura)
                {
                  num: 10,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 5,
                    },
                    {
                      local: "Mirador",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 11 (Clausura)
                {
                  num: 11,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Urunday",
                      gl: 4,
                      gv: 5,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Unión Vecinal",
                      gl: 6,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 12 (Clausura)
                {
                  num: 12,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 9,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Mirador",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                  ],
                },
                //fecha 13 (Clausura)
                {
                  num: 13,
                  partidos: [
                    {
                      local: "Est. del Sur",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Enrique López",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Mirador",
                      gl: 9,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
                //fecha 14 (Clausura)
                {
                  num: 14,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 3,
                    },
                  ],
                },
                //fecha 15 (Clausura)
                {
                  num: 15,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 5,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. del Sur",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Mirador",
                      gl: 5,
                      gv: 0,
                    },
                  ],
                },
                //fecha 16 (Clausura)
                {
                  num: 16,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 5,
                    },
                  ],
                },
                //fecha 17 (Clausura)
                {
                  num: 17,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 4,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Enrique López",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 4,
                    },
                  ],
                },
                //fecha 18 (Clausura)
                {
                  num: 18,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Escalinata",
                      gl: 5,
                      gv: 0,
                    },
                  ],
                },
              ],
            },
            {
              id: "2013",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura)
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Escalinata",
                      visitante: "Urunday",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 6,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Mirador",
                      gl: 6,
                      gv: 1,
                    },
                  ],
                },
                //fecha 2 (Apertura)
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 4,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 0,
                    },
                  ],
                },
                //fecha 3 (Apertura)
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Don Bosco",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 7,
                    },
                  ],
                },
                //fecha 4 (Apertura)
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. del Sur",
                      gl: 6,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 3,
                    },
                  ],
                },
                //fecha 5 (Apertura)
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 3,
                    },
                  ],
                },
                //fecha 6 (Apertura)
                {
                  num: 6,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 6,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Escalinata",
                      gl: 4,
                      gv: 2,
                    },
                    {
                      local: "Urunday",
                      visitante: "Maeso",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Mirador",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 3,
                    },
                  ],
                },
                //fecha 7 (Apertura)
                {
                  num: 7,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 5,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 4,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Maeso",
                      gl: 5,
                      gv: 0,
                    },
                  ],
                },
                //fecha 8 (Apertura)
                {
                  num: 8,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 4,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                  ],
                },
                //fecha 9 (Apertura)
                {
                  num: 9,
                  partidos: [
                    {
                      local: "Mirador",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 4,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Maeso",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 10 (Clausura)
                {
                  num: 10,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Escalinata",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 4,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 4,
                    },
                  ],
                },
                //fecha 11 (Clausura)
                {
                  num: 11,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 12 (Clausura)
                {
                  num: 12,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "Mirador",
                      visitante: "Maeso",
                      gl: 3,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. del Sur",
                      gl: 5,
                      gv: 1,
                    },
                  ],
                },
                //fecha 13 (Clausura)
                {
                  num: 13,
                  partidos: [
                    {
                      local: "Est. del Sur",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "Maeso",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 8,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. de la Unión",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Unión Vecinal",
                      gl: 6,
                      gv: 0,
                    },
                  ],
                },
                //fecha 14 (Clausura)
                {
                  num: 14,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Unión Vecinal",
                      gl: 5,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Rinconada",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 15 (Clausura)
                {
                  num: 15,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. de la Unión",
                      gl: 6,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 4,
                    },
                    {
                      local: "Maeso",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 4,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. del Sur",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 2,
                    },
                  ],
                },
                //fecha 16 (Clausura)
                {
                  num: 16,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
                //fecha 17 (Clausura)
                {
                  num: 17,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Maeso",
                      gl: 7,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Enrique López",
                      gl: 3,
                      gv: 8,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 18 (Clausura)
                {
                  num: 18,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. de la Unión",
                      gl: 9,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Escalinata",
                      gl: 3,
                      gv: 1,
                    },
                  ],
                },
              ],
            },
            {
              id: "2014",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura)
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Escalinata",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Don Bosco",
                      gl: 9,
                      gv: 2,
                    },
                    {
                      local: "Maeso",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Est. de la Unión",
                      gl: 5,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Mirador",
                      gl: 5,
                      gv: 1,
                    },
                  ],
                },
                //fecha 2 (Apertura)
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 3 (Apertura)
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Don Bosco",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Unión Vecinal",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. de la Unión",
                      gl: 8,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 4 (Apertura)
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 8,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 0,
                    },
                  ],
                },
                //fecha 5 (Apertura)
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 4,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Mirador",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. del Sur",
                      gl: 4,
                      gv: 1,
                    },
                  ],
                },
                //fecha 6 (Apertura)
                {
                  num: 6,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 8,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Escalinata",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Urunday",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Mirador",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 7 (Apertura)
                {
                  num: 7,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 6,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 8,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Maeso",
                      gl: 3,
                      gv: 2,
                    },
                  ],
                },
                //fecha 8 (Apertura)
                {
                  num: 8,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Don Bosco",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 0,
                    },
                  ],
                },
                //fecha 9 (Apertura)
                {
                  num: 9,
                  partidos: [
                    {
                      local: "Mirador",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 5,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 7,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 4,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 0,
                    },
                  ],
                },
                //fecha 10 (Clausura)
                {
                  num: 10,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 4,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 4,
                    },
                  ],
                },
                //fecha 11 (Clausura)
                {
                  num: 11,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Mirador",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. de la Unión",
                      gl: 6,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Unión Vecinal",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 0,
                    },
                  ],
                },
                //fecha 12 (Clausura)
                {
                  num: 12,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 5,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 5,
                    },
                    {
                      local: "Mirador",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 0,
                    },
                  ],
                },
                //fecha 13 (Clausura)
                {
                  num: 13,
                  partidos: [
                    {
                      local: "Est. del Sur",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Mirador",
                      gl: 8,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. de la Unión",
                      gl: 6,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 0,
                    },
                  ],
                },
                //fecha 14 (Clausura)
                {
                  num: 14,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 3,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 8,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Rinconada",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 15 (Clausura)
                {
                  num: 15,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. del Sur",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 0,
                    },
                  ],
                },
                //fecha 16 (Clausura)
                {
                  num: 16,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. de la Unión",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 5,
                    },
                  ],
                },
                //fecha 17 (Clausura)
                {
                  num: 17,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Urunday",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Maeso",
                      gl: 3,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 2,
                    },
                  ],
                },
                //fecha 18 (Clausura)
                {
                  num: 18,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. de la Unión",
                      gl: 7,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Don Bosco",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
              ],
            },
            {
              id: "2015",
              sancionesApertura: {},
              sancionesClausura: {},
              fechas: [
                //fecha 1 (Apertura)
                {
                  num: 1,
                  partidos: [
                    {
                      local: "La Escalinata",
                      visitante: "Urunday",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Unión Vecinal",
                      gl: 4,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Est. de la Unión",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 2 (Apertura)
                {
                  num: 2,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Rinconada",
                      gl: 6,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 1,
                    },
                  ],
                },
                //fecha 3 (Apertura)
                {
                  num: 3,
                  partidos: [
                    {
                      local: "Don Bosco",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 1,
                    },
                  ],
                },
                //fecha 4 (Apertura)
                {
                  num: 4,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 5 (Apertura)
                {
                  num: 5,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 1,
                    },
                  ],
                },
                //fecha 6 (Apertura)
                {
                  num: 6,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Urunday",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Rinconada",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Don Bosco",
                      gl: 2,
                      gv: 0,
                    },
                  ],
                },
                //fecha 7 (Apertura)
                {
                  num: 7,
                  partidos: [
                    {
                      local: "Est. de la Unión",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 4,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Mirador",
                      gl: 2,
                      gv: 3,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. del Sur",
                      gl: 3,
                      gv: 1,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 1,
                    },
                  ],
                },
                //fecha 8 (Apertura)
                {
                  num: 8,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Escalinata",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Unión Vecinal",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Est. de la Unión",
                      gl: 4,
                      gv: 0,
                    },
                  ],
                },
                //fecha 9 (Apertura)
                {
                  num: 9,
                  partidos: [
                    {
                      local: "Mirador",
                      visitante: "Urunday",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Enrique López",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. del Sur",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "La Rinconada",
                      gl: 3,
                      gv: 0,
                    },
                  ],
                },
                //fecha 10 (Clausura)
                {
                  num: 10,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "La Escalinata",
                      gl: 2,
                      gv: 2,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "La Rinconada",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Enrique López",
                      gl: 4,
                      gv: 1,
                    },
                  ],
                },
                //fecha 11 (Clausura)
                {
                  num: 11,
                  partidos: [
                    {
                      local: "Enrique López",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Est. de la Unión",
                      gl: 5,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 12 (Clausura)
                {
                  num: 12,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Mirador",
                      visitante: "Maeso",
                      gl: 2,
                      gv: 1,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. del Sur",
                      gl: 2,
                      gv: 3,
                    },
                  ],
                },
                //fecha 13 (Clausura)
                {
                  num: 13,
                  partidos: [
                    {
                      local: "Est. del Sur",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "Enrique López",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 14 (Clausura)
                {
                  num: 14,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Mirador",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Enrique López",
                      visitante: "La Rinconada",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Maeso",
                      gl: 0,
                      gv: 2,
                    },
                  ],
                },
                //fecha 15 (Clausura)
                {
                  num: 15,
                  partidos: [
                    {
                      local: "Unión Vecinal",
                      visitante: "Est. de la Unión",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Enrique López",
                      gl: 1,
                      gv: 1,
                    },
                    {
                      local: "Maeso",
                      visitante: "Urunday",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 1,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Mirador",
                      gl: 0,
                      gv: 0,
                    },
                  ],
                },
                //fecha 16 (Clausura)
                {
                  num: 16,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Est. de la Unión",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Mirador",
                      visitante: "Unión Vecinal",
                      gl: 2,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Don Bosco",
                      gl: 1,
                      gv: 2,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "La Escalinata",
                      gl: 1,
                      gv: 3,
                    },
                    {
                      local: "Maeso",
                      visitante: "La Rinconada",
                      gl: 1,
                      gv: 0,
                    },
                  ],
                },
                //fecha 17 (Clausura)
                {
                  num: 17,
                  partidos: [
                    {
                      local: "La Rinconada",
                      visitante: "Urunday",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "La Escalinata",
                      visitante: "Maeso",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Don Bosco",
                      visitante: "Est. del Sur",
                      gl: 0,
                      gv: 0,
                    },
                    {
                      local: "Unión Vecinal",
                      visitante: "Enrique López",
                      gl: 4,
                      gv: 0,
                    },
                    {
                      local: "Est. de la Unión",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 4,
                    },
                  ],
                },
                //fecha 18 (Clausura)
                {
                  num: 18,
                  partidos: [
                    {
                      local: "Urunday",
                      visitante: "Mirador",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Enrique López",
                      visitante: "Est. de la Unión",
                      gl: 3,
                      gv: 0,
                    },
                    {
                      local: "Est. del Sur",
                      visitante: "Unión Vecinal",
                      gl: 1,
                      gv: 0,
                    },
                    {
                      local: "Maeso",
                      visitante: "Don Bosco",
                      gl: 0,
                      gv: 2,
                    },
                    {
                      local: "La Rinconada",
                      visitante: "La Escalinata",
                      gl: 0,
                      gv: 3,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};