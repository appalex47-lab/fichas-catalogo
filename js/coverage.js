/*
 * Cobertura semántica AEO por ficha (v48.17).
 *
 * Responde, para una ficha: ¿qué preguntas relevantes de su categoría puede responder con los datos capturados, cuáles no, cuáles no debe
 * publicar y qué dato o validación falta? No genera respuestas ni preguntas nuevas: reutiliza buildFaq (logic.js) y la confirmación de fuente.
 * No usa una cuota de preguntas: una ficha no se penaliza por no responder lo que no debe o no puede responder.
 *
 * Estados de cada pregunta esperada:
 *   respondida     los datos existen y la pregunta sale en las preguntas frecuentes publicadas.
 *   parcial        existe parte de los datos (por ejemplo, la tabla nutrimental no trae lo necesario).
 *   sin_respuesta  faltan datos; se indica cuáles.
 *   retenida       el dato está guardado pero no se publica hasta que una persona confirme su fuente (empaque u OTC).
 *   descartada     hay dato, pero la pregunta no salió (filtro de promesas prohibidas, respuesta demasiado larga).
 *   no_publicable  la matriz regulatoria no permite publicarla para este perfil; no cuenta en contra de la ficha.
 * Determinista y sin DOM: funciona en el navegador (window.FichasCoverage) y en Node.
 */
(function (root) {
'use strict';
const F = (typeof module !== 'undefined' && module.exports) ? require('./logic.js') : root.Fichas;
const Reg = (typeof module !== 'undefined' && module.exports) ? require('./regulatory.js') : root.FichasRegulatory;

const VERSION = '1';
const ESTADOS = { respondida: 'Respondida', parcial: 'Parcial', sin_respuesta: 'Sin respuesta', retenida: 'Guardada, sin confirmar fuente', descartada: 'Descartada por un filtro', no_publicable: 'No aplica o no publicable' };

/* id, pregunta (como la haría una persona), atributos: todos son necesarios, faq: patrón de la pregunta generada por buildFaq, nivel: esencial | util. */
const Q = (id, pregunta, atributos, faq, nivel, extra) => Object.assign({ id, pregunta, atributos, faq, nivel: nivel || 'util', alt: null }, extra || {});
const CATALOGO = {
  med: [
    Q('med-activo', '¿Qué principio activo contiene?', ['principio'], /contiene|principio activo|sustancia activa/i, 'esencial'),
    Q('med-conc', '¿Qué concentración tiene?', ['concentracion'], /concentraci[oó]n/i, 'esencial'),
    Q('med-via', '¿Cómo se administra?', ['via'], /administra|v[ií]a/i, 'util'),
    Q('med-receta', '¿Necesita receta médica?', ['receta'], /receta/i, 'esencial'),
    Q('med-indic', '¿Para qué se usa?', ['indicaciones'], /para qu[eé] (?:se usa|sirve)|en qu[eé] casos|indicaci[oó]n/i, 'util', { soloOtc: true }),
    Q('med-uso', '¿Cómo se usa?', ['posologia'], /c[oó]mo se usa|dosis|utilizar|veces al d[ií]a/i, 'util', { soloOtc: true }),
    Q('med-contra', '¿Quién no debe usarlo?', ['contraindicaciones'], /no debe usar|contraindicaci|cu[aá]ndo no/i, 'util'),
    Q('med-pres', '¿En qué presentación se vende?', ['forma', 'contenido'], /presentaci[oó]n|se presenta/i, 'esencial', { parcialCon: ['forma', 'contenido'] }),
    Q('med-fab', '¿Quién lo fabrica?', ['laboratorio'], /fabrica|laboratorio/i, 'util'),
    Q('med-cons', '¿Cómo se conserva?', [], /conserva|almacenar/i, 'util', { siempre: true })
  ],
  sup: [
    Q('sup-comp', '¿Qué contiene?', ['composicion'], /qu[eé] contiene|composici[oó]n/i, 'esencial', { alt: ['ingredientes'] }),
    Q('sup-vit', '¿Qué vitaminas y minerales aporta y cuánto?', ['nutrimental'], /vitaminas y minerales/i, 'util', { necesitaVitMin: true }),
    Q('sup-prot', '¿Cuánta proteína aporta?', ['nutrimental'], /prote[ií]na/i, 'util', { necesitaNutri: 'proteina' }),
    Q('sup-modo', '¿Cómo se toma?', ['modo'], /c[oó]mo se (?:consume|debe tomar)|cu[aá]ndo se recomienda tomar/i, 'esencial'),
    Q('sup-alerg', '¿Contiene alérgenos?', ['alergenos'], /al[eé]rgenos/i, 'util'),
    Q('sup-adv', '¿Qué advertencias tiene?', ['advertencias'], /advertencias|precauciones/i, 'util'),
    Q('sup-porc', '¿Cuántas porciones trae?', ['porciones'], /porciones/i, 'util'),
    Q('sup-pres', '¿En qué presentación se vende?', ['forma', 'contenido'], /presentaci[oó]n|se presenta/i, 'esencial', { parcialCon: ['forma', 'contenido'] }),
    Q('sup-fab', '¿Quién lo elabora?', ['fabricante'], /elabora|fabrica/i, 'util'),
    Q('sup-med', '¿Es un medicamento?', [], /medicamento/i, 'util', { siempre: true })
  ],
  cos: [
    Q('cos-que', '¿Qué es y qué contiene?', ['atributo'], /qu[eé] contiene|qu[eé] es/i, 'esencial'),
    Q('cos-fps', '¿Qué protección solar ofrece?', ['fps'], /protecci[oó]n solar|fps/i, 'util', { soloSi: ['fps'] }),
    Q('cos-ingr', '¿Cuál es su lista de ingredientes?', ['inci'], /ingredientes|inci/i, 'util'),
    Q('cos-piel', '¿Para qué tipo de piel es?', ['piel'], /tipo de piel|qui[eé]n puede usar/i, 'util'),
    Q('cos-uso', '¿Cómo se usa?', ['modo'], /c[oó]mo se (?:usa|aplica)/i, 'esencial'),
    Q('cos-prec', '¿Qué precauciones tiene?', ['precauciones'], /precauciones|tener en cuenta/i, 'util'),
    Q('cos-cont', '¿Cuánto producto trae?', ['contenido'], /cu[aá]nto|contenido/i, 'esencial'),
    Q('cos-fab', '¿Quién lo fabrica?', ['fabricante'], /fabrica|empresa/i, 'util'),
    Q('cos-med', '¿Es un medicamento?', [], /medicamento/i, 'util', { siempre: true })
  ],
  dis: [
    Q('dis-que', '¿Qué es?', ['tipo'], /qu[eé] es/i, 'esencial'),
    Q('dis-uso', '¿Cuál es su uso previsto?', ['uso'], /uso previsto|para qu[eé] sirve/i, 'esencial'),
    Q('dis-reg', '¿Tiene registro sanitario?', ['registro'], /registro sanitario/i, 'esencial'),
    Q('dis-caja', '¿Qué trae la caja?', ['paquete'], /caja|empaque/i, 'util'),
    Q('dis-comp', '¿Con qué es compatible?', ['compatibilidad'], /compatible/i, 'util'),
    Q('dis-modo', '¿Cómo se usa?', ['modo'], /c[oó]mo se (?:usa|utiliza)/i, 'esencial'),
    Q('dis-adv', '¿Qué advertencias tiene?', ['advertencias'], /advertencias|tener en cuenta/i, 'util'),
    Q('dis-fab', '¿Quién lo fabrica?', ['fabricante'], /fabrica|empresa/i, 'util')
  ],
  beb: [
    Q('beb-que', '¿Qué es?', ['tipo'], /qu[eé] es/i, 'esencial'),
    Q('beb-sabor', '¿Qué sabor tiene?', ['sabor'], /sabor/i, 'util'),
    Q('beb-pub', '¿Para quién es?', ['publico'], /para qui[eé]n|a qui[eé]n|qu[eé] personas|para qu[eé] edad/i, 'util'),
    Q('beb-modo', '¿Cómo se toma?', ['modo'], /c[oó]mo se (?:consume|debe tomar)|cu[aá]ndo se recomienda tomar/i, 'util'),
    Q('beb-ingr', '¿Qué ingredientes tiene?', ['ingredientes'], /ingredientes/i, 'util'),
    Q('beb-alerg', '¿Contiene alérgenos?', ['alergenos'], /al[eé]rgenos/i, 'util'),
    Q('beb-cal', '¿Cuántas calorías aporta?', ['nutrimental'], /calor[ií]as/i, 'util', { necesitaNutri: 'energia' }),
    Q('beb-cont', '¿Qué contenido tiene?', ['contenido'], /contenido/i, 'esencial'),
    Q('beb-fab', '¿Quién lo fabrica?', ['fabricante'], /fabrica|elabora|empresa/i, 'util')
  ],
  hig: [
    Q('hig-que', '¿Qué es?', ['tipo'], /qu[eé] es/i, 'esencial'),
    Q('hig-ben', '¿Qué beneficio ofrece?', ['beneficio'], /beneficio|para qu[eé] sirve/i, 'util'),
    Q('hig-pub', '¿Para quién es?', ['publico'], /para qui[eé]n|a qui[eé]n/i, 'util'),
    Q('hig-uso', '¿Cómo se usa?', ['modo'], /c[oó]mo se (?:usa|aplica)/i, 'esencial'),
    Q('hig-ingr', '¿Cuál es su lista de ingredientes?', ['inci'], /ingredientes|inci/i, 'util'),
    Q('hig-prec', '¿Qué precauciones tiene?', ['precauciones'], /precauciones|tener en cuenta/i, 'util'),
    Q('hig-cont', '¿Cuánto producto trae?', ['contenido'], /cu[aá]nto|contenido/i, 'esencial'),
    Q('hig-fab', '¿Quién lo fabrica?', ['fabricante'], /fabrica|empresa/i, 'util')
  ],
  acc: [
    Q('acc-que', '¿Qué es?', ['tipo'], /qu[eé] es/i, 'esencial', { alt: ['producto'] }),
    Q('acc-uso', '¿Para qué sirve?', ['uso'], /para qu[eé] sirve|uso/i, 'esencial'),
    Q('acc-mat', '¿De qué material es?', ['material'], /material/i, 'util'),
    Q('acc-talla', '¿Cómo elijo la talla?', ['tallas'], /talla|medidas/i, 'util'),
    Q('acc-lado', '¿Para qué lado es?', ['lado'], /lado/i, 'util'),
    Q('acc-modo', '¿Cómo se coloca o usa?', ['modo'], /c[oó]mo se (?:usa|coloca)/i, 'esencial'),
    Q('acc-cuid', '¿Cómo se limpia o cuida?', ['cuidados'], /limpia|cuida/i, 'util'),
    Q('acc-adv', '¿Qué advertencias tiene?', ['advertencias'], /advertencias|tener en cuenta/i, 'util'),
    Q('acc-fab', '¿Quién lo fabrica?', ['fabricante'], /fabrica|empresa/i, 'util')
  ]
};

const has = (v, k) => !!String((v || {})[k] == null ? '' : v[k]).trim();
const lab = (c, k) => (c.fields.find(f => f.key === k) || {}).label || k;

/* Cobertura de una ficha (cat: id de categoría, v: datos capturados). No modifica nada. */
function coverage(catId, v) {
  const c = F.CATS[catId], cat = CATALOGO[catId];
  if (!c || !cat) return null;
  v = v || {};
  const fuente = F.fuenteEstado(c, v), retenidas = new Set(fuente.publica ? [] : fuente.campos.map(x => x.key));
  const faq = (F.buildFaq(c, F.gateSource(c, v).v).items || []).map(x => x[0]);
  const reg = F.fuenteKeys(c);
  const out = cat.map(q => {
    const base = { id: q.id, pregunta: q.pregunta, nivel: q.nivel, atributos: q.atributos };
    const regulada = q.atributos.some(k => reg.includes(k));
    base.regulada = regulada;
    if (q.soloOtc && c.id === 'med' && v.otc !== 'si') {
      const dato = q.atributos.every(k => has(v, k));
      return { ...base, estado: dato ? 'retenida' : 'no_publicable', motivo: dato ? 'El texto está guardado; solo se publica si una persona confirma que el medicamento es OTC.' : 'Solo se publica para medicamentos OTC confirmados; no cuenta en contra de la ficha.', faltan: [], validacion: dato ? 'Confirmar OTC con el responsable regulatorio.' : '' };
    }
    if (q.siempre) return { ...base, estado: 'respondida', motivo: 'Respuesta de plantilla aprobada.', faltan: [] };
    if (q.soloSi && !q.soloSi.every(k => has(v, k))) return { ...base, estado: 'no_publicable', motivo: 'No aplica: el producto no declara ese dato.', faltan: [] };
    const attrs = q.atributos.filter(k => !has(v, k) && !(q.alt && q.alt.some(a => has(v, a))));
    if (q.necesitaVitMin || q.necesitaNutri) {
      if (!has(v, 'nutrimental')) return { ...base, estado: 'sin_respuesta', motivo: 'Falta la tabla nutrimental.', faltan: [lab(c, 'nutrimental')] };
      const hit = faq.some(t => q.faq.test(t));
      return hit ? { ...base, estado: 'respondida', motivo: 'Sale en las preguntas frecuentes.', faltan: [] } : { ...base, estado: 'no_publicable', motivo: 'La tabla nutrimental no declara este dato; no se pregunta ni se cuenta en contra de la ficha.', faltan: [] };
    }
    if (attrs.length) {
      return q.parcialCon && attrs.length < q.atributos.length ? { ...base, estado: 'parcial', motivo: 'Falta parte del dato.', faltan: attrs.map(k => lab(c, k)) } : { ...base, estado: 'sin_respuesta', motivo: 'Falta el dato.', faltan: attrs.map(k => lab(c, k)) };
    }
    if (q.atributos.some(k => retenidas.has(k))) return { ...base, estado: 'retenida', motivo: 'El texto está guardado pero no se publica hasta confirmar su fuente (empaque u OTC).', faltan: [], validacion: 'Confirmar la fuente del texto.' };
    const hit = faq.some(t => q.faq.test(t));
    return hit ? { ...base, estado: 'respondida', motivo: 'Sale en las preguntas frecuentes.', faltan: [] } : { ...base, estado: 'descartada', motivo: 'Hay dato, pero la pregunta no salió: la respuesta supera el largo permitido o contiene una promesa bloqueada.', faltan: [] };
  });
  const n = e => out.filter(x => x.estado === e).length;
  const cuentan = out.filter(x => x.estado !== 'no_publicable');
  const resumen = { total: out.length, respondidas: n('respondida'), parciales: n('parcial'), sinRespuesta: n('sin_respuesta'), retenidas: n('retenida'), descartadas: n('descartada'), noPublicables: n('no_publicable'),
    cobertura: cuentan.length ? Math.round(100 * n('respondida') / cuentan.length) : null,
    esencialesSinResponder: out.filter(x => x.nivel === 'esencial' && ['sin_respuesta', 'parcial'].includes(x.estado)).map(x => x.id) };
  return { schema: 'fichas.coverage.v1', version: VERSION, categoria: catId, perfil: Reg ? Reg.perfilOf(catId, v) : '', preguntas: out, resumen, fuente: fuente.estado };
}

const api = { VERSION, ESTADOS, CATALOGO, coverage };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FichasCoverage = api;
})(typeof window !== 'undefined' ? window : globalThis);
