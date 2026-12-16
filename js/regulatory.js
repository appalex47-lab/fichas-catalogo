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

const VERSION = '1';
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
    id: `REG-C-${String(i + 1).padStart(3, '0')}`, categorias: ['cos'], clase: 'prohibida', tipoAfirmacion: 'promesa absoluta de protección', termino: name, patron: re, riesgo: 'alto',
    restriccion: 'Cosméticos: sin promesas absolutas de protección.', origen: 'logic.js: COS_CLAIM', aplicadaEn: 'lint, faqClaim'
  })));
  (F.COS_MED || []).forEach(([re, name], i) => m.push(e({
    id: `REG-M-${String(i + 1).padStart(3, '0')}`, categorias: ['cos', 'hig'], clase: 'prohibida', tipoAfirmacion: 'acción propia de medicamento', termino: name, patron: re, riesgo: 'alto',
    restriccion: 'Cosméticos e higiene: no se atribuyen acciones de medicamentos.', origen: 'logic.js: COS_MED', aplicadaEn: 'lint (CON-013), faqClaim (cos, hig)'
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
  cache = m;
  return m;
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

const api = { VERSION, REVISADO, CLASES, ESTADOS, PERFILES, perfilOf, matrix, entriesFor, pendientes, resumen, scan };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FichasRegulatory = api;
})(typeof window !== 'undefined' ? window : globalThis);
