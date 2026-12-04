/**
 * PTSCheck — Motor de Auditoría
 * Pauta Única INVICTUM v7.3 (2026-11-25)
 * 10 criterios C1–C10 · 100 puntos · 8 fallas graves
 *
 * Fuente maestra: Estándar de Auditoría PTSCheck v7.3
 * INVICTUM SpA · www.ptscheck.com
 */

'use strict';

// ─────────────────────────────────────────────────────────────
// 1. DEFINICIÓN DE LOS 10 CRITERIOS (C1–C10)
// ─────────────────────────────────────────────────────────────

const CRITERIOS = [
  {
    id: 'C1',
    nombre: 'Análisis de riesgo y trazabilidad',
    pts: 10,
    elementoObligatorio: 'Trazabilidad con la matriz IPER/MIPER de la faena',
    tieneFallaGrave: false,
    grupos: [
      {
        id: 'G1.1',
        nombre: 'Identificación de peligros',
        pts: 3,
        conceptos: [
          'ART', 'IPER', 'MIPER', 'análisis de riesgo', 'levantamiento de peligros',
          'peligro por paso', 'identificación de peligros', 'peligros por etapa',
          'evaluación de riesgos', 'Job Hazard Analysis', 'JHA', 'JSA',
          'análisis de trabajo seguro', 'identificar peligros'
        ]
      },
      {
        id: 'G1.2',
        nombre: 'Tipos de energía',
        pts: 3,
        conceptos: [
          'energía eléctrica', 'energía hidráulica', 'energía neumática',
          'energía mecánica', 'energía gravitacional', 'energía química',
          'energía térmica', 'energía cinética', 'energía potencial',
          'presión hidráulica', 'energía almacenada', 'fuente de energía',
          'energía peligrosa', 'MDG 40'
        ]
      },
      {
        id: 'G1.3',
        nombre: 'Trazabilidad',
        pts: 4,
        obligatorio: true, // si ausente → máx 6 pts en C1
        conceptos: [
          'referencia a matriz', 'control trazado', 'MIPER referenciado',
          'control del documento', 'número de ítem IPER', 'trazabilidad',
          'matriz de riesgos', 'ítem IPER', 'código IPER', 'registro MIPER',
          'trazado a la matriz', 'control identificado en IPER'
        ]
      }
    ]
  },
  {
    id: 'C2',
    nombre: 'Riesgos fatales y controles críticos',
    pts: 10,
    elementoObligatorio: 'Un control crítico verificable (sí/no) por cada riesgo fatal',
    tieneFallaGrave: true, // FG-2, FG-3, FG-5, FG-6
    grupos: [
      {
        id: 'G2.1',
        nombre: 'Identificación de riesgo fatal',
        pts: 3,
        conceptos: [
          'riesgo fatal', 'peligro mortal', 'fatalidad potencial', 'accidente grave',
          'energía peligrosa sin control', 'riesgo de muerte', 'potencial fatal',
          'energía no controlada', 'accidente fatal', 'lesión fatal',
          'causa de muerte', 'peligro crítico', 'riesgo crítico'
        ]
      },
      {
        id: 'G2.2',
        nombre: 'Control crítico como pregunta verificable',
        pts: 3,
        obligatorio: true, // si ausente → máx 6 pts en C2; también activa FG-6
        conceptos: [
          '¿se verificó', '¿está instalado', '¿se comprobó', 'pregunta verificable',
          'sí / no', 'sí/no', 'check', '¿verificó', '¿comprobó', '¿instaló',
          '¿bloqueó', '¿probó', '□ Sí', '□ No', 'Sí □', 'No □',
          'control crítico verificable', 'verificar antes de', '¿se aseguró'
        ]
      },
      {
        id: 'G2.3',
        nombre: 'Jerarquía de controles',
        pts: 4,
        conceptos: [
          'eliminación', 'sustitución', 'control de ingeniería', 'barrera dura',
          'control administrativo', 'EPP como último recurso', 'jerarquía de controles',
          'control jerárquico', 'medida de ingeniería', 'barrera física',
          'protección colectiva', 'resguardo', 'EPP no es el único control'
        ]
      }
    ]
  },
  {
    id: 'C3',
    nombre: 'Control de energías',
    pts: 10,
    elementoObligatorio: 'Prueba de energía cero antes de intervenir',
    tieneFallaGrave: true, // FG-1, FG-4, FG-7, FG-8
    noAplica: 'Si la tarea no tiene energía peligrosa, marcar No aplica y recalcular sobre 90 pts.',
    grupos: [
      {
        id: 'G3.1',
        nombre: 'Aislamiento y bloqueo',
        pts: 3,
        conceptos: [
          'bloquear', 'candado', 'LOTO', 'lockout', 'tagout', 'desconexión',
          'aislamiento', 'llave personal', 'bloqueo', 'candado personal',
          'bloquear y etiquetar', 'bloqueo de energía', 'punto de aislamiento',
          'interruptor bloqueado', 'válvula bloqueada', 'candado de seguridad'
        ]
      },
      {
        id: 'G3.2',
        nombre: 'Prueba de energía cero',
        pts: 4,
        obligatorio: true, // si ausente → máx 6 pts en C3; también activa FG-1
        conceptos: [
          'prueba de energía cero', 'verificar ausencia de energía',
          'comprobar desenergización', 'testar', 'prueba de potencia',
          'energía cero', 'verificación de energía cero', 'probar energía cero',
          'confirmar energía cero', 'ausencia de energía', 'energía residual verificada',
          'intentar arrancar', 'verificar que no arranca', 'try start'
        ]
      },
      {
        id: 'G3.3',
        nombre: 'Gestión del bloqueo',
        pts: 3,
        conceptos: [
          'energía residual', 'liberación', 'cambio de turno', 'bloqueo grupal',
          'candado secundario', 'candado abandonado', 'múltiples candados',
          'hasp', 'portacandados grupal', 'retirar candado', 'protocolo de retiro',
          'cambio de guardia con candado', 'entrante pone candado'
        ]
      }
    ]
  },
  {
    id: 'C4',
    nombre: 'Paso a paso y puntos de detención',
    pts: 10,
    elementoObligatorio: 'Puntos de detención explícitos en los pasos críticos',
    tieneFallaGrave: false,
    grupos: [
      {
        id: 'G4.1',
        nombre: 'Estructura del paso',
        pts: 3,
        conceptos: [
          'verbo de acción', 'una acción por paso', 'secuencia', 'cronológico',
          'numerado', 'paso numerado', 'etapa numerada', 'acción específica',
          'instrucción clara', 'pasos ordenados', 'procedimiento secuencial'
        ]
      },
      {
        id: 'G4.2',
        nombre: 'Puntos de detención',
        pts: 4,
        obligatorio: true, // si ausente → máx 6 pts en C4
        conceptos: [
          'no iniciar si', 'detener si', 'punto de detención', 'antes de continuar verificar',
          'NO PROCEDER', 'STOP', 'PARAR si', 'no continuar si', 'detener la tarea',
          'suspender si', 'pausar si', 'punto de parada', 'verificar antes de continuar',
          'hold point', 'punto de verificación'
        ]
      },
      {
        id: 'G4.3',
        nombre: 'Derecho a interrumpir',
        pts: 3,
        conceptos: [
          'derecho a interrumpir', 'derecho a detener', 'peligro inminente',
          'art. 18', 'artículo 18', 'puede negarse', 'DS 44 art 18',
          'D.S. 44 art. 18', 'derecho a negarse', 'derecho a parar',
          'interrumpir la tarea', 'detener la faena'
        ]
      }
    ]
  },
  {
    id: 'C5',
    nombre: 'Requisitos de mantenimiento',
    pts: 10,
    elementoObligatorio: 'Devolución a servicio verificada',
    tieneFallaGrave: false,
    grupos: [
      {
        id: 'G5.1',
        nombre: 'Permisos de trabajo',
        pts: 3,
        conceptos: [
          'permiso de trabajo', 'PT', 'permiso en caliente', 'permiso de excavación',
          'autorización escrita', 'permiso de trabajo caliente', 'permiso especial',
          'permiso de trabajo eléctrico', 'hot work permit', 'work permit'
        ]
      },
      {
        id: 'G5.2',
        nombre: 'Requisitos específicos de la tarea',
        pts: 3,
        conceptos: [
          'neumático', 'par dual', 'desinflar', 'espacio confinado', 'vigía',
          'medición de atmósfera', 'trabajo en altura', 'equipo móvil', 'arnés',
          'línea de vida', 'andamio', 'plataforma elevadora', 'gato hidráulico',
          'soporte mecánico', 'tope de seguridad', 'cuña de seguridad'
        ]
      },
      {
        id: 'G5.3',
        nombre: 'Devolución a servicio',
        pts: 4,
        obligatorio: true, // si ausente → máx 6 pts en C5
        conceptos: [
          'devolución a servicio', 'retorno a operación', 'prueba funcional',
          'limpiar área', 'retirar herramientas', 'confirmar operatividad',
          'devolver a operación', 'verificar funcionamiento', 'prueba de arranque',
          'devolución al operador', 'entrega a operaciones', 'retiro de bloqueos'
        ]
      }
    ]
  },
  {
    id: 'C6',
    nombre: 'Marco legal verificado',
    pts: 10,
    elementoObligatorio: 'Ninguna cita legal errónea o norma derogada',
    tieneFallaGrave: false,
    grupos: [
      {
        id: 'G6.1',
        nombre: 'Legislación chilena vigente',
        pts: 4,
        conceptos: [
          'Ley 16.744', 'D.S. 44', 'DS 44', 'D.S. 132', 'DS 132',
          'D.S. 594', 'DS 594', 'SERNAGEOMIN', 'SUSESO', 'art. 76',
          'artículo 76', 'D.S. 101', 'Código del Trabajo', 'art. 184',
          'artículo 184', '184 bis', 'D.S. 76', 'Ley 20.123'
        ]
      },
      {
        id: 'G6.2',
        nombre: 'Estándares del cliente',
        pts: 3,
        conceptos: [
          'ECF', 'estándar de riesgo fatal', 'reglamento de bloqueo',
          'especificación del cliente', 'norma corporativa', 'estándar corporativo',
          'procedimiento del cliente', 'regla de vida', 'regla de oro',
          'estándar de faena', 'manual del equipo'
        ]
      },
      {
        id: 'G6.3',
        nombre: 'Coherencia y vigencia',
        pts: 3,
        conceptos: [
          'vigente', 'cita verificada', 'artículo correcto', 'vigente desde',
          'actualizado', 'versión vigente', 'decreto vigente', 'norma vigente'
        ],
        // Penalización: si aparecen normas derogadas → máx 6 pts en C6
        normativasDerogadas: ['D.S. 40', 'DS 40', 'D.S. 54', 'DS 54', 'D.S. 40/1969', 'D.S. 54/1969']
      }
    ]
  },
  {
    id: 'C7',
    nombre: 'Legibilidad y personal nuevo',
    pts: 10,
    elementoObligatorio: 'Restricción explícita para personal nuevo o de baja experiencia',
    tieneFallaGrave: false,
    grupos: [
      {
        id: 'G7.1',
        nombre: 'Legibilidad',
        pts: 3,
        conceptos: [
          'frase corta', 'lenguaje simple', 'glosario', 'siglas definidas',
          '¿por qué?', 'nota de la tarea', 'lenguaje claro', 'palabras simples',
          'definición de términos', 'abreviatura', 'se define como', 'significa'
        ]
      },
      {
        id: 'G7.2',
        nombre: 'Personal nuevo o baja experiencia',
        pts: 4,
        obligatorio: true, // si ausente → máx 6 pts en C7
        conceptos: [
          'personal nuevo', 'baja experiencia', 'acompañamiento', 'primer vez',
          'mentoring', 'período de aprendizaje', 'trabajador nuevo', 'recién ingresado',
          'sin experiencia', 'primera ejecución', 'nuevo en la tarea',
          'operador sin experiencia', 'trabajador no calificado'
        ]
      },
      {
        id: 'G7.3',
        nombre: 'Errores típicos',
        pts: 3,
        conceptos: [
          'errores típicos', 'error frecuente', 'equivocación común',
          'precaución del novato', 'error habitual', 'error common',
          'mistake', 'pitfall', 'advertencia', 'cuidado con', 'no confundir'
        ]
      }
    ]
  },
  {
    id: 'C8',
    nombre: 'Roles, competencias, difusión y evaluación',
    pts: 10,
    elementoObligatorio: 'Registro del supervisor antes de autorizar la tarea',
    tieneFallaGrave: false,
    grupos: [
      {
        id: 'G8.1',
        nombre: 'Roles y competencias',
        pts: 3,
        conceptos: [
          'rol autorizado', 'competencia', 'certificación', 'aptitud', 'habilitado',
          'calificado', 'contratista', 'cargo autorizado', 'perfil de cargo',
          'requisito de competencia', 'experiencia requerida', 'especialista'
        ]
      },
      {
        id: 'G8.2',
        nombre: 'Difusión',
        pts: 3,
        conceptos: [
          'acta de difusión', 'firma', 'declaración', 'comprendió', 'pudo preguntar',
          'difusión antes de', 'capacitación', 'entrenamiento', 'charla',
          'reunión de seguridad', 'difundir el procedimiento', 'declaración firmada'
        ]
      },
      {
        id: 'G8.3',
        nombre: 'Evaluación y autorización del supervisor',
        pts: 4,
        obligatorio: true, // si ausente → máx 6 pts en C8
        conceptos: [
          'evaluación', 'nota mínima', '8/10', 'supervisor verifica',
          'supervisor registra', 'pre-tarea', 'autorización escrita',
          'verificación previa', 'firma del supervisor', 'autoriza el supervisor',
          'verificar antes de iniciar', 'D.S. 44 art. 72', 'art. 72'
        ]
      }
    ]
  },
  {
    id: 'C9',
    nombre: 'Emergencias y accidente grave',
    pts: 10,
    elementoObligatorio: 'Bloque explícito de protocolo para accidente grave o fatal',
    tieneFallaGrave: false,
    grupos: [
      {
        id: 'G9.1',
        nombre: 'Respuesta de emergencia',
        pts: 3,
        conceptos: [
          'emergencia', 'rescate', 'primeros auxilios', 'evacuación',
          'punto de encuentro', 'número de emergencia', 'teléfono de emergencia',
          'kit de primeros auxilios', 'AED', 'RCP', 'área de evacuación'
        ]
      },
      {
        id: 'G9.2',
        nombre: 'Accidente grave o fatal',
        pts: 4,
        obligatorio: true, // si ausente → máx 6 pts en C9
        conceptos: [
          'accidente grave', 'accidente fatal', 'sitio intacto', 'no alterar',
          'testigos', 'no mover al accidentado', 'preservar evidencia',
          'no alterar la escena', 'anotar testigos', 'no borrar registros'
        ]
      },
      {
        id: 'G9.3',
        nombre: 'Notificaciones y registros',
        pts: 3,
        conceptos: [
          'SERNAGEOMIN', 'SUSESO', '600 42 000 22', 'DIAT', '24 horas',
          'informe técnico', 'entrega de registros', 'suspensión de faena',
          'notificar', 'D.S. 132 art. 77', 'D.S. 101 art. 71',
          'Inspección del Trabajo', 'SEREMI'
        ]
      }
    ]
  },
  {
    id: 'C10',
    nombre: 'Control documental y mejora',
    pts: 10,
    elementoObligatorio: 'Dueño del documento y fecha de próxima revisión',
    tieneFallaGrave: false,
    grupos: [
      {
        id: 'G10.1',
        nombre: 'Identificación documental',
        pts: 4,
        obligatorio: true, // si ausente → máx 6 pts en C10
        conceptos: [
          'código', 'versión', 'dueño', 'fecha de emisión', 'próxima revisión',
          'revisado por', 'aprobado por', 'elaborado por', 'número de documento',
          'rev.', 'rev. 0', 'fecha de revisión', 'owner', 'document owner'
        ]
      },
      {
        id: 'G10.2',
        nombre: 'Lista de verificación',
        pts: 3,
        conceptos: [
          'checklist', 'lista de verificación', 'check list', 'ítem de verificación',
          'lista de control', 'lista de chequeo', 'verificación de campo',
          'formulario de verificación', '□', '☐', 'marcar con X'
        ]
      },
      {
        id: 'G10.3',
        nombre: 'Control de cambios',
        pts: 3,
        conceptos: [
          'control de cambios', 'historial de revisiones', 'motivo de revisión',
          'gestión del cambio', 'desviación autorizada', 'revisión periódica',
          'actualización', 'nueva versión', 'gatillo de revisión',
          'modificación', 'cambio de versión'
        ]
      }
    ]
  }
];

// ─────────────────────────────────────────────────────────────
// 2. LAS 8 FALLAS GRAVES
// ─────────────────────────────────────────────────────────────

const FALLAS_GRAVES = [
  {
    id: 'FG-1',
    criterio: 'C3',
    descripcion: 'Intervención con energía peligrosa sin aislamiento completo o sin prueba de energía cero.',
    detalle: 'Control crítico exigido por D.S. 132 arts. 52–53; D.S. 44 art. 10; OSHA 1910.147; CSA Z460:20.',
    // Se activa cuando: hay energía peligrosa (G3.1 presente) pero G3.2 (prueba energía cero) está ausente
    detectar: (texto, puntajes) => {
      const hayEnergia = tieneConceptos(texto, CRITERIOS[2].grupos[0].conceptos); // G3.1
      const hayPrueba = tieneConceptos(texto, CRITERIOS[2].grupos[1].conceptos);  // G3.2
      return hayEnergia && !hayPrueba;
    }
  },
  {
    id: 'FG-2',
    criterio: 'C2',
    descripcion: 'El EPP es el único control frente a un riesgo fatal (sin controles de ingeniería ni barreras duras).',
    detalle: 'D.S. 44 art. 9 (jerarquía de prelación); ICMM Critical Controls.',
    detectar: (texto) => {
      const soloEpp = /EPP\s+(es\s+el\s+único|como\s+único|es\s+suficiente|es\s+el\s+control)/i.test(texto);
      const hayJerarquia = tieneConceptos(texto, CRITERIOS[1].grupos[2].conceptos); // G2.3
      const hayRiesgoFatal = tieneConceptos(texto, CRITERIOS[1].grupos[0].conceptos); // G2.1
      return hayRiesgoFatal && soloEpp && !hayJerarquia;
    }
  },
  {
    id: 'FG-3',
    criterio: 'C2',
    descripcion: 'Trabajo bajo carga suspendida o izaje sin identificar soporte mecánico certificado.',
    detalle: 'D.S. 132 art. 46.',
    detectar: (texto) => {
      const hayCarga = /carga suspendida|izaje|grúa|tecle|puente grúa|levante|izar|elevar carga|maniobra de izaje/i.test(texto);
      const haySoporte = /soporte mecánico|soporte certificado|tope de seguridad|caballete|cuña|bloque mecánico|apoyo certificado/i.test(texto);
      return hayCarga && !haySoporte;
    }
  },
  {
    id: 'FG-4',
    criterio: 'C3',
    descripcion: 'Desmontaje de rueda sin indicar desinflado completo del par dual.',
    detalle: 'Estándar INVICTUM — neumáticos equipo minero pesado.',
    detectar: (texto) => {
      const hayRueda = /rueda|neumático|llanta|desmontaje de rueda|cambio de rueda|cambio de neumático/i.test(texto);
      const hayDesinflado = /desinflar|desinflado|presión cero|liberar presión|vaciar aire|par dual/i.test(texto);
      return hayRueda && !hayDesinflado;
    }
  },
  {
    id: 'FG-5',
    criterio: 'C2',
    descripcion: 'Ingreso a espacio confinado sin medición previa de atmósfera ni vigía designado.',
    detalle: 'D.S. 132 art. 55; D.S. 594.',
    detectar: (texto) => {
      const hayEC = /espacio confinado|recinto confinado|confined space/i.test(texto);
      const hayMedicion = /medición de atmósfera|detector de gas|medidor de oxígeno|atmosfera verificada|vigía/i.test(texto);
      return hayEC && !hayMedicion;
    }
  },
  {
    id: 'FG-6',
    criterio: 'C2',
    descripcion: 'Tarea con riesgo fatal sin identificar ningún control crítico verificable (pregunta sí/no).',
    detalle: 'D.S. 44 art. 9; ICMM Critical Control Management.',
    // Se activa cuando hay riesgo fatal identificado pero NO hay controles críticos verificables
    detectar: (texto) => {
      const hayRiesgoFatal = tieneConceptos(texto, CRITERIOS[1].grupos[0].conceptos); // G2.1
      const hayControlVerificable = tieneConceptos(texto, CRITERIOS[1].grupos[1].conceptos); // G2.2
      return hayRiesgoFatal && !hayControlVerificable;
    }
  },
  {
    id: 'FG-7',
    criterio: 'C3',
    descripcion: 'Tarjeta de advertencia sin candado como única protección del ejecutante, cuando el punto de intervención admite candado.',
    detalle: 'D.S. 132 art. 52; CSA Z460:20; OSHA 1910.147. La tarjeta "Fuera de Servicio" nunca protege al ejecutante ni reemplaza un candado.',
    detectar: (texto) => {
      const hayTagSolo = /tarjeta\s+(como\s+único\s+control|sin\s+candado|fuera\s+de\s+servicio\s+como\s+único)|solo\s+tarjeta|únicamente\s+tarjeta|tagout\s+sin\s+lockout/i.test(texto);
      const hayCandado = /candado|lockout|bloqueo con candado|LOTO/i.test(texto);
      // FG-7 se activa si hay tagout mencionado sin ningún lockout
      const hayTagout = /tagout|tarjeta|fuera de servicio|etiqueta de seguridad/i.test(texto);
      return hayTagout && !hayCandado;
    }
  },
  {
    id: 'FG-8',
    criterio: 'C3',
    descripcion: 'Permiso de trabajo con equipo energizado utilizado para autorizar cambio de componentes.',
    detalle: 'QGN02; D.S. 44 art. 10. El permiso de trabajo energizado solo aplica para ajuste o diagnóstico, nunca para cambio de partes.',
    detectar: (texto) => {
      const hayPermiso = /permiso de trabajo.{0,30}energizado|energized work permit|permiso.{0,20}equipo energizado/i.test(texto);
      const hayCambioPartes = /cambio de.{0,20}(partes?|componentes?|piezas?)|reemplazar.{0,20}(partes?|componentes?)/i.test(texto);
      return hayPermiso && hayCambioPartes;
    }
  }
];

// ─────────────────────────────────────────────────────────────
// 3. UTILIDADES DE ANÁLISIS SEMÁNTICO
// ─────────────────────────────────────────────────────────────

/**
 * Verifica si el texto contiene al menos uno de los conceptos dados.
 * Búsqueda insensible a mayúsculas y acentos.
 */
function tieneConceptos(texto, conceptos) {
  const textoNorm = normalizar(texto);
  return conceptos.some(c => textoNorm.includes(normalizar(c)));
}

/**
 * Cuenta cuántos conceptos del grupo están presentes en el texto.
 * Retorna proporción 0–1.
 */
function proporcionConceptos(texto, conceptos) {
  const textoNorm = normalizar(texto);
  const encontrados = conceptos.filter(c => textoNorm.includes(normalizar(c)));
  return encontrados.length / conceptos.length;
}

/**
 * Normaliza texto: minúsculas, sin acentos, espacios simples.
 */
function normalizar(str) {
  return str.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ─────────────────────────────────────────────────────────────
// 4. MOTOR DE PUNTUACIÓN POR CRITERIO
// ─────────────────────────────────────────────────────────────

/**
 * Evalúa un criterio contra el texto del PTS.
 * Retorna { puntaje, maxPts, gruposDetalle, elementoObligatorioPresente }
 */
function evaluarCriterio(criterio, texto) {
  let puntajeTotal = 0;
  const gruposDetalle = [];
  let elementoObligatorioPresente = true;

  for (const grupo of criterio.grupos) {
    const proporcion = proporcionConceptos(texto, grupo.conceptos);

    // Escala de puntuación por grupo:
    // ≥0.3 de conceptos presentes → puntaje completo
    // ≥0.15 → 60% del puntaje
    // ≥0.05 → 30% del puntaje
    // 0 → 0
    let ptsGrupo = 0;
    if (proporcion >= 0.30) {
      ptsGrupo = grupo.pts;
    } else if (proporcion >= 0.15) {
      ptsGrupo = Math.round(grupo.pts * 0.6);
    } else if (proporcion >= 0.05) {
      ptsGrupo = Math.round(grupo.pts * 0.3);
    }

    // Verificar penalización por normas derogadas (C6 / G6.3)
    if (grupo.normativasDerogadas) {
      const textoNorm = normalizar(texto);
      const hayDerogada = grupo.normativasDerogadas.some(n => textoNorm.includes(normalizar(n)));
      if (hayDerogada) {
        elementoObligatorioPresente = false; // activa techo de 6 pts
      }
    }

    // Marcar elemento obligatorio como ausente si corresponde
    if (grupo.obligatorio && proporcion < 0.05) {
      elementoObligatorioPresente = false;
    }

    puntajeTotal += ptsGrupo;

    gruposDetalle.push({
      id: grupo.id,
      nombre: grupo.nombre,
      ptsObtenidos: ptsGrupo,
      ptsMaximos: grupo.pts,
      proporcion: Math.round(proporcion * 100),
      obligatorio: !!grupo.obligatorio,
      cumpleObligatorio: grupo.obligatorio ? proporcion >= 0.05 : true
    });
  }

  // Aplicar techo si elemento obligatorio está ausente
  const maxPermitido = elementoObligatorioPresente ? criterio.pts : 6;
  if (puntajeTotal > maxPermitido) {
    puntajeTotal = maxPermitido;
  }

  return {
    id: criterio.id,
    nombre: criterio.nombre,
    ptsMaximos: criterio.pts,
    ptsObtenidos: Math.min(puntajeTotal, maxPermitido),
    maxPermitido,
    elementoObligatorioPresente,
    gruposDetalle
  };
}

// ─────────────────────────────────────────────────────────────
// 5. DETECCIÓN DE FALLAS GRAVES
// ─────────────────────────────────────────────────────────────

function detectarFallasGraves(texto, puntajesCriterios) {
  const fallasDetectadas = [];
  for (const fg of FALLAS_GRAVES) {
    if (fg.detectar(texto, puntajesCriterios)) {
      fallasDetectadas.push({ id: fg.id, criterio: fg.criterio, descripcion: fg.descripcion, detalle: fg.detalle });
    }
  }
  return fallasDetectadas;
}

// ─────────────────────────────────────────────────────────────
// 6. FUNCIÓN PRINCIPAL DE AUDITORÍA
// ─────────────────────────────────────────────────────────────

/**
 * Audita el texto de un PTS con la Pauta Única INVICTUM v7.3.
 * @param {string} texto — texto completo del PTS
 * @param {string} tipo — 'completa' | 'fallas'
 * @returns {object} resultado completo de auditoría
 */
function auditarPTS(texto, tipo = 'completa') {
  const resultadoCriterios = [];
  let puntajeTotal = 0;

  // Si es solo fallas graves, saltamos la evaluación de criterios
  if (tipo === 'fallas') {
    const fallasDetectadas = detectarFallasGraves(texto, []);
    return {
      tipo,
      version: '7.3',
      puntaje: null,
      categoria: 'D',
      tieneFallaGrave: fallasDetectadas.length > 0,
      fallasGraves: fallasDetectadas,
      criterios: [],
      hallazgos: generarHallazgosDeFallas(fallasDetectadas)
    };
  }

  // Auditoría completa: evaluar los 10 criterios
  for (const criterio of CRITERIOS) {
    const resultado = evaluarCriterio(criterio, texto);
    resultadoCriterios.push(resultado);
    puntajeTotal += resultado.ptsObtenidos;
  }

  // Detectar fallas graves
  const puntajesMap = {};
  resultadoCriterios.forEach(r => { puntajesMap[r.id] = r.ptsObtenidos; });
  const fallasDetectadas = detectarFallasGraves(texto, puntajesMap);

  // Aplicar regla de falla grave: máx 49 puntos
  const tieneFallaGrave = fallasDetectadas.length > 0;
  if (tieneFallaGrave && puntajeTotal > 49) {
    puntajeTotal = 49;
  }

  // Categoría final
  const categoria = calcularCategoria(puntajeTotal, tieneFallaGrave);

  // Generar hallazgos
  const hallazgos = generarHallazgos(resultadoCriterios, fallasDetectadas);

  return {
    tipo,
    version: '7.3',
    puntaje: puntajeTotal,
    categoria,
    tieneFallaGrave,
    fallasGraves: fallasDetectadas,
    criterios: resultadoCriterios,
    hallazgos
  };
}

// ─────────────────────────────────────────────────────────────
// 7. CATEGORÍA Y HALLAZGOS
// ─────────────────────────────────────────────────────────────

function calcularCategoria(puntaje, tieneFallaGrave) {
  if (tieneFallaGrave) return 'D';
  if (puntaje >= 85) return 'A';
  if (puntaje >= 70) return 'B';
  if (puntaje >= 50) return 'C';
  return 'D';
}

const MENSAJES_HALLAZGO = {
  'C1_G1.1': { tipo: 'MEJORA CRÍTICA', texto: 'No se detecta una ART o análisis de riesgos de la tarea previo a la ejecución.' },
  'C1_G1.2': { tipo: 'MEJORA CRÍTICA', texto: 'No se identifican los tipos de energía peligrosa presentes en la tarea.' },
  'C1_G1.3': { tipo: 'MEJORA CRÍTICA', texto: 'No se incluye trazabilidad con la matriz IPER/MIPER de la faena.' },
  'C2_G2.1': { tipo: 'MEJORA CRÍTICA', texto: 'No se identifican explícitamente los riesgos fatales de la tarea.' },
  'C2_G2.2': { tipo: 'MEJORA CRÍTICA', texto: 'Los controles críticos no están redactados como preguntas verificables (sí/no).' },
  'C2_G2.3': { tipo: 'MEJORA REQUERIDA', texto: 'No se aplica la jerarquía de controles (eliminación > ingeniería > EPP).' },
  'C3_G3.1': { tipo: 'MEJORA CRÍTICA', texto: 'No se indica el procedimiento de bloqueo y aislamiento de energías (LOTO).' },
  'C3_G3.2': { tipo: 'MEJORA CRÍTICA', texto: 'No se indica prueba de energía cero antes de intervenir el equipo.' },
  'C3_G3.3': { tipo: 'MEJORA REQUERIDA', texto: 'No se indica uso de candado personal por cada ejecutante como control de energía.' },
  'C4_G4.1': { tipo: 'MEJORA REQUERIDA', texto: 'Los pasos no tienen verbo de acción claro o no están ordenados cronológicamente.' },
  'C4_G4.2': { tipo: 'MEJORA CRÍTICA', texto: 'No se definen puntos de detención ("no iniciar si…") en los pasos críticos.' },
  'C4_G4.3': { tipo: 'MEJORA REQUERIDA', texto: 'No se menciona el derecho del trabajador a interrumpir ante peligro inminente (D.S. 44 art. 18).' },
  'C5_G5.1': { tipo: 'OPORTUNIDAD', texto: 'No se mencionan prerrequisitos o permisos de trabajo necesarios para iniciar la tarea.' },
  'C5_G5.2': { tipo: 'MEJORA REQUERIDA', texto: 'No se incluyen los requisitos específicos de mantenimiento que aplican a la tarea.' },
  'C5_G5.3': { tipo: 'MEJORA REQUERIDA', texto: 'No se describe el procedimiento de devolución a servicio del equipo intervenido.' },
  'C6_G6.1': { tipo: 'MEJORA REQUERIDA', texto: 'No hace referencia a normativa legal aplicable (D.S. 132, D.S. 44, Ley 16.744).' },
  'C6_G6.2': { tipo: 'OPORTUNIDAD', texto: 'No se referencian estándares corporativos del cliente.' },
  'C6_G6.3': { tipo: 'MEJORA REQUERIDA', texto: 'No indica fecha de vigencia, control de cambios ni gatillos de revisión periódica.' },
  'C7_G7.1': { tipo: 'MEJORA REQUERIDA', texto: 'El documento usa terminología técnica sin glosario de siglas y abreviaturas.' },
  'C7_G7.2': { tipo: 'MEJORA CRÍTICA', texto: 'No se especifican restricciones ni acompañamiento para personal nuevo o sin experiencia.' },
  'C7_G7.3': { tipo: 'OPORTUNIDAD', texto: 'No se describen errores típicos de quienes ejecutan la tarea por primera vez.' },
  'C8_G8.1': { tipo: 'MEJORA CRÍTICA', texto: 'No se especifican las competencias o experiencia requerida del ejecutante.' },
  'C8_G8.2': { tipo: 'MEJORA REQUERIDA', texto: 'No se indica proceso de difusión con declaración firmada de comprensión.' },
  'C8_G8.3': { tipo: 'MEJORA CRÍTICA', texto: 'No indica que el supervisor verifica y registra antes de autorizar la tarea (D.S. 44 art. 72).' },
  'C9_G9.1': { tipo: 'MEJORA REQUERIDA', texto: 'No define punto de encuentro o zona segura de evacuación ante emergencia.' },
  'C9_G9.2': { tipo: 'MEJORA CRÍTICA', texto: 'No incluye bloque de protocolo para accidente grave o fatal (sitio intacto, testigos, no alterar).' },
  'C9_G9.3': { tipo: 'MEJORA REQUERIDA', texto: 'No incluye notificaciones requeridas ante accidente grave (SERNAGEOMIN, SUSESO, DIAT 24 h).' },
  'C10_G10.1': { tipo: 'MEJORA REQUERIDA', texto: 'No indica dueño del documento ni fecha de próxima revisión.' },
  'C10_G10.2': { tipo: 'MEJORA REQUERIDA', texto: 'No incluye lista de verificación (checklist) de los controles del procedimiento.' },
  'C10_G10.3': { tipo: 'MEJORA REQUERIDA', texto: 'No incluye historial de control de cambios ni gatillos de revisión.' }
};

function generarHallazgos(criteriosResultado, fallasDetectadas) {
  const hallazgos = [];

  // Primero las fallas graves
  for (const fg of fallasDetectadas) {
    hallazgos.push({
      tipo: 'FALLA GRAVE',
      id: fg.id,
      criterio: fg.criterio,
      texto: fg.descripcion,
      detalle: fg.detalle
    });
  }

  // Luego los hallazgos por grupo
  for (const criterio of criteriosResultado) {
    for (const grupo of criterio.gruposDetalle) {
      if (grupo.ptsObtenidos < grupo.ptsMaximos) {
        const key = `${criterio.id}_${grupo.id}`;
        const msg = MENSAJES_HALLAZGO[key];
        if (msg) {
          hallazgos.push({
            tipo: msg.tipo,
            criterio: criterio.id,
            grupo: grupo.id,
            texto: msg.texto
          });
        }
      }
    }

    // Hallazgo por elemento obligatorio ausente
    if (!criterio.elementoObligatorioPresente) {
      const criterioBase = CRITERIOS.find(c => c.id === criterio.id);
      if (criterioBase) {
        hallazgos.push({
          tipo: 'MEJORA CRÍTICA',
          criterio: criterio.id,
          texto: `Elemento obligatorio ausente: ${criterioBase.elementoObligatorio}. Puntaje máximo limitado a 6/10.`
        });
      }
    }
  }

  // Deduplicar
  const vistos = new Set();
  return hallazgos.filter(h => {
    const key = h.id || `${h.criterio}_${h.grupo}_${h.texto}`;
    if (vistos.has(key)) return false;
    vistos.add(key);
    return true;
  });
}

function generarHallazgosDeFallas(fallasDetectadas) {
  return fallasDetectadas.map(fg => ({
    tipo: 'FALLA GRAVE',
    id: fg.id,
    criterio: fg.criterio,
    texto: fg.descripcion,
    detalle: fg.detalle
  }));
}

// ─────────────────────────────────────────────────────────────
// 8. EXPORTAR
// ─────────────────────────────────────────────────────────────

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { auditarPTS, CRITERIOS, FALLAS_GRAVES, tieneConceptos, normalizar };
}
