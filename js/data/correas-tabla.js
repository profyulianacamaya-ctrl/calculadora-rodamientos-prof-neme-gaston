/* ============================================================
   MÓDULO 2 — Tablas de Correas (catálogo Dunlop del docente)
   ------------------------------------------------------------
   Transcritas de "Correas_Dunlop.pdf":
     - Dimensiones de secciones (pág. 6)
     - Diámetro primitivo mínimo aconsejado (Tabla 1, pág. 14)
     - Tabla 3 (pág. 36): coeficiente de corrección de la potencia (Fcp)
     - Tabla 4 (pág. 37): factor de corrección por longitud (Fcl)
     - Tabla 5 (pág. 38): factor de corrección por arco de contacto (Fc)
     - Gráfico 1 (pág. 39): elección de la sección (imagen en img/)

     - Tabla 6 (págs. 7-9): longitud primitiva nominal por Nº de correa
       y sección, para Nº 15 a 180 (cubre hasta ~4,7 m de correa — de
       sobra para cualquier ejercicio de la materia; el catálogo real
       sigue hasta Nº 390+ para transmisiones industriales enormes,
       fuera de alcance aquí). Con esto la app elige el Nº de correa
       automáticamente según la longitud calculada.

     - Tabla 2 (págs. 27-35): prestación base (Pb) + adicional por
       relación de transmisión, por sección/rpm/diámetro de la polea
       MOTORA (así la busca el docente, aunque la app la lee de la
       tabla del catálogo con la etiqueta "polea menor" — el docente
       siempre usa el motor tal cual, sea o no la menor; verificado
       con un ejercicio real: motor 1500rpm/300mm → Pb=16,4, no
       coincide con la polea menor de ese mismo ejercicio). Las 6
       secciones (`tabla2.Z/A/B/C/D/E`) están completas.

       Revisión 2026-12-16: Z, A, B y C se habían transcripto a mano y
       tenían errores (filas corridas en B desde 3000 rpm y en C en
       1900/2000 rpm, dígitos mal leídos en Z y A, y algunas erratas
       del catálogo "corregidas" a ojo). Se regeneraron desde el texto
       embebido del PDF (coordenadas de cada palabra con `pdftotext
       -bbox`, que no se desalinea como `-layout`), se verificaron con
       zoom contra la imagen del catálogo y se compararon celda por
       celda: 0 diferencias en las 6 secciones. Se agregaron además las
       filas que faltaban (A hasta 8000 rpm, C hasta 3500 rpm, D hasta
       2050 rpm). El ejemplo del catálogo (pág. 26: B, 1160 rpm,
       d=137mm, K=1,933 → Pb=3,09 + 0,45) sigue dando exacto.
       Las erratas de imprenta del propio catálogo se dejan TAL CUAL
       (regla del proyecto: no inventar valores) y se listan en
       `tabla2.erratas` — la app avisa cuando el cálculo cae en una.

       Ojo: la Tabla 6 NO se puede extraer del texto del PDF (ahí el
       texto embebido tiene filas corridas respecto de lo impreso); la
       transcripción manual de la Tabla 6 se verificó contra la imagen
       y es la correcta.
   ============================================================ */

const CORREAS_DATA = {
  placeholder: false,

  // Dimensiones de las secciones (pág. 6): a = ancho base superior,
  // h = altura, ap = ancho primitivo (mm)
  secciones: {
    Z: { a: 10, h: 6, ap: 8.5 },
    A: { a: 13, h: 8, ap: 11 },
    B: { a: 17, h: 11, ap: 14 },
    C: { a: 22, h: 14, ap: 19 },
    D: { a: 32, h: 19, ap: 27 },
    E: { a: 38, h: 25, ap: 32 }
  },

  // Tabla 1 (pág. 14): primer diámetro primitivo con valor especificado
  // por sección (el catálogo recomienda no usar poleas menores).
  diametroMinimo: { Z: 60, A: 71, B: 112, C: 180, D: 315, E: 500 },

  /* ---- Tabla 6 (págs. 7-9): longitud primitiva nominal (mm) por Nº de
     correa (en pulgadas) y sección. Formato [Nº, Z, A, B, C, D, E];
     null = el catálogo trae guion (esa sección no tiene ese Nº). */
  tabla6: [
    [15, null, 414, null, null, null, null],
    [16, null, 439, null, null, null, null],
    [17, null, 465, null, null, null, null],
    [18, 482, 490, null, null, null, null],
    [19, 508, 516, null, null, null, null],
    [20, 533, 541, null, null, null, null],
    [21, 558, 566, null, null, null, null],
    [22, 584, 592, null, null, null, null],
    [23, 609, 618, null, null, null, null],
    [24, 635, 641, null, null, null, null],
    [25, 660, 670, null, null, null, null],
    [26, 685, 694, null, null, null, null],
    [27, 711, 718, null, null, null, null],
    [28, 735, 756, null, null, null, null],
    [29, 762, 774, 771, null, null, null],
    [30, 787, 794, 796, null, null, null],
    [31, 812, 822, 822, null, null, null],
    [32, 838, 853, 859, null, null, null],
    [33, 863, 880, 870, null, null, null],
    [34, 889, 906, 899, null, null, null],
    [35, 914, 922, 928, null, null, null],
    [36, 939, 954, 962, null, null, null],
    [37, 965, 978, 981, null, null, null],
    [38, 990, 1001, 1004, null, null, null],
    [39, 1016, 1029, 1032, null, null, null],
    [40, 1041, 1052, 1054, null, null, null],
    [41, 1066, 1075, 1086, null, null, null],
    [42, 1092, 1106, 1100, null, null, null],
    [43, 1117, 1134, 1140, null, null, null],
    [44, 1143, 1153, 1156, 1191, null, null],
    [45, 1168, 1186, 1184, 1217, null, null],
    [46, 1193, 1199, 1204, 1242, null, null],
    [47, 1219, 1232, 1237, 1267, null, null],
    [48, 1244, 1262, 1268, 1293, null, null],
    [49, 1270, 1280, 1288, 1318, null, null],
    [50, 1295, 1306, 1318, 1344, null, null],
    [51, 1320, 1330, 1328, 1357, null, null],
    [52, 1346, 1354, 1367, 1394, null, null],
    [53, 1371, 1381, 1392, 1429, null, null],
    [54, 1397, 1405, 1410, 1442, null, null],
    [55, 1422, 1429, 1443, 1460, null, null],
    [56, 1447, 1459, 1460, 1497, null, null],
    [57, 1473, 1492, 1491, 1527, null, null],
    [58, 1498, 1507, 1512, 1550, null, null],
    [59, 1524, 1532, 1541, 1576, null, null],
    [60, 1549, 1556, 1556, 1598, null, null],
    [61, null, 1584, 1601, 1623, null, null],
    [62, null, 1605, 1626, 1648, null, null],
    [63, null, 1633, 1641, 1674, null, null],
    [64, null, 1658, 1674, 1699, null, null],
    [65, null, 1683, 1695, 1725, null, null],
    [66, null, 1714, 1724, 1745, null, null],
    [67, null, 1742, 1743, 1775, null, null],
    [68, null, 1767, 1770, 1788, null, null],
    [69, null, 1785, 1794, 1826, null, null],
    [70, null, 1813, 1818, 1847, null, null],
    [71, null, 1841, 1846, 1877, null, null],
    [72, null, 1862, 1878, 1897, null, null],
    [73, null, 1887, 1900, 1928, null, null],
    [74, null, 1913, 1924, 1953, null, null],
    [75, null, 1937, 1947, 1979, null, null],
    [76, null, 1963, 1973, 1989, null, null],
    [77, null, 1989, 1999, 2015, null, null],
    [78, null, 2013, 2024, 2042, null, null],
    [79, null, 2033, 2043, 2068, null, null],
    [80, null, 2065, 2075, 2094, null, null],
    [81, null, 2093, 2103, 2119, null, null],
    [82, null, 2116, 2126, 2145, null, null],
    [83, null, 2133, 2151, 2170, null, null],
    [84, null, 2167, 2177, 2196, null, null],
    [85, null, 2193, 2203, 2221, null, null],
    [86, null, 2220, 2230, 2247, null, null],
    [87, null, 2245, 2258, 2273, null, null],
    [88, null, 2273, 2283, 2299, 2313, null],
    [89, null, 2299, 2304, 2326, 2339, null],
    [90, null, 2319, 2329, 2348, 2366, null],
    [91, null, 2344, 2355, 2374, 2392, null],
    [92, null, 2370, 2380, 2400, 2418, null],
    [93, null, 2393, 2403, 2422, 2445, null],
    [94, null, 2421, 2431, 2448, 2471, null],
    [95, null, 2446, 2456, 2475, 2497, null],
    [96, null, 2471, 2481, 2500, 2523, null],
    [97, null, 2497, 2508, 2524, 2550, null],
    [98, null, 2533, 2543, 2562, 2576, null],
    [99, null, 2554, 2558, 2587, 2602, null],
    [100, null, 2573, 2583, 2602, 2629, null],
    [101, null, 2599, 2609, 2622, 2655, null],
    [102, null, 2624, 2643, 2653, 2681, null],
    [103, null, 2650, 2659, 2679, 2707, null],
    [104, null, 2683, 2693, 2704, 2726, null],
    [105, null, 2700, 2710, 2729, 2752, null],
    [106, null, 2726, 2743, 2754, 2778, null],
    [107, null, 2758, 2761, 2780, 2805, null],
    [108, null, 2776, 2793, 2812, 2831, null],
    [109, null, 2802, 2819, 2838, 2857, null],
    [110, null, 2833, 2843, 2862, 2876, null],
    [111, null, 2859, 2869, 2888, 2902, null],
    [112, null, 2878, 2888, 2907, 2928, null],
    [113, null, 2903, 2914, 2933, 2954, null],
    [114, null, 2929, 2943, 2959, 2981, null],
    [115, null, 2954, 2964, 2983, 3007, null],
    [116, null, 2979, 2993, 3012, 3033, null],
    [117, null, 3005, 3019, 3038, 3059, null],
    [118, null, 3033, 3043, 3062, 3076, null],
    [119, null, 3059, 3069, 3088, 3102, null],
    [120, null, 3081, 3091, 3110, 3124, null],
    [121, null, 3107, 3117, 3136, 3150, null],
    [122, null, 3132, 3142, 3162, 3176, null],
    [123, null, 3158, 3168, 3188, 3202, null],
    [124, null, 3183, 3193, 3212, 3226, null],
    [125, null, 3209, 3218, 3238, 3252, null],
    [126, null, 3234, 3245, 3264, 3278, null],
    [127, null, 3260, 3270, 3290, 3304, null],
    [128, null, 3283, 3293, 3312, 3327, null],
    [129, null, 3309, 3320, 3338, 3353, null],
    [130, null, 3335, 3345, 3364, 3379, null],
    [131, null, 3361, 3370, 3390, 3405, null],
    [132, null, 3383, 3393, 3412, 3431, null],
    [133, null, 3409, 3421, 3438, 3457, null],
    [134, null, 3437, 3450, 3466, 3483, null],
    [135, null, 3463, 3472, 3492, 3509, null],
    [136, null, 3487, 3493, 3518, 3530, null],
    [137, null, 3513, 3519, 3544, 3551, null],
    [138, null, 3538, 3548, 3570, 3577, null],
    [139, null, 3564, 3570, 3596, 3603, null],
    [140, null, 3583, 3593, 3612, 3626, null],
    [141, null, 3609, 3619, 3638, 3652, null],
    [142, null, 3634, 3644, 3669, 3678, null],
    [143, null, 3660, 3670, 3695, 3704, null],
    [144, null, 3691, 3701, 3720, 3734, null],
    [145, null, 3717, 3727, 3746, 3760, null],
    [146, null, 3742, 3751, 3772, 3786, null],
    [147, null, 3770, 3780, 3795, 3812, null],
    [148, null, 3783, 3793, 3812, 3838, null],
    [149, null, 3809, 3819, 3838, 3864, null],
    [150, null, 3834, 3853, 3872, 3890, null],
    [151, null, 3860, 3893, 3898, 3916, null],
    [152, null, 3885, 3904, 3924, 3941, null],
    [153, null, 3911, 3930, 3964, 3967, null],
    [154, null, 3936, 3955, 3990, 3990, null],
    [155, null, 3970, 3981, 4016, 4016, null],
    [156, null, 3996, 4007, 4042, 4042, null],
    [157, null, 4012, 4030, 4058, 4068, null],
    [158, null, 4033, 4043, 4062, 4089, null],
    [159, null, 4059, 4069, 4088, 4115, null],
    [160, null, 4084, 4107, 4126, 4141, null],
    [161, null, 4110, 4130, 4152, 4167, null],
    [162, null, 4148, 4158, 4177, 4191, null],
    [163, null, 4174, 4185, 4203, 4217, null],
    [164, null, 4199, 4211, 4229, 4243, null],
    [165, null, 4225, 4243, 4255, 4269, null],
    [166, null, 4250, 4269, 4278, 4294, null],
    [167, null, 4283, 4293, 4304, 4320, null],
    [168, null, 4309, 4310, 4329, 4346, null],
    [169, null, 4334, 4336, 4355, 4372, null],
    [170, null, 4360, 4373, 4381, 4386, null],
    [171, null, 4386, 4387, 4406, 4412, null],
    [172, null, 4411, 4413, 4432, 4438, null],
    [173, null, 4427, 4437, 4456, 4470, null],
    [174, null, 4453, 4464, 4482, 4496, null],
    [175, null, 4478, 4493, 4508, 4522, null],
    [176, null, 4504, 4519, 4533, 4548, null],
    [177, null, 4533, 4543, 4562, 4576, null],
    [178, null, 4559, 4569, 4588, 4602, null],
    [179, null, 4584, 4594, 4614, 4628, null],
    [180, null, 4605, 4615, 4634, 4648, 4677]
  ],

  /* ---- Tabla 3: coeficiente de corrección de la potencia (Fcp) ----
     motor "normal": corriente alterna torque normal, jaula de ardilla,
       sincrónicos, fase partida; CC en shunt; combustión cilindros múltiples.
     motor "altoTorque": alterna alto torque/alto deslizamiento, serie,
       compound; combustión monocilíndrica; ejes en línea; arranque directo.
     servicio: "intermedio" (hasta 7 hs/día), "normal" (8 a 15 hs/día),
       "continuo" (más de 16 hs/día). */
  fcp: [
    {
      clave: "g1",
      nombre: "Grupo 1 — Agitadores de líquidos, ventiladores y aspiradores, compresores y bombas centrífugas, sopladores hasta 10 HP, transportadores livianos",
      normal: { intermedio: 1.0, normal: 1.1, continuo: 1.2 },
      altoTorque: { intermedio: 1.1, normal: 1.2, continuo: 1.3 }
    },
    {
      clave: "g2",
      nombre: "Grupo 2 — Cintas transportadoras (arena, granos), mezcladores de panadería, sopladores de más de 10 HP, generadores, línea a ejes principales, lavaderos, máquinas herramienta, punzadoras/prensas/guillotinas, bombas rotativas positivas, imprenta, zarandas vibradoras y giratorias",
      normal: { intermedio: 1.1, normal: 1.2, continuo: 1.3 },
      altoTorque: { intermedio: 1.2, normal: 1.3, continuo: 1.4 }
    },
    {
      clave: "g3",
      nombre: "Grupo 3 — Máquinas de ladrillos y cerámica, elevadores a cangilones, generadores y excitatrices, compresores a pistón, transportadores, molinos a martillos, batidores para papel, bombas a pistón, sopladores positivos, pulverizadores, desmenuzadoras, sierras y máquinas para madera, máquinas textiles",
      normal: { intermedio: 1.2, normal: 1.3, continuo: 1.4 },
      altoTorque: { intermedio: 1.4, normal: 1.5, continuo: 1.6 }
    },
    {
      clave: "g4",
      nombre: "Grupo 4 — Trituradoras (giratorias, mandíbulas, bolas), molinos (bolas, laminadores, barras), calandra para goma, bambury-extrusoras",
      normal: { intermedio: 1.3, normal: 1.4, continuo: 1.5 },
      altoTorque: { intermedio: 1.5, normal: 1.6, continuo: 1.8 }
    }
  ],

  // Ajuste al Fcp por polea tensora (pág. 36)
  tensora: [
    { clave: "ninguna", nombre: "Sin polea tensora", ajuste: 0 },
    { clave: "flojo-interior", nombre: "Tensora sobre lado flojo, interior", ajuste: 0 },
    { clave: "flojo-exterior", nombre: "Tensora sobre lado flojo, exterior", ajuste: 0.1 },
    { clave: "tenso-interior", nombre: "Tensora sobre lado tenso, interior", ajuste: 0.1 },
    { clave: "tenso-exterior", nombre: "Tensora sobre lado tenso, exterior", ajuste: 0.2 }
  ],

  /* ---- Tabla 4: factor de corrección por longitud de la correa (Fcl) ----
     Fila = Nº de correa (longitud nominal en pulgadas, según Tabla 6).
     null = la tabla trae guion para esa sección. */
  fcl: [
    { n: 16, Z: 0.80, A: null, B: null, C: null, D: null, E: null },
    { n: 24, Z: 0.83, A: null, B: null, C: null, D: null, E: null },
    { n: 26, Z: 0.84, A: 0.81, B: null, C: null, D: null, E: null },
    { n: 31, Z: 0.89, A: 0.84, B: null, C: null, D: null, E: null },
    { n: 35, Z: 0.92, A: 0.87, B: 0.81, C: null, D: null, E: null },
    { n: 38, Z: 0.93, A: 0.88, B: 0.83, C: null, D: null, E: null },
    { n: 42, Z: 0.95, A: 0.90, B: 0.85, C: null, D: null, E: null },
    { n: 46, Z: 0.97, A: 0.92, B: 0.87, C: null, D: null, E: null },
    { n: 51, Z: 0.99, A: 0.94, B: 0.89, C: 0.80, D: null, E: null },
    { n: 55, Z: 1.00, A: 0.96, B: 0.90, C: 0.81, D: null, E: null },
    { n: 60, Z: null, A: 0.98, B: 0.92, C: 0.82, D: null, E: null },
    { n: 68, Z: null, A: 1.00, B: 0.95, C: 0.85, D: null, E: null },
    { n: 75, Z: null, A: 1.02, B: 0.97, C: 0.87, D: null, E: null },
    { n: 80, Z: null, A: 1.04, B: 0.98, C: 0.89, D: null, E: null },
    { n: 81, Z: null, A: 1.04, B: 0.98, C: 0.89, D: null, E: null },
    { n: 85, Z: null, A: 1.05, B: 0.99, C: 0.90, D: null, E: null },
    { n: 90, Z: null, A: 1.06, B: 1.00, C: 0.91, D: null, E: null },
    { n: 96, Z: null, A: 1.08, B: 1.02, C: 0.92, D: null, E: null },
    { n: 97, Z: null, A: 1.08, B: 1.02, C: 0.92, D: null, E: null },
    { n: 105, Z: null, A: 1.10, B: 1.04, C: 0.94, D: null, E: null },
    { n: 112, Z: null, A: 1.11, B: 1.05, C: 0.95, D: null, E: null },
    { n: 120, Z: null, A: 1.13, B: 1.07, C: 0.97, D: 0.86, E: null },
    { n: 128, Z: null, A: 1.14, B: 1.08, C: 0.98, D: 0.87, E: null },
    { n: 144, Z: null, A: null, B: 1.11, C: 1.00, D: 0.90, E: null },
    { n: 158, Z: null, A: null, B: 1.13, C: 1.02, D: 0.92, E: null },
    { n: 173, Z: null, A: null, B: 1.15, C: 1.04, D: 0.93, E: null },
    { n: 180, Z: null, A: null, B: 1.16, C: 1.05, D: 0.94, E: 0.91 },
    { n: 195, Z: null, A: null, B: 1.18, C: 1.07, D: 0.96, E: 0.92 },
    { n: 210, Z: null, A: null, B: 1.19, C: 1.08, D: 0.98, E: 0.94 },
    { n: 240, Z: null, A: null, B: 1.22, C: 1.11, D: 1.00, E: 0.96 },
    { n: 270, Z: null, A: null, B: 1.25, C: 1.14, D: 1.03, E: 0.99 },
    { n: 300, Z: null, A: null, B: 1.27, C: 1.16, D: 1.05, E: 1.01 },
    { n: 330, Z: null, A: null, B: null, C: 1.19, D: 1.07, E: 1.03 },
    { n: 360, Z: null, A: null, B: null, C: 1.21, D: 1.09, E: 1.05 },
    { n: 390, Z: null, A: null, B: null, C: 1.23, D: 1.11, E: 1.07 },
    { n: 420, Z: null, A: null, B: null, C: 1.24, D: 1.12, E: 1.09 },
    { n: 480, Z: null, A: null, B: null, C: null, D: 1.16, E: 1.12 },
    { n: 540, Z: null, A: null, B: null, C: null, D: 1.18, E: 1.14 },
    { n: 600, Z: null, A: null, B: null, C: null, D: 1.20, E: 1.17 },
    { n: 660, Z: null, A: null, B: null, C: null, D: 1.23, E: 1.19 }
  ],

  /* ---- Tabla 5: factor de corrección por arco de contacto (Fc) ---- */
  fc: [
    { grados: 180, acanaladas: 1.00, acanaladaPlana: 0.75 },
    { grados: 175, acanaladas: 0.99, acanaladaPlana: 0.76 },
    { grados: 170, acanaladas: 0.98, acanaladaPlana: 0.77 },
    { grados: 167, acanaladas: 0.97, acanaladaPlana: 0.78 },
    { grados: 164, acanaladas: 0.96, acanaladaPlana: 0.79 },
    { grados: 160, acanaladas: 0.95, acanaladaPlana: 0.80 },
    { grados: 157, acanaladas: 0.94, acanaladaPlana: 0.81 },
    { grados: 154, acanaladas: 0.93, acanaladaPlana: 0.81 },
    { grados: 150, acanaladas: 0.92, acanaladaPlana: 0.82 },
    { grados: 147, acanaladas: 0.91, acanaladaPlana: 0.83 },
    { grados: 144, acanaladas: 0.90, acanaladaPlana: 0.83 },
    { grados: 140, acanaladas: 0.89, acanaladaPlana: 0.84 },
    { grados: 137, acanaladas: 0.88, acanaladaPlana: 0.85 },
    { grados: 134, acanaladas: 0.87, acanaladaPlana: 0.85 },
    { grados: 130, acanaladas: 0.86, acanaladaPlana: 0.86 },
    { grados: 127, acanaladas: 0.85, acanaladaPlana: 0.85 },
    { grados: 124, acanaladas: 0.84, acanaladaPlana: 0.84 },
    { grados: 120, acanaladas: 0.82, acanaladaPlana: 0.82 },
    { grados: 118, acanaladas: 0.81, acanaladaPlana: 0.81 },
    { grados: 115, acanaladas: 0.80, acanaladaPlana: 0.80 },
    { grados: 113, acanaladas: 0.79, acanaladaPlana: 0.79 },
    { grados: 110, acanaladas: 0.78, acanaladaPlana: 0.78 },
    { grados: 108, acanaladas: 0.77, acanaladaPlana: 0.77 },
    { grados: 106, acanaladas: 0.77, acanaladaPlana: 0.77 },
    { grados: 104, acanaladas: 0.76, acanaladaPlana: 0.76 },
    { grados: 102, acanaladas: 0.75, acanaladaPlana: 0.75 },
    { grados: 100, acanaladas: 0.74, acanaladaPlana: 0.74 },
    { grados: 98, acanaladas: 0.73, acanaladaPlana: 0.73 },
    { grados: 96, acanaladas: 0.72, acanaladaPlana: 0.72 },
    { grados: 94, acanaladas: 0.71, acanaladaPlana: 0.71 },
    { grados: 92, acanaladas: 0.70, acanaladaPlana: 0.70 },
    { grados: 90, acanaladas: 0.69, acanaladaPlana: 0.69 }
  ],

  /* ============================================================
     Tabla 2 (págs. 27-35): prestación base (Pb) + adicional por
     relación de transmisión K, por sección. K = D mayor / D menor.

     bandas: límite SUPERIOR de cada banda de K (10 bandas: "1.00 al
     1.01" hasta "2.00 y sobre"). El valor de "adicional" para una K
     dada es la columna de la primera banda cuyo límite superior es
     ≥ K (o la última banda si K ≥ 2.00).

     Cada sección: diam = diámetros primitivos de la polea MENOR (mm,
     columnas de la tabla); filas = [{ n (rpm polea menor), pb: [...
     un valor por cada diam, mismo orden], ad: [... 10 valores, uno
     por banda] }]. null = el catálogo trae guion en esa celda.

     Sección Z: el catálogo NO imprime la banda "1.00 al 1.01" (belt
     tan chico que ese caso no se tabula); se completó con 0,00 para
     mantener siempre 10 columnas de "ad" — mismo criterio que usan
     las demás secciones en esa banda (siempre 0,00).

     Todas las secciones extraídas del texto del PDF y comparadas
     celda por celda (ver encabezado del archivo).
     ============================================================ */
  tabla2: {
    bandas: [1.01, 1.04, 1.08, 1.12, 1.18, 1.24, 1.34, 1.51, 1.99, Infinity],

    /* Erratas de imprenta del catálogo Dunlop: celdas que rompen la
       tendencia de su fila (Pb crece con el diámetro y el adicional con
       K). Se dejan como están impresas; la app muestra un aviso si el
       cálculo usa una de ellas. tipo "pb": col = diámetro de la columna;
       tipo "ad": col = índice de banda (0 = 1,00–1,01). */
    erratas: [
      { seccion: "Z", n: 200, tipo: "pb", col: 110, nota: "Pb impreso 0,00 (la fila venía en 0,28)" },
      { seccion: "Z", n: 3600, tipo: "pb", col: 90, nota: "Pb impreso 1,27 entre 2,09 y 2,44" },
      { seccion: "A", n: 1600, tipo: "pb", col: 117, nota: "Pb impreso 1,55 entre 2,37 y 2,73" },
      { seccion: "B", n: 1160, tipo: "pb", col: 142, nota: "Pb impreso 2,32 entre 3,09 y 3,56" },
      { seccion: "B", n: 1750, tipo: "pb", col: 173, nota: "Pb impreso 5,92 repetido (igual al de 168 mm)" },
      { seccion: "B", n: 400, tipo: "pb", col: 127, nota: "Pb impreso 0,16 entre 1,07 y 1,26" },
      { seccion: "B", n: 400, tipo: "pb", col: 168, nota: "Pb impreso 2,91 entre 1,82 y 2,01" },
      { seccion: "C", n: 300, tipo: "pb", col: 317, nota: "Pb impreso 3,56 entre 5,25 y 5,87" },
      { seccion: "C", n: 900, tipo: "pb", col: 317, nota: "Pb impreso 23,30 entre 12,60 y 14,00" },
      { seccion: "C", n: 900, tipo: "ad", col: 3, nota: "adicional impreso 0,57 entre 0,25 y 0,49" },
      { seccion: "C", n: 1100, tipo: "pb", col: 229, nota: "Pb impreso 8,01 entre 8,07 y 9,94" },
      { seccion: "D", n: 870, tipo: "pb", col: 457, nota: "Pb impreso 28,30 entre 29,40 y 31,80" },
      { seccion: "D", n: 300, tipo: "pb", col: 559, nota: "Pb impreso 16,60 entre 19,00 y 20,30" },
      { seccion: "D", n: 550, tipo: "pb", col: 610, nota: "Pb impreso 24,70 después de 33,90" },
      { seccion: "D", n: 1050, tipo: "pb", col: 508, nota: "Pb impreso 38,80 entre 35,70 y 37,60" },
      { seccion: "D", n: 1100, tipo: "pb", col: 483, nota: "Pb impreso 24,70 entre 33,60 y 35,70" },
      { seccion: "E", n: 400, tipo: "pb", col: 864, nota: "Pb impreso 45,42 entre 52,30 y 56,00" },
      { seccion: "E", n: 550, tipo: "ad", col: 1, nota: "adicional impreso 1,51 entre 0,00 y 1,02" }
    ],

    Z: {
      diam: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110],
      filas: [
        { n: 1160, pb: [0.15, 0.24, 0.32, 0.40, 0.49, 0.57, 0.65, 0.74, 0.82, 0.89, 0.97, 1.05, 1.13, 1.28], ad: [0.00, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.07, 0.07] },
        { n: 1750, pb: [0.19, 0.31, 0.43, 0.55, 0.67, 0.79, 0.91, 1.02, 1.14, 1.25, 1.36, 1.47, 1.58, 1.80], ad: [0.00, 0.01, 0.03, 0.05, 0.07, 0.08, 0.09, 0.10, 0.11, 0.11] },
        { n: 3450, pb: [0.22, 0.44, 0.66, 0.88, 1.08, 1.28, 1.48, 1.67, 1.86, 2.04, 2.22, 2.39, 2.55, 2.85], ad: [0.00, 0.03, 0.07, 0.10, 0.13, 0.16, 0.18, 0.20, 0.22, 0.22] },
        { n: 200, pb: [0.04, 0.06, 0.08, 0.10, 0.12, 0.13, 0.15, 0.16, 0.18, 0.20, 0.23, 0.25, 0.28, 0.00], ad: [0.00, 0.00, 0.00, 0.00, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01] },
        { n: 400, pb: [0.07, 0.11, 0.14, 0.17, 0.21, 0.24, 0.27, 0.30, 0.33, 0.36, 0.39, 0.42, 0.45, 0.51], ad: [0.00, 0.00, 0.00, 0.00, 0.01, 0.01, 0.02, 0.02, 0.02, 0.02] },
        { n: 600, pb: [0.10, 0.15, 0.19, 0.24, 0.29, 0.33, 0.38, 0.42, 0.47, 0.51, 0.56, 0.60, 0.64, 0.73], ad: [0.00, 0.00, 0.01, 0.02, 0.02, 0.02, 0.03, 0.03, 0.03, 0.04] },
        { n: 800, pb: [0.12, 0.18, 0.24, 0.30, 0.36, 0.42, 0.48, 0.54, 0.60, 0.65, 0.71, 0.77, 0.82, 0.94], ad: [0.00, 0.00, 0.01, 0.02, 0.03, 0.03, 0.04, 0.04, 0.05, 0.05] },
        { n: 1000, pb: [0.14, 0.21, 0.29, 0.36, 0.43, 0.51, 0.58, 0.65, 0.72, 0.79, 0.86, 0.93, 1.00, 1.13], ad: [0.00, 0.00, 0.02, 0.03, 0.04, 0.04, 0.05, 0.06, 0.06, 0.06] },
        { n: 1200, pb: [0.15, 0.24, 0.33, 0.42, 0.50, 0.59, 0.67, 0.76, 0.84, 0.92, 1.00, 1.08, 1.16, 1.32], ad: [0.00, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.07, 0.07] },
        { n: 1400, pb: [0.17, 0.27, 0.37, 0.47, 0.57, 0.66, 0.76, 0.86, 0.95, 1.05, 1.14, 1.23, 1.32, 1.50], ad: [0.00, 0.01, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.09] },
        { n: 1600, pb: [0.18, 0.29, 0.41, 0.52, 0.63, 0.74, 0.85, 0.95, 1.06, 1.16, 1.27, 1.37, 1.47, 1.67], ad: [0.00, 0.01, 0.03, 0.05, 0.06, 0.07, 0.08, 0.09, 0.10, 0.10] },
        { n: 1800, pb: [0.19, 0.31, 0.44, 0.57, 0.68, 0.81, 0.93, 1.05, 1.16, 1.28, 1.39, 1.51, 1.62, 1.84], ad: [0.00, 0.01, 0.03, 0.05, 0.07, 0.08, 0.09, 0.10, 0.11, 0.11] },
        { n: 2000, pb: [0.20, 0.34, 0.47, 0.61, 0.74, 0.88, 1.01, 1.14, 1.26, 1.39, 1.51, 1.64, 1.76, 1.99], ad: [0.00, 0.01, 0.04, 0.06, 0.08, 0.09, 0.10, 0.11, 0.12, 0.13] },
        { n: 2200, pb: [0.20, 0.36, 0.51, 0.65, 0.80, 0.94, 1.08, 1.22, 1.36, 1.50, 1.63, 1.76, 1.89, 2.14], ad: [0.00, 0.02, 0.04, 0.06, 0.08, 0.10, 0.11, 0.13, 0.14, 0.14] },
        { n: 2400, pb: [0.21, 0.37, 0.54, 0.69, 0.85, 1.00, 1.16, 1.30, 1.45, 1.60, 1.74, 1.88, 2.01, 2.28], ad: [0.00, 0.02, 0.05, 0.07, 0.09, 0.11, 0.13, 0.14, 0.15, 0.15] },
        { n: 2600, pb: [0.22, 0.39, 0.56, 0.73, 0.90, 1.06, 1.22, 1.38, 1.54, 1.69, 1.84, 1.99, 2.13, 2.41], ad: [0.00, 0.02, 0.05, 0.08, 0.10, 0.12, 0.13, 0.15, 0.16, 0.16] },
        { n: 2800, pb: [0.22, 0.41, 0.59, 0.77, 0.95, 1.12, 1.29, 1.46, 1.62, 1.78, 1.94, 2.09, 2.24, 2.53], ad: [0.00, 0.02, 0.05, 0.08, 0.10, 0.13, 0.15, 0.16, 0.17, 0.18] },
        { n: 3000, pb: [0.22, 0.42, 0.61, 0.80, 0.99, 1.17, 1.35, 1.53, 1.70, 1.87, 2.03, 2.19, 2.35, 2.64], ad: [0.00, 0.02, 0.06, 0.09, 0.11, 0.14, 0.16, 0.18, 0.19, 0.19] },
        { n: 3200, pb: [0.22, 0.43, 0.64, 0.84, 1.03, 1.22, 1.41, 1.60, 1.77, 1.95, 2.12, 2.28, 2.44, 2.74], ad: [0.00, 0.03, 0.06, 0.09, 0.12, 0.15, 0.17, 0.19, 0.20, 0.20] },
        { n: 3400, pb: [0.22, 0.44, 0.66, 0.87, 1.07, 1.27, 1.47, 1.66, 1.84, 2.02, 2.20, 2.37, 2.53, 2.83], ad: [0.00, 0.03, 0.07, 0.10, 0.13, 0.15, 0.18, 0.20, 0.21, 0.22] },
        { n: 3600, pb: [0.22, 0.45, 0.68, 0.90, 1.11, 1.32, 1.52, 1.72, 1.91, 2.09, 1.27, 2.44, 2.61, 2.91], ad: [0.00, 0.03, 0.07, 0.11, 0.14, 0.16, 0.19, 0.21, 0.22, 0.23] },
        { n: 3800, pb: [0.22, 0.46, 0.70, 0.92, 1.14, 1.36, 1.57, 1.77, 1.97, 2.15, 2.34, 2.51, 2.67, 2.97], ad: [0.00, 0.03, 0.07, 0.11, 0.15, 0.17, 0.20, 0.22, 0.24, 0.24] },
        { n: 4000, pb: [0.22, 0.47, 0.71, 0.95, 1.18, 1.40, 1.62, 1.82, 2.02, 2.21, 2.40, 2.57, 2.73, 3.03], ad: [0.00, 0.03, 0.08, 0.12, 0.15, 0.18, 0.21, 0.23, 0.25, 0.25] },
        { n: 4200, pb: [0.21, 0.47, 0.73, 0.97, 1.21, 1.43, 1.66, 1.87, 2.07, 2.26, 2.45, 2.62, 2.78, 3.07], ad: [0.00, 0.03, 0.08, 0.12, 0.16, 0.19, 0.22, 0.24, 0.26, 0.27] },
        { n: 4400, pb: [0.21, 0.48, 0.74, 0.99, 1.23, 1.47, 1.69, 1.91, 2.11, 2.31, 2.49, 2.66, 2.82, 3.10], ad: [0.00, 0.04, 0.09, 0.13, 0.17, 0.20, 0.23, 0.26, 0.28, 0.28] },
        { n: 4600, pb: [0.21, 0.48, 0.75, 1.01, 1.26, 1.50, 1.73, 1.94, 2.15, 2.34, 2.53, 2.69, 2.85, 3.11], ad: [0.00, 0.04, 0.09, 0.14, 0.18, 0.21, 0.24, 0.27, 0.29, 0.29] },
        { n: 4800, pb: [0.20, 0.48, 0.76, 1.03, 1.28, 1.53, 1.76, 1.97, 2.18, 2.37, 2.55, 2.72, 2.86, 3.11], ad: [0.00, 0.04, 0.10, 0.14, 0.19, 0.22, 0.25, 0.28, 0.30, 0.31] },
        { n: 5000, pb: [0.19, 0.48, 0.77, 1.04, 1.30, 1.55, 1.78, 2.00, 2.21, 2.40, 2.57, 2.73, 2.87, 3.09], ad: [0.00, 0.04, 0.10, 0.15, 0.19, 0.23, 0.26, 0.29, 0.31, 0.32] },
        { n: 5200, pb: [0.18, 0.48, 0.77, 1.05, 1.31, 1.56, 1.80, 2.02, 2.23, 2.41, 2.58, 2.73, 2.86, 3.06], ad: [0.00, 0.04, 0.10, 0.16, 0.20, 0.24, 0.28, 0.31, 0.33, 0.33] },
        { n: 5400, pb: [0.17, 0.48, 0.78, 1.06, 1.33, 1.58, 1.82, 2.04, 2.24, 2.42, 2.58, 2.72, 2.84, null], ad: [0.00, 0.05, 0.11, 0.16, 0.21, 0.25, 0.29, 0.32, 0.34, 0.34] },
        { n: 5600, pb: [0.16, 0.47, 0.78, 1.07, 1.34, 1.59, 1.83, 2.05, 2.24, 2.42, 2.57, 2.70, 2.81, null], ad: [0.00, 0.05, 0.11, 0.17, 0.21, 0.26, 0.30, 0.33, 0.35, 0.36] },
        { n: 5800, pb: [0.14, 0.47, 0.78, 1.07, 1.34, 1.60, 1.83, 2.05, 2.24, 2.41, 2.56, 2.67, null, null], ad: [0.00, 0.05, 0.12, 0.17, 0.22, 0.27, 0.31, 0.34, 0.36, 0.37] },
        { n: 6000, pb: [0.13, 0.46, 0.78, 1.07, 1.35, 1.60, 1.84, 2.05, 2.23, 2.40, 2.53, 2.63, null, null], ad: [0.00, 0.05, 0.12, 0.18, 0.23, 0.28, 0.32, 0.35, 0.38, 0.38] }
      ]
    },

    A: {
      diam: [66, 71, 76, 81, 86, 91, 96, 102, 107, 112, 117, 122, 127],
      filas: [
        { n: 1160, pb: [0.54, 0.69, 0.84, 0.99, 1.13, 1.28, 1.42, 1.56, 1.70, 1.84, 1.98, 2.12, 2.26], ad: [0.00, 0.02, 0.04, 0.07, 0.09, 0.11, 0.13, 0.15, 0.17, 0.20] },
        { n: 1750, pb: [0.68, 0.90, 1.11, 1.32, 1.53, 1.73, 1.93, 2.13, 2.33, 2.53, 2.72, 2.91, 3.10], ad: [0.00, 0.03, 0.07, 0.10, 0.13, 0.16, 0.20, 0.23, 0.26, 0.29] },
        { n: 3450, pb: [0.85, 1.21, 1.57, 1.91, 2.25, 2.57, 2.88, 3.19, 3.48, 3.76, 4.02, 4.28, 4.52], ad: [0.00, 0.06, 0.13, 0.19, 0.26, 0.32, 0.39, 0.45, 0.52, 0.58] },
        { n: 200, pb: [0.16, 0.19, 0.22, 0.25, 0.28, 0.31, 0.34, 0.37, 0.40, 0.43, 0.46, 0.48, 0.51], ad: [0.00, 0.00, 0.01, 0.01, 0.01, 0.02, 0.02, 0.03, 0.03, 0.03] },
        { n: 400, pb: [0.26, 0.32, 0.38, 0.43, 0.49, 0.55, 0.60, 0.66, 0.71, 0.77, 0.82, 0.88, 0.93], ad: [0.00, 0.01, 0.01, 0.02, 0.03, 0.04, 0.04, 0.05, 0.06, 0.07] },
        { n: 600, pb: [0.35, 0.43, 0.52, 0.60, 0.68, 0.76, 0.84, 0.92, 1.00, 1.08, 1.16, 1.23, 1.31], ad: [0.00, 0.01, 0.02, 0.03, 0.04, 0.06, 0.07, 0.08, 0.09, 0.10] },
        { n: 800, pb: [0.43, 0.53, 0.64, 0.75, 0.85, 0.95, 1.06, 1.16, 1.26, 1.37, 1.47, 1.57, 1.67], ad: [0.00, 0.01, 0.03, 0.04, 0.06, 0.07, 0.09, 0.10, 0.12, 0.13] },
        { n: 1000, pb: [0.49, 0.62, 0.75, 0.88, 1.01, 1.14, 1.26, 1.39, 1.51, 1.64, 1.76, 1.88, 2.00], ad: [0.00, 0.02, 0.04, 0.06, 0.07, 0.09, 0.11, 0.13, 0.15, 0.17] },
        { n: 1200, pb: [0.55, 0.71, 0.86, 1.01, 1.16, 1.31, 1.46, 1.60, 1.75, 1.89, 2.04, 2.18, 2.32], ad: [0.00, 0.02, 0.04, 0.07, 0.09, 0.11, 0.13, 0.16, 0.18, 0.20] },
        { n: 1400, pb: [0.61, 0.78, 0.96, 1.13, 1.30, 1.47, 1.64, 1.81, 1.97, 2.14, 2.30, 2.46, 2.62], ad: [0.00, 0.03, 0.05, 0.08, 0.10, 0.13, 0.16, 0.18, 0.21, 0.24] },
        { n: 1600, pb: [0.65, 0.85, 1.05, 1.24, 1.43, 1.62, 1.81, 2.00, 2.18, 2.37, 1.55, 2.73, 2.90], ad: [0.00, 0.03, 0.06, 0.09, 0.12, 0.15, 0.18, 0.21, 0.24, 0.27] },
        { n: 1800, pb: [0.69, 0.91, 1.13, 1.34, 1.56, 1.77, 1.97, 2.18, 2.38, 2.58, 2.78, 2.97, 3.17], ad: [0.00, 0.03, 0.07, 0.10, 0.13, 0.17, 0.20, 0.24, 0.27, 0.30] },
        { n: 2000, pb: [0.73, 0.97, 1.21, 1.44, 1.67, 1.90, 2.12, 2.35, 2.57, 2.78, 2.99, 3.20, 3.41], ad: [0.00, 0.04, 0.07, 0.11, 0.15, 0.19, 0.22, 0.26, 0.30, 0.34] },
        { n: 2200, pb: [0.76, 1.02, 1.28, 1.53, 1.78, 2.02, 2.26, 2.50, 2.74, 2.97, 3.19, 3.42, 3.64], ad: [0.00, 0.04, 0.08, 0.12, 0.16, 0.21, 0.25, 0.29, 0.33, 0.37] },
        { n: 2400, pb: [0.79, 1.07, 1.34, 1.61, 1.88, 2.14, 2.39, 2.65, 2.89, 3.14, 3.38, 3.61, 3.84], ad: [0.00, 0.04, 0.09, 0.13, 0.18, 0.22, 0.27, 0.31, 0.36, 0.40] },
        { n: 2600, pb: [0.81, 1.11, 1.40, 1.69, 1.97, 2.24, 2.51, 2.78, 3.04, 3.29, 3.54, 3.78, 4.02], ad: [0.00, 0.05, 0.10, 0.15, 0.19, 0.24, 0.29, 0.34, 0.39, 0.44] },
        { n: 2800, pb: [0.83, 1.14, 1.45, 1.75, 2.05, 2.34, 2.62, 2.90, 3.17, 3.43, 3.69, 3.94, 4.18], ad: [0.00, 0.05, 0.10, 0.16, 0.21, 0.26, 0.31, 0.37, 0.42, 0.47] },
        { n: 3000, pb: [0.84, 1.17, 1.49, 1.81, 2.12, 2.42, 2.72, 3.00, 3.28, 3.55, 3.81, 4.07, 4.31], ad: [0.00, 0.06, 0.11, 0.17, 0.22, 0.28, 0.34, 0.39, 0.45, 0.50] },
        { n: 3200, pb: [0.85, 1.19, 1.53, 1.86, 2.18, 2.49, 2.80, 3.09, 3.38, 3.66, 3.92, 4.18, 4.42], ad: [0.00, 0.06, 0.12, 0.18, 0.24, 0.30, 0.36, 0.42, 0.48, 0.54] },
        { n: 3400, pb: [0.85, 1.21, 1.56, 1.90, 2.24, 2.56, 2.87, 3.17, 3.46, 3.74, 4.01, 4.26, 4.50], ad: [0.00, 0.06, 0.13, 0.19, 0.25, 0.32, 0.38, 0.44, 0.51, 0.57] },
        { n: 3600, pb: [0.85, 1.22, 1.59, 1.94, 2.28, 2.61, 2.93, 3.23, 3.52, 3.80, 4.07, 4.32, 4.56], ad: [0.00, 0.07, 0.13, 0.20, 0.27, 0.34, 0.40, 0.47, 0.54, 0.61] },
        { n: 3800, pb: [0.84, 1.23, 1.60, 1.96, 2.31, 2.65, 2.97, 3.28, 3.57, 3.85, 4.11, 4.36, 4.58], ad: [0.00, 0.07, 0.14, 0.21, 0.28, 0.36, 0.43, 0.50, 0.57, 0.64] },
        { n: 4000, pb: [0.83, 1.22, 1.61, 1.98, 2.33, 2.67, 3.00, 3.31, 3.60, 3.87, 4.13, 4.36, 4.58], ad: [0.00, 0.07, 0.15, 0.22, 0.30, 0.37, 0.45, 0.52, 0.60, 0.67] },
        { n: 4200, pb: [0.81, 1.22, 1.61, 1.99, 2.35, 2.69, 3.01, 3.32, 3.61, 3.87, 4.12, 4.34, 4.54], ad: [0.00, 0.08, 0.16, 0.24, 0.31, 0.39, 0.47, 0.55, 0.63, 0.71] },
        { n: 4400, pb: [0.78, 1.20, 1.60, 1.98, 2.35, 2.69, 3.01, 3.31, 3.59, 3.85, 4.08, 4.29, 4.47], ad: [0.00, 0.08, 0.16, 0.25, 0.33, 0.41, 0.49, 0.58, 0.66, 0.74] },
        { n: 4600, pb: [0.75, 1.18, 1.58, 1.97, 2.33, 2.68, 3.00, 3.29, 3.56, 3.80, 4.02, 4.21, 4.37], ad: [0.00, 0.09, 0.17, 0.26, 0.34, 0.43, 0.52, 0.60, 0.69, 0.77] },
        { n: 4800, pb: [0.72, 1.15, 1.56, 1.95, 2.31, 2.65, 2.96, 3.25, 3.50, 3.73, 3.93, 4.09, 4.23], ad: [0.00, 0.09, 0.18, 0.27, 0.36, 0.45, 0.54, 0.63, 0.72, 0.81] },
        { n: 5000, pb: [0.67, 1.11, 1.53, 1.91, 2.27, 2.61, 2.91, 3.19, 3.43, 3.64, 3.81, 3.95, null], ad: [0.00, 0.09, 0.19, 0.28, 0.37, 0.47, 0.56, 0.65, 0.75, 0.84] },
        { n: 5200, pb: [0.63, 1.07, 1.48, 1.87, 2.23, 2.55, 2.84, 3.10, 3.33, 3.51, 3.66, null, null], ad: [0.00, 0.10, 0.19, 0.29, 0.39, 0.49, 0.58, 0.68, 0.78, 0.88] },
        { n: 5400, pb: [0.57, 1.02, 1.43, 1.81, 2.16, 2.48, 2.76, 3.00, 3.20, 3.36, null, null, null], ad: [0.00, 0.10, 0.20, 0.30, 0.40, 0.50, 0.61, 0.71, 0.81, 0.91] },
        { n: 5600, pb: [0.51, 0.96, 1.37, 1.75, 2.09, 2.39, 2.65, 2.87, 3.05, 3.18, null, null, null], ad: [0.00, 0.10, 0.21, 0.31, 0.42, 0.52, 0.63, 0.73, 0.84, 0.94] },
        { n: 5800, pb: [0.44, 0.89, 1.30, 1.67, 2.00, 2.28, 2.53, 2.72, 2.87, null, null, null, null], ad: [0.00, 0.11, 0.22, 0.33, 0.43, 0.54, 0.65, 0.76, 0.87, 0.98] },
        { n: 6000, pb: [0.37, 0.81, 1.21, 1.57, 1.89, 2.16, 2.38, 2.55, null, null, null, null, null], ad: [0.00, 0.11, 0.22, 0.34, 0.45, 0.56, 0.67, 0.79, 0.90, 1.01] },
        { n: 6200, pb: [0.28, 0.72, 1.02, 1.47, 1.77, 2.02, 2.22, 2.36, null, null, null, null, null], ad: [0.00, 0.12, 0.23, 0.35, 0.46, 0.58, 0.70, 0.81, 0.93, 1.04] },
        { n: 6400, pb: [0.20, 0.63, 1.02, 1.35, 1.64, 1.86, 2.03, null, null, null, null, null, null], ad: [0.00, 0.12, 0.24, 0.36, 0.48, 0.60, 0.72, 0.84, 0.96, 1.08] },
        { n: 6600, pb: [0.10, 0.53, 0.90, 1.22, 1.49, 1.69, null, null, null, null, null, null, null], ad: [0.00, 0.12, 0.25, 0.37, 0.49, 0.62, 0.74, 0.86, 0.99, 1.11] },
        { n: 6800, pb: [0.00, 0.41, 0.78, 1.08, 1.32, 1.49, null, null, null, null, null, null, null], ad: [0.00, 0.13, 0.25, 0.38, 0.51, 0.64, 0.76, 0.89, 1.02, 1.14] },
        { n: 7000, pb: [null, 0.29, 0.64, 0.92, 1.13, null, null, null, null, null, null, null, null], ad: [0.00, 0.13, 0.26, 0.39, 0.52, 0.65, 0.79, 0.92, 1.05, 1.18] },
        { n: 7200, pb: [null, 0.16, 0.49, 0.75, 0.93, null, null, null, null, null, null, null, null], ad: [0.00, 0.13, 0.27, 0.40, 0.54, 0.67, 0.81, 0.94, 1.08, 1.21] },
        { n: 7400, pb: [null, 0.02, 0.33, 0.56, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.14, 0.28, 0.41, 0.55, 0.69, 0.83, 0.97, 1.11, 1.25] },
        { n: 7600, pb: [null, 0.00, 0.15, 0.36, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.14, 0.28, 0.43, 0.57, 0.71, 0.85, 0.99, 1.14, 1.28] },
        { n: 7800, pb: [null, null, 0.00, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.15, 0.29, 0.44, 0.58, 0.73, 0.87, 1.02, 1.16, 1.31] },
        { n: 8000, pb: [null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.15, 0.30, 0.45, 0.60, 0.75, 0.89, 1.05, 1.19, 1.34] }
      ]
    },

    B: {
      diam: [117, 122, 127, 132, 137, 142, 147, 152, 157, 162, 168, 173, 178, 183, 188, 193, 198, 203],
      filas: [
        { n: 870, pb: [1.74, 1.93, 2.12, 2.31, 2.49, 2.68, 2.87, 3.05, 3.24, 3.42, 3.60, 3.79, 3.97, 4.15, 4.33, 4.50, 4.68, 4.86], ad: [0.00, 0.04, 0.09, 0.13, 0.17, 0.21, 0.26, 0.30, 0.34, 0.38] },
        { n: 1160, pb: [2.12, 2.36, 2.61, 2.85, 3.09, 2.32, 3.56, 3.80, 4.03, 4.26, 4.49, 4.72, 4.94, 5.17, 5.39, 5.61, 5.83, 6.05], ad: [0.00, 0.06, 0.11, 0.17, 0.23, 0.28, 0.34, 0.40, 0.45, 0.51] },
        { n: 1750, pb: [2.72, 3.06, 3.39, 3.72, 4.05, 4.37, 4.69, 5.01, 5.32, 5.62, 5.92, 5.92, 6.22, 6.51, 6.80, 7.08, 7.36, 7.90], ad: [0.00, 0.09, 0.17, 0.26, 0.34, 0.43, 0.51, 0.60, 0.69, 0.77] },
        { n: 200, pb: [0.57, 0.62, 0.67, 0.72, 0.77, 0.82, 0.87, 0.92, 0.97, 1.02, 1.07, 1.12, 1.17, 1.22, 1.27, 1.32, 1.36, 1.41], ad: [0.00, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09] },
        { n: 400, pb: [0.97, 1.07, 0.16, 1.26, 1.35, 1.45, 1.54, 1.64, 1.73, 1.82, 2.91, 2.01, 2.10, 2.19, 2.28, 2.37, 2.47, 2.56], ad: [0.00, 0.02, 0.04, 0.06, 0.08, 0.10, 0.12, 0.14, 0.16, 0.18] },
        { n: 600, pb: [1.32, 1.46, 1.60, 1.73, 1.87, 2.01, 2.14, 2.28, 2.41, 2.54, 2.68, 2.81, 2.94, 3.07, 3.20, 3.33, 3.46, 3.59], ad: [0.00, 0.03, 0.06, 0.09, 0.12, 0.15, 0.18, 0.21, 0.24, 0.26] },
        { n: 800, pb: [1.63, 1.81, 1.99, 2.16, 2.34, 2.51, 2.69, 2.86, 3.03, 3.20, 3.37, 3.54, 3.71, 3.88, 4.05, 4.21, 4.38, 4.54], ad: [0.00, 0.04, 0.08, 0.12, 0.16, 0.20, 0.24, 0.27, 0.31, 0.35] },
        { n: 1000, pb: [1.91, 2.13, 2.34, 2.56, 2.77, 2.98, 3.19, 3.40, 3.61, 3.81, 4.02, 4.22, 4.42, 4.62, 4.82, 5.02, 5.22, 5.41], ad: [0.00, 0.05, 0.10, 0.15, 0.20, 0.25, 0.29, 0.34, 0.39, 0.44] },
        { n: 1200, pb: [2.17, 2.42, 2.67, 2.92, 3.16, 3.41, 3.65, 3.89, 4.13, 4.37, 4.60, 4.84, 5.07, 5.30, 5.52, 5.75, 5.98, 6.20], ad: [0.00, 0.06, 0.12, 0.18, 0.24, 0.29, 0.35, 0.41, 0.47, 0.53] },
        { n: 1400, pb: [2.39, 2.68, 2.96, 3.24, 3.52, 3.79, 4.07, 4.34, 4.61, 4.87, 5.13, 5.39, 5.65, 5.91, 6.16, 6.41, 6.66, 6.90], ad: [0.00, 0.07, 0.14, 0.21, 0.27, 0.34, 0.41, 0.48, 0.55, 0.62] },
        { n: 1600, pb: [2.59, 2.91, 3.22, 3.53, 3.84, 4.14, 4.44, 4.74, 5.03, 5.32, 5.61, 5.89, 6.17, 6.44, 6.72, 6.98, 7.25, 7.51], ad: [0.00, 0.08, 0.16, 0.24, 0.31, 0.39, 0.47, 0.55, 0.63, 0.71] },
        { n: 1800, pb: [2.76, 3.11, 3.45, 3.78, 4.12, 4.45, 4.77, 5.09, 5.40, 5.71, 6.02, 6.32, 6.61, 6.90, 7.19, 7.47, 7.74, 8.01], ad: [0.00, 0.09, 0.18, 0.26, 0.35, 0.44, 0.53, 0.62, 0.71, 0.79] },
        { n: 2000, pb: [2.90, 3.28, 3.64, 4.00, 4.36, 4.71, 5.05, 5.39, 5.72, 6.04, 6.36, 6.68, 6.98, 7.29, 7.57, 7.86, 8.14, 8.41], ad: [0.00, 0.10, 0.20, 0.29, 0.39, 0.49, 0.59, 0.69, 0.78, 0.88] },
        { n: 2200, pb: [3.02, 3.41, 3.80, 4.18, 4.56, 4.92, 5.28, 5.63, 5.98, 6.31, 6.64, 6.96, 7.27, 7.57, 7.87, 8.15, 8.42, 8.69], ad: [0.00, 0.11, 0.22, 0.32, 0.43, 0.54, 0.65, 0.75, 0.86, 0.97] },
        { n: 2400, pb: [3.11, 3.52, 3.93, 4.32, 4.71, 5.09, 5.46, 5.82, 6.17, 6.51, 6.84, 7.16, 7.47, 7.77, 8.05, 8.33, 8.59, 8.84], ad: [0.00, 0.12, 0.24, 0.35, 0.47, 0.59, 0.71, 0.82, 0.94, 1.06] },
        { n: 2600, pb: [3.16, 3.59, 4.01, 4.42, 4.82, 5.21, 5.58, 5.95, 6.30, 6.64, 6.96, 7.28, 7.58, 7.86, 8.13, 8.39, 8.63, 8.86], ad: [0.00, 0.13, 0.26, 0.38, 0.51, 0.64, 0.76, 0.89, 1.02, 1.15] },
        { n: 2800, pb: [3.19, 3.63, 4.06, 4.48, 4.88, 5.27, 5.65, 6.01, 6.35, 6.68, 7.00, 7.30, 7.58, 7.85, 8.10, 8.33, 8.54, 8.73], ad: [0.00, 0.14, 0.27, 0.41, 0.55, 0.69, 0.82, 0.96, 1.10, 1.24] },
        { n: 3000, pb: [3.18, 3.63, 4.06, 4.48, 4.89, 5.28, 5.65, 6.00, 6.33, 6.65, 6.95, 7.23, 7.48, 7.72, 7.94, 8.13, 8.31, 8.46], ad: [0.00, 0.15, 0.29, 0.44, 0.59, 0.74, 0.88, 1.03, 1.18, 1.32] },
        { n: 3200, pb: [3.13, 3.59, 4.02, 4.44, 4.84, 5.22, 5.58, 5.92, 6.24, 6.53, 6.80, 7.05, 7.27, 7.47, 7.65, 7.80, null, null], ad: [0.00, 0.16, 0.31, 0.47, 0.63, 0.78, 0.94, 1.10, 1.25, 1.41] },
        { n: 3400, pb: [3.05, 3.51, 3.94, 4.35, 4.74, 5.11, 5.45, 5.76, 6.05, 6.32, 6.55, 6.77, 6.95, 7.10, null, null, null, null], ad: [0.00, 0.17, 0.33, 0.50, 0.67, 0.83, 1.00, 1.17, 1.33, 1.50] },
        { n: 3600, pb: [2.93, 3.38, 3.81, 4.21, 4.58, 4.92, 5.24, 5.53, 5.78, 6.01, 6.21, 6.37, null, null, null, null, null, null], ad: [0.00, 0.18, 0.35, 0.53, 0.71, 0.88, 1.06, 1.24, 1.41, 1.59] },
        { n: 3800, pb: [2.77, 3.21, 3.62, 4.00, 4.35, 4.67, 4.96, 5.21, 5.42, 5.60, null, null, null, null, null, null, null, null], ad: [0.00, 0.19, 0.37, 0.56, 0.75, 0.93, 1.12, 1.30, 1.49, 1.68] },
        { n: 4000, pb: [2.57, 3.00, 3.39, 3.74, 4.07, 4.35, 4.60, 4.80, 4.96, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.20, 0.39, 0.59, 0.78, 0.98, 1.18, 1.37, 1.57, 1.76] },
        { n: 4200, pb: [2.33, 2.73, 3.10, 3.42, 3.71, 3.95, 4.15, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.21, 0.41, 0.62, 0.82, 1.03, 1.24, 1.44, 1.75, 1.85] },
        { n: 4400, pb: [2.04, 2.42, 2.75, 3.04, 3.28, 3.47, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.22, 0.43, 0.65, 0.86, 1.08, 1.29, 1.51, 1.73, 1.94] },
        { n: 4600, pb: [1.70, 2.05, 2.34, 2.59, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.23, 0.45, 0.68, 0.90, 1.13, 1.35, 1.58, 1.80, 2.03] },
        { n: 4800, pb: [1.32, 1.63, 1.88, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.24, 0.47, 0.71, 0.94, 1.18, 1.41, 1.65, 1.88, 2.12] },
        { n: 5000, pb: [0.88, 1.15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.25, 0.49, 0.73, 0.98, 1.23, 1.47, 1.72, 1.96, 2.21] },
        { n: 5200, pb: [0.40, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.26, 0.51, 0.76, 1.02, 1.27, 1.53, 1.78, 2.04, 2.29] }
      ]
    },

    C: {
      diam: [178, 190, 203, 216, 229, 241, 254, 267, 279, 292, 305, 317, 330],
      filas: [
        { n: 870, pb: [4.43, 5.26, 6.09, 6.90, 7.70, 8.49, 9.26, 10.00, 10.80, 11.50, 12.30, 13.00, 13.70], ad: [0.00, 0.12, 0.24, 0.36, 0.47, 0.59, 0.71, 0.83, 0.95, 1.07] },
        { n: 1160, pb: [5.28, 6.32, 7.34, 8.34, 9.31, 10.30, 11.20, 12.10, 13.00, 13.90, 14.70, 15.50, 16.30], ad: [0.00, 0.16, 0.32, 0.47, 0.63, 0.79, 0.95, 1.11, 1.26, 1.42] },
        { n: 1750, pb: [6.23, 7.56, 8.84, 10.10, 11.20, 12.30, 13.30, 14.30, 15.20, 16.00, 16.80, 17.40, 18.00], ad: [0.00, 0.24, 0.48, 0.72, 0.95, 1.19, 1.43, 1.67, 1.91, 2.15] },
        { n: 100, pb: [0.86, 0.98, 1.10, 1.22, 1.34, 1.46, 1.58, 1.70, 1.82, 1.93, 2.05, 2.16, 2.28], ad: [0.00, 0.01, 0.03, 0.04, 0.05, 0.07, 0.08, 0.10, 0.11, 0.12] },
        { n: 200, pb: [1.49, 1.72, 1.95, 2.17, 2.40, 2.62, 2.84, 3.06, 3.28, 3.50, 3.72, 3.93, 4.15], ad: [0.00, 0.03, 0.05, 0.08, 0.11, 0.14, 0.16, 0.19, 0.22, 0.25] },
        { n: 300, pb: [2.05, 2.37, 2.70, 3.03, 3.35, 3.67, 3.99, 4.31, 4.62, 4.94, 5.25, 3.56, 5.87], ad: [0.00, 0.04, 0.08, 0.12, 0.16, 0.20, 0.25, 0.29, 0.33, 0.37] },
        { n: 400, pb: [2.55, 2.97, 3.39, 3.81, 4.23, 4.65, 5.06, 5.47, 5.87, 6.28, 6.68, 7.08, 7.47], ad: [0.00, 0.05, 0.11, 0.16, 0.22, 0.27, 0.33, 0.38, 0.44, 0.49] },
        { n: 500, pb: [3.01, 3.53, 4.04, 4.55, 5.06, 5.56, 6.06, 6.55, 7.05, 7.53, 8.02, 8.50, 8.98], ad: [0.00, 0.07, 0.14, 0.20, 0.27, 0.34, 0.41, 0.48, 0.55, 0.61] },
        { n: 600, pb: [3.43, 4.04, 4.64, 5.24, 5.83, 6.42, 7.00, 7.58, 8.15, 8.72, 9.28, 9.83, 10.40], ad: [0.00, 0.08, 0.16, 0.25, 0.33, 0.41, 0.49, 0.57, 0.65, 0.74] },
        { n: 700, pb: [3.83, 4.52, 5.21, 5.89, 6.56, 7.23, 7.89, 8.54, 9.19, 9.82, 10.50, 11.10, 11.70], ad: [0.00, 0.10, 0.19, 0.29, 0.38, 0.48, 0.57, 0.67, 0.76, 0.86] },
        { n: 800, pb: [4.19, 4.97, 5.74, 6.50, 7.25, 7.99, 8.72, 9.44, 10.20, 10.90, 11.50, 12.20, 12.90], ad: [0.00, 0.11, 0.22, 0.33, 0.44, 0.55, 0.65, 0.76, 0.87, 0.98] },
        { n: 900, pb: [4.53, 5.39, 6.23, 7.06, 7.88, 8.69, 9.49, 10.30, 11.00, 11.80, 12.60, 23.30, 14.00], ad: [0.00, 0.12, 0.25, 0.57, 0.49, 0.61, 0.74, 0.86, 0.98, 1.10] },
        { n: 1000, pb: [4.84, 5.77, 6.69, 7.59, 8.47, 9.34, 10.20, 11.00, 11.90, 12.70, 13.50, 14.20, 15.00], ad: [0.00, 0.14, 0.27, 0.41, 0.55, 0.68, 0.82, 0.95, 1.09, 1.23] },
        { n: 1100, pb: [5.12, 6.12, 7.10, 8.07, 8.01, 9.94, 10.90, 11.70, 12.60, 13.50, 14.30, 15.10, 15.90], ad: [0.00, 0.15, 0.30, 0.45, 0.60, 0.75, 0.90, 1.05, 1.20, 1.35] },
        { n: 1200, pb: [5.37, 6.44, 7.48, 8.51, 9.51, 10.50, 11.40, 12.40, 13.30, 14.10, 15.00, 15.80, 16.60], ad: [0.00, 0.16, 0.33, 0.49, 0.65, 0.82, 0.98, 1.14, 1.31, 1.47] },
        { n: 1300, pb: [5.60, 6.73, 7.83, 8.90, 9.94, 11.00, 12.00, 12.90, 13.80, 14.70, 15.60, 16.40, 17.20], ad: [0.00, 0.18, 0.35, 0.53, 0.71, 0.89, 1.06, 1.24, 1.42, 1.59] },
        { n: 1400, pb: [5.79, 6.98, 8.13, 9.24, 10.30, 11.40, 12.40, 13.40, 14.30, 15.20, 16.10, 16.90, 17.70], ad: [0.00, 0.19, 0.38, 0.57, 0.76, 0.95, 1.14, 1.34, 1.53, 1.72] },
        { n: 1500, pb: [5.96, 7.19, 8.39, 9.54, 10.70, 11.70, 12.80, 13.80, 14.70, 15.60, 16.40, 17.20, 18.00], ad: [0.00, 0.20, 0.41, 0.61, 0.82, 1.02, 1.23, 1.43, 1.64, 1.84] },
        { n: 1600, pb: [6.09, 7.37, 8.60, 9.79, 10.90, 12.00, 13.10, 14.00, 15.00, 15.90, 16.70, 17.40, 18.10], ad: [0.00, 0.22, 0.44, 0.65, 0.87, 1.09, 1.31, 1.53, 1.74, 1.96] },
        { n: 1700, pb: [6.20, 7.51, 8.77, 9.98, 11.10, 12.20, 13.30, 14.20, 15.20, 16.00, 16.80, 17.50, 18.10], ad: [0.00, 0.23, 0.46, 0.69, 0.93, 1.16, 1.39, 1.62, 1.85, 2.09] },
        { n: 1800, pb: [6.26, 7.61, 8.89, 10.10, 11.30, 12.40, 13.40, 14.30, 15.20, 16.00, 16.70, 17.40, 17.90], ad: [0.00, 0.25, 0.49, 0.74, 0.98, 1.23, 1.47, 1.72, 1.96, 2.21] },
        { n: 1900, pb: [6.30, 7.67, 8.97, 10.20, 11.40, 12.40, 13.40, 14.30, 15.20, 15.90, 16.50, 17.10, 17.50], ad: [0.00, 0.26, 0.52, 0.80, 1.04, 1.30, 1.55, 1.81, 2.07, 2.33] },
        { n: 2000, pb: [6.30, 7.69, 8.99, 10.20, 11.40, 12.40, 13.40, 14.20, 15.00, 15.60, 16.20, null, null], ad: [0.00, 0.27, 0.55, 0.82, 1.09, 1.36, 1.64, 1.91, 2.18, 2.45] },
        { n: 2100, pb: [6.26, 7.66, 8.97, 10.20, 11.30, 12.30, 13.20, 14.00, 14.70, 15.20, null, null, null], ad: [0.00, 0.29, 0.57, 0.86, 1.15, 1.43, 1.72, 2.00, 2.29, 2.58] },
        { n: 2200, pb: [6.19, 7.59, 8.88, 10.10, 11.20, 12.10, 13.00, 13.70, 14.20, null, null, null, null], ad: [0.00, 0.30, 0.60, 0.90, 1.20, 1.50, 1.80, 2.10, 2.40, 2.70] },
        { n: 2300, pb: [6.07, 7.47, 8.74, 9.90, 10.90, 11.80, 12.60, 13.20, null, null, null, null, null], ad: [0.00, 0.31, 0.63, 0.94, 1.25, 1.57, 1.88, 2.19, 2.51, 2.82] },
        { n: 2400, pb: [5.92, 7.30, 8.55, 9.66, 10.60, 11.50, 12.10, null, null, null, null, null, null], ad: [0.00, 0.33, 0.66, 0.98, 1.31, 1.64, 1.96, 2.29, 2.62, 2.94] },
        { n: 2500, pb: [5.72, 7.08, 8.29, 9.35, 10.20, 11.00, null, null, null, null, null, null, null], ad: [0.00, 0.34, 0.68, 1.02, 1.36, 1.70, 2.04, 2.39, 2.73, 3.07] },
        { n: 2600, pb: [5.48, 6.81, 7.97, 8.96, 9.77, 10.40, null, null, null, null, null, null, null], ad: [0.00, 0.35, 0.71, 1.06, 1.42, 1.77, 2.13, 2.48, 2.84, 3.19] },
        { n: 2700, pb: [5.20, 6.48, 7.58, 8.49, 9.20, null, null, null, null, null, null, null, null], ad: [0.00, 0.37, 0.74, 1.10, 1.47, 1.84, 2.21, 2.58, 2.94, 3.31] },
        { n: 2800, pb: [4.87, 6.10, 7.13, 7.95, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.38, 0.76, 1.14, 1.53, 1.91, 2.29, 2.67, 3.05, 3.44] },
        { n: 2900, pb: [4.49, 5.66, 6.60, 7.32, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.40, 0.79, 1.19, 1.58, 1.98, 2.37, 2.77, 3.16, 3.56] },
        { n: 3000, pb: [4.07, 5.17, 6.07, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.41, 0.82, 1.23, 1.64, 2.05, 2.45, 2.86, 3.27, 3.68] },
        { n: 3100, pb: [3.59, 4.60, 5.35, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.42, 0.85, 1.27, 1.69, 2.11, 2.53, 2.96, 3.38, 3.80] },
        { n: 3200, pb: [3.07, 3.98, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.44, 0.87, 1.31, 1.75, 2.18, 2.62, 3.05, 3.49, 3.93] },
        { n: 3300, pb: [2.48, 3.30, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.45, 0.90, 1.35, 1.80, 2.25, 2.70, 3.15, 3.60, 4.05] },
        { n: 3400, pb: [1.85, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.46, 0.93, 1.39, 1.85, 2.32, 2.78, 3.24, 3.71, 4.17] },
        { n: 3500, pb: [1.16, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.48, 0.96, 1.43, 1.91, 2.39, 2.86, 3.34, 3.82, 4.79] }
      ]
    },

    /* D y E (págs. 33 y 35 del catálogo) transcritas 2026-09-06 con
       pdftotext -layout (el PDF tiene texto real embebido, no es un
       escaneo) en vez de a mano, para evitar el error de transcripción
       humana en ~1400 valores. La extracción se verificó: (1) cruzando
       dos filas completas contra la imagen renderizada del PDF a
       300dpi, carácter por carácter — coincide exacto; (2) un chequeo
       automático de monotonía (Pb y adicional deben crecer con el
       diámetro/K) sobre TODA la tabla. Ese chequeo encontró 7 valores
       que rompen la tendencia — se verificaron contra la imagen y son
       así en el catálogo real (errores de imprenta del propio Dunlop,
       no de la transcripción): D fila 870 Pb(d=457)=28.30 (debería
       seguir subiendo desde 29.40), D fila 300 Pb(d=559)=16.60, D fila
       550 Pb(d=610)=24.70 (último valor de la fila), D fila 1050
       Pb(d=508)=38.80, D fila 1100 Pb(d=483)=24.70, E fila 400
       Pb(d=864)=45.42, E fila 550 adicional(banda 1.02-1.04)=1.51
       (vecinas: fila 500→0.46, fila 600→0.55). Se transcribieron TAL
       CUAL están impresas — no corregir sin confirmar con el docente. */
    D: {
      diam: [305, 317, 330, 343, 356, 368, 381, 394, 406, 419, 432, 444, 457, 470, 483, 495, 508, 521, 533, 546, 559, 571, 584, 597, 610],
      filas: [
        { n: 690, pb: [12.20, 13.60, 14.90, 16.20, 17.50, 18.70, 20.00, 21.20, 22.40, 23.60, 24.80, 26.00, 27.10, 28.30, 29.40, 30.50, 31.60, 32.70, 33.70, 34.70, 35.70, 36.70, 37.70, 38.70, 39.60], ad: [0.00, 0.33, 0.67, 1.00, 1.33, 1.67, 2.00, 2.33, 2.67, 3.00] },
        { n: 870, pb: [13.80, 15.40, 16.90, 18.40, 19.90, 21.30, 22.70, 24.10, 25.50, 26.80, 28.10, 29.40, 28.30, 31.80, 33.00, 34.20, 35.30, 36.40, 37.40, 38.40, 39.40, 40.30, 41.20, 42.10, 42.90], ad: [0.00, 0.42, 0.84, 1.26, 1.68, 2.10, 2.52, 2.94, 3.37, 3.79] },
        { n: 1160, pb: [15.00, 16.80, 18.50, 20.20, 21.80, 23.30, 24.80, 26.30, 27.60, 28.90, 30.20, 31.40, 32.50, 33.50, 34.50, 35.40, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.56, 1.12, 1.68, 2.24, 2.81, 3.36, 3.93, 4.49, 5.05] },
        { n: 50, pb: [1.68, 1.82, 1.95, 2.08, 2.21, 2.34, 2.47, 2.60, 2.73, 2.85, 2.98, 3.11, 3.24, 3.37, 3.49, 3.62, 3.74, 3.87, 4.00, 4.12, 4.25, 4.38, 4.50, 4.62, 4.75], ad: [0.00, 0.02, 0.05, 0.07, 0.10, 0.12, 0.15, 0.17, 0.19, 0.22] },
        { n: 100, pb: [2.94, 3.19, 3.44, 3.68, 3.93, 4.17, 4.42, 4.66, 4.90, 5.14, 5.39, 5.62, 5.86, 6.10, 6.34, 6.57, 6.81, 7.05, 7.28, 7.52, 7.75, 7.98, 8.22, 8.45, 8.68], ad: [0.00, 0.05, 0.10, 0.14, 0.19, 0.24, 0.29, 0.34, 0.39, 0.44] },
        { n: 150, pb: [4.06, 4.41, 4.77, 5.13, 5.48, 5.83, 6.18, 6.53, 6.88, 7.32, 7.57, 7.92, 8.26, 8.61, 8.95, 9.29, 9.63, 9.97, 10.30, 10.60, 11.00, 11.30, 11.70, 12.00, 12.30], ad: [0.00, 0.07, 0.15, 0.22, 0.29, 0.36, 0.44, 0.51, 0.59, 0.65] },
        { n: 200, pb: [5.08, 5.54, 6.00, 6.46, 6.92, 7.37, 7.83, 8.28, 8.73, 9.18, 9.63, 10.10, 10.50, 11.00, 11.40, 11.80, 12.30, 12.70, 13.20, 13.60, 14.00, 14.50, 14.90, 15.30, 15.70], ad: [0.00, 0.10, 0.19, 0.29, 0.39, 0.48, 0.58, 0.68, 0.77, 0.87] },
        { n: 250, pb: [6.03, 6.59, 7.15, 7.71, 8.27, 8.83, 9.38, 9.93, 10.50, 11.00, 11.60, 12.10, 12.70, 13.20, 13.70, 14.30, 14.80, 15.30, 15.90, 16.40, 16.90, 17.40, 18.00, 18.50, 19.00], ad: [0.00, 0.12, 0.24, 0.36, 0.48, 0.60, 0.73, 0.85, 0.97, 1.09] },
        { n: 300, pb: [6.92, 7.58, 8.24, 8.90, 9.55, 10.20, 10.90, 11.50, 12.10, 12.80, 13.40, 14.10, 14.70, 15.30, 15.90, 16.60, 17.20, 17.80, 18.40, 19.00, 16.60, 20.30, 20.90, 21.50, 22.10], ad: [0.00, 0.15, 0.29, 0.43, 0.58, 0.73, 0.87, 1.02, 1.16, 1.31] },
        { n: 350, pb: [7.75, 8.51, 9.27, 10.00, 10.80, 11.50, 12.30, 13.00, 13.70, 14.50, 15.20, 15.90, 16.60, 17.30, 18.10, 18.80, 19.50, 20.20, 20.90, 21.60, 22.20, 22.90, 23.60, 24.30, 25.00], ad: [0.00, 0.17, 0.34, 0.51, 0.68, 0.85, 1.02, 1.18, 1.35, 1.52] },
        { n: 400, pb: [8.54, 9.39, 10.20, 11.10, 11.90, 12.80, 13.60, 14.40, 15.20, 16.00, 16.90, 17.70, 18.50, 19.30, 20.00, 20.80, 21.60, 22.40, 23.20, 23.90, 24.70, 25.50, 26.20, 27.00, 27.70], ad: [0.00, 0.19, 0.39, 0.58, 0.77, 0.97, 1.16, 1.35, 1.55, 1.74] },
        { n: 450, pb: [9.28, 10.20, 11.20, 12.10, 13.00, 13.90, 14.90, 15.80, 16.70, 17.60, 18.40, 19.30, 20.20, 21.10, 21.90, 22.80, 23.60, 24.50, 25.30, 26.20, 27.00, 27.80, 28.60, 29.40, 30.20], ad: [0.00, 0.22, 0.44, 0.65, 0.87, 1.09, 1.31, 1.52, 1.74, 1.96] },
        { n: 500, pb: [9.98, 11.00, 12.00, 13.00, 14.10, 15.10, 16.00, 17.00, 18.00, 19.00, 19.90, 20.90, 21.80, 22.80, 23.70, 24.60, 25.60, 26.50, 27.40, 28.30, 29.10, 30.00, 30.90, 31.70, 32.60], ad: [0.00, 0.24, 0.48, 0.72, 0.97, 1.21, 1.45, 1.69, 1.93, 2.18] },
        { n: 550, pb: [10.60, 11.80, 12.90, 13.90, 15.00, 16.10, 17.20, 18.20, 19.30, 20.30, 21.40, 22.40, 23.40, 24.40, 25.40, 26.40, 27.30, 28.30, 29.30, 30.20, 31.10, 32.00, 33.00, 33.90, 24.70], ad: [0.00, 0.27, 0.53, 0.80, 1.06, 1.33, 1.60, 1.86, 2.13, 2.39] },
        { n: 600, pb: [11.30, 12.40, 13.60, 14.80, 16.00, 17.10, 18.20, 19.40, 20.50, 21.60, 22.70, 23.80, 24.80, 25.90, 26.90, 28.00, 29.00, 30.00, 31.00, 32.00, 32.90, 33.90, 34.80, 35.80, 36.70], ad: [0.00, 0.29, 0.58, 0.87, 1.16, 1.45, 1.74, 2.03, 2.32, 2.61] },
        { n: 650, pb: [11.80, 13.10, 14.30, 15.60, 16.80, 18.00, 19.20, 20.40, 21.60, 22.80, 23.90, 25.00, 26.20, 27.30, 28.40, 29.40, 30.50, 31.50, 32.60, 33.60, 34.60, 35.60, 36.50, 37.50, 38.40], ad: [0.00, 0.31, 0.63, 0.94, 1.26, 1.57, 1.89, 2.20, 2.51, 2.83] },
        { n: 700, pb: [12.30, 13.70, 15.00, 16.30, 17.60, 18.90, 20.20, 21.40, 22.60, 23.80, 25.00, 26.20, 27.40, 28.50, 29.70, 30.80, 31.80, 32.90, 34.00, 35.00, 36.00, 37.00, 38.00, 38.90, 39.90], ad: [0.00, 0.34, 0.68, 1.01, 1.35, 1.69, 2.03, 2.37, 2.71, 3.05] },
        { n: 750, pb: [12.80, 14.20, 15.60, 17.00, 18.40, 19.70, 21.00, 22.30, 23.60, 24.80, 26.10, 27.30, 28.50, 29.70, 30.80, 31.90, 33.10, 34.10, 35.20, 36.20, 37.30, 38.30, 39.20, 40.20, 41.10], ad: [0.00, 0.36, 0.73, 1.09, 1.45, 1.81, 2.18, 2.54, 2.90, 3.26] },
        { n: 800, pb: [13.30, 14.70, 16.20, 17.60, 19.00, 20.40, 21.80, 23.10, 24.40, 25.70, 27.00, 28.20, 29.50, 30.70, 31.80, 33.00, 34.10, 35.20, 36.30, 37.30, 38.30, 39.30, 40.20, 41.20, 42.00], ad: [0.00, 0.39, 0.77, 1.16, 1.55, 1.93, 2.32, 2.71, 3.09, 3.48] },
        { n: 850, pb: [13.70, 15.20, 16.70, 18.20, 19.60, 21.10, 22.50, 23.80, 25.20, 26.50, 27.80, 29.10, 30.30, 31.50, 32.70, 33.98, 35.00, 36.10, 37.10, 38.10, 39.10, 40.10, 41.00, 41.90, 42.70], ad: [0.00, 0.41, 0.82, 1.23, 1.64, 2.06, 2.47, 2.88, 3.29, 3.70] },
        { n: 900, pb: [14.00, 15.60, 17.10, 18.70, 20.20, 21.60, 23.10, 24.50, 25.90, 27.20, 28.50, 29.80, 31.00, 32.30, 33.40, 34.60, 35.70, 36.80, 37.80, 38.80, 39.70, 40.60, 41.50, 42.30, 43.10], ad: [0.00, 0.44, 0.87, 1.30, 1.74, 2.18, 2.61, 3.05, 3.48, 3.92] },
        { n: 950, pb: [14.30, 15.90, 17.50, 19.10, 20.60, 22.10, 23.60, 25.00, 26.40, 27.80, 29.10, 30.40, 31.60, 32.80, 34.00, 35.10, 36.20, 37.20, 38.20, 39.20, 40.10, 40.90, 41.70, 42.50, 43.20], ad: [0.00, 0.46, 0.92, 1.38, 1.84, 2.30, 2.76, 3.21, 3.67, 4.13] },
        { n: 1000, pb: [14.60, 16.20, 17.90, 19.50, 21.00, 22.60, 24.00, 25.50, 26.90, 28.30, 29.60, 30.80, 32.10, 33.30, 34.40, 35.50, 36.50, 37.50, 38.50, 39.30, 40.20, 41.00, 41.70, 42.40, 43.00], ad: [0.00, 0.48, 0.97, 1.45, 1.93, 2.42, 2.90, 3.38, 3.87, 4.35] },
        { n: 1050, pb: [14.80, 16.50, 18.10, 18.80, 21.40, 22.90, 24.40, 25.80, 27.20, 28.60, 29.90, 31.20, 32.40, 33.50, 34.60, 35.70, 38.80, 37.60, 38.50, 39.30, 40.00, 40.70, 41.30, 41.90, null], ad: [0.00, 0.51, 1.02, 1.52, 2.03, 2.54, 3.05, 3.55, 4.06, 4.57] },
        { n: 1100, pb: [14.90, 16.70, 18.40, 20.00, 21.60, 23.20, 24.70, 26.10, 27.50, 28.80, 30.10, 31.30, 32.50, 33.60, 24.70, 35.70, 36.60, 37.40, 38.20, 38.90, 39.60, 40.20, null, null, null], ad: [0.00, 0.53, 1.07, 1.59, 2.13, 2.66, 3.19, 3.72, 4.25, 4.79] },
        { n: 1150, pb: [15.00, 16.80, 18.50, 20.20, 21.80, 23.20, 24.80, 26.20, 27.60, 28.90, 30.20, 31.40, 32.50, 33.50, 34.50, 35.40, 36.30, 37.00, 37.70, 38.30, null, null, null, null, null], ad: [0.00, 0.56, 1.11, 1.67, 2.22, 2.78, 3.34, 3.89, 4.45, 5.00] },
        { n: 1200, pb: [15.00, 16.80, 18.60, 20.20, 21.80, 23.40, 24.90, 26.30, 27.60, 28.90, 30.10, 31.20, 32.30, 33.30, 34.20, 35.00, 35.80, 36.40, null, null, null, null, null, null, null], ad: [0.00, 0.58, 1.16, 1.74, 2.32, 2.90, 3.48, 4.06, 4.64, 5.22] },
        { n: 1250, pb: [15.00, 16.80, 18.60, 20.20, 21.80, 23.40, 24.80, 26.20, 27.50, 28.70, 29.90, 31.00, 31.90, 32.80, 33.70, 34.40, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.60, 1.21, 1.81, 2.42, 3.02, 3.63, 4.23, 4.84, 5.44] },
        { n: 1300, pb: [15.00, 16.80, 18.50, 20.20, 21.70, 23.20, 24.70, 26.00, 27.30, 28.40, 29.50, 30.50, 31.40, 32.20, 32.90, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.63, 1.26, 1.88, 2.51, 3.14, 3.77, 4.40, 5.03, 5.66] },
        { n: 1350, pb: [14.80, 16.60, 18.40, 20.00, 21.60, 23.00, 24.40, 25.70, 26.90, 28.00, 29.00, 29.90, 30.70, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.65, 1.31, 1.96, 2.61, 3.26, 3.92, 4.57, 5.22, 5.88] },
        { n: 1400, pb: [14.60, 16.40, 18.10, 19.80, 21.30, 22.70, 24.00, 25.30, 26.40, 27.40, 28.30, 29.10, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.68, 1.36, 2.03, 2.71, 3.39, 4.06, 4.74, 5.42, 6.09] },
        { n: 1450, pb: [14.40, 16.20, 17.80, 19.40, 20.90, 22.30, 23.50, 24.70, 25.70, 26.70, 27.50, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.70, 1.40, 2.10, 2.80, 3.51, 4.21, 4.91, 5.61, 6.31] },
        { n: 1500, pb: [14.10, 15.80, 17.50, 19.00, 20.40, 21.70, 22.90, 24.00, 24.90, 25.70, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.73, 1.45, 2.17, 2.90, 3.63, 4.35, 5.08, 5.80, 6.53] },
        { n: 1550, pb: [13.70, 15.40, 17.00, 18.50, 19.90, 21.10, 22.20, 23.20, 24.00, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.75, 1.50, 2.25, 3.00, 3.75, 4.50, 5.25, 6.00, 6.75] },
        { n: 1600, pb: [13.20, 14.90, 16.50, 17.90, 19.20, 20.30, 21.30, 22.20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.77, 1.55, 2.32, 3.10, 3.87, 4.64, 5.41, 6.19, 6.96] },
        { n: 1650, pb: [12.70, 14.30, 15.80, 17.20, 18.40, 19.40, 20.30, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.80, 1.60, 2.39, 3.19, 3.99, 4.79, 5.58, 6.38, 7.18] },
        { n: 1700, pb: [12.10, 13.70, 15.10, 16.40, 17.50, 18.40, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.82, 1.65, 2.46, 3.29, 4.11, 4.93, 5.75, 6.58, 7.40] },
        { n: 1750, pb: [11.40, 12.90, 14.30, 15.50, 16.50, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.85, 1.69, 2.54, 3.39, 4.23, 5.08, 5.92, 6.77, 7.62] },
        { n: 1800, pb: [10.70, 12.10, 13.40, 14.50, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.87, 1.74, 2.61, 3.48, 4.35, 5.22, 6.09, 6.96, 7.83] },
        { n: 1850, pb: [9.85, 11.20, 12.40, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.90, 1.79, 2.68, 3.58, 4.47, 5.37, 6.26, 7.16, 8.05] },
        { n: 1900, pb: [8.85, 10.20, 11.30, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.92, 1.84, 2.75, 3.68, 4.59, 5.51, 6.43, 7.35, 8.27] },
        { n: 1950, pb: [7.98, 9.14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.94, 1.89, 2.83, 3.77, 4.72, 5.66, 6.60, 7.54, 8.49] },
        { n: 2000, pb: [6.92, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.97, 1.94, 2.90, 3.87, 4.84, 5.80, 6.77, 7.74, 8.70] },
        { n: 2050, pb: [5.77, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.99, 1.99, 2.97, 3.97, 4.96, 5.95, 6.94, 7.93, 8.92] }
      ]
    },

    E: {
      diam: [457, 483, 508, 533, 559, 584, 610, 635, 660, 686, 711, 737, 762, 787, 813, 838, 864, 889, 914],
      filas: [
        { n: 435, pb: [21.80, 24.30, 26.70, 29.10, 31.50, 33.80, 36.20, 38.40, 40.70, 42.90, 45.00, 47.10, 49.20, 51.30, 53.30, 55.20, 57.20, 59.00, 60.90], ad: [0.00, 0.40, 0.80, 1.20, 1.61, 2.01, 2.41, 2.81, 3.21, 3.62] },
        { n: 575, pb: [26.00, 29.00, 32.00, 34.90, 37.70, 40.40, 43.10, 45.70, 48.20, 50.60, 53.00, 55.30, 57.50, 59.60, 61.60, 63.60, 65.40, 67.20, 68.90], ad: [0.00, 0.53, 1.06, 1.59, 2.12, 2.66, 3.19, 3.72, 4.25, 4.78] },
        { n: 690, pb: [28.60, 31.90, 35.20, 38.30, 41.30, 44.10, 46.90, 49.60, 52.10, 54.50, 56.80, 58.90, 60.90, 62.80, 64.50, 66.10, null, null, null], ad: [0.00, 0.64, 1.28, 1.91, 2.55, 3.19, 3.82, 4.46, 5.10, 5.74] },
        { n: 50, pb: [3.93, 4.30, 4.67, 5.04, 5.41, 5.77, 6.10, 6.50, 6.86, 7.22, 7.57, 7.93, 8.29, 8.64, 9.00, 9.35, 9.70, 10.10, 10.40], ad: [0.00, 0.05, 0.09, 0.14, 0.18, 0.23, 0.28, 0.32, 0.37, 0.42] },
        { n: 100, pb: [6.96, 7.65, 8.35, 9.04, 9.72, 10.40, 11.10, 11.80, 12.40, 13.10, 13.80, 14.40, 15.10, 15.80, 16.40, 17.10, 17.70, 18.40, 19.00], ad: [0.00, 0.09, 0.18, 0.28, 0.37, 0.46, 0.55, 0.65, 0.74, 0.83] },
        { n: 150, pb: [9.67, 10.70, 11.70, 12.70, 13.60, 14.60, 15.60, 16.60, 17.50, 18.50, 19.50, 20.40, 21.40, 22.30, 23.30, 24.20, 25.10, 26.10, 27.00], ad: [0.00, 0.14, 0.28, 0.42, 0.55, 0.69, 0.83, 0.97, 1.11, 1.25] },
        { n: 200, pb: [12.20, 13.50, 14.70, 16.00, 17.30, 18.60, 19.80, 21.10, 22.30, 23.50, 24.80, 26.00, 27.20, 28.40, 29.60, 30.80, 32.00, 33.20, 34.30], ad: [0.00, 0.18, 0.37, 0.55, 0.74, 0.92, 1.11, 1.29, 1.48, 1.66] },
        { n: 250, pb: [14.50, 16.10, 17.60, 19.20, 20.70, 22.20, 23.80, 25.30, 26.80, 28.20, 29.70, 31.20, 32.60, 34.10, 35.50, 36.90, 38.30, 39.70, 41.10], ad: [0.00, 0.23, 0.47, 0.69, 0.92, 1.15, 1.39, 1.62, 1.85, 2.08] },
        { n: 300, pb: [16.70, 18.50, 20.30, 22.10, 23.90, 25.70, 27.40, 29.20, 30.90, 32.60, 34.30, 36.00, 37.70, 39.30, 41.00, 42.60, 44.20, 45.80, 47.30], ad: [0.00, 0.28, 0.55, 0.83, 1.11, 1.39, 1.66, 1.94, 2.22, 2.49] },
        { n: 350, pb: [18.70, 20.80, 22.80, 24.90, 26.90, 28.90, 30.90, 32.90, 34.80, 36.70, 38.60, 40.50, 42.30, 44.10, 46.00, 47.70, 49.50, 51.20, 52.90], ad: [0.00, 0.32, 0.65, 0.97, 1.29, 1.62, 1.94, 2.26, 2.59, 2.91] },
        { n: 400, pb: [20.60, 22.90, 25.20, 27.40, 29.70, 31.90, 34.10, 36.20, 38.40, 40.40, 42.50, 44.50, 46.50, 48.50, 50.40, 52.30, 45.42, 56.00, 57.80], ad: [0.00, 0.37, 0.74, 1.11, 1.48, 1.85, 2.22, 2.59, 2.96, 3.33] },
        { n: 450, pb: [22.30, 24.80, 27.40, 29.80, 32.30, 34.60, 37.00, 39.30, 41.60, 43.80, 46.00, 48.20, 50.30, 52.40, 54.40, 56.40, 58.30, 60.20, 62.00], ad: [0.00, 0.42, 0.83, 1.25, 1.66, 2.08, 2.49, 2.91, 3.33, 3.74] },
        { n: 500, pb: [23.90, 26.60, 29.30, 32.00, 34.60, 37.10, 39.70, 42.10, 44.50, 46.90, 49.20, 51.40, 53.60, 55.70, 57.80, 59.80, 61.70, 63.60, 65.40], ad: [0.00, 0.46, 0.92, 1.38, 1.85, 2.31, 2.77, 3.23, 3.60, 4.16] },
        { n: 550, pb: [25.40, 28.30, 31.20, 34.00, 36.70, 39.40, 42.00, 44.60, 47.10, 49.50, 51.80, 54.10, 56.30, 58.50, 60.50, 62.50, 64.40, 66.20, 67.90], ad: [0.00, 1.51, 1.02, 1.52, 2.03, 2.54, 3.05, 3.56, 4.06, 4.57] },
        { n: 600, pb: [26.70, 29.80, 32.80, 35.70, 38.60, 41.40, 44.10, 46.70, 49.20, 51.70, 54.10, 56.30, 58.50, 60.60, 62.60, 64.50, 66.30, 68.00, 69.50], ad: [0.00, 0.55, 1.11, 1.66, 2.22, 2.77, 3.32, 3.88, 4.43, 4.99] },
        { n: 650, pb: [27.80, 31.00, 34.20, 37.20, 40.20, 43.00, 45.80, 48.40, 51.00, 53.40, 55.80, 58.00, 60.10, 62.10, 64.00, 65.70, 67.30, 68.80, 70.10], ad: [0.00, 0.60, 1.20, 1.80, 2.40, 3.00, 3.60, 4.20, 4.80, 5.40] },
        { n: 700, pb: [28.80, 32.20, 35.40, 38.50, 41.50, 44.40, 47.20, 49.80, 52.30, 54.70, 57.00, 59.10, 61.10, 62.90, 64.60, 66.10, 67.50, 68.60, null], ad: [0.00, 0.65, 1.29, 1.94, 2.59, 3.23, 3.88, 4.52, 5.17, 5.82] },
        { n: 750, pb: [29.60, 33.10, 36.40, 39.50, 42.60, 45.40, 48.20, 50.80, 53.20, 55.50, 57.60, 59.60, 61.40, 63.00, 64.40, 65.60, null, null, null], ad: [0.00, 0.69, 1.39, 2.08, 2.77, 3.46, 4.16, 4.85, 5.54, 6.23] },
        { n: 800, pb: [30.30, 33.80, 37.10, 40.30, 43.30, 46.10, 48.80, 51.30, 53.60, 55.80, 57.70, 59.40, 60.90, 62.20, null, null, null, null, null], ad: [0.00, 0.74, 1.48, 2.22, 2.96, 3.70, 4.43, 5.17, 5.91, 6.65] },
        { n: 850, pb: [30.80, 34.30, 37.60, 40.80, 43.70, 46.50, 49.10, 51.40, 53.50, 55.50, 57.10, 58.60, null, null, null, null, null, null, null], ad: [0.00, 0.79, 1.57, 2.35, 3.14, 3.93, 4.71, 5.49, 6.28, 7.07] },
        { n: 900, pb: [31.00, 34.50, 37.90, 41.00, 43.80, 46.50, 48.90, 51.00, 52.90, 54.60, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.83, 1.66, 2.49, 3.33, 4.16, 4.99, 5.82, 6.65, 7.48] },
        { n: 950, pb: [31.10, 34.60, 37.80, 40.80, 43.60, 46.10, 48.20, 50.10, 51.70, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.88, 1.76, 2.63, 3.51, 4.39, 5.26, 6.14, 7.02, 7.90] },
        { n: 1000, pb: [31.00, 34.40, 37.60, 40.40, 43.00, 45.20, 47.20, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.92, 1.85, 2.77, 3.70, 4.62, 5.54, 6.46, 7.39, 8.31] },
        { n: 1050, pb: [30.60, 34.00, 37.00, 39.70, 42.00, 44.00, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 0.97, 1.94, 2.91, 3.88, 4.85, 5.82, 6.79, 7.76, 8.73] },
        { n: 1100, pb: [30.10, 33.30, 36.10, 38.50, 40.60, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 1.02, 2.03, 3.05, 4.06, 5.08, 6.09, 7.11, 8.13, 9.14] },
        { n: 1150, pb: [29.30, 32.30, 34.90, 37.10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 1.06, 2.13, 3.18, 4.25, 5.31, 6.37, 7.43, 8.50, 9.56] },
        { n: 1200, pb: [28.20, 31.00, 33.40, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 1.11, 2.22, 3.32, 4.43, 5.54, 6.65, 7.76, 8.87, 9.98] },
        { n: 1250, pb: [26.90, 29.50, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 1.16, 2.31, 3.46, 4.62, 5.77, 6.93, 8.08, 9.24, 10.39] },
        { n: 1300, pb: [25.40, 27.60, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 1.20, 2.40, 3.60, 4.80, 6.01, 7.20, 8.40, 9.61, 10.81] },
        { n: 1350, pb: [23.60, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], ad: [0.00, 1.25, 2.50, 3.74, 4.99, 6.24, 7.48, 8.73, 9.98, 11.22] }
      ]
    }
  }
};
