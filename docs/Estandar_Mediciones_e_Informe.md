# Estándar del proyecto: mediciones automáticas y formato de informe

Aprobado por Víctor Barrientos el 17-11-2026. Rige para toda auditoría de PTS: hecha a mano, con los prompts INVICTUM o con PTSCheck.

## 1. Mediciones automáticas

Se hacen con código sobre el archivo entregado (Word o PDF con texto), nunca a ojo ni por la IA. Las metas vienen de la Guía INVICTUM v6 (sección 6.1 y Anexo E) y del perfil del cliente.

| N° | Medición | Cómo se mide | Meta | Criterio |
| --- | --- | --- | --- | --- |
| 1 | Índice INFLESZ en pasos y emergencias | Szigriszt-Pazos: 206,835 − 62,3 × sílabas por palabra − palabras por frase | 65 o más | C7 |
| 2 | INFLESZ de la sección más densa | Misma fórmula, sección por sección | Referencia | C7 |
| 3 | Palabras por frase en los pasos | Promedio | 14 o menos | C7 |
| 4 | Frases de más de 30 palabras | Conteo, con su largo | 0 | C7 |
| 5 | Número de pasos y paso más largo | Pasos numerados; palabras por paso sin su «¿Por qué?» | 10 a 18; ≤ 70 palabras | C4 |
| 6 | Puntos de detención (PARE) | Conteo en la zona de pasos | Uno por paso crítico; Pucobre: 8 a 9 | C4 |
| 7 | Siglas sin glosar | Siglas que no están en el glosario ni explicadas | 0 | C7 |
| 8 | Tratamiento y comillas | Tú o usted; «…» frente a comillas rectas | Un solo tratamiento; «…» | C7 |
| 9 | Claves de la evaluación | Respuestas correctas por letra | Exactamente 2 por letra | C8 |
| 10 | Lista de verificación | Ítems | 20 o menos | C10 |
| 11 | Consultas a la faena | Conteo real frente al declarado | Coinciden | C10 |
| 12 | Formato: fuente, texto base y paleta | XML del Word | Tokens del cliente | C10 |
| 13 | Títulos de sección | Tamaño en el XML | Token del cliente | C10 |
| 14 | Extensión | Páginas | La del cliente | C10 |

Estados: Cumple · Corregir · Menor · Revisar · Densa · No aplica · Informativa. Una medición en «Corregir» pasa a ser brecha menor del criterio indicado.

## 2. Formato de informe (plantilla MTO-005)

1. Ficha: documento, cliente, tipo (1, 2 o 3), criterio de evaluación, fecha y alcance de la lectura.
2. Resumen: puntaje, categoría, fallas graves (de 8), hallazgos (M y m); qué hace bien, por qué no sube de categoría y 3 acciones prioritarias.
3. Puntaje por criterio C1 a C10, con evidencia, elemento obligatorio y puntaje estimado tras corregir.
4. Las 8 fallas graves.
5. Las 14 mediciones.
6. Perfil del cliente y requisitos separados en legal Chile, buenas prácticas internacionales y estándar del cliente.
7. Brechas mayores (M) y menores (m) con texto sugerido listo para pegar.
8. Fortalezas.
9. Limitaciones y siguiente paso.
10. Aviso: «Este informe es un apoyo de consultoría; la aprobación del PTS y la responsabilidad legal siguen siendo de la empresa y de sus profesionales competentes.»
