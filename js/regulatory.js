/*
 * Matriz regulatoria configurable (v48.17).
 *
 * No es una política regulatoria. Es el inventario de los controles que la herramienta aplica hoy, más unas propuestas de revisión humana,
 * cada uno con su clase, riesgo, condición, evidencia, estado de validación, versión, fecha de revisión y aprobador.
 * Ninguna entrada está validada: el aprobador queda vacío hasta que el responsable regulatorio la revise.
 *
 * - Los controles que ya existen (listas RED, COS_CLAIM, COS_MED, AMBER, ACC_AMBER, DIS_AMBER y las confirmaciones OTC y de empaque)
 *   se leen de logic.js: no se copian ni se duplican, y su comportamiento no cambia.
 * - Las entradas «propuesta» solo producen avisos de revisión humana (regla REG-002). No bloquean nada.
 * - La IA no interviene: nunca decide receta, OTC, principio activo, concentración ni autorización de una afirmación.
 * Determinista y sin DOM: funciona en el navegador (window.FichasRegulatory) y en Node.
 */
(function (root) {
'use strict';
const F = (typeof module !== 'undefined' && module.exports) ? require('./logic.js') : root.Fichas;

const VERSION = '2';
const REVISADO = '2026-12-16';
const CLASES = {
  prohibida: 'Afirmación prohibida',
  permitida: 'Afirmación permitida',
  condicionada: 'Condicionada a evidencia o confirmación',
  revision: 'Requiere revisión humana',
  identificativa: 'Información comercial o identificativa'
};
const ESTADOS = {
  inicial: 'Control inicial en uso, sin validar por el responsable regulatorio',
  propuesta: 'Propuesta de revisión, sin validar',
  validada: 'Validada por el responsable regulatorio'
};
const PERFILES = {
  'med-receta': 'Medicamento de receta',
  'med-otc': 'Medicamento OTC (confirmado)',
  'med-sin-clasificar': 'Medicamento sin clasificar (receta no exigida u OTC sin confirmar)',
  sup: 'Suplemento alimenticio',
  beb: 'Bebidas e hidratación (incluye nutrición especializada: la herramienta no la distingue de otras bebidas)',
  cos: 'Dermocosmético / cosmético',
  dis: 'Dispositivo médico',
  hig: 'Cuidado personal e higiene',
  acc: 'Accesorio o producto general'
};
/* Perfil regulatorio de una ficha. Sale de datos capturados por una persona; nunca lo decide la IA. */
function perfilOf(catId, v) {
  v = v || {};
  if (catId !== 'med') return PERFILES[catId] ? catId : '';
  if (v.otc === 'si') return 'med-otc';
  return v.receta === 'si' ? 'med-receta' : 'med-sin-clasificar';
}

const TIPO_POR_TERMINO = {
  cura: 'curación', elimina: 'efecto absoluto', previene: 'prevención de enfermedades', garantiza: 'garantía de resultado',
  '100% efectivo': 'eficacia absoluta', 'el mejor': 'comparación o superlativo', 'sin efectos secundarios': 'seguridad absoluta', sustituye: 'sustitución de tratamiento'
};
const e = o => Object.assign({ categorias: 'todas', riesgo: 'medio', condicion: '', evidencia: '', restriccion: '', patron: null, estado: 'inicial', version: VERSION, revisado: REVISADO, aprobador: null, activa: true }, o);

let cache = null;
function matrix() {
  if (cache) return cache;
  const m = [];
  /* Prohibidas: ya aplicadas por lint() y por el filtro de preguntas frecuentes. */
  (F.RED || []).filter(([, , k]) => k === 'claim').forEach(([re, name], i) => m.push(e({
    id: `REG-P-${String(i + 1).padStart(3, '0')}`, clase: 'prohibida', tipoAfirmacion: TIPO_POR_TERMINO[name] || 'promesa', termino: name, patron: re, riesgo: 'alto',
    restriccion: 'No se publica; se avisa en la evaluación y en el CSV de Magento.', origen: 'logic.js: RED', aplicadaEn: 'lint (CON-010, CLM-001), faqClaim, ALT-004'
  })));
  (F.COS_CLAIM || []).forEach(([re, name], i) => m.push(e({
    id: `REG-C-${String(i + 1).padStart(3, '0')}`, categorias: ['cos', 'hig'], clase: 'prohibida', tipoAfirmacion: 'promesa absoluta de protección', termino: name, patron: re, riesgo: 'alto',
    restriccion: 'Cosméticos: sin promesas absolutas de protección.', origen: 'logic.js: COS_CLAIM', aplicadaEn: 'lint (solo cosméticos), faqClaim (cosméticos e higiene)'
  })));
  (F.COS_MED || []).forEach(([re, name], i) => m.push(e({
    id: `REG-M-${String(i + 1).padStart(3, '0')}`, categorias: ['cos', 'hig'], clase: 'prohibida', tipoAfirmacion: 'acción propia de medicamento', termino: name, patron: re, riesgo: 'alto',
    restriccion: 'Cosméticos e higiene: no se atribuyen acciones de medicamentos.', origen: 'logic.js: COS_MED', aplicadaEn: 'lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene)'
  })));
  (F.AMBER || []).forEach(([re, name], i) => m.push(e({
    id: `REG-A-${String(i + 1).padStart(3, '0')}`, clase: 'condicionada', tipoAfirmacion: 'beneficio que requiere respaldo', termino: name, patron: re, riesgo: 'medio',
    condicion: 'Solo si el empaque o la ficha de origen lo declara.', evidencia: 'Empaque o ficha de origen.', origen: 'logic.js: AMBER', aplicadaEn: 'lint (CON-012)'
  })));
  (F.ACC_AMBER || []).forEach(([re, name], i) => m.push(e({
    id: `REG-X-${String(i + 1).padStart(3, '0')}`, categorias: ['acc'], clase: 'condicionada', tipoAfirmacion: 'beneficio que requiere respaldo', termino: name, patron: re, riesgo: 'medio',
    condicion: 'Solo si el empaque lo declara.', evidencia: 'Empaque.', origen: 'logic.js: ACC_AMBER', aplicadaEn: 'lint (CON-012)'
  })));
  (F.DIS_AMBER || []).forEach(([re, name], i) => m.push(e({
    id: `REG-D-${String(i + 1).padStart(3, '0')}`, categorias: ['dis'], clase: 'condicionada', tipoAfirmacion: 'afirmación de dispositivo que requiere respaldo', termino: name, patron: re, riesgo: 'medio',
    condicion: 'Solo si el empaque o el registro sanitario lo declara.', evidencia: 'Empaque o registro sanitario.', origen: 'logic.js: DIS_AMBER', aplicadaEn: 'lint (CON-012)'
  })));
  /* Controles que ya existían en el código y no estaban en el inventario (hallazgo de la auditoría v48.19). Su comportamiento no cambia. */
  (F.ACC_MED || []).forEach(([re, name], i) => m.push(e({
    id: `REG-E-${String(i + 1).padStart(3, '0')}`, categorias: ['acc'], clase: 'prohibida', tipoAfirmacion: 'mención de enfermedad en un accesorio', termino: name, patron: re, riesgo: 'alto',
    restriccion: 'Accesorios: una enfermedad nombrada en el texto se avisa para revisión.', origen: 'logic.js: ACC_MED', aplicadaEn: 'lint (quality.js language-medical; content.js lista de términos)'
  })));
  m.push(e({
    id: 'REG-B-001', categorias: ['med'], clase: 'condicionada', tipoAfirmacion: 'dato regulatorio obligatorio: requiere receta', riesgo: 'alto', termino: 'receta',
    condicion: 'En medicamentos, la receta la declara una persona; sin ese dato la descripción de Magento no se genera y la fila no se exporta. La IA nunca la decide.',
    evidencia: 'Registro sanitario o empaque. La herramienta no lo comprueba.', restriccion: 'Sin receta capturada: no se genera la descripción y no se exporta la fila.', origen: 'logic.js: buildMg (blocked)', aplicadaEn: 'buildMg, magentoBatch (excluded.bloqueadas), MR-002'
  }));
  /* Confirmaciones de fuente (v48.16). */
  m.push(e({
    id: 'REG-F-001', categorias: ['med'], clase: 'condicionada', tipoAfirmacion: 'indicaciones y modo de empleo de medicamentos', riesgo: 'alto', perfiles: ['med-otc'],
    termino: (F.FUENTE_MED || []).join(', '), condicion: 'Se publican solo con el campo OTC en «Sí», confirmado por una persona. Sin declarar cuenta como No.',
    evidencia: 'Registro sanitario o empaque. La herramienta no lo comprueba.', restriccion: 'Medicamentos sin confirmar: el texto sigue guardado y no se publica.', origen: 'logic.js: gateSource', aplicadaEn: 'buildMg, buildMC, buildFaq, CSV Magento (REG-001)'
  }));
  Object.keys(F.FUENTE_KEYS || {}).forEach(id => m.push(e({
    id: `REG-F-${id}`, categorias: [id], clase: 'condicionada', tipoAfirmacion: 'modo de uso, beneficios, advertencias y público', riesgo: id === 'sup' ? 'alto' : 'medio',
    termino: F.FUENTE_KEYS[id].join(', '), condicion: 'Se publican solo con «Los textos están copiados del empaque» en «Sí», confirmado por una persona. Sin declarar cuenta como No.',
    evidencia: 'Empaque. La herramienta no lo comprueba.', restriccion: 'Sin confirmar: el texto sigue guardado y no se publica.', origen: 'logic.js: gateSource', aplicadaEn: 'buildMg, buildMC, buildFaq, CSV Magento (REG-001)'
  })));
  /* Información identificativa: no depende de confirmación. */
  m.push(e({
    id: 'REG-I-001', clase: 'identificativa', tipoAfirmacion: 'datos del producto', riesgo: 'bajo', termino: 'marca, producto, concentración, forma, contenido, fabricante, categoría, FPS, medidas, ingredientes',
    condicion: 'Datos capturados por una persona; la IA solo los sugiere y requieren confirmación antes de exportar (MAG-004).', origen: 'logic.js: CATS[cat].fields', aplicadaEn: 'buildTitle, buildMeta, buildMC, buildMg'
  }));
  /* Propuestas: solo avisan para revisión humana (REG-002). */
  [
    ['REG-R-001', 'comparación con otros productos', /\b(?:m[aá]s|menos) (?:efica[zc]|efectiv[oa]|seguro|potente)s? que\b|\bmejor que\b|\bsuperior a\b|\bm[aá]s r[aá]pido que\b/i, 'comparación', 'todas'],
    ['REG-R-002', 'recomendación personalizada', /\b(?:te|le) recomendamos\b|\bsi (?:tienes|padeces|sufres)\b|\brecomendad[oa] para (?:personas|pacientes) con\b|\bideal para (?:diab[eé]ticos|hipertensos|pacientes)\b/i, 'recomendación personalizada', 'todas'],
    ['REG-R-003', 'efecto sobre la salud de un suplemento', /\bayuda a (?:prevenir|combatir|controlar|reducir)\b|\bref(?:uerza|uerzan) (?:tus |las |el )?(?:defensas|sistema inmun\w*)\b|\bfortalece (?:tus |las |el )?(?:defensas|sistema inmun\w*)\b|\bmejora (?:tu|la) salud\b/i, 'efecto sobre la salud', ['sup', 'beb']],
    ['REG-R-004', 'afirmación con cifra o estudio', /\bcl[ií]nicamente (?:probad|comprobad|demostrad)\w*|\bestudios? (?:cl[ií]nicos? )?(?:demuestran|comprueban)\b|\b\d{1,3}\s?% (?:de )?(?:efectividad|eficacia|de las personas|de los usuarios)\b/i, 'eficacia con cifra o estudio', 'todas']
  ].forEach(([id, tipo, re, termino, cats]) => m.push(e({
    id, categorias: cats, clase: 'revision', tipoAfirmacion: tipo, termino, patron: re, estado: 'propuesta', riesgo: 'alto',
    condicion: 'Una persona revisa el texto antes de exportar.', evidencia: 'Documento que respalde la afirmación.', restriccion: 'Solo avisa; no bloquea.', origen: 'regulatory.js', aplicadaEn: 'REG-002'
  })));
  m.forEach(x => Object.assign(x, gobierno(x)));
  cache = m;
  return m;
}

/* ---------- Gobierno: campos que piden Legal y el Responsable Sanitario de FESA ----------
 * Todo lo de esta sección sale de lo que el código ya hace. No es criterio legal: los fundamentos quedan «pendientes de validación». */
const TIPOS_CONTROL = {
  informativo: 'Informativo: muestra información sin impedir el flujo.',
  advertencia: 'Advertencia: identifica un riesgo que requiere atención; no impide exportar.',
  revision_humana: 'Revisión humana: exige una decisión explícita y guardada de una persona; sin ella, el texto afectado no se publica.',
  bloqueo: 'Bloqueo: impide exportar el contenido afectado. Solo debería existir con una restricción obligatoria documentada y validada.'
};
const CLASIFICACION = { prohibido: 'Prohibido (propuesto)', condicionado: 'Condicionado', permitido: 'Permitido', pendiente: 'Pendiente de validación' };
const RESPONSABLE = 'Legal y/o Responsable Sanitario de FESA (por asignar)';
const FUNDAMENTO_PENDIENTE = 'Pendiente de validación: sin fundamento normativo acreditado en el repositorio.';
const labelsOf = (catId, keys) => { const c = F.CATS[catId]; return keys.map(k => { const f = c && c.fields.find(x => x.key === k); return f ? f.label : k; }); };

function gobierno(x) {
  const pre = x.id.slice(0, 5);
  const g = { nombre: '', clasificacion: 'pendiente', fundamento: FUNDAMENTO_PENDIENTE, fundamentoEstado: 'pendiente_validacion', accion: '', tipoControl: 'advertencia', efecto: '', campoAfectado: 'Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes)', severidad: ({ alto: 'alta', medio: 'media', bajo: 'baja' })[x.riesgo] || 'media', responsableValidacion: RESPONSABLE };
  if (/^REG-P-/.test(x.id)) Object.assign(g, { nombre: `Claim prohibido: «${x.termino}»`, clasificacion: 'prohibido', accion: 'Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha.', tipoControl: 'advertencia', efecto: 'Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar.' });
  else if (/^REG-C-/.test(x.id)) Object.assign(g, { nombre: `Cosmético, promesa absoluta: «${x.termino}»`, clasificacion: 'prohibido', fundamento: 'Referencia citada en el código: NOM-141-SSA1/SCFI-2012. Numerales por confirmar: pendiente de validación.', fundamentoEstado: 'referencia_sin_verificar', accion: 'Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha.', tipoControl: 'advertencia', efecto: 'Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar.' });
  else if (/^REG-M-/.test(x.id)) Object.assign(g, { nombre: `Cosmético o higiene, acción de medicamento: «${x.termino}»`, clasificacion: 'prohibido', fundamento: 'Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación.', fundamentoEstado: 'referencia_sin_verificar', accion: 'Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha.', tipoControl: 'advertencia', efecto: 'Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar.' });
  else if (/^REG-[AXD]-/.test(x.id)) Object.assign(g, { nombre: `Afirmación que requiere respaldo: «${x.termino}»`, clasificacion: 'condicionado', accion: 'Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha.', tipoControl: 'advertencia', efecto: 'Aviso (CON-012). No impide exportar.' });
  else if (/^REG-E-/.test(x.id)) Object.assign(g, { nombre: `Accesorio, mención de enfermedad: «${x.termino}»`, clasificacion: 'prohibido', accion: 'Avisa que el término requiere revisión.', tipoControl: 'advertencia', efecto: 'Aviso de calidad (language-medical) y listado en la evaluación de contenido. No impide exportar.' });
  else if (x.id === 'REG-B-001') Object.assign(g, { nombre: 'Receta obligatoria en medicamentos', clasificacion: 'condicionado', accion: 'No genera la descripción de Magento ni exporta la fila hasta que una persona declare si requiere receta.', tipoControl: 'bloqueo', efecto: 'Bloquea la descripción y la fila del CSV de ese producto. Es un bloqueo ya existente: su base normativa no está validada.', campoAfectado: labelsOf('med', ['receta']).join(', ') });
  else if (x.id === 'REG-F-001') Object.assign(g, { nombre: 'Indicaciones y posología de medicamentos solo con OTC confirmado', clasificacion: 'condicionado', accion: 'Retiene indicaciones y posología de lo publicado hasta que una persona confirme que es OTC. El texto sigue guardado.', tipoControl: 'revision_humana', efecto: 'El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001.', campoAfectado: labelsOf('med', F.FUENTE_MED || []).join(', ') });
  else if (/^REG-F-/.test(x.id)) { const id = x.categorias[0]; Object.assign(g, { nombre: `Textos de uso, beneficios y advertencias solo con confirmación del empaque (${(F.CATS[id] || {}).name || id})`, clasificacion: 'condicionado', accion: 'Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado.', tipoControl: 'revision_humana', efecto: 'El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001.', campoAfectado: labelsOf(id, F.FUENTE_KEYS[id] || []).join(', ') }); }
  else if (x.id === 'REG-I-001') Object.assign(g, { nombre: 'Datos identificativos del producto', clasificacion: 'permitido', fundamento: 'No aplica: son datos capturados, no afirmaciones. Qué se considera dato verificable lo define FESA: pendiente de validación.', accion: 'Usa los datos capturados. La IA solo sugiere y no se exporta sin confirmación humana (MAG-004).', tipoControl: 'informativo', efecto: 'Sin restricción propia; MAG-004 bloquea datos de IA sin confirmar (regla existente).', severidad: 'baja' });
  else if (/^REG-R-/.test(x.id)) Object.assign(g, { nombre: `Propuesta de revisión: ${x.tipoAfirmacion}`, clasificacion: 'pendiente', fundamento: 'Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación.', accion: 'Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión.', tipoControl: 'advertencia', efecto: 'Aviso REG-002 (peso 0). No impide exportar.' });
  g.categoriasTxt = x.categorias === 'todas' ? 'Todas' : x.categorias.join(', ');
  g.aprobacion = x.aprobador && x.estado === 'validada' ? 'Aprobada' : 'Sin aprobar';
  return g;
}

const applies = (entry, catId) => entry.categorias === 'todas' || entry.categorias.includes(catId);
const entriesFor = catId => matrix().filter(x => applies(x, catId));
const pendientes = () => matrix().filter(x => x.estado !== 'validada' || !x.aprobador);
function resumen() {
  const out = { total: 0, porClase: {}, porEstado: {}, sinAprobar: 0 };
  matrix().forEach(x => { out.total++; out.porClase[x.clase] = (out.porClase[x.clase] || 0) + 1; out.porEstado[x.estado] = (out.porEstado[x.estado] || 0) + 1; if (x.estado !== 'validada' || !x.aprobador) out.sinAprobar++; });
  return out;
}
/* Entradas de revisión humana que coinciden con algún texto de la ficha. No toca los datos. */
function scan(catId, v) {
  const c = F.CATS[catId], hits = [];
  if (!c) return hits;
  const rev = entriesFor(catId).filter(x => x.clase === 'revision' && x.patron);
  c.fields.forEach(fd => {
    if (fd.type === 'select' || fd.raw) return;
    const t = String((v || {})[fd.key] == null ? '' : v[fd.key]);
    if (!t) return;
    rev.forEach(x => { if (x.patron.test(t)) hits.push({ regla: x.id, tipo: x.tipoAfirmacion, field: fd.label, key: fd.key }); });
  });
  return hits;
}

function porTipo() { const o = {}; Object.keys(TIPOS_CONTROL).forEach(k => { o[k] = []; }); matrix().forEach(x => o[x.tipoControl].push(x.id)); return o; }
const api = { VERSION, REVISADO, CLASES, ESTADOS, PERFILES, TIPOS_CONTROL, CLASIFICACION, RESPONSABLE, perfilOf, matrix, entriesFor, pendientes, resumen, porTipo, scan };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FichasRegulatory = api;
})(typeof window !== 'undefined' ? window : globalThis);
