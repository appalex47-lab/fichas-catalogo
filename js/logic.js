/*
 * Fichas de catálogo: lógica pura (sin DOM).
 * Normalización, títulos, descripciones, metas, alt, CSV de Magento y extracción de datos crudos.
 * Funciona en el navegador (window.Fichas) y en Node (require).
 */
(function (root) {
'use strict';
const escT = s => String(s ?? '').replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
/* Texto de párrafo: las líneas capturadas se conservan con salto de línea, porque el navegador junta los saltos simples. */
const escP = s => escT(s).split(/\r?\n+/).map(x => x.trim()).filter(Boolean).join('<br />\n');
const cap = s => s ? (/^pH(?=\s*\d)/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1)) : '';
const lc  = s => (s && !/^[A-ZÁÉÍÓÚÑ]{2}/.test(s)) ? s.charAt(0).toLowerCase() + s.slice(1) : (s || '');
const join = (sep, ...a) => a.filter(Boolean).join(sep);
const sentence = s => { s = (s || '').trim(); if (!s) return ''; s = cap(s); return /[.!?]$/.test(s) ? s : s + '.'; };
const F = (key, label, o = {}) => ({ key, label, ...o });
const seg = (label, parts, fn, anyOf, meta) => ({ label, parts, fn, anyOf, ...(meta || {}) });

/* ---------- Normalización ---------- */
const SMALL = new Set(['de','del','la','el','y','e','o','con','para','en','por','sin','a','al','los','las','un','una']);
const hasVowel = w => /[aeiouyáéíóúü]/i.test(w);
function fixCaps(t, keep, mode) {
  if (!/\p{L}/u.test(t) || t !== t.toUpperCase()) return t;
  return t.replace(/\p{L}+/gu, (w, off) => {
    const l = w.toLowerCase();
    if (keep.has(l)) return w.toUpperCase();
    if (/^(fps|spf|uva|uvb|uv|pao|inci)$/i.test(w)) return w.toUpperCase();
    if (/^ci$/i.test(w) && /^\s*\d/.test(t.slice(off + w.length))) return w.toUpperCase();
    if (/^(ug|ui|iu|mg|mcg|g|gr|grs|ml|cc|kg|l|lt|cm|mm)$/i.test(w) && /\d\s*$/.test(t.slice(0, off))) return w;
    if (w.length <= 3 && !hasVowel(w)) return w;
    if (SMALL.has(l) && off > 0) return l;
    return mode === 'sentence' ? l : w.charAt(0) + l.slice(1);
  });
}
function sentenceCase(t, keep) {
  if (!/\p{L}/u.test(t) || t !== t.toUpperCase()) return t;
  return fixCaps(t, keep, 'sentence').replace(/(^|[.!?]\s+)(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
}
const UNIT_MAP = { mg:'mg', mcg:'mcg', 'µg':'mcg', ug:'mcg', g:'g', gr:'g', grs:'g', gm:'g', kg:'kg', ml:'ML', cc:'ML', l:'L', lt:'L', lts:'L', ui:'UI', iu:'UI', cm:'cm', mm:'mm' };
function normUnits(t, style) {
  let s = t.replace(/(\d+(?:[.,]\d+)?)\s*(mg|mcg|µg|ug|kg|grs?|gm|g|ml|cc|lts?|l|ui|iu|cm|mm)(?![\p{L}\d])/giu, (m, n, u) => {
    let c = /^(ug|µg)$/i.test(u) ? u : UNIT_MAP[u.toLowerCase()];
    if (c === 'ML') c = style === 'ml' ? 'ml' : 'mL';
    if (c === 'L')  c = style === 'ml' ? 'l' : 'L';
    if (/^\d+,\d{1,2}$/.test(n)) n = n.replace(',', '.');
    return n + ' ' + c;
  });
  return s.replace(/\b(mg|mcg|g|kg|mL|ml|L|l|UI)\s*\/\s*(\d)/g, '$1 / $2');
}
const SINGULAR_NOUN = { piezas: 'pieza', tabletas: 'tableta', 'cápsulas': 'cápsula', comprimidos: 'comprimido', ampolletas: 'ampolleta', grageas: 'gragea' };
const SINGULAR_ONE_RE = /(?<![\d.,])1\s+(piezas|tabletas|cápsulas|comprimidos|ampolletas|grageas)(?![\p{L}])/giu;
function expandPres(t) {
  let s = t;
  const rules = [
    [/\bCAJ(?:A)?\.?(?![\p{L}])/giu, 'Caja'],
    [/\bFCO\.?(?![\p{L}])/giu, 'Frasco'],
    [/\bTABS?\.?(?![\p{L}])/giu, 'tabletas'],
    [/\bCAPS?\.?(?![\p{L}])/giu, 'cápsulas'],
    [/\bCOMP\.?(?![\p{L}])/giu, 'comprimidos'],
    [/\bAMP\.?(?![\p{L}])/giu, 'ampolletas'],
    [/\bPZAS?\.?(?![\p{L}])/giu, 'piezas'],
    [/\bPZ\.?(?![\p{L}])/giu, 'piezas'],
    [/\bGRAG\.?(?![\p{L}])/giu, 'grageas'],
    [/\bSOL\.?(?![\p{L}])/giu, 'Solución'],
    [/\bINY\.?(?![\p{L}])/giu, 'inyectable'],
    [/\bSUSP\.?(?![\p{L}])/giu, 'Suspensión'],
    [/\bJBE\.?(?![\p{L}])/giu, 'Jarabe'],
    [/\bC\/\s*(\d+)/gi, 'con $1'],
    [/(?<!\d\s*)\bX\s*(\d+)/gi, 'con $1']
  ];
  rules.forEach(([re, to]) => { s = s.replace(re, to); });
  s = s.replace(/\b(tabletas?|c[aá]psulas?|grageas?|pastillas?)\s+RECUB\.?(?![\p{L}])/giu, '$1 recubiertas')
    .replace(/\bRECUB\.?(?![\p{L}])/giu, 'recubiertos').replace(/\bMASTIC\.?(?![\p{L}])/giu, 'masticables').replace(/\bEFERV\.?(?![\p{L}])/giu, 'efervescentes');
  s = s.replace(/\bcon (\d+)\s*$/i, 'con $1 piezas');
  if (/^con\b/i.test(s)) s = 'Caja ' + s;
  // Regla de negocio: cuando el campo «Presentación o piezas» contiene
  // únicamente una cantidad, se interpreta como piezas. No se modifica
  // una presentación explícita como «Caja con 4 plumas» o «Frasco 30 mL».
  if (/^\d+(?:[.,]\d+)?$/.test(s.trim())) s = `${s.trim()} piezas`;
  // Concordancia: exactamente 1 va en singular («1 pieza», «1 tableta»).
  s = s.replace(SINGULAR_ONE_RE, (m, noun) => SINGULAR_NOUN[noun.toLowerCase()] ? `1 ${SINGULAR_NOUN[noun.toLowerCase()]}` : m);
  return cap(s.trim());
}
const COUNT_NOUN_RE = /(?<![\p{L}\d-])(\d+)\s+(tabletas?|cápsulas?|capsulas?|piezas?|sobres?|comprimidos?|parches?|pastillas?|gomitas?|unidades|unidad|ampolletas?|plumas?|tiras|lancetas?|grageas?|sachets?|toallitas?|jeringas?|perlas?|softgels?|barras?|shots?|chicles?|porciones|viales?)(?![\p{L}])/giu;
const capNouns = s => s.replace(COUNT_NOUN_RE, (m, n, w) => `${n} ${w.toLowerCase()}`);
/* Formas que se cuentan por pieza: «Cápsulas» + «Caja con 28 piezas» se lee «28 Cápsulas». */
const FORMA_PIEZA = /^(c[aá]psulas?|tabletas?|comprimidos?|grageas?|pastillas?|perlas?|softgels?|parches?|supositorios?|[oó]vulos?|gomitas?|gomas?|sobres?|tiras?|pastillas?|chicles?)\b/i;
const ENVASE = '(?:caja|frasco|bl[ií]ster|bolsa|tubo|envase|estuche|blister)s?';
function formaConPiezas(forma, contenido) {
  const f = String(forma || '').trim(), c = String(contenido || '').trim();
  const head = (f.match(FORMA_PIEZA) || [])[1];
  if (!head) return '';
  const base = head.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/e?s$/, '').replace(/s$/, '');
  const m = c.match(new RegExp(`^(?:${ENVASE}\\s*(?:con|de|x)?\\s*)?(\\d+)\\s*(?:piezas?|pzas?\\.?|unidades|uds?\\.?|${base.slice(0, 5)}\\w*)?\\.?$`, 'i'));
  if (!m) return '';
  const n = Number(m[1]);
  if (!(n > 0)) return '';
  const resto = f.slice(head.length);
  const word = n === 1 ? head.replace(/(?<=[aeiou])s$/i, '').replace(/es$/i, '') : (/s$/i.test(head) ? head : head + (/[aeiou]$/i.test(head) ? 's' : 'es'));
  return `${n} ${word}${resto}`;
}
/* porPieza: «28 cápsulas». 'sup': además «Líquido 200 mL» (sin coma si la presentación es solo la cantidad) y «Bebible» se lee «Líquido». */
function joinForm(forma, contenido, porPieza) {
  if (porPieza === 'sup' && forma) forma = String(forma).replace(/^bebibles?$/i, 'Líquido');
  if (!forma) return contenido || '';
  if (!contenido) return forma;
  const piezas = porPieza ? formaConPiezas(forma, contenido) : '';
  if (piezas) return piezas;
  if (porPieza === 'sup' && /^\d/.test(String(contenido).trim()) && !String(forma).toLowerCase().replace(/s$/, '').split(/\s+/).includes(String(contenido).trim().toLowerCase())) return `${forma} ${String(contenido).trim()}`;
  const base = forma.toLowerCase().replace(/s$/, '');
  if (contenido.toLowerCase().includes(base)) return contenido;
  return `${forma} ${conectorForma(contenido)}`;
}
/* Une la forma con la presentación sin coma (el CSV de Magento no admite comas y las volvía «;»):
 * «Solución inyectable en caja con 4 plumas», «… con 1 pluma FlexTouch», «… de 30 mL». */
function conectorForma(contenido) {
  const c = String(contenido).trim();
  if (/^con\b/i.test(c)) return c;
  if (/^(?:caja|frasco|bl[ií]ster|bolsa|tubo|envase|estuche|botella|bote|lata|sobre|sachet|tarro|brick|paquete|vial|pouch|display)s?\b/i.test(c)) return 'en ' + c.charAt(0).toLowerCase() + c.slice(1);
  if (/^[\d.,]+\s*(?:ml|l|g|mg|kg|mcg|µg|ug|ui|cc)(?![\p{L}])/iu.test(c)) return 'de ' + c;
  return 'con ' + c;
}
const saborTxt = s => s && (/^sabor\b/i.test(s) ? s : 'Sabor ' + s);

/* ---------- Tabla nutrimental (suplementos) ----------
 * Se captura tal cual la etiqueta. Regla única: una línea con «|» (o tabulación) es una fila («Proteínas | 20,0 g | 40 %») y una línea
 * sin «|» es texto: un título en negritas («Vitaminas»), una nota («de los cuales») o, si es la primera, el título de la tabla
 * («Información nutrimental: por porción (200 mL)»). Una línea que empieza con # son los encabezados de columna cuando hay más de
 * una («# Nutriente | Por porción | % VD»). Una fila que empieza con guion o viñeta es una subfila. La herramienta solo ordena y
 * limpia: respeta los decimales como los escribes y no calcula ni corrige cantidades. Solo avisa si las calorías no cuadran con
 * proteína, carbohidratos y grasas. */
const NUTRI_UNIT = { g: 'g', mg: 'mg', mcg: 'mcg', 'µg': 'mcg', ug: 'mcg', kcal: 'kcal', cal: 'kcal', kj: 'kJ', ui: 'UI', iu: 'UI', ml: 'mL', l: 'L', '%': '%', mmol: 'mmol', meq: 'mEq', ufc: 'UFC', cfu: 'CFU', 'mosmol/l': 'mOsmol/L', 'mosmol/kg h2o': 'mOsmol/kg H2O', 'mosmol/kg': 'mOsmol/kg' };
/* Una cantidad simple («20,0g», «<1 mg») se escribe con espacio y unidad normalizada; cualquier otra cosa («400 kcal (1680 kJ)», «425 µg RE») pasa tal cual. */
function nutriCell(x) {
  const t = String(x ?? '').trim(), m = t.match(/^([<≤~]?\s*)(\d+(?:[.,]\d+)?)\s*(.+)$/);
  const u = m && NUTRI_UNIT[m[3].toLowerCase().replace(/\s+/g, ' ')];
  return u ? `${m[1]}${m[2]} ${u}` : t;
}
const NUTRI_PORTION_RE = /^(por\s+)?porci[oó]n(\s+de)?$|^tama[ñn]o\s+de\s+(la\s+)?porci[oó]n$|^(porciones?\s+por\s+envase|por\s+envase)$/i;
const NUTRI_NOTE_RE = /^de\s+(los|las|la|el)\s+(cuales?|cual)\b/i;
const nutriName = s => { s = s.trim(); return s && s === s.toUpperCase() && /\p{L}/u.test(s) ? cap(s.toLowerCase()) : s; };
function parseNutrition(text) {
  const out = { head: null, rows: [], items: [], caption: '', problems: [], explicit: false };
  const lines = String(text || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const body = [];
  lines.forEach(l => {
    if (l.startsWith('#') && !out.explicit && !body.length) { out.head = l.replace(/^#+\s*/, '').split(/\s*[|\t]\s*/).map(x => x.trim()); out.explicit = true; }
    else body.push(l);
  });
  /* La primera línea es el titular de la tabla. Si trae barras y ninguna celda es una cantidad («Análisis aproximado | Unidades | por 100 ml»),
   * la primera celda es el título y las demás son los encabezados de las columnas de valores. */
  if (!out.explicit && body.length > 1 && /[|\t]/.test(body[0]) && !/^[-•–]/.test(body[0])) {
    const p = body[0].split(/\s*[|\t]\s*/).map(x => x.trim()), rest = p.slice(1).filter(Boolean);
    if (p[0] && rest.length && rest.every(x => /^(?:unidad(?:es)?|cantidad|valor(?:es)?\b.*|por\b.*|%\s*(?:vd|vrn|nrv|ir)\b.*|(?:vd|vrn|nrv|ir)\b.*|porci[oó]n.*|racion.*|ración.*|contenido.*)$/i.test(x))) {
      const c = cap(p[0].replace(/^informaci[oó]n\s+nutri(?:mental|cional)\s*[:\-–]?\s*/i, '').replace(/[:\s]+$/, '').trim());
      if (c) out.caption = c;
      out.head = ['Nutriente', ...rest]; out.explicit = true; body.shift();
    }
  }
  body.forEach(l => {
    let sub = false;
    if (/^[-•–]\s*/.test(l)) { sub = true; l = l.replace(/^[-•–]\s*/, ''); }
    if (!/[|\t]/.test(l)) {
      /* Sin barra: texto. Nota, título de grupo o, la primera vez y antes de cualquier fila, título de la tabla. */
      const t = l.replace(/[:\s]+$/, '');
      if (NUTRI_NOTE_RE.test(t)) { out.items.push({ kind: 'nota', text: t }); return; }
      if (!out.rows.length && !out.items.length && !out.caption) {
        const c = t.replace(/^informaci[oó]n\s+nutri(?:mental|cional)\s*[:\-–]?\s*/i, '').trim();
        if (c) out.caption = cap(c);
        else out.items.push({ kind: 'skip' });
        return;
      }
      out.items.push({ kind: 'titulo', text: nutriName(t) });
      return;
    }
    const p = l.split(/\s*[|\t]\s*/), cells = p.slice(1).filter(x => x !== '');
    const name = nutriName(p[0].replace(/[:\s]+$/, ''));
    if (!name) { out.problems.push(`Hay una fila sin nombre de nutriente: «${l}».`); return; }
    if (NUTRI_PORTION_RE.test(name)) { out.problems.push(`La fila «${name}${cells.length ? ': ' + cells.join(' / ') : ''}» es la porción, no un nutriente. Captúrala en «Tamaño de porción»; se omite de la tabla.`); return; }
    if (!cells.length) { out.problems.push(`La fila «${name}» tiene la barra pero no tiene cantidad. Si es un título o una nota, quita la barra.`); return; }
    const row = { kind: 'row', name, sub, cells: cells.map(nutriCell) };
    out.rows.push(row); out.items.push(row);
  });
  out.items = out.items.filter(x => x.kind !== 'skip');
  const cols = Math.max(0, ...out.rows.map(r => r.cells.length));
  if (!out.head) out.head = ['Nutriente', ...(cols <= 1 ? ['Cantidad'] : Array.from({ length: cols }, (_, i) => `Valor ${i + 1}`))];
  if (out.rows.length && cols > 1 && !out.explicit) out.problems.push('La tabla tiene más de una columna. Agrega una primera línea con los encabezados, por ejemplo «# Nutriente | Por porción | % VD».');
  if (out.explicit && out.head.length - 1 < cols) out.problems.push(`Los encabezados tienen ${out.head.length - 1} columna(s) de valores, pero hay filas con ${cols}.`);
  if (out.explicit && !out.rows.length) out.problems.push('Hay encabezados pero ninguna fila.');
  out.cols = Math.max(cols, out.head.length - 1);
  return out;
}
const NUTRI_FIND = {
  energia: /^(energ[ií]a|contenido energ[eé]tico|calor[ií]as|valor energ[eé]tico)/i,
  proteina: /^prote[ií]nas?\b/i,
  carbo: /^(carbohidratos?|hidratos de carbono)( total(?:es)?)?$/i,
  grasa: /^(grasas?|l[ií]pidos(?: \(grasas?\))?)( total(?:es)?)?$/i,
  azucar: /^az[uú]cares?( total(?:es)?)?$/i
};
const nutriNum = (cell, unit) => { const m = String(cell || '').match(/^(\d+(?:[.,]\d+)?) (\S+)$/); return m && m[2] === unit ? Number(m[1].replace(',', '.')) : null; };
/* Aviso (no corrección) si las calorías declaradas no se parecen a 4·proteína + 4·carbohidratos + 9·grasa. */
function nutriConsistency(p) {
  const find = re => p.rows.find(r => !r.sub && re.test(r.name));
  const e = find(NUTRI_FIND.energia), pr = find(NUTRI_FIND.proteina), ch = find(NUTRI_FIND.carbo), gr = find(NUTRI_FIND.grasa);
  if (!e || !pr || !ch || !gr) return [];
  const msgs = [];
  for (let j = 0; j < p.cols; j++) {
    const kcal = nutriNum((e.cells[j] || '').replace(/\s*\(.*$/, ''), 'kcal'), P = nutriNum(pr.cells[j], 'g'), C = nutriNum(ch.cells[j], 'g'), G = nutriNum(gr.cells[j], 'g');
    if ([kcal, P, C, G].some(x => x === null)) continue;
    const exp = 4 * P + 4 * C + 9 * G;
    if (Math.abs(kcal - exp) > Math.max(10, exp * 0.2)) msgs.push(`Tabla nutrimental, columna «${p.head[j + 1] || 'Valor ' + (j + 1)}»: declara ${kcal} kcal, pero proteína, carbohidratos y grasas suman cerca de ${Math.round(exp)} kcal (4-4-9). Verifica la etiqueta.`);
  }
  return msgs;
}
/* ¿El tamaño de porción es lo mismo que el contenido del envase? Compara la primera cantidad con su unidad. */
const firstQty = t => { const m = String(t || '').match(/(\d+(?:[.,]\d+)?)\s*(kcal|mcg|µg|ug|mg|ml|ui|g|l)(?![\p{L}])/iu); return m ? `${Number(m[1].replace(',', '.'))} ${({ 'µg': 'mcg', ug: 'mcg' }[m[2].toLowerCase()] || m[2].toLowerCase())}` : ''; };
const samePortion = (porcion, contenido) => !!firstQty(porcion) && firstQty(porcion) === firstQty(contenido);
const isSingleServing = v => samePortion(v.porcion, v.contenido) && (!v.porciones || String(v.porciones).trim() === '1');
/* Filas de la ficha técnica y frase de Merchant Center para porción y porciones: si el envase es de una sola porción igual al contenido, no se repite. */
const portionRows = v => isSingleServing(v) ? (String(v.porciones).trim() === '1' ? [['Porciones por Envase', '1 (porción única)']] : []) : [['Tamaño de Porción', v.porcion], ['Porciones por Envase', v.porciones]];
const portionLine = v => {
  if (isSingleServing(v) || (!v.porcion && !v.porciones)) return '';
  const n = String(v.porciones || '').trim(), por = n ? `${n} ${n === '1' ? 'porción' : 'porciones'} por envase` : '';
  return v.porcion ? join(', ', `Tamaño de porción: ${lc(v.porcion)}`, por) : `Porciones por envase: ${n}`;
};
/* Estilos en línea de las tablas: la plantilla de la tienda no les da forma de tabla, y un <style> aparte puede quitarlo el editor de Magento. */
/* Atributos clásicos de tabla: si el editor de la tienda quita el style, bordes y espacios se conservan. */
const TA = 'width="100%" border="1" cellspacing="0" cellpadding="6"';
const TS = (() => {
  const b = 'padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell';
  return {
    table: 'display:table;width:100%;border-collapse:collapse;margin:8px 0', group: 'display:table-row-group', thead: 'display:table-header-group', tr: 'display:table-row',
    caption: 'display:table-caption;text-align:left;font-weight:600;padding:0 0 6px',
    head: 'padding:6px 8px;border-bottom:2px solid #999;text-align:left;vertical-align:top;display:table-cell;font-weight:700', row: `${b};font-weight:600`, cell: b,
    rowSub: 'padding:6px 8px 6px 24px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell;font-weight:400', cellSub: `${b};color:#666`,
    titulo: `${b};font-weight:700;background:#f2f2f2`, nota: `${b};font-style:italic;color:#666`,
    spec: `${b};font-weight:600;width:40%`
  };
})();
function nutriTableHtml(v) {
  const text = v.nutrimental;
  if (!text) return '';
  const p = parseNutrition(text);
  if (!p.rows.length) return '';
  const span = p.cols + 1;
  const th = p.head.slice(0, span).map(h => `<th scope="col" align="left" valign="top" style="${TS.head}">${escT(h)}</th>`).join('');
  const body = p.items.map(it => it.kind === 'titulo' ? `    <tr class="titulo" style="${TS.tr}"><th scope="colgroup" colspan="${span}" align="left" valign="top" style="${TS.titulo}">${escT(it.text)}</th></tr>`
    : it.kind === 'nota' ? `    <tr class="nota" style="${TS.tr}"><td colspan="${span}" align="left" valign="top" style="${TS.nota}">${escT(it.text)}</td></tr>`
    : `    <tr${it.sub ? ' class="sub"' : ''} style="${TS.tr}"><th scope="row" align="left" valign="top" style="${it.sub ? TS.rowSub : TS.row}">${escT(it.name)}</th>${Array.from({ length: p.cols }, (_, j) => `<td align="left" valign="top" style="${it.sub ? TS.cellSub : TS.cell}">${escT(it.cells[j] || '—')}</td>`).join('')}</tr>`).join('\n');
  return `<h2>Información nutrimental:</h2>\n<table id="tabla-nutrimental" class="tabla-nutrimental" aria-label="Información nutrimental" ${TA} style="${TS.table}">\n${p.caption ? `  <caption style="${TS.caption}">${escT(p.caption)}</caption>\n` : ''}  <thead style="${TS.thead}"><tr style="${TS.tr}">${th}</tr></thead>\n  <tbody style="${TS.group}">\n${body}\n  </tbody>\n</table>`;
}
/* Dato de la primera columna de valores, para las preguntas frecuentes. */
function nutriFact(v, re) {
  if (!v.nutrimental) return null;
  const p = parseNutrition(v.nutrimental), r = p.rows.find(x => re.test(x.name));
  if (!r || !r.cells[0]) return null;
  const basis = p.explicit && p.head[1] && !/^(cantidad|valor 1)$/i.test(p.head[1]) ? p.head[1] : p.caption;
  return { name: r.name, value: r.cells[0], head: basis ? `, ${lc(basis)}` : '' };
}

/* ---------- Plantillas de Magento ---------- */
const S = t => t ? `<strong>${escT(t)}</strong>` : '';
const liRows = pairs => pairs.filter(([, v]) => v).map(([l, v]) => `  <li><strong>${l}:</strong> ${escT(v)}</li>`).join('\n');
const assemble = (p, heading, pairs, extra = []) =>
  [`<p>${p.trim()}</p>`, `<h2>${heading}</h2>\n<ul>\n${liRows(pairs)}\n</ul>`, ...extra].join('\n');

/* Frases y bloques fijos de las plantillas aprobadas. Una sola fuente: las plantillas y el documento de reglas los leen de aquí. */
const LEGEND = {
  medMc: 'Uso y dosis conforme a la prescripción médica y al instructivo del producto. Consulte a su médico y evite automedicarse.',
  medReceta: 'Su venta y suministro requiere receta médica para garantizar su control sanitario.',
  medConservacion: 'Consérvese en su empaque original protegido de la luz y la humedad. Manténgase a la temperatura indicada en el envase. Fuera del alcance de los niños.',
  medAviso: ['Dosis: La que el médico señale.', 'Léase instructivo anexo impreso en el empaque del medicamento.', 'Consulte a su médico.', 'Evite automedicarse.'],
  disMc: 'Utilice el dispositivo conforme al instructivo del fabricante.',
  cosMc: 'Aplicar conforme a las indicaciones del fabricante.',
  higMc: 'Utilizar conforme a las indicaciones del fabricante.',
  cosResp: 'Este producto no es un medicamento.',
  disMedico: 'Consulte a su médico ante cualquier duda sobre sus mediciones.',
  supResp: 'El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa. Este producto no es un medicamento.',
  supConservacion: 'Consérvese bien cerrado en un lugar fresco y seco. No se deje al alcance de los niños.'
};
/* Frase de presentación según los datos: «en forma de líquido, en una botella de 200 ml». El envase solo entra si es una palabra; si el contenido ya
   empieza por el envase («Frasco con 100 piezas») se usa tal cual; sin envase, «en una presentación de …». `w` envuelve los datos (negritas en Magento). */
const ENVASE_ART = { lata: 'una', brick: 'un', paquete: 'un', frasco: 'un', bote: 'un', tarro: 'un', sobre: 'un', sachet: 'un', 'blíster': 'un', estuche: 'un', tubo: 'un', vial: 'un', pouch: 'un', display: 'un', botella: 'una', caja: 'una', lata: 'una', bolsa: 'una' };
const firstWord = t => (fold(String(t || '')).toLowerCase().match(/^\p{L}+/u) || [''])[0];
function presentPhrase(v, w = x => x) {
  const parts = [];
  if (v.forma) parts.push(`en forma de ${w(lc(v.forma))}`);
  if (v.contenido) {
    const own = ENVASE_ART[firstWord(v.contenido)], env = String(v.envase || '').trim(), envArt = ENVASE_ART[firstWord(env)];
    if (own) parts.push(`en ${own} ${w(lc(v.contenido))}`);
    else if (env && !/\s/.test(env) && envArt) parts.push(`en ${envArt} ${lc(env)} de ${w(v.contenido)}`);
    else parts.push(`en una presentación de ${w(v.contenido)}`);
  }
  return parts.join(', ');
}
/* Un resumen con viñetas en una línea («Aporte: • Proteínas: 20 g • Grasas: 5 g») se lee como frase en Merchant Center y en las preguntas. */
const flatBullets = t => String(t || '').replace(/\s*•\s*/g, '; ').replace(/:\s*;\s*/, ': ').replace(/^;\s*/, '').trim();
/* Composición en el HTML: si trae viñetas («•») sale como lista; si no, como texto. */
function compSec(t) {
  t = String(t || '').trim();
  if (!t) return [];
  const parts = t.split(/\s*•\s*/).map(x => x.trim()).filter(Boolean);
  if (parts.length < 3 || !t.includes('•')) return [`<h2>Composición:</h2>\n<p>${escT(t)}</p>`];
  const lead = t.startsWith('•') ? '' : parts.shift();
  return [`<h2>Composición:</h2>\n${lead ? `<p>${escT(lead)}</p>\n` : ''}<ul>\n${parts.map(x => `  <li>${escT(x)}</li>`).join('\n')}\n</ul>`];
}
/* Secciones de texto literal que se agregan al HTML de Magento solo si el dato fue capturado: [encabezado, texto]. */
const secs = pairs => pairs.filter(([, t]) => t).map(([h, t]) => `<h2>${h}</h2>\n<p>${escP(t)}</p>`);
/* Lista con viñetas a partir de un texto separado por comas, punto y coma o saltos de línea. */
const listSec = (h, text) => { const items = String(text || '').split(/\s*[,;\n]+\s*/).map(x => x.replace(/\.+$/, '').trim()).filter(Boolean).map(cap); return items.length ? [`<h2>${h}</h2>\n<ul>\n${items.map(x => `  <li>${escT(x)}</li>`).join('\n')}\n</ul>`] : []; };
/* ---------- Cosméticos: nombre sin repetir, género del tipo, presentación y atributos verificados ---------- */
/* Artículo del tipo de producto por su primera palabra. Si no está en la lista se redacta sin género («con …» en vez de «formulado con …»). */
const COS_ART = { serum: 'un', locion: 'una', crema: 'una', gel: 'un', protector: 'un', bloqueador: 'un', base: 'una', shampoo: 'un', champu: 'un', acondicionador: 'un', mascarilla: 'una', limpiador: 'un', tonico: 'un', agua: 'una', aceite: 'un', balsamo: 'un', exfoliante: 'un', contorno: 'un', labial: 'un', rubor: 'un', sombra: 'una', delineador: 'un', corrector: 'un', polvo: 'un', spray: 'un', emulsion: 'una', espuma: 'una', jabon: 'un', desodorante: 'un', fluido: 'un', leche: 'una', bruma: 'una', esencia: 'una', ampolleta: 'una', parche: 'un', maquillaje: 'un', tratamiento: 'un', repelente: 'un', perfume: 'un', colonia: 'una', tinte: 'un', pomada: 'una', unguento: 'un', mascara: 'una', brillo: 'un', iluminador: 'un', primer: 'un', prebase: 'una', esmalte: 'un', enjuague: 'un', concentrado: 'un', gotero: 'un' };
const foldTok = s => fold(String(s || '')).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
/* «Loción hidratante» + «Loción corporal» = «Loción hidratante corporal»: del tipo se quitan las palabras que el nombre ya trae. */
const mergeTipo = (producto, tipo) => {
  const have = new Set(foldTok(producto));
  return join(' ', producto, String(tipo || '').split(/\s+/).filter(w => w && !foldTok(w).every(t => have.has(t))).join(' '));
};
const isFpsText = t => /^\s*(?:fps|spf)\b/i.test(t || '');
/* Activos: lo destacado, y el activo principal solo si lo destacado no lo dice ya. */
const cosActivos = v => {
  const a = isFpsText(v.atributo) ? '' : v.atributo, i = v.ingredientes;
  if (a && i) { const have = new Set(foldTok(i)); return foldTok(a).every(t => have.has(t)) ? i : `${a}, ${i}`; }
  return a || i || '';
};
/* «Se presenta en un frasco con gotero de 30 mL». El envase es la presentación, el contenido es la cantidad. */
function cosPresent(v, w = x => x) {
  const env = String(v.envase || '').trim();
  if (v.contenido) {
    if (env) { const art = ENVASE_ART[firstWord(env)]; return `en ${art ? art + ' ' : ''}${lc(env)} de ${w(v.contenido)}`; }
    return `con contenido neto de ${w(v.contenido)}`;
  }
  return env ? `en ${lc(env)}` : '';
}
/* Atributos declarados contra la lista INCI. Solo una lista fija y corta; sin INCI no se verifica nada. */
const EDULC_RE = /\b(?:sucralosa|aspartamo|aspartame|acesulfamo|acesulfame|sacarina|ciclamato|neotamo|advantamo|glic[oó]sidos? de esteviol|esteviol|estevia|stevia|sucralose)\b/i;
const ATTR_WHY = { fragancia: 'fragancia (Parfum, Fragrance o Aroma)', alcohol: 'alcohol (Alcohol Denat. o Ethanol)', parabenos: 'parabenos', aluminio: 'aluminio', sulfatos: 'sulfatos', 'azúcar': 'azúcar (azúcar, sacarosa o jarabes)', 'cafeína': 'cafeína', gluten: 'cereales con gluten (trigo, cebada, centeno o malta)', edulcorantes: 'edulcorantes' };
const COS_ATTR = [
  ['fragancia', /\bsin (?:fragancia|perfume|aroma)s?\b|\blibre de (?:fragancia|perfume)s?\b|\bfragrance[- ]free\b/i, /\b(parfum|fragrance|aroma|perfume)\b/i, /\b(linalool|limonene|citronellol|geraniol|citral|eugenol|coumarin|hexyl cinnamal|benzyl salicylate|benzyl alcohol)\b/i],
  ['alcohol', /\bsin alcohol\b|\blibre de alcohol\b|\balcohol[- ]free\b/i, /\b(alcohol denat\.?|denatured alcohol|sd alcohol|ethanol)\b/i, null],
  ['parabenos', /\bsin parabenos?\b|\blibre de parabenos?\b|\bparaben[- ]free\b/i, /\b(?:methyl|ethyl|propyl|butyl|isobutyl|isopropyl)paraben\b/i, null],
  ['aluminio', /\bsin aluminio\b|\blibre de aluminio\b|\baluminum[- ]free\b/i, /\b(?:aluminum|aluminium|aluminio)\b/i, null],
  ['azúcar', /\bsin az[uú]car(?:es)?\b|\blibre de az[uú]car(?:es)?\b|\bsugar[- ]free\b/i, /\b(?:az[uú]car|sacarosa|jarabe de (?:glucosa|ma[ií]z|fructosa|agave)|fructosa|dextrosa|miel)\b/i, null],
  ['cafeína', /\bsin cafe[ií]na\b|\bdescafeinad[oa]\b|\bcaffeine[- ]free\b/i, /\b(?:cafe[ií]na|guaran[aá]|caffeine)\b/i, null],
  ['gluten', /\bsin gluten\b|\blibre de gluten\b|\bgluten[- ]free\b/i, /\b(?:trigo|cebada|centeno|malta|gluten)\b/i, /\bavena\b/i],
  ['edulcorantes', /\bsin edulcorantes?\b|\blibre de edulcorantes?\b/i, EDULC_RE, null],
  ['sulfatos', /\bsin sulfatos?\b|\blibre de sulfatos?\b|\bsulfate[- ]free\b/i, /\b(?:sodium|ammonium) (?:lauryl|laureth) sulfate\b|\bsl?es\b/i, null]
];
function cosAttrs(v, ing = v.inci) {
  const items = String(v.atributos || '').split(/\s*[,;\n]+\s*/).map(x => x.replace(/\.+$/, '').trim()).filter(Boolean);
  const ok = [], bad = [], warn = [];
  items.forEach(a => {
    const rule = ing ? COS_ATTR.find(([, say]) => say.test(a)) : null;
    if (rule && rule[2].test(ing)) bad.push({ attr: a, why: rule[0] });
    else { ok.push(a); if (rule && rule[3] && rule[3].test(ing)) warn.push({ attr: a, why: rule[0] }); }
  });
  return { ok, bad, warn };
}
const COS_ZONA = [[/\bfacial\b|\brostro\b/i, /\b(cuerpo|pies|manos|cabello|cuero cabelludo)\b/i, /\b(rostro|cara|cuello|facial)\b/i], [/\bcorporal\b/i, /\b(rostro|ojos|labios)\b/i, /\b(cuerpo|corporal|piernas|brazos|manos|pies)\b/i]];
/* Primera mitad de la introducción de un cosmético. `w` envuelve los datos (negritas en Magento); `withLab` agrega el laboratorio. */
function cosIntro(v, w = x => x, withLab = false) {
  const d = dedupeFields(v), name = join(' ', v.marca, d.producto);
  const art = COS_ART[firstWord(v.tipo)], un = v.tipo ? (art || 'un') : 'un', tipo = v.tipo ? lc(v.tipo) : 'producto cosmético';
  let p = `${w(name)} es ${un} ${tipo}`;
  if (withLab && v.fabricante) p += ` de ${w(v.fabricante)}`;
  if (v.variante) p += /^(?:tono|color)\b/i.test(v.variante) ? ` en ${w(lc(v.variante))}` : ` (${w(v.variante)})`;
  const withs = [], act = cosActivos(v);
  if (v.fps) withs.push(`con ${w('FPS ' + v.fps)}${v.nivel ? ` (protección ${lc(v.nivel)})` : ''}${v.espectro ? ` y ${lc(v.espectro)}` : ''}`);
  if (act) withs.push(`${art ? (art === 'una' ? 'formulada' : 'formulado') + ' ' : ''}con ${lc(act)}`);
  if (withs.length) p += ', ' + withs.join(', ');
  if (v.piel) p += `, para ${lc(v.piel)}`;
  return p;
}
/* ---------- Cuidado personal: género y número del tipo, aviso y presentación ---------- */
const HIG_ART = { pasta: 'una', shampoo: 'un', champu: 'un', desodorante: 'un', antitranspirante: 'un', jabon: 'un', enjuague: 'un', acondicionador: 'un', gel: 'un', crema: 'una', locion: 'una', espuma: 'una', repelente: 'un', cepillo: 'un', hilo: 'un', talco: 'un', aceite: 'un', toallita: 'una', panal: 'un', hisopo: 'un', cotonete: 'un', panuelo: 'un', rastrillo: 'un', tampon: 'un' };
const HIG_PLURAL = new Set(['toallas', 'panales', 'tampones', 'cotonetes', 'hisopos', 'panuelos', 'rastrillos', 'toallitas', 'protectores', 'cepillos']);
/* Artículos de higiene que nadie confunde con un medicamento: sin el aviso «no es un medicamento». */
const HIG_SIN_AVISO = new Set(['toalla', 'toallas', 'panal', 'panales', 'tampon', 'tampones', 'cotonete', 'cotonetes', 'hisopo', 'hisopos', 'panuelo', 'panuelos', 'rastrillo', 'rastrillos', 'cepillo', 'cepillos', 'hilo', 'protectores']);
const higTipo = v => v.tipo || v.producto || '';
const higAviso = v => !HIG_SIN_AVISO.has(firstWord(higTipo(v)));
const higBeneficio = v => v.beneficio || v.uso || '';
function higIntro(v, w = x => x, withLab = false) {
  const d = dedupeFields(v), name = join(' ', v.marca, v.tipo ? d.producto : ''), f = firstWord(v.tipo), plural = HIG_PLURAL.has(f);
  const tipo = v.tipo ? lc(v.tipo) : '';
  let p = !v.tipo ? `${w(join(' ', v.marca, v.producto))} es un producto de higiene y cuidado personal` : plural ? `${w(name)} son ${tipo}` : `${w(name)} es ${HIG_ART[f] || 'un'} ${tipo}`;
  if (withLab && v.fabricante) p += ` de ${w(v.fabricante)}`;
  if (v.variante) p += /^(aroma|sabor|tono)\b/i.test(v.variante) ? ` en ${w(lc(v.variante))}` : ` en variante ${w(lc(v.variante))}`;
  if (v.talla) p += `, ${w(lc(v.talla))}`;
  const withs = [], act = v.ingredientes;
  if (v.fluor) withs.push('con flúor');
  if (act) withs.push(`con ${lc(act)}`);
  if (withs.length) p += ', ' + withs.join(', ');
  if (v.publico) p += `, para ${lc(v.publico)}`;
  return p;
}
function higPresent(v, w = x => x) {
  const env = String(v.envase || '').trim();
  if (v.contenido) {
    if (env) { const art = ENVASE_ART[firstWord(env)]; return `en ${art ? art + ' ' : ''}${lc(env)} de ${w(v.contenido)}`; }
    return `con contenido neto de ${w(v.contenido)}`;
  }
  return env ? `en ${lc(env)}` : '';
}
/* ---------- Bebidas: género del tipo, paquetes y tipos con reglas propias ---------- */
const BEB_ART = { bebida: 'una', suero: 'un', formula: 'una', jugo: 'un', leche: 'una', agua: '', nutricion: '', isotonica: 'una', electrolit: 'un' };
const isPackQty = c => /\d\s*x\s*\d/i.test(c || '');
const bebFormula = v => /\bf[oó]rmula (?:infantil|para lactantes|de seguimiento|de continuaci[oó]n)\b|\blactantes?\b/i.test(v.tipo || '');
const bebSuero = v => /\bsuero oral\b|\bsoluci[oó]n de rehidrataci[oó]n\b|\bsales de rehidrataci[oó]n\b/i.test(v.tipo || '');
const bebBeneficio = v => bebFormula(v) ? '' : (v.beneficio || '');
const bebSabor = v => String(v.sabor || '').replace(/^sabor\s+/i, '');
function bebIntro(v, w = x => x, withLab = false) {
  const d = dedupeFields(v), name = join(' ', v.marca, v.producto && foldTok(v.tipo).every(t => foldTok(v.producto).includes(t)) ? '' : v.producto), f = firstWord(v.tipo);
  const art = BEB_ART[f] === undefined ? 'una' : BEB_ART[f];
  let p = `${w(name)} es ${art ? art + ' ' : ''}${v.tipo ? lc(v.tipo) : 'bebida'}`;
  if (withLab && v.fabricante) p += ` de ${w(v.fabricante)}`;
  if (bebSabor(v)) p += ` sabor ${w(lc(bebSabor(v)))}`;
  if (v.etapa) p += `, ${w(lc(v.etapa))}`;
  if (v.atributo) p += `, ${lc(v.atributo)}`;
  if (v.publico) p += `, para ${lc(v.publico)}`;
  return p;
}
function bebPresent(v, w = x => x) {
  const env = String(v.envase || '').trim();
  if (v.contenido) {
    if (env) { const art = ENVASE_ART[firstWord(env)]; return `en ${art ? art + ' ' : ''}${lc(env)}${isPackQty(v.contenido) ? ` (${w(v.contenido)})` : ` de ${w(v.contenido)}`}`; }
    return `con contenido neto de ${w(v.contenido)}`;
  }
  return env ? `en ${lc(env)}` : '';
}
/* ---------- Dispositivos médicos: género y número del tipo, tecnología sin repetir y cierre de mediciones ---------- */
const DIS_ART = { baumanometro: 'un', tensiometro: 'un', glucometro: 'un', termometro: 'un', oximetro: 'un', pulsioximetro: 'un', nebulizador: 'un', lancetero: 'un', bascula: 'una', humidificador: 'un', vaporizador: 'un', estetoscopio: 'un', inhalocamara: 'una', esfigmomanometro: 'un', aspirador: 'un' };
const DIS_PLURAL = new Set(['tiras', 'lancetas', 'agujas', 'jeringas', 'guantes', 'gasas', 'electrodos', 'canulas', 'algodones', 'mascarillas', 'cubrebocas']);
const DIS_MEDIDOR = new Set(['baumanometro', 'tensiometro', 'glucometro', 'termometro', 'oximetro', 'pulsioximetro', 'bascula', 'esfigmomanometro']);
const disPlural = v => DIS_PLURAL.has(firstWord(v.tipo));
const disMedidor = v => DIS_MEDIDOR.has(firstWord(v.tipo));
/* La tecnología sin las palabras que el tipo ya dice: «Termómetro infrarrojo» + «Infrarrojo sin contacto» = «sin contacto». */
const disTec = v => { const have = new Set(foldTok(v.tipo)); return String(v.tecnologia || '').split(/\s+/).filter(w => w && !foldTok(w).every(t => have.has(t))).join(' '); };
const disList = t => String(t || '').split(/\s*(?:\n|;|,|\s+y\s+)\s*/).map(x => x.replace(/\.+$/, '').trim()).filter(Boolean);
function disIntro(v, w = x => x, withFab = false) {
  const f = firstWord(v.tipo), plural = disPlural(v), art = plural ? 'unas' : (DIS_ART[f] || 'un');
  let p = `${w(join(' ', v.marca, v.modelo))} ${plural ? 'son' : 'es'} ${art} ${lc(v.tipo || 'producto')}`;
  if (withFab && v.fabricante) p += ` de ${w(v.fabricante)}`;
  if (disTec(v)) p += `, ${w(lc(disTec(v)))}`;
  if (v.publico) p += `, para ${lc(v.publico)}`;
  return p;
}
function disPresent(v, w = x => x) {
  const env = String(v.presentacion || '').trim();
  if (v.contenido) {
    if (env) { const art = ENVASE_ART[firstWord(env)]; return `en ${art ? art + ' ' : ''}${lc(env)} con ${w(v.contenido)}`; }
    return `con contenido de ${w(v.contenido)}`;
  }
  return env ? `en ${lc(env)}` : '';
}
/* Especificaciones: una línea «Nombre | Valor». Las líneas sin barra se ignoran en la tabla y la revisión avisa. */
const specRows = t => String(t || '').split(/\r?\n/).map(l => l.trim()).filter(l => l.includes('|')).map(l => { const i = l.indexOf('|'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }).filter(r => r[0] && r[1]);
const specHtml = t => { const r = specRows(t); return r.length ? `<h2>Especificaciones técnicas:</h2>\n<table id="especificaciones-tecnicas" class="tabla-especificaciones" aria-label="Especificaciones técnicas" ${TA} style="${TS.table}">\n<tbody style="${TS.group}">\n${r.map(([a, b]) => `  <tr style="${TS.tr}"><th scope="row" align="left" valign="top" style="${TS.spec}">${escT(a)}</th><td align="left" valign="top" style="${TS.cell}">${escT(b)}</td></tr>`).join('\n')}\n</tbody>\n</table>` : ''; };
const DIS_AMBER = [[/\bcl[ií]nicamente (?:validad|probad|comprobad)\w*/i, 'clínicamente validado'], [/\bprecisi[oó]n cl[ií]nica\b/i, 'precisión clínica'], [/\b100\s?%\s*(?:exact|precis)\w*/i, '100% exacto'], [/\bdiagn[oó]stic\w*/i, 'diagnóstico'], [/\b(?:grado|nivel) m[eé]dic[oa]\b/i, 'grado médico']];
/* ---------- Accesorios: género y número del tipo, material sin repetir, guía de tallas y tipos que suelen ser dispositivos médicos ---------- */
const ACC_ART = { media: 'una', muneca: 'una', munequera: 'una', rodillera: 'una', tobillera: 'una', faja: 'una', baston: 'un', venda: 'una', pastillero: 'un', bolsa: 'una', collarin: 'un', cabestrillo: 'un', andadera: 'una', almohadilla: 'una', cojin: 'un', parches: 'unos', muletas: 'unas', medias: 'unas', vendas: 'unas', guantes: 'unos', cubrebocas: '', calcetines: 'unos' };
const ACC_PLURAL = new Set(['parches', 'muletas', 'medias', 'vendas', 'guantes', 'cubrebocas', 'calcetines']);
const ACC_DISP = /cubrebocas|mascarilla quir|muleta|bast[oó]n|andadera|silla de ruedas|media[s]? de compresi[oó]n/i;
const accTipo = v => v.tipo || v.producto || '';
const accPlural = v => ACC_PLURAL.has(firstWord(accTipo(v)));
const accMaterial = v => { const have = new Set(foldTok(accTipo(v))); return String(v.material || '').split(/\s+/).filter(w => w && !foldTok(w).every(t => have.has(t))).join(' '); };
const accTalla = v => v.talla ? (/^talla\b/i.test(v.talla) ? v.talla : `Talla ${v.talla}`) : '';
function accIntro(v, w = x => x, withFab = false) {
  const f = firstWord(accTipo(v)), plural = accPlural(v), art = ACC_ART[f] === undefined ? 'un' : ACC_ART[f], name = join(' ', v.marca, v.tipo ? v.producto : '');
  let p = `${w(name)} ${plural ? 'son' : 'es'} ${art ? art + ' ' : ''}${accTipo(v) ? lc(accTipo(v)) : 'accesorio'}`;
  if (withFab && v.fabricante) p += ` de ${w(v.fabricante)}`;
  if (v.compresion) p += `, ${w(v.compresion)}`;
  if (accMaterial(v)) p += `, de ${lc(accMaterial(v))}`;
  if (v.publico) p += `, para ${lc(v.publico)}`;
  return p;
}
function accPresent(v, w = x => x) {
  const env = String(v.envase || '').trim();
  if (v.contenido) {
    if (env) { const art = ENVASE_ART[firstWord(env)]; return `en ${art ? art + ' ' : ''}${lc(env)} con ${w(v.contenido)}`; }
    return `con contenido de ${w(v.contenido)}`;
  }
  return env ? `en ${lc(env)}` : '';
}
const accBeneficios = v => { const l = String(v.beneficios || '').split(/\n+/).map(x => x.replace(/\.+$/, '').trim()).filter(Boolean); const u = v.uso ? [v.uso] : []; return [...u, ...l.filter(x => !u.some(y => foldTok(y).join(' ') === foldTok(x).join(' ')))]; };
const tallasHtml = t => { const r = specRows(t); return r.length ? `<h2>Guía de tallas y medidas:</h2>\n<table id="guia-de-tallas" class="tabla-especificaciones" aria-label="Guía de tallas y medidas" ${TA} style="${TS.table}">\n<tbody style="${TS.group}">\n${r.map(([a, b]) => `  <tr style="${TS.tr}"><th scope="row" align="left" valign="top" style="${TS.spec}">${escT(a)}</th><td align="left" valign="top" style="${TS.cell}">${escT(b)}</td></tr>`).join('\n')}\n</tbody>\n</table>` : ''; };
const ACC_MED = [[/\bv[aá]rices\b|\bflebitis\b|\btrombosis\b|\bartritis\b|\bartrosis\b|\bhernia\b|\blumbalgia\b/i, 'enfermedad']];
const ACC_AMBER = [[/\baliv(?:ia|io|ian|iar|ios)\b/i, 'alivia'], [/\bcorrig\w+/i, 'corrige'], [/\bterap[eé]utic\w*/i, 'terapéutico'], [/\bortop[eé]dic[oa]s? profesional/i, 'ortopédico profesional']];
const NOTA_SUP = `<h2>Condiciones de conservación:</h2>\n<p>${LEGEND.supConservacion}</p>`;

/* Áreas terapéuticas o de uso. Lista cerrada: sirve para clasificar y para que la IA proponga complementos; no sale en ningún texto. */
const AREAS = ['Diabetes y metabolismo', 'Control de peso', 'Cardiovascular', 'Digestivo y gastrointestinal', 'Respiratorio y alergias', 'Dolor e inflamación', 'Infecciones', 'Salud mental y neurología', 'Hormonal y salud sexual', 'Piel y dermatología', 'Ojos y oídos', 'Oncología e inmunología', 'Nutrición y vitaminas', 'Hidratación', 'Higiene y cuidado personal', 'Otra'];
const areaOpts = () => [['', 'Sin declarar'], ...AREAS.map(x => [x, x])];
/* Código ATC de la OMS, de 1 a 5 niveles: A, A10, A10B, A10BX, A10BX16. */
const ATC_RE = /^[A-Z](?:\d{2}(?:[A-Z](?:[A-Z](?:\d{2})?)?)?)?$/;
/* ---------- Categorías ---------- */
const CATS = {
  med: {
    emoji: '💊', name: 'Medicamentos', range: [50, 100],
    fields: [
      F('marca','Marca',{req:1,ph:'Mounjaro'}),
      F('concentracion','Concentración',{req:1,ph:'2.5 mg'}),
      F('volumen','Volumen',{ph:'0.6 mL',hint:'Solo aplica a líquidos e inyectables.'}),
      F('principio','Principio activo',{req:1,ph:'Tirzepatida'}),
      F('forma','Forma farmacéutica',{req:1,pres:1,ph:'Solución inyectable'}),
      F('contenido','Presentación o piezas',{req:1,pres:1,ph:'30 o Caja con 4 plumas',hint:'Si capturas solo un número, se interpreta como piezas. Ejemplo: 30 → 30 piezas.'}),
      F('laboratorio','Laboratorio',{req:1,ph:'Eli Lilly'}),
      F('categoria','Categoría',{ph:'Endocrinología',hint:'Categoría del árbol de la tienda, por ejemplo Endocrinología. Opcional. Aparece en la ficha técnica de Magento.'}),
      F('via','Vía de administración',{req:1,g:'d',ph:'Subcutánea'}),
      F('receta','¿Requiere receta médica?',{req:1,g:'d',type:'select',opts:[['','Sin declarar'],['si','Sí requiere receta'],['no','No requiere receta']],hint:'Dato regulatorio obligatorio. Sin él no se genera el HTML de Magento.'}),
      F('otc','¿Es de venta libre (OTC) y se puede anunciar al público?',{g:'i',type:'select',opts:[['','Sin declarar'],['si','Sí, es OTC'],['no','No']],hint:'Dato interno. No sale en la ficha. Solo si lo confirmas, las preguntas frecuentes incluyen «¿Para qué se usa?» y «¿Cómo se usa?». Sin declarar cuenta como No. «No requiere receta» no basta: confirma con tu responsable regulatorio.'}),
      F('leyenda','Leyenda regulatoria adicional',{g:'d',type:'area',hint:'Solo si viene en la ficha de origen.'}),
      F('area','Área terapéutica',{g:'i',type:'select',opts:areaOpts(),hint:'Dato interno. No sale en la ficha, en el CSV ni en Magento.'}),
      F('area2','Segunda área terapéutica',{g:'i',type:'select',opts:areaOpts(),hint:'Solo si el producto tiene dos usos, por ejemplo diabetes y control de peso.'}),
      F('atc','Código ATC',{g:'i',raw:1,upper:1,ph:'A10BX16',hint:'Clasificación Anatómica, Terapéutica y Química de la OMS. Opcional. Verifícalo en el índice ATC oficial.'}),
      F('especialidad','¿Es de alta especialidad?',{g:'i',type:'select',opts:[['','Sin declarar'],['si','Sí es de alta especialidad'],['no','No es de alta especialidad']],hint:'Dato interno. No sale en la ficha, en el CSV ni en Magento. Un medicamento con receta, de alta especialidad o sin declarar nunca se recomienda como complemento de otro producto.'}),
      F('indicaciones','Indicaciones',{g:'d',type:'area',sentence:1,hint:'Cópialas tal cual del inserto o del registro sanitario. Aparece en una sección aparte y en las preguntas frecuentes.'}),
      F('posologia','Posología o cómo se usa',{g:'d',type:'area',sentence:1,hint:'Dosis y frecuencia tal como están en el inserto. Aparece en una sección aparte.'}),
      F('poblacion','Población a la que va dirigido',{g:'d',type:'area',sentence:1,hint:'Por ejemplo, adultos o uso pediátrico, tal como indica el inserto.'}),
      F('contraindicaciones','Contraindicaciones y advertencias',{g:'d',type:'area',sentence:1,hint:'Tal como están en el inserto. Aparece en una sección aparte.'})
    ],
    title: [
      seg('Marca + concentración / volumen', ['marca','concentracion','volumen'], v => v.__fv === 2 ? v.marca : join(' ', v.marca, join(' / ', v.concentracion, v.volumen))),
      seg('Principio activo', ['principio'], v => v.__fv === 2 ? join(' ', v.principio, join(' / ', v.concentracion, v.volumen)) : v.principio),
      seg('Forma farmacéutica + presentación', ['forma','contenido'], v => { const b = joinForm(v.forma, v.contenido, true); return v.__fv === 1 && v.via ? `${b} (vía ${lc(v.via)})` : b; }),
      seg('Laboratorio', ['laboratorio'], v => v.laboratorio && (/^laboratorios?\b/i.test(v.laboratorio) ? v.laboratorio : 'Laboratorio ' + v.laboratorio))
    ],
    vital: ['principio'],
    mcUses: ['marca','principio','concentracion','forma','via','contenido','laboratorio'],
    mgUses: ['marca','principio','concentracion','forma','via','contenido','laboratorio'],
    mc: v => {
      const conc = join(' / ', v.concentracion, v.volumen);
      const head = join(' ', v.marca, v.principio && `(${v.principio})`, conc);
      return [
        join(' - ', join(', ', head, v.forma, v.contenido), v.laboratorio),
        v.principio && `Contiene ${join(' ', v.principio, conc)}`,
        v.forma && `Forma farmacéutica: ${v.forma}`,
        v.via && `Vía de administración: ${v.via}`,
        LEGEND.medMc,
        v.leyenda
      ];
    },
    mg: (v, fv) => {
      const conc = join(' / ', v.concentracion, v.volumen);
      const nom = S(join(' ', v.marca, v.principio && `(${v.principio})`, conc));
      let p = `${nom} es un medicamento`
        + (v.laboratorio ? ` desarrollado por el laboratorio ${S(v.laboratorio)}` : '') + '.';
      if (v.forma || v.via) {
        p += ' Esta presentación' + (v.forma ? ` en ${S(v.forma)}` : '')
          + (v.via ? ` está indicada para su administración por vía ${S(v.via)}, proporcionando` : ' proporciona')
          + ' la dosificación prescrita según las indicaciones de los profesionales de la salud.';
      }
      /* Familia de productos: otra redacción con los mismos datos y las mismas afirmaciones. */
      if (fv === 1) {
        p = `${nom} es un medicamento` + (v.laboratorio ? ` del laboratorio ${S(v.laboratorio)}` : '') + '.'
          + (v.forma || v.via ? ' Se presenta' + (v.forma ? ` en ${S(v.forma)}` : '') + (v.via ? ` y se administra por vía ${S(v.via)}` : '')
            + ', con la dosificación prescrita según las indicaciones de los profesionales de la salud.' : '');
      } else if (fv === 2) {
        p = (v.laboratorio ? `El laboratorio ${S(v.laboratorio)} desarrolla ${nom}, un medicamento` : `${nom} es un medicamento`)
          + (v.forma ? ` en ${S(v.forma)}` : '') + '.'
          + (v.via ? ` Su administración es por vía ${S(v.via)}` + ' y la dosificación es la prescrita según las indicaciones de los profesionales de la salud.' : (v.forma ? ' La dosificación es la prescrita según las indicaciones de los profesionales de la salud.' : ''));
      }
      if (v.receta === 'si') p += ' ' + LEGEND.medReceta;
      return assemble(p, 'Ficha técnica del producto:', [
        ['Nombre Comercial', v.marca], ['Sustancia Activa', v.principio], ['Concentración', conc],
        ['Forma Farmacéutica', v.forma], ['Presentación', v.contenido], ['Vía de Administración', v.via], ['Laboratorio', v.laboratorio], ['Categoría', v.categoria]
      ], [
        ...[['Indicaciones:', v.indicaciones], ['Cómo se usa:', v.posologia], ['Población a la que va dirigido:', v.poblacion], ['Contraindicaciones y advertencias:', v.contraindicaciones], ['Leyenda adicional:', v.leyenda]]
          .filter(([, t]) => t).map(([h, t]) => `<h2>${h}</h2>\n<p>${escP(t)}</p>`),
        `<h2>Condiciones de conservación:</h2>\n<p>${LEGEND.medConservacion}</p>`,
        `<h2>Aviso legal y de seguridad:</h2>\n<ul>\n${LEGEND.medAviso.map(x => `  <li>${x}</li>`).join('\n')}\n</ul>`
      ]);
    }
  },

  dis: {
    emoji: '🩺', name: 'Dispositivos médicos', range: [80, 150], titleSoft: 70,
    fields: [
      F('marca','Marca',{req:1,ph:'Omron'}),
      F('modelo','Modelo',{req:1,model:1,ph:'HEM-7121',hint:'Tal como aparece en el empaque. Se conserva exactamente como lo escribes.'}),
      F('tipo','Tipo de dispositivo',{req:1,ph:'Baumanómetro digital'}),
      F('tecnologia','Tecnología o zona de medición',{ph:'Automático de brazo',hint:'Opcional. Basta con la tecnología, el uso previsto o las características. Si repite palabras del tipo, no se repiten.'}),
      F('fabricante','Fabricante',{req:1,ph:'Omron'}),
      F('uso','Uso previsto',{g:'d',hint:'Solo si está validado en la ficha.'}),
      F('contenido','Contenido o piezas',{g:'d',pres:1,ph:'50 piezas',hint:'Opcional. Para insumos (tiras, lancetas). Entra al título.'}),
      F('presentacion','Presentación',{g:'d',pres:1,ph:'Caja',hint:'Opcional. Caja, frasco, estuche… Si escribes «Caja con 50 piezas» se separa sola.'}),
      F('publico','Dirigido a',{g:'d',ph:'Adultos',hint:'Opcional. Tal como aparece en el empaque.'}),
      F('registro','Registro sanitario',{g:'d',raw:1,ph:'Reg. No. 0000X2026 SSA',hint:'Opcional. Tal como aparece en el empaque. Si falta, la revisión avisa; no bloquea.'}),
      F('caracteristicas','Características técnicas verificables',{g:'d',type:'area',lines:1,rows:4,hint:'Una por línea o separadas por comas. Salen como lista.'}),
      F('especificaciones','Especificaciones técnicas',{g:'d',type:'area',raw:1,lines:1,rows:5,ph:'Rango de presión | 0 a 299 mmHg',hint:'Opcional. Una línea por dato, «Nombre | Valor», tal cual del empaque: rango, memoria, alimentación, medida del brazalete. Sale como tabla.'}),
      F('paquete','Contenido del paquete',{g:'d',hint:'Separado por comas. Sale como lista.'}),
      F('compatibilidad','Compatibilidad',{g:'d',type:'area',sentence:1,hint:'Opcional. Con qué es compatible, por ejemplo «Tiras reactivas Marca GT-50».'}),
      F('modo','Instrucciones de uso',{g:'d',type:'area',sentence:1,hint:'Opcional. Resumen tal cual del instructivo.'}),
      F('advertencias','Advertencias',{g:'d',type:'area',sentence:1,hint:'Opcional. Leyendas del empaque, tal cual.'}),
      F('declarada','Declarado en el empaque',{g:'d',type:'area',raw:1,hint:'Opcional. Validaciones o certificaciones tal como las dice el empaque, por ejemplo «Clínicamente validado». Se publican como declaradas y requieren sustento.'}),
      F('extra','Especificaciones adicionales',{g:'d',type:'area',hint:'Conectividad, memoria, muestra, etc.'}),
      F('tipoCorto','Tipo corto (para el meta title)',{g:'d',ph:'Baumanómetro',hint:'Opcional. Versión corta del tipo para las metas. No sale en la ficha.'}),
      F('compat','Insumos compatibles (SKU)',{g:'d',raw:1,hint:'SKU de los insumos o accesorios que van con este producto, separados por coma. Salen en crosssell_skus. No cambian ningún texto.'})
    ],
    title: [
      seg('Marca + modelo + tipo', ['marca','modelo','tipo']),
      Object.assign(seg('Tecnología o zona de medición', ['tecnologia'], v => cap(disTec(v))), { soft: true }),
      seg('Contenido', ['contenido'])
    ],
    vital: [],
    vitalAny: ['tecnologia','uso','caracteristicas'],
    mcUses: ['marca','modelo','tipo','tecnologia','uso','caracteristicas'],
    mgUses: ['marca','modelo','tipo','tecnologia','fabricante','uso','caracteristicas','paquete','presentacion'],
    mc: v => [
      disIntro(v),
      optMc('Uso previsto', v.uso && (disPlural(v) ? `Para ${lc(v.uso)}` : `Uso previsto: ${lc(v.uso)}`)),
      optMc('Características', disList(v.caracteristicas).length && cap(disList(v.caracteristicas).map(lc).join(', '))),
      optMc('Contenido del paquete', v.paquete && `Incluye ${disList(v.paquete).map(lc).join(', ')}`),
      optMc('Compatibilidad', v.compatibilidad && `Compatible con ${lc(v.compatibilidad)}`),
      optMc('Presentación', disPresent(v) && `Se presenta ${disPresent(v)}`),
      LEGEND.disMc
    ],
    mg: v => {
      let p = disIntro(v, S, true) + '.';
      if (v.uso) p += ` Su uso previsto es ${S(lc(v.uso))}.`;
      if (disPresent(v, S)) p += ` Se presenta ${disPresent(v, S)}.`;
      const car = disList(v.caracteristicas), pk = disList(v.paquete), extras = [];
      const lst = (h, a) => `<h2>${h}</h2>\n<ul>\n${a.map(x => `  <li>${escT(cap(x))}</li>`).join('\n')}\n</ul>`;
      if (specRows(v.especificaciones).length) extras.push(specHtml(v.especificaciones));
      if (pk.length) extras.push(lst('Contenido del paquete:', pk));
      if (v.compatibilidad) extras.push(`<h2>Compatibilidad:</h2>\n<p>${escP(v.compatibilidad)}</p>`);
      if (v.modo) extras.push(`<h2>Instrucciones de uso:</h2>\n<p>${escP(v.modo)}</p>`);
      if (v.extra) extras.push(`<h2>Especificaciones adicionales:</h2>\n<p>${escP(v.extra)}</p>`);
      if (v.declarada) extras.push(`<h2>Declarado en el empaque:</h2>\n<p>${escP(v.declarada)}</p>`);
      if (v.advertencias) extras.push(`<h2>Advertencias:</h2>\n<p>${escP(v.advertencias)}</p>`);
      extras.push(`<p>${LEGEND.disMc}${disMedidor(v) ? ' ' + LEGEND.disMedico : ''}</p>`);
      const ficha = `<h2>Ficha técnica del producto:</h2>\n<ul>\n${liRows([
        ['Marca', v.marca], ['Modelo', v.modelo], ['Tipo de dispositivo', v.tipo], ['Tecnología o zona de medición', v.tecnologia], ['Dirigido a', v.publico], ['Registro sanitario', v.registro],
        ['Contenido', v.contenido], ['Presentación', v.presentacion], ['Fabricante', v.fabricante], ['Categoría', v.categoria]
      ])}\n</ul>`;
      return [`<p>${p}</p>`, car.length ? lst('Características principales:', car) : '', ficha, ...extras].filter(Boolean).join('\n');
    }
  },

  cos: {
    emoji: '🧴', name: 'Dermacosméticos / Cosméticos', range: [80, 150], titleSoft: 70,
    fields: [
      F('marca','Marca',{req:1,ph:'La Roche-Posay'}),
      F('producto','Línea o nombre del producto',{ph:'Hyalu B5',hint:'La línea o el nombre comercial, sin repetir el tipo. Captura al menos el nombre o el tipo.'}),
      F('tipo','Tipo de producto',{ph:'Sérum facial',hint:'Qué es: Sérum facial, Loción corporal, Protector solar. Si el nombre ya lo dice, por ejemplo «Crema Hidratante», no se repite en el título.'}),
      F('beneficio','Beneficio principal',{ph:'Hidratación',hint:'Para qué sirve, como lo dice el empaque: Hidratación, Protección solar, Limpieza facial. Sin promesas médicas. Captura al menos el beneficio, el activo o el FPS.'}),
      F('atributo','Activo principal',{ph:'Ácido hialurónico',hint:'Opcional. El ingrediente destacado, si el empaque lo dice. Entra al título como «Con ácido hialurónico».'}),
      F('contenido','Contenido neto',{req:1,pres:1,ph:'30 mL',hint:'Solo la cantidad: 30 mL, 454 g, 2 x 473 mL. La presentación va en «Presentación»; si escribes «Frasco con gotero de 30 mL» se separa sola.'}),
      F('fabricante','Laboratorio',{req:1,ph:"L'Oréal"}),
      F('envase','Presentación (envase)',{g:'d',pres:1,ph:'Frasco con gotero',hint:'Opcional. Frasco con gotero, tubo, botella con bomba… Separado de la cantidad.'}),
      F('zona','Zona de aplicación',{g:'d',ph:'Rostro y cuello',hint:'Opcional. Dónde se aplica, como lo dice el empaque.'}),
      F('variante','Tono, aroma o variante',{g:'d',ph:'Tono 120 Beige',hint:'Opcional. Entra al título y al meta title para que cada variante tenga su propio título.'}),
      F('piel','Tipo de piel o necesidad declarada',{g:'d',hint:'Solo si está validado en el empaque.'}),
      F('ingredientes','Activos destacados',{g:'d',type:'area',hint:'Opcional. Los activos que destaca el empaque, por ejemplo «Ácido hialurónico, vitamina B5 y madecasósido». Salen en la introducción.'}),
      F('textura','Textura u objetivo cosmético',{g:'d'}),
      F('beneficios','Beneficios',{g:'d',type:'area',lines:1,rows:4,hint:'Opcional. Uno por línea, como aparecen en el empaque. Sin promesas médicas. Salen como lista al inicio de la ficha.'}),
      F('atributos','Características declaradas',{g:'d',type:'area',sentence:1,hint:'Opcional. Solo lo que dice el empaque, separado por comas: Sin fragancia, Sin aceites, No comedogénico. Se revisa contra la lista de ingredientes.'}),
      F('tipoCorto','Tipo corto (para el meta title)',{g:'d',ph:'Base fluida',hint:'Opcional. Versión corta del tipo para el meta title y la meta description. Si no lo capturas se usa el tipo completo. No sale en la ficha.'}),
      F('comercial','Frase comercial objetiva',{g:'d',type:'area',hint:'Sin adjetivos vacíos. Va al final de la descripción.'}),
      F('inci','Lista de ingredientes (INCI)',{g:'d',type:'area',raw:1,hint:'Cópiala tal cual del empaque, en el mismo orden. Aparece en una sección aparte.'}),
      F('modo','Modo de uso',{g:'d',type:'area',sentence:1,hint:'Tal como aparece en el empaque. Aparece en una sección aparte.'}),
      F('precauciones','Precauciones',{g:'d',type:'area',sentence:1,hint:'Leyendas del empaque, tal cual. Aparece en una sección aparte.'}),
      F('fps','Factor de protección solar (FPS)',{g:'d',hint:'Solo protectores solares. Ejemplo: 50+. Entra al título.'}),
      F('nivel','Nivel de protección',{g:'d',type:'select',opts:[['','Sin declarar'],['Baja','Baja'],['Media','Media'],['Alta','Alta'],['Muy alta','Muy alta']],hint:'Solo protectores solares. Debe coincidir con el empaque.'}),
      F('espectro','Espectro',{g:'d',ph:'Amplio espectro (UVA y UVB)',hint:'Solo protectores solares y solo si el empaque lo declara.'}),
      F('resistencia','Resistencia al agua',{g:'d',ph:'Resistente al agua',hint:'Solo protectores solares y solo si el empaque lo declara.'}),
      F('pao','Duración después de abierto (PAO)',{g:'d',ph:'12 meses',hint:'Opcional. Tal como aparece en el empaque.'}),
      F('origen','País de origen',{g:'d',ph:'Francia',hint:'Opcional. Tal como aparece en el empaque.'})
    ],
    title: [
      seg('Marca + línea + tipo', ['marca','producto','tipo'], v => join(' ', v.marca, mergeTipo(v.producto, v.tipo)), ['producto','tipo']),
      seg('FPS', ['fps'], v => v.fps && `FPS ${v.fps}`),
      Object.assign(seg('Activo o beneficio', ['atributo','beneficio'], v => v.fps ? '' : v.atributo && !isFpsText(v.atributo) ? `Con ${lc(v.atributo)}` : v.beneficio, ['atributo','beneficio','fps']), { soft: true }),
      seg('Variante', ['variante']),
      seg('Contenido', ['contenido'])
    ],
    vitalAny: ['atributo','beneficio','fps'],
    mcUses: ['marca','producto','tipo','beneficio','contenido','piel','textura','ingredientes'],
    mgUses: ['marca','producto','tipo','beneficio','contenido','fabricante','piel','textura'],
    mc: v => [
      cosIntro(v),
      optMc('Beneficio', v.beneficio && `Ofrece ${lc(v.beneficio)}`),
      optMc('Textura', v.textura && `Su textura es ${lc(v.textura)}`),
      optMc('Modo de uso', v.modo),
      optMc('Zona de aplicación', v.zona && `Se aplica en ${lc(v.zona)}`),
      optMc('Presentación', cosPresent(v) && `Se presenta ${cosPresent(v)}`),
      optMc('Frase comercial', v.comercial),
      LEGEND.cosResp
    ],
    mg: v => {
      const d = dedupeFields(v);
      let p = cosIntro(v, S, true) + '.';
      if (v.textura) p += ` Su textura es ${lc(v.textura)}.`;
      if (v.zona) p += ` Se aplica en ${lc(v.zona)}.`;
      if (cosPresent(v, S)) p += ` Se presenta ${cosPresent(v, S)}.`;
      const ben = String(v.beneficios || '').split(/\n+/).map(x => x.replace(/\.+$/, '').trim()).filter(Boolean).map(cap);
      if (!ben.length && v.beneficio) ben.push(cap(v.beneficio));
      const attrs = cosAttrs(v).ok;
      const extras = [];
      if (v.fps || v.nivel || v.espectro || v.resistencia) extras.push(`<h2>Protección solar:</h2>\n<ul>\n${liRows([['Factor de protección solar (FPS)', v.fps], ['Nivel de protección', v.nivel], ['Espectro', v.espectro], ['Resistencia al agua', v.resistencia]])}\n</ul>`);
      if (v.modo) extras.push(`<h2>Modo de uso:</h2>\n<p>${escP(v.modo)}</p>`);
      if (v.inci) extras.push(`<h2>Ingredientes:</h2>\n<p id="lista-ingredientes">${escT(v.inci)}</p>`);
      if (attrs.length) extras.push(`<h2>Características:</h2>\n<ul>\n${attrs.map(x => `  <li>${escT(cap(x))}</li>`).join('\n')}\n</ul>`);
      if (v.precauciones) extras.push(`<h2>Precauciones:</h2>\n<p>${escP(v.precauciones)}</p>`);
      if (v.comercial) extras.push(`<p>${escP(v.comercial)}</p>`);
      extras.push(`<p>${LEGEND.cosResp}</p>`);
      const ficha = `<h2>Ficha técnica del producto:</h2>\n<ul>\n${liRows([
        ['Marca', v.marca], ['Línea o nombre', d.producto], ['Tipo de producto', v.tipo], ['Zona de aplicación', v.zona], ['Tipo de piel', v.piel],
        ['Activo principal', isFpsText(v.atributo) ? '' : v.atributo], ['Variante', v.variante], ['Textura', v.textura], ['Contenido neto', v.contenido], ['Presentación', v.envase],
        ['Laboratorio', v.fabricante], ['Duración después de abierto (PAO)', v.pao], ['País de origen', v.origen], ['Categoría', v.categoria]
      ])}\n</ul>`;
      return [`<p>${p}</p>`, ben.length ? `<h2>Beneficios principales:</h2>\n<ul>\n${ben.map(x => `  <li>${escT(x)}</li>`).join('\n')}\n</ul>` : '', ficha, ...extras].filter(Boolean).join('\n');
    }
  },

  sup: {
    emoji: '🌿', name: 'Suplementos alimenticios', range: [50, 100],
    fields: [
      F('marca','Marca',{req:1,ph:'GNC'}),
      F('componente','Tipo o componente principal',{req:1,ph:'Fórmula hipercalórica',hint:'Qué es el producto o su ingrediente principal: Fórmula hipercalórica, Vitamina C, Proteína whey. «Suplemento alimenticio» no describe el producto.'}),
      F('forma','Forma',{req:1,pres:1,ph:'Cápsulas'}),
      F('contenido','Contenido neto o piezas',{req:1,pres:1,ph:'Frasco con 100 piezas'}),
      F('fabricante','Laboratorio',{req:1,ph:'GNC'}),
      F('composicion','Composición (resumen)',{g:'d',type:'area',hint:'Resumen para leer rápido, por ejemplo el aporte por porción. Si lo escribes con viñetas (•) sale como lista. La tabla completa va en «Información nutrimental».'}),
      F('caracteristicas','Características objetivas',{g:'d',type:'area',hint:'No conviertas ingredientes en beneficios si la ficha no lo dice.'}),
      F('tipoCorto','Tipo corto (para el meta title)',{g:'d',ph:'Fórmula hipercalórica',hint:'Opcional. Versión corta del tipo para el meta title y la meta description, por ejemplo «Fórmula hipercalórica». Si no lo capturas se usa el tipo completo. No sale en la ficha.'}),
      F('sabor','Sabor',{g:'d',ph:'Naranja',hint:'Opcional. Si lo capturas, entra en el título.'}),
      F('porcion','Tamaño de porción',{g:'d',ph:'1 cápsula',hint:'Opcional. Tal como aparece en la etiqueta.'}),
      F('porciones','Porciones por envase',{g:'d',ph:'100',hint:'Opcional. Tal como aparece en la etiqueta.'}),
      F('nutrimental','Información nutrimental',{g:'d',type:'area',raw:1,lines:1,rows:7,ph:'# Nutriente | Por porción | % VD',hint:'Opcional. Cópiala tal cual de la etiqueta, una fila por línea: Proteína | 20 g | 40 %. Si hay más de una columna (por porción, por 100 g, % VD), empieza con una línea de encabezados: # Nutriente | Por porción | Por 100 g | % VD. Un renglón dentro de otro empieza con guion: - Azúcares | 2 g. No se calcula nada: se muestra lo que captures.'}),
      F('modo','Modo de consumo',{g:'d',type:'area',sentence:1,hint:'Opcional. Tal como aparece en el empaque. Aparece en una sección aparte.'}),
      F('ingredientes','Lista de ingredientes',{g:'d',type:'area',raw:1,hint:'Opcional. Cópiala tal cual del empaque, en el mismo orden. Aparece en una sección aparte.'}),
      F('alergenos','Alérgenos',{g:'d',type:'area',sentence:1,hint:'Opcional. Tal como aparece en el empaque, por ejemplo «Contiene leche y soya». Aparece en una sección aparte.'}),
      F('advertencias','Advertencias',{g:'d',type:'area',sentence:1,hint:'Opcional. Leyendas del empaque, tal cual: embarazo, lactancia, menores, «consulte a su médico». Aparece en una sección aparte.'}),
      F('atributos','Atributos del empaque',{g:'d',type:'area',sentence:1,hint:'Opcional. Solo lo que dice el empaque, separado por comas: Vegano, Sin gluten, Sin azúcar añadida. Salen como lista.'}),
      F('publico','Dirigido a',{g:'d',ph:'Adultos',hint:'Opcional. Tal como aparece en el empaque, por ejemplo Adultos o Niños mayores de 4 años.'}),
      F('envase','Tipo de envase',{g:'d',pres:1,ph:'Bote',hint:'Opcional. Frasco, bote, sobre, caja… Separado de la cantidad.'})
    ],
    title: [
      seg('Marca + componente', ['marca','componente']),
      /* En el título el sabor va antes de la presentación; las plantillas de meta con {seg2} conservan el orden y el texto anteriores. */
      seg('Sabor', ['sabor'], v => saborTxt(v.sabor), undefined, { mo: 2 }),
      seg('Forma + contenido', ['forma','contenido'], v => joinForm(v.forma, v.contenido, 'sup'), undefined, { mo: 1, mfn: v => joinForm(v.forma, v.contenido) }),
      seg('Laboratorio', ['fabricante'])
    ],
    vital: ['componente'],
    mcUses: ['marca','componente','forma','contenido','fabricante','composicion'],
    mgUses: ['marca','componente','forma','contenido','fabricante'],
    mc: v => [
      join(' - ', join(' ', v.marca, v.componente && `(${v.componente})`, v.contenido), v.fabricante),
      'Suplemento alimenticio' + (v.forma ? ' en forma de ' + lc(v.forma) : '') + (v.composicion ? ' que contiene ' + lc(flatBullets(v.composicion)) : ''),
      optMc('Sabor', v.sabor && saborTxt(v.sabor)),
      optMc('Dirigido a', v.publico && `Dirigido a ${lc(v.publico)}`),
      optMc('Porción', portionLine(v)),
      optMc('Modo de consumo', v.modo),
      optMc('Características', v.caracteristicas),
      LEGEND.supResp
    ],
    mg: v => {
      let p = `${S(join(' ', v.marca, v.componente && `(${v.componente})`))} es un producto alimenticio` + (v.fabricante ? ` elaborado por el laboratorio ${S(v.fabricante)}` : '') + '.';
      if (v.forma || v.contenido) p += ` Este suplemento se presenta ${presentPhrase(v, S)}.`;
      p += ' ' + LEGEND.supResp;
      return assemble(p, 'Ficha técnica del suplemento:', [
        ['Marca', v.marca], ['Tipo o Componente Principal', v.componente], ['Forma', v.forma], ['Sabor', v.sabor],
        ['Contenido Neto/Piezas', v.contenido], ['Tipo de Envase', v.envase], ...portionRows(v), ...(v.publico && v.publico.length <= 60 ? [['Dirigido a', v.publico]] : []), ['Laboratorio', v.fabricante], ['Categoría', v.categoria]
      ], [...secs([['Dirigido a:', v.publico && v.publico.length > 60 ? v.publico : '']]), ...compSec(v.composicion), ...secs([['Ingredientes:', v.ingredientes], ['Alérgenos:', v.alergenos]]), ...listSec('Atributos:', v.atributos), ...secs([['Características:', v.caracteristicas], ['Modo de consumo:', v.modo], ['Advertencias:', v.advertencias]]), NOTA_SUP, ...(v.nutrimental ? [nutriTableHtml(v)].filter(Boolean) : [])]);
    }
  },

  beb: {
    emoji: '🥤', name: 'Bebidas e hidratación', titleSoft: 70,
    fields: [
      F('marca','Marca',{req:1,ph:'Electrolit'}),
      F('producto','Línea o nombre del producto',{ph:'Hidra',hint:'Opcional. La línea o el nombre comercial, sin repetir el tipo.'}),
      F('tipo','Tipo de bebida',{req:1,ph:'Bebida con electrolitos',hint:'Qué es: Bebida con electrolitos, Bebida de proteína, Agua alcalina, Fórmula infantil.'}),
      F('beneficio','Beneficio principal',{ph:'Reposición de líquidos y electrolitos',hint:'Opcional. Para qué sirve, como lo dice el empaque. Sin promesas médicas.'}),
      F('sabor','Sabor',{ph:'Coco',hint:'Opcional. Un agua sin sabor no lleva sabor. Si lo capturas, entra al título.'}),
      F('atributo','Atributo verificado',{ph:'Sin azúcar añadida',hint:'Opcional. Lo más buscado del empaque: Sin azúcar añadida, pH 9.5. Se omite del título si pasa de 70 caracteres.'}),
      F('contenido','Contenido neto',{req:1,pres:1,ph:'625 mL',hint:'Solo la cantidad: 625 mL, 12 x 330 mL, 800 g. La presentación va en «Presentación»; si escribes «Caja con 12 latas de 330 mL» se separa sola.'}),
      F('fabricante','Laboratorio',{g:'d'}),
      F('envase','Presentación (envase)',{g:'d',pres:1,ph:'Botella',hint:'Opcional. Botella, lata, caja con 12 latas, sobre… Separado de la cantidad.'}),
      F('etapa','Etapa',{g:'d',ph:'Etapa 1',hint:'Opcional. Para fórmulas infantiles.'}),
      F('publico','Dirigido a',{g:'d',ph:'Lactantes de 0 a 6 meses',hint:'Opcional. Tal como aparece en el empaque.'}),
      F('descripcion','Descripción objetiva',{g:'d',type:'area'}),
      F('caracteristicas','Características verificables',{g:'d',type:'area'}),
      F('beneficios','Beneficios',{g:'d',type:'area',lines:1,rows:4,hint:'Opcional. Uno por línea, como aparecen en el empaque. Sin promesas médicas. Salen como lista al inicio de la ficha.'}),
      F('atributos','Características declaradas',{g:'d',type:'area',sentence:1,hint:'Opcional. Solo lo que dice el empaque, separado por comas: Sin azúcar añadida, Sin cafeína, Sin gluten. Se revisa contra la lista de ingredientes.'}),
      F('leyenda','Sellos y leyendas del empaque',{g:'d',type:'area',raw:1,hint:'Opcional. Cópialos tal cual: EXCESO AZÚCARES, CONTIENE EDULCORANTES, NO RECOMENDABLE EN NIÑOS, CONTIENE CAFEINA, EVITAR EN NIÑOS. Si los ingredientes los exigen y faltan, la revisión avisa.'}),
      F('ingredientes','Lista de ingredientes',{g:'d',type:'area',raw:1,hint:'Opcional. Cópiala tal cual del empaque, en el mismo orden. Aparece en una sección aparte.'}),
      F('alergenos','Alérgenos',{g:'d',type:'area',sentence:1,hint:'Opcional. Tal como aparece en el empaque, por ejemplo «Contiene leche y soya». Aparece en una sección aparte.'}),
      F('modo','Modo de consumo',{g:'d',type:'area',sentence:1,hint:'Opcional. Tal como aparece en el empaque. Aparece en una sección aparte.'}),
      F('porcion','Tamaño de porción',{g:'d',ph:'1 cápsula',hint:'Opcional. Tal como aparece en la etiqueta.'}),
      F('porciones','Porciones por envase',{g:'d',ph:'100',hint:'Opcional. Tal como aparece en la etiqueta.'}),
      F('nutrimental','Información nutrimental',{g:'d',type:'area',raw:1,lines:1,rows:7,ph:'# Nutriente | Por porción | % VD',hint:'Opcional. Cópiala tal cual de la etiqueta, una fila por línea: Proteína | 20 g | 40 %. Si hay más de una columna (por porción, por 100 g, % VD), empieza con una línea de encabezados: # Nutriente | Por porción | Por 100 g | % VD. Un renglón dentro de otro empieza con guion: - Azúcares | 2 g. No se calcula nada: se muestra lo que captures.'}),
      F('tipoCorto','Tipo corto (para el meta title)',{g:'d',ph:'Bebida de proteína',hint:'Opcional. Versión corta del tipo para las metas. No sale en la ficha.'})
    ],
    title: [
      seg('Marca + línea + tipo', ['marca','producto','tipo'], v => join(' ', v.marca, mergeTipo(v.producto, v.tipo))),
      seg('Sabor', ['sabor'], v => saborTxt(v.sabor)),
      seg('Etapa', ['etapa']),
      Object.assign(seg('Atributo verificado', ['atributo']), { soft: true }),
      seg('Contenido', ['contenido'])
    ],
    vital: [],
    mcUses: ['marca','tipo','contenido','sabor'],
    mgUses: ['marca','tipo','contenido','sabor','fabricante'],
    mc: v => [
      bebIntro(v),
      optMc('Beneficio', bebBeneficio(v) && `Ofrece ${lc(bebBeneficio(v))}`),
      optMc('Descripción', v.descripcion),
      optMc('Características', v.caracteristicas),
      optMc('Modo de consumo', v.modo),
      optMc('Porción', portionLine(v)),
      optMc('Presentación', bebPresent(v) && `Se presenta ${bebPresent(v)}`)
    ],
    mg: v => {
      const d = dedupeFields(v);
      let p = bebIntro(v, S, true) + '.';
      if (bebPresent(v, S)) p += ` Se presenta ${bebPresent(v, S)}.`;
      const ben = String(v.beneficios || '').split(/\n+/).map(x => x.replace(/\.+$/, '').trim()).filter(Boolean).map(cap);
      if (!ben.length && bebBeneficio(v)) ben.push(cap(bebBeneficio(v)));
      const attrs = cosAttrs(v, v.ingredientes).ok, extras = [];
      if (v.nutrimental) extras.push(nutriTableHtml(v));
      if (v.modo) extras.push(`<h2>Modo de consumo:</h2>\n<p>${escP(v.modo)}</p>`);
      if (v.ingredientes) extras.push(`<h2>Ingredientes:</h2>\n<p>${escP(v.ingredientes)}</p>`);
      if (v.alergenos) extras.push(`<h2>Alérgenos:</h2>\n<p>${escP(v.alergenos)}</p>`);
      if (v.leyenda) extras.push(`<h2>Sellos y leyendas del empaque:</h2>\n<p>${escP(v.leyenda)}</p>`);
      if (v.descripcion) extras.push(`<h2>Descripción:</h2>\n<p>${escP(v.descripcion)}</p>`);
      if (v.caracteristicas) extras.push(`<h2>Características:</h2>\n<p>${escP(v.caracteristicas)}</p>`);
      if (attrs.length) extras.push(`<h2>Características declaradas:</h2>\n<ul>\n${attrs.map(x => `  <li>${escT(cap(x))}</li>`).join('\n')}\n</ul>`);
      const ficha = `<h2>Ficha técnica de la bebida:</h2>\n<ul>\n${liRows([
        ['Marca', v.marca], ['Línea o nombre', d.producto], ['Tipo de bebida', v.tipo], ['Sabor', bebSabor(v)], ['Etapa', v.etapa], ['Dirigido a', v.publico],
        ['Atributo verificado', v.atributo], ['Contenido neto', v.contenido], ['Presentación', v.envase], ...portionRows(v), ['Laboratorio', v.fabricante], ['Categoría', v.categoria]
      ])}\n</ul>`;
      return [`<p>${p}</p>`, ben.length ? `<h2>Beneficios principales:</h2>\n<ul>\n${ben.map(x => `  <li>${escT(x)}</li>`).join('\n')}\n</ul>` : '', ficha, ...extras].filter(Boolean).join('\n');
    }
  },

  hig: {
    emoji: '🪥', name: 'Cuidado personal e higiene', titleSoft: 70,
    fields: [
      F('marca','Marca',{req:1,ph:'Colgate'}),
      F('producto','Línea o nombre del producto',{ph:'Total 12',hint:'La línea o el nombre comercial, sin repetir el tipo. Captura al menos el nombre o el tipo.'}),
      F('tipo','Tipo de producto',{ph:'Pasta dental',hint:'Qué es: Pasta dental, Shampoo, Desodorante en barra, Toallas sanitarias, Pañales desechables. Si el nombre ya lo dice no se repite en el título.'}),
      F('beneficio','Beneficio principal',{ph:'Salud bucal completa',hint:'Para qué sirve, como lo dice el empaque. Sin promesas médicas.'}),
      F('variante','Aroma o variante',{ph:'Menta',hint:'Opcional. Aroma, sabor, tono o versión. Entra al título y al meta title para que cada variante tenga el suyo.'}),
      F('contenido','Contenido neto',{req:1,pres:1,ph:'100 mL',hint:'Solo la cantidad: 100 mL, 50 g, 60 piezas. La presentación va en «Presentación»; si escribes «Paquete con 60 piezas» se separa sola.'}),
      F('fabricante','Laboratorio',{req:1,ph:'Colgate-Palmolive'}),
      F('talla','Talla o etapa',{g:'d',ph:'Etapa 3',hint:'Opcional. Para pañales, toallas y similares. Entra al título.'}),
      F('publico','Dirigido a',{g:'d',ph:'Bebés de 6 a 10 kg',hint:'Opcional. Tal como aparece en el empaque.'}),
      F('envase','Presentación (envase)',{g:'d',pres:1,ph:'Tubo',hint:'Opcional. Tubo, barra, paquete, botella con dosificador… Separado de la cantidad.'}),
      F('uso','Uso objetivo',{g:'d',hint:'Opcional. Si coincide con el beneficio principal, captura solo el beneficio.'}),
      F('ingredientes','Activos destacados',{g:'d',type:'area',hint:'Opcional. Los activos que destaca el empaque, por ejemplo «Aceite de coco». Salen en la introducción.'}),
      F('beneficios','Beneficios',{g:'d',type:'area',lines:1,rows:4,hint:'Opcional. Uno por línea, como aparecen en el empaque. Sin promesas médicas. Salen como lista al inicio de la ficha.'}),
      F('caracteristicas','Características',{g:'d',type:'area'}),
      F('atributos','Características declaradas',{g:'d',type:'area',sentence:1,hint:'Opcional. Solo lo que dice el empaque, separado por comas: Sin sulfatos, Sin parabenos, Con alas. Se revisa contra la lista de ingredientes.'}),
      F('fluor','Flúor declarado',{g:'d',ph:'1,450 ppm',hint:'Opcional. Solo pastas dentales y solo si el empaque lo declara.'}),
      F('duracion','Duración declarada',{g:'d',ph:'48 horas',hint:'Opcional. Solo si el empaque la declara. Se publica como «declarada en el empaque» y requiere sustento.'}),
      F('tipoCorto','Tipo corto (para el meta title)',{g:'d',ph:'Pasta dental',hint:'Opcional. Versión corta del tipo para las metas. No sale en la ficha.'}),
      F('inci','Lista de ingredientes (INCI)',{g:'d',type:'area',raw:1,hint:'Opcional. Cópiala tal cual del empaque, en el mismo orden. Aparece en una sección aparte.'}),
      F('modo','Modo de uso',{g:'d',type:'area',sentence:1,hint:'Opcional. Tal como aparece en el empaque. Aparece en una sección aparte.'}),
      F('precauciones','Precauciones',{g:'d',type:'area',sentence:1,hint:'Opcional. Leyendas del empaque, tal cual. Aparece en una sección aparte.'})
    ],
    title: [
      seg('Marca + línea + tipo', ['marca','producto','tipo'], v => join(' ', v.marca, mergeTipo(v.producto, v.tipo)), ['producto','tipo']),
      Object.assign(seg('Beneficio', ['beneficio','uso'], v => v.beneficio || v.uso), { soft: true }),
      seg('Aroma o variante', ['variante']),
      seg('Talla o etapa', ['talla']),
      seg('Contenido', ['contenido'])
    ],
    vital: [],
    mcUses: ['marca','producto','tipo','beneficio','contenido','publico','ingredientes'],
    mgUses: ['marca','producto','tipo','beneficio','contenido','fabricante','publico'],
    mc: v => [
      higIntro(v),
      optMc('Beneficio', higBeneficio(v) && `Ofrece ${lc(higBeneficio(v))}`),
      optMc('Modo de uso', v.modo),
      optMc('Características', v.caracteristicas),
      optMc('Duración declarada', v.duracion && `Según su empaque, declara ${lc(v.duracion)} de duración`),
      optMc('Presentación', higPresent(v) && `Se presenta ${higPresent(v)}`),
      higAviso(v) && LEGEND.cosResp
    ],
    mg: v => {
      const d = dedupeFields(v);
      let p = higIntro(v, S, true) + '.';
      if (higPresent(v, S)) p += ` Se presenta ${higPresent(v, S)}.`;
      const ben = String(v.beneficios || '').split(/\n+/).map(x => x.replace(/\.+$/, '').trim()).filter(Boolean).map(cap);
      if (!ben.length && higBeneficio(v)) ben.push(cap(higBeneficio(v)));
      const attrs = cosAttrs(v).ok, extras = [];
      if (v.modo) extras.push(`<h2>Modo de uso:</h2>\n<p>${escP(v.modo)}</p>`);
      if (v.inci) extras.push(`<h2>Ingredientes:</h2>\n<p id="lista-ingredientes">${escT(v.inci)}</p>`);
      if (v.caracteristicas) extras.push(`<h2>Características:</h2>\n<p>${escP(v.caracteristicas)}</p>`);
      if (attrs.length) extras.push(`<h2>Características declaradas:</h2>\n<ul>\n${attrs.map(x => `  <li>${escT(cap(x))}</li>`).join('\n')}\n</ul>`);
      if (v.precauciones) extras.push(`<h2>Precauciones:</h2>\n<p>${escP(v.precauciones)}</p>`);
      if (higAviso(v)) extras.push(`<p>${LEGEND.cosResp}</p>`);
      const ficha = `<h2>Ficha técnica del producto:</h2>\n<ul>\n${liRows([
        ['Marca', v.marca], ['Línea o nombre', d.producto], ['Tipo de producto', v.tipo], ['Variante o aroma', v.variante], ['Talla o etapa', v.talla], ['Dirigido a', v.publico],
        ['Contenido neto', v.contenido], ['Presentación', v.envase], ['Flúor declarado', v.fluor], ['Duración declarada en el empaque', v.duracion], ['Laboratorio', v.fabricante], ['Categoría', v.categoria]
      ])}\n</ul>`;
      return [`<p>${p}</p>`, ben.length ? `<h2>Beneficios principales:</h2>\n<ul>\n${ben.map(x => `  <li>${escT(x)}</li>`).join('\n')}\n</ul>` : '', ficha, ...extras].filter(Boolean).join('\n');
    }
  },

  acc: {
    emoji: '📦', name: 'Accesorios y generales', titleSoft: 70,
    fields: [
      F('marca','Marca',{req:1,ph:'Saba'}),
      F('producto','Línea o nombre',{ph:'Soporte Plus',hint:'La línea, el modelo o el nombre comercial, sin repetir el tipo. Captura al menos el nombre o el tipo.'}),
      F('tipo','Tipo de accesorio',{ph:'Muñequera',hint:'Qué es: Muñequera, Parches térmicos, Bastón, Medias de compresión. Si el nombre ya lo dice no se repite en el título.'}),
      F('uso','Uso o beneficio',{ph:'Soporte de la muñeca',hint:'Opcional. Para qué sirve, como lo dice el empaque. Sin promesas médicas.'}),
      F('material','Material',{ph:'Neopreno',hint:'Opcional. De qué está hecho. Se omite del título si pasa de 70 caracteres.'}),
      F('contenido','Contenido neto',{req:1,pres:1,ph:'1 pieza',hint:'Solo la cantidad: 1 pieza, 1 par, 50 piezas. La presentación va en «Presentación»; si escribes «Caja con 3 piezas» se separa sola.'}),
      F('fabricante','Fabricante',{req:1,ph:'Essity'}),
      F('envase','Presentación',{g:'d',pres:1,ph:'Caja',hint:'Opcional. Caja, bolsa, blíster… Separado de la cantidad.'}),
      F('talla','Talla',{g:'d',ph:'M',hint:'Opcional. Entra al título como «Talla M».'}),
      F('lado','Lado',{g:'d',ph:'Derecha',hint:'Opcional. Derecha, izquierda o ambidiestro. Entra al título.'}),
      F('color','Color',{g:'d',ph:'Negro',hint:'Opcional. Entra al título.'}),
      F('compresion','Nivel de compresión',{g:'d',ph:'20-30 mmHg',hint:'Opcional. Tal como aparece en el empaque. Entra al título.'}),
      F('publico','Dirigido a',{g:'d',ph:'Adultos',hint:'Opcional. Tal como aparece en el empaque.'}),
      F('beneficios','Beneficios',{g:'d',type:'area',lines:1,rows:4,hint:'Opcional. Uno por línea, como aparecen en el empaque. Sin promesas médicas. Salen como lista al inicio de la ficha.'}),
      F('tallas','Guía de tallas y medidas',{g:'d',type:'area',raw:1,lines:1,rows:4,ph:'Mediana | Muñeca de 15 a 18 cm',hint:'Opcional. Una línea por talla o medida, «Nombre | Valor», tal cual del empaque. Sale como tabla.'}),
      F('modo','Modo de uso',{g:'d',type:'area',sentence:1,hint:'Opcional. Tal cual del empaque.'}),
      F('cuidados','Cuidado y limpieza',{g:'d',type:'area',sentence:1,hint:'Opcional. Tal cual del empaque.'}),
      F('advertencias','Advertencias',{g:'d',type:'area',sentence:1,hint:'Opcional. Leyendas del empaque, tal cual.'}),
      F('declarada','Declarado en el empaque',{g:'d',type:'area',raw:1,hint:'Opcional. Certificaciones o pruebas tal como las dice el empaque. Se publican como declaradas y requieren sustento.'}),
      F('registro','Registro sanitario',{g:'d',raw:1,ph:'Reg. No. 0000X2026 SSA',hint:'Opcional. Algunos accesorios (cubrebocas quirúrgicos, muletas, bastones, medias de compresión) suelen ser dispositivos médicos. Tal como aparece en el empaque.'}),
      F('compatibilidad','Compatibilidad',{g:'d',type:'area',sentence:1,hint:'Opcional. Con qué es compatible.'}),
      F('queEs','¿Qué es? Descripción objetiva',{g:'d',type:'area'}),
      F('caracteristicas','Características principales',{g:'d',type:'area'}),
      F('paquete','Incluye',{g:'d'}),
      F('tipoCorto','Tipo corto (para el meta title)',{g:'d',ph:'Muñequera',hint:'Opcional. Versión corta del tipo para las metas. No sale en la ficha.'}),
      F('compat','Productos compatibles (SKU)',{g:'d',raw:1,hint:'SKU de los productos que van con este accesorio, separados por coma. Salen en crosssell_skus. No cambian ningún texto.'})
    ],
    title: [
      seg('Marca + línea + tipo', ['marca','producto','tipo'], v => join(' ', v.marca, mergeTipo(v.producto, v.tipo)), ['producto','tipo']),
      Object.assign(seg('Material', ['material'], v => cap(accMaterial(v))), { soft: true }),
      seg('Nivel de compresión', ['compresion']),
      seg('Talla', ['talla'], v => accTalla(v)),
      seg('Lado', ['lado']),
      seg('Color', ['color']),
      seg('Contenido', ['contenido'])
    ],
    vital: [],
    mcUses: ['marca','producto','tipo','uso','material','contenido'],
    mgUses: ['marca','producto','tipo','uso','material','contenido','fabricante'],
    mc: v => [
      accIntro(v),
      optMc('Uso', v.uso && (accPlural(v) ? `Para ${lc(v.uso)}` : `Uso: ${lc(v.uso)}`)),
      optMc('Beneficios', String(v.beneficios || '').trim() && cap(accBeneficios({ beneficios: v.beneficios }).map(lc).join(', '))),
      optMc('Descripción', v.queEs),
      optMc('Características', v.caracteristicas),
      optMc('Modo de uso', v.modo),
      optMc('Presentación', accPresent(v) && `Se presenta ${accPresent(v)}`)
    ],
    mg: v => {
      const d = dedupeFields(v);
      let p = accIntro(v, S, true) + '.';
      if (accPresent(v, S)) p += ` Se presenta ${accPresent(v, S)}.`;
      const ben = accBeneficios(v), extras = [];
      if (specRows(v.tallas).length) extras.push(tallasHtml(v.tallas));
      if (v.compatibilidad) extras.push(`<h2>Compatibilidad:</h2>\n<p>${escP(v.compatibilidad)}</p>`);
      if (v.modo) extras.push(`<h2>Modo de uso:</h2>\n<p>${escP(v.modo)}</p>`);
      if (v.cuidados) extras.push(`<h2>Cuidado y limpieza:</h2>\n<p>${escP(v.cuidados)}</p>`);
      extras.push(...secs([['Descripción:', v.queEs], ['Características:', v.caracteristicas], ['Incluye:', v.paquete]]));
      if (v.declarada) extras.push(`<h2>Declarado en el empaque:</h2>\n<p>${escP(v.declarada)}</p>`);
      if (v.advertencias) extras.push(`<h2>Advertencias:</h2>\n<p>${escP(v.advertencias)}</p>`);
      const ficha = `<h2>Ficha técnica del producto:</h2>\n<ul>\n${liRows([
        ['Marca', v.marca], ['Línea o nombre', d.producto], ['Tipo de accesorio', v.tipo], ['Material', v.material], ['Nivel de compresión', v.compresion], ['Talla', v.talla], ['Lado', v.lado], ['Color', v.color],
        ['Dirigido a', v.publico], ['Registro sanitario', v.registro], ['Contenido', v.contenido], ['Presentación', v.envase], ['Fabricante', v.fabricante], ['Categoría', v.categoria]
      ])}\n</ul>`;
      return [`<p>${p}</p>`, ben.length ? `<h2>Beneficios principales:</h2>\n<ul>\n${ben.map(x => `  <li>${escT(cap(x))}</li>`).join('\n')}\n</ul>` : '', ficha, ...extras].filter(Boolean).join('\n');
    }
  }
};

Object.keys(CATS).forEach(id => { CATS[id].id = id; });
/* Campos opcionales que alimentan la descripción de Merchant Center (mcOpt) o el HTML de Magento (mgOpt) cuando se capturan.
   Solo sirven para decir dónde se usa cada dato; no cambian los avisos de datos faltantes. */
{
  const opt = {
    med: [['leyenda', 'volumen'], ['volumen', 'indicaciones', 'posologia', 'poblacion', 'contraindicaciones', 'categoria', 'leyenda']],
    dis: [['uso', 'publico', 'contenido', 'presentacion', 'paquete', 'compatibilidad', 'extra'], ['publico', 'contenido', 'registro', 'especificaciones', 'compatibilidad', 'modo', 'advertencias', 'declarada', 'extra', 'categoria']],
    cos: [['atributo', 'variante', 'fps', 'nivel', 'espectro', 'envase', 'zona', 'modo', 'comercial'], ['atributo', 'ingredientes', 'beneficios', 'atributos', 'zona', 'variante', 'envase', 'fps', 'nivel', 'espectro', 'resistencia', 'pao', 'origen', 'modo', 'inci', 'precauciones', 'comercial', 'categoria']],
    sup: [['caracteristicas', 'sabor', 'porcion', 'porciones', 'modo', 'publico'], ['composicion', 'caracteristicas', 'sabor', 'porcion', 'porciones', 'modo', 'nutrimental', 'ingredientes', 'alergenos', 'advertencias', 'atributos', 'publico', 'envase', 'categoria']],
    beb: [['producto', 'beneficio', 'atributo', 'etapa', 'publico', 'envase', 'descripcion', 'caracteristicas', 'modo', 'porcion', 'porciones'], ['producto', 'beneficio', 'atributo', 'etapa', 'publico', 'envase', 'descripcion', 'caracteristicas', 'beneficios', 'atributos', 'leyenda', 'ingredientes', 'alergenos', 'modo', 'porcion', 'porciones', 'nutrimental', 'categoria']],
    hig: [['uso', 'modo', 'caracteristicas', 'duracion', 'envase', 'talla', 'variante', 'fluor'], ['uso', 'ingredientes', 'beneficios', 'caracteristicas', 'atributos', 'talla', 'variante', 'envase', 'fluor', 'duracion', 'modo', 'inci', 'precauciones', 'categoria']],
    acc: [['talla', 'lado', 'color', 'compresion', 'publico', 'beneficios', 'queEs', 'caracteristicas', 'modo', 'envase'], ['talla', 'lado', 'color', 'compresion', 'publico', 'envase', 'beneficios', 'tallas', 'modo', 'cuidados', 'advertencias', 'declarada', 'registro', 'compatibilidad', 'queEs', 'caracteristicas', 'paquete', 'categoria']]
  };
  Object.entries(opt).forEach(([id, [mc, mg]]) => { CATS[id].mcOpt = mc; CATS[id].mgOpt = mg; });
}
Object.keys(CATS).forEach(id => {
  if (id === 'med') return;
  const f = CATS[id].fields, last = f.map(x => !x.g).lastIndexOf(true);
  f.splice(last + 1, 0, F('categoria', 'Categoría', { ph: 'Nutrición clínica', hint: 'Categoría del árbol de la tienda, por ejemplo Nutrición clínica. Opcional. Aparece en la ficha técnica de Magento.' }));
});
CATS.cos.fields.push(F('rutina', 'Paso de rutina', { g: 'i', type: 'select', opts: [['', 'Sin declarar'], ...['Limpieza', 'Tratamiento', 'Hidratación', 'Protección solar', 'Maquillaje', 'Cabello'].map(x => [x, x])], hint: 'Dato interno. Si lo dejas sin declarar se deduce del tipo (sérum: tratamiento, protector solar: protección solar). Sirve para proponer complementos entre cosméticos; no sale en la ficha, en el CSV ni en Magento.' }));
Object.keys(CATS).forEach(id => { if (id !== 'med') CATS[id].fields.push(F('area', 'Área de uso o necesidad', { g: 'i', type: 'select', opts: areaOpts(), hint: 'Dato interno, por ejemplo Hidratación o Nutrición y vitaminas. No sale en la ficha, en el CSV ni en Magento.' })); });
/* Fuente de los textos de uso, beneficios y advertencias. Solo se publican si una persona confirma que vienen del empaque (en medicamentos, si es OTC). Dato interno: no sale en ninguna ficha. */
const FUENTE_KEYS = { cos: ['modo', 'precauciones', 'beneficio', 'piel'], hig: ['modo', 'precauciones', 'beneficio', 'publico'], sup: ['modo', 'advertencias', 'publico'], beb: ['modo', 'beneficio', 'beneficios', 'publico'], dis: ['modo', 'advertencias'], acc: ['modo', 'cuidados', 'advertencias', 'beneficios'] };
Object.keys(FUENTE_KEYS).forEach(id => CATS[id].fields.push(F('empaque', '¿Los textos de uso, beneficios y advertencias están copiados del empaque?', { g: 'i', type: 'select', opts: [['', 'Sin declarar'], ['si', 'Sí, vienen del empaque'], ['no', 'No']], hint: 'Dato interno. No sale en la ficha. Solo con «Sí» se publican el modo de uso, los beneficios, las advertencias y sus preguntas frecuentes. Sin declarar cuenta como No. La herramienta no puede comprobarlo: lo confirma una persona.' })));
const FUENTE_MED = ['indicaciones', 'posologia'];
const fuenteKeys = c => (c && c.id === 'med') ? FUENTE_MED : ((c && FUENTE_KEYS[c.id]) || []);
const fuenteFlag = (c, v) => (c && c.id === 'med') ? (v && v.otc) : (v && v.empaque);
/* Estado de los textos de uso, beneficios y advertencias de una ficha:
 *  sin_texto: no hay texto sujeto a confirmación; confirmado: una persona confirmó la fuente; rechazado: una persona decidió no publicarlo;
 *  pendiente: el texto está guardado (por ejemplo, de antes de existir la confirmación) y nadie lo ha confirmado. Nunca se publica y nunca se borra. */
function fuenteEstado(c, v) {
  v = v || {};
  const campos = fuenteKeys(c).filter(k => String(v[k] == null ? '' : v[k]).trim()), flag = fuenteFlag(c, v);
  const estado = !campos.length ? 'sin_texto' : flag === 'si' ? 'confirmado' : flag === 'no' ? 'rechazado' : 'pendiente';
  return { estado, campos: campos.map(k => ({ key: k, label: labelOf(c, k) })), publica: estado === 'sin_texto' || estado === 'confirmado' };
}
/* Devuelve los datos sin los textos que nadie confirmó (la ficha guardada no se toca) y cuáles quedaron retenidos. */
function gateSource(c, v) {
  const f = fuenteEstado(c, v), out = { ...v };
  if (f.estado === 'pendiente' || f.estado === 'rechazado') f.campos.forEach(x => { out[x.key] = ''; });
  return { v: out, omitidos: f.publica ? [] : f.campos.map(x => x.label), retenidos: f.publica ? [] : f.campos, estado: f.estado };
}
/* Paso de la rutina de cuidado. Dato interno: no sale en ninguna ficha ni se exporta. Sirve para proponer complementos entre cosméticos. */
const RUTINAS = ['Limpieza', 'Tratamiento', 'Hidratación', 'Protección solar', 'Maquillaje', 'Cabello'];
const RUTINA_RE = [
  ['Protección solar', /\bprotector(?:es)? solar|\bbloqueador|\bfps\b|\bspf\b/i], ['Cabello', /\bshampoo|\bchamp[uú]|\bacondicionador|\bcabello|\bcapilar/i],
  ['Limpieza', /\blimpiador|\blimpieza|\bagua micelar|\bdesmaquillante|\bespuma limpiadora|\bjab[oó]n facial/i], ['Maquillaje', /\bbase de maquillaje|\bmaquillaje|\blabial|\brubor|\bsombra|\bcorrector|\bdelineador|\bm[aá]scara de pesta[nñ]as|\biluminador|\bprebase|\bprimer\b/i],
  ['Tratamiento', /\bs[eé]rum|\bampolleta|\bexfoliante|\bmascarilla|\bcontorno de ojos|\btratamiento|\bconcentrado|\bretinol|\bniacinamida/i], ['Hidratación', /\bcrema|\bloci[oó]n|\bhidratante|\bemulsi[oó]n|\bb[aá]lsamo|\bgel hidratante|\baceite/i]
];
const rutinaDe = v => { const t = join(' ', v && v.tipo, v && v.producto); const hit = RUTINA_RE.find(([, re]) => re.test(t)); return hit ? hit[0] : ''; };
const labelOf = (c, k) => (c.fields.find(x => x.key === k) || {}).label || k;

/* ---------- Cálculo ---------- */
/* El tipo dice qué es el producto y el contenido cuánto trae. Si llegan mezclados se acomodan: una cantidad escrita en el tipo pasa a
   «Contenido», un contenido sin cantidad pasa a ser el tipo, y si están al revés se intercambian. Las concentraciones (mg, mcg, UI)
   no son contenido y se dejan donde están. No cambia nada que ya esté bien puesto. */
const COS_PACK = /^((?:frasco|botella|tubo|bote|caja|sobre|bolsa|lata|tarro|estuche|pomo|dispensador|ampolleta|atomizador|spray|stick|pump|paquete|barra)s?(?:\s+(?:con|de)\s+(?:gotero|bomba|dosificador|atomizador|aplicador|spray|pistola|v[aá]lvula|pump))?)\s*(?:de|con)?\s*(\d.*)$/i;
const TIPO_KEY = { sup: 'componente', cos: 'tipo', beb: 'tipo', hig: 'producto', acc: 'producto' };
const PACK_QTY = String.raw`(?:(?:frasco|caja|botella|bolsa|sobre|lata|tubo|bote|paquete)s?\s+(?:con|de)?\s*)?\d+(?:[.,]\d+)?\s*(?:ml|l|g|kg|piezas?|pzas?|pz|tabletas?|c[aá]psulas?|sobres?|unidades?|gomitas?|ampolletas?|tiras?)\b`;
const PACK_END = new RegExp(`\\s*[-–,(]?\\s*(${PACK_QTY})\\s*\\)?\\s*$`, 'i'), PACK_ALL = new RegExp(`^\\s*${PACK_QTY}\\s*$`, 'i');
const noQty = n => !/\d/.test(n) && !/\b(?:[uú]nic[oa]|par|kit|pieza|unidad)\b/i.test(n);
function placeFields(c, raw) {
  if (c.id === 'dis') {
    const cont = String(raw.contenido ?? '').trim(), pres = String(raw.presentacion ?? '').replace(/\s+/g, ' ').trim(), m = !cont && pres ? pres.match(COS_PACK) : null;
    if (!m) return { raw, changes: [] };
    const lbl = k => (c.fields.find(f => f.key === k) || {}).label || k;
    return { raw: { ...raw, presentacion: m[1].trim(), contenido: m[2].trim() }, changes: [{ label: lbl('presentacion'), from: pres, to: m[1].trim() }, { label: lbl('contenido'), from: pres, to: m[2].trim() }] };
  }
  const tk = (c.id === 'hig' || c.id === 'acc') && raw.tipo ? 'tipo' : TIPO_KEY[c.id], out = { raw, changes: [] };
  if (!tk) return out;
  let t = String(raw[tk] ?? '').replace(/\s+/g, ' ').trim(), n = String(raw.contenido ?? '').replace(/\s+/g, ' ').trim();
  const t0 = t, n0 = n;
  if (t && PACK_ALL.test(t)) { if (!n) { n = t; t = ''; } else if (noQty(n)) [t, n] = [n, t]; }
  else if (t && PACK_END.test(t)) {
    const m = t.match(PACK_END), rest = t.slice(0, m.index).trim();
    if (rest) { if (!n) n = m[1].trim(); t = rest; }
  } else if (!t && n && noQty(n)) { t = n; n = ''; }
  /* Cosméticos: «Frasco con gotero de 30 mL» se separa en presentación y cantidad. */
  let env = String(raw.envase ?? '').trim();
  if (c.id === 'beb' && n && !env) {
    const pk = n.match(/^(caja|paquete|pack|fardo|bolsa)s?\s+(?:con|de)\s+(\d+)\s+(latas?|botellas?|botellitas?|piezas|sobres|bricks?|tetrabriks?)\s+de\s+(\d.*)$/i);
    if (pk) { env = `${cap(pk[1].toLowerCase())} con ${pk[2]} ${pk[3].toLowerCase()}`; n = `${pk[2]} x ${pk[4].trim()}`; }
  }
  if ((c.id === 'cos' || c.id === 'hig' || c.id === 'beb' || c.id === 'acc') && n && !env) { const m = n.match(COS_PACK); if (m) { env = m[1].replace(/\s+/g, ' ').trim(); n = m[2].trim(); } }
  if (t === t0 && n === n0 && env === String(raw.envase ?? '').trim()) return out;
  const lbl = k => (c.fields.find(f => f.key === k) || {}).label || k;
  out.raw = { ...raw, [tk]: t, contenido: n, ...(c.id === 'cos' || c.id === 'hig' || c.id === 'beb' || c.id === 'acc' ? { envase: env } : {}) };
  if ((c.id === 'cos' || c.id === 'hig' || c.id === 'beb' || c.id === 'acc') && env !== String(raw.envase ?? '').trim()) out.changes.push({ label: lbl('envase'), from: n0, to: env });
  if (t !== t0) out.changes.push({ label: lbl(tk), from: t0, to: t || '(vacío)' });
  if (n !== n0) out.changes.push({ label: lbl('contenido'), from: n0 || t0, to: n || '(vacío)' });
  return out;
}
/* Vía de administración: abreviaturas habituales y la forma con acento. Lo que no se reconoce se conserva. */
const VIA_MAP = { vo: 'Oral', oral: 'Oral', sc: 'Subcutánea', subcut: 'Subcutánea', subcutanea: 'Subcutánea', im: 'Intramuscular', intramuscular: 'Intramuscular', iv: 'Intravenosa', intravenosa: 'Intravenosa',
  sl: 'Sublingual', sublingual: 'Sublingual', top: 'Tópica', topica: 'Tópica', topico: 'Tópica', nasal: 'Nasal', oftalmica: 'Oftálmica', otica: 'Ótica', rectal: 'Rectal', vaginal: 'Vaginal', inhalada: 'Inhalada', inhalatoria: 'Inhalatoria', transdermica: 'Transdérmica' };
const viaOf = t => { const k = String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, ''); return VIA_MAP[k] || null; };
function values(c, raw, style, keep) {
  const pl = placeFields(c, raw); raw = pl.raw;
  const v = {}, changes = style === 'mL' ? [...pl.changes] : [];
  for (const fd of c.fields) {
    const r = raw[fd.key] ?? '';
    if (fd.type === 'select') { v[fd.key] = r; continue; }
    if (fd.lines) { v[fd.key] = String(r).split(/\r?\n/).map(l => l.replace(/[ \t]+/g, ' ').trim()).filter(Boolean).join('\n'); continue; }
    const orig = String(r).replace(/\s+/g, ' ').trim();
    let t = orig;
    if (t) {
      if (fd.model) { /* el modelo se conserva exactamente como se escribió */ }
      else if (fd.upper) t = t.toUpperCase().replace(/\s+/g, '');
      else if (fd.raw) { /* lista de ingredientes: se conserva tal cual */ }
      else if (fd.sentence) t = normUnits(sentenceCase(t, keep), style);
      else {
        t = fixCaps(t, keep, fd.pres ? 'sentence' : 'title');
        if (fd.pres) t = expandPres(t);
        t = normUnits(t, style).replace(/\bP[Hh](?=\s*\d)/g, 'pH');
        if (fd.key === 'via') t = viaOf(t) || t;
      }
    }
    v[fd.key] = t;
    if (style === 'mL' && orig && t !== orig) changes.push({ label: fd.label, from: orig, to: t });
  }
  return { v, changes };
}

/* Evita repetir información: el tipo ya incluido en el nombre, o la marca al inicio del nombre */
function dedupeFields(v) {
  const d = { ...v };
  const tok = s => fold(String(s || '')).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const inside = (big, small) => { const B = new Set(tok(big)), S = tok(small); return S.length > 0 && S.every(t => B.has(t)); };
  const mf = d.marca ? fold(d.marca).toLowerCase() : '';
  ['producto', 'modelo', 'tipo', 'componente'].forEach(k => {
    if (mf && d[k] && fold(d[k]).toLowerCase().startsWith(mf + ' ')) d[k] = d[k].slice(d.marca.length).trim();
  });
  if (d.producto && d.tipo) {
    if (inside(d.producto, d.tipo)) d.tipo = '';
    else if (inside(d.tipo, d.producto)) d.producto = '';
  }
  return d;
}

function buildTitle(c, v, fv) {
  if (fv) {
    /* Familia de productos: una variación con datos reales del propio producto. Si el título pasa del máximo de la categoría, se queda el base. */
    const base = buildTitle(c, v), fits = r => r.title.length <= Math.max(c.range ? c.range[1] : Infinity, base.title.length);
    for (const n of fv === 1 ? [1, 2] : [fv]) { const r = buildTitle(c, { ...v, __fv: n }); if (fits(r)) return r; }
    return base;
  }
  const d = dedupeFields(v); if (v.__fv) d.__fv = v.__fv;
  const segs = c.title.map(s => {
    const raw = ((s.fn ? s.fn(d) : join(' ', ...s.parts.map(k => d[k]))) || '').trim();
    const text = capNouns(cap(raw));
    const parts = s.parts.map(k => { const fd = c.fields.find(x => x.key === k); return { key: k, label: fd.label, value: v[k], req: !!fd.req }; });
    const missing = parts.filter(p => p.req && !p.value).map(p => p.label);
    if (s.anyOf && !s.anyOf.some(k => v[k])) missing.push(s.anyOf.map((k, i) => i ? lc(labelOf(c, k)) : labelOf(c, k)).join(' o '));
    const omitted = s.parts.filter(k => v[k] && !d[k]).map(k => labelOf(c, k));
    const mtext = s.mfn ? capNouns(cap((s.mfn(d) || '').trim())) : text;
    return { label: s.label, text, mtext, mo: s.mo, parts, missing, omitted, soft: !!s.soft, state: !text ? 'missing' : (missing.length ? 'partial' : 'ok') };
  });
  const build = () => segs.filter(s => s.text && !s.softDropped).map(s => s.text).join(' | ');
  let title = build();
  /* Lo marcado como opcional se omite, de derecha a izquierda, si el título pasa de lo que se ve en los resultados. */
  if (c.titleSoft) for (let i = segs.length - 1; i >= 0 && title.length > c.titleSoft; i--) if (segs[i].soft && segs[i].text) { segs[i].softDropped = true; title = build(); }
  return { segs, title, missing: segs.flatMap(s => s.missing), softDropped: segs.filter(s => s.softDropped).map(s => s.text) };
}

/* La marca no debe repetirse en el título (se ignoran los segmentos del fabricante o laboratorio). */
function dupBrand(r) {
  const m = (r.vt.v.marca || '').toLowerCase();
  const t = r.title.segs.filter(s => !s.parts.some(p => p.key === 'fabricante' || p.key === 'laboratorio')).map(s => s.text).join(' | ').toLowerCase();
  return !!m && t.split(m).length - 1 > 1;
}

/* Pieza opcional de la descripción de Merchant Center: entra solo si cabe en el máximo de palabras de la categoría. */
const optMc = (label, text) => text ? { opt: true, label, text } : null;
const wordCount = t => (t ? t.trim().split(/\s+/).length : 0);
function buildMC(c, v) {
  const items = c.mc(v).filter(Boolean);
  const rendered = items.map(x => (typeof x === 'string' ? sentence(x) : sentence(x.text)));
  const max = c.range ? c.range[1] : 0, dropped = new Set();
  if (max && items.some(x => typeof x !== 'string')) {
    let words = items.reduce((n, x, i) => n + (typeof x === 'string' ? wordCount(rendered[i]) : 0), 0);
    items.forEach((x, i) => { if (typeof x === 'string') return; if (words + wordCount(rendered[i]) <= max) words += wordCount(rendered[i]); else dropped.add(i); });
  }
  const text = rendered.filter((t, i) => t && !dropped.has(i)).join(' ');
  const omitted = c.mcUses.filter(k => !v[k]).map(k => labelOf(c, k));
  return { text, omitted, words: wordCount(text), dropped: [...dropped].map(i => items[i].label) };
}

const recetaMeta = (c, v) => c.id === 'med' ? (v.receta === 'si' ? 'Sí' : v.receta === 'no' ? 'No' : '') : 'No aplica para esta categoría';
const mgFull = g => '```html\n' + g.html + '\n```\n\n- Categoría detectada: ' + g.meta.categoria + '\n- Requiere receta médica: ' + g.meta.receta;

/* Preguntas frecuentes. Cada pregunta existe solo si el dato que la responde fue capturado. Las respuestas son frases fijas
   o copia literal de lo capturado; no se inventa texto. El JSON-LD FAQPage con estas mismas preguntas lo agrega buildMg (buildLd) al final del HTML de Magento.
   Para que el catálogo no se vea repetitivo, la pregunta y los conectores de las respuestas de plantilla tienen variantes
   escritas aquí. La variante se elige con un hash de los datos del producto: el mismo producto sale siempre igual y productos
   distintos varían. Las leyendas regulatorias y los textos literales nunca se parafrasean. */
const FAQ_NAME_MAX = 40, FAQ_ANSWER_MAX = 250;
const faqName = (c, v) => { if (c.id === 'med') return v.marca; const full = join(' ', v.marca, v.producto || v.modelo || v.componente || v.tipo); return full.length > FAQ_NAME_MAX && v.marca ? v.marca : full; };
const FAQ_MIN = 1;
const faqSeed = (c, v) => {
  let h = 2166136261;
  for (const ch of [c.id, v.marca, v.principio, v.producto, v.modelo, v.componente, v.tipo, v.concentracion, v.contenido].map(x => x || '').join('|')) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return h;
};
const faqPres = (v, ...pre) => (v.forma || v.contenido) && pre.map(t => `${t} ${join(', ', v.forma && 'en ' + lc(v.forma), v.contenido && lc(v.contenido))}.`);
/* Cada entrada: [variantes de la pregunta, respuesta]. La respuesta es un texto fijo o una lista de variantes de plantilla. */
/* Vitaminas y minerales de la tabla nutrimental, tal como los declara el empaque (hasta 6, para que la respuesta siga corta). */
const VIT_MIN_RE = /^(vitamina\b|[aA]cido f[oó]lico|[aA]cido fólico|biotina|niacina|tiamina|riboflavina|folato|calcio|hierro|zinc|magnesio|potasio|f[oó]sforo|yodo|selenio|cobre|manganeso|cromo)/i;
function vitMin(v) {
  if (!v.nutrimental) return '';
  const p = parseNutrition(v.nutrimental), r = p.rows.filter(x => VIT_MIN_RE.test(x.name) && x.cells[0]).slice(0, 6);
  if (!r.length) return '';
  const basis = p.explicit && p.head[1] && !/^(cantidad|valor 1)$/i.test(p.head[1]) ? p.head[1] : p.caption;
  return `Según su tabla nutrimental, aporta ${r.map(x => `${lc(x.name)} ${x.cells[0]}`).join(', ')}${basis ? `, ${lc(basis)}` : ''}.`;
}
/* S1: «¿Qué es?» de suplementos. Si el nombre ya lleva el componente, la respuesta no lo repite: agrega forma y fabricante, y si no hay nada nuevo que decir, no hay pregunta. */
function supQueEs(v, n) {
  if (!v.componente || /^\s*(?:suplementos?|productos?|alimentos?)(?:\s+alimenticios?)?\s*$/i.test(v.componente)) return '';
  const enNombre = foldTok(v.componente).every(t => foldTok(n).includes(t)), forma = v.forma ? lc(v.forma) : '', fab = v.fabricante || '';
  if (enNombre) return forma || fab ? `Es un producto${forma ? ` en forma de ${forma}` : ''}${fab ? `${forma ? ',' : ''} elaborado por ${fab}` : ''}.` : '';
  return `Su componente principal es ${lc(v.componente)}${forma ? `, en forma de ${forma}` : ''}${fab ? `, elaborado por ${fab}` : ''}.`;
}
const FAQ_RULES = {
  med: (v, n) => {
    /* Q1: «cuántas veces al día» solo si el texto literal de la posología trae una frecuencia; no se infiere. */
    const FREC_RE = /\b(?:cada\s+\d+|veces\s+(?:al|por)\s+d[ií]a|al\s+d[ií]a|diari[oa]s?|una\s+vez\s+al\s+d[ií]a)\b/i;
    /* Las respuestas de plantilla nombran el producto para que se entiendan sin la pregunta. Los textos literales y las leyendas fijas no se tocan. */
    /* Si el nombre del laboratorio ya empieza con «Laboratorio(s)», no se repite la palabra. */
    const labTxt = /^laboratorios?\b/i.test(v.laboratorio || '') ? v.laboratorio : `el laboratorio ${v.laboratorio}`;
    const conc = join(' / ', v.concentracion, v.volumen), pa = foldTok(v.principio), mismo = pa.length && pa.every(t => foldTok(v.marca).includes(t));
    return [
      v.principio && [[`¿Qué es ${n}?`, `¿Qué tipo de producto es ${n}?`], [`${n} es un medicamento${mismo ? '' : ' con ' + join(' ', v.principio, conc)}${v.forma ? ' en ' + lc(v.forma) : ''}.`]],
      v.principio && [[`¿Qué contiene ${n}?`, `¿Cuál es el principio activo de ${n}?`, `¿Qué sustancia activa tiene ${n}?`],
        [`${n} contiene ${join(' ', v.principio, conc)}.`, `La sustancia activa de ${n} es ${join(' ', v.principio, conc)}.`]],
      v.otc === 'si' && v.indicaciones && [[`¿Para qué se usa ${n}?`, `¿Para qué sirve ${n}?`, `¿En qué casos se usa ${n}?`, `¿Cuál es la indicación de ${n}?`], v.indicaciones],
      v.otc === 'si' && v.posologia && [[`¿Cómo se usa ${n}?`, `¿Cuál es la dosis de ${n}?`, `¿Cómo se debe utilizar ${n}?`].concat(FREC_RE.test(v.posologia) ? [`¿Cuántas veces al día se toma ${n}?`] : []), v.posologia],
      v.concentracion && [[`¿Qué concentración tiene ${n}?`, `¿Cuál es la concentración de ${n}?`], [`${n} tiene una concentración de ${conc}.`, `La concentración de ${n} es ${conc}.`]],
      v.via && [[`¿Cómo se administra ${n}?`, `¿Por qué vía se administra ${n}?`], [`${n} se administra por vía ${lc(v.via)}.`, `La vía de administración de ${n} es ${lc(v.via)}.`]],
      v.poblacion && [[`¿A quién va dirigido ${n}?`, `¿Quién puede usar ${n}?`, `¿Para qué población es ${n}?`], v.poblacion],
      v.contraindicaciones && [[`¿Quién no debe usar ${n}?`, `¿Cuándo no se debe usar ${n}?`, `¿Qué contraindicaciones tiene ${n}?`], v.contraindicaciones],
      v.receta === 'si' && [[`¿Es necesaria la receta médica para ${n}?`, `¿Se necesita receta médica para ${n}?`], `${n} requiere receta médica. ${LEGEND.medReceta}`],
      v.receta === 'no' && [[`¿Es necesaria la receta médica para ${n}?`, `¿Se necesita receta médica para ${n}?`], `${n} no requiere receta médica. Consulte a su médico y evite automedicarse.`],
      faqPres(v, `${n} se presenta`, `La presentación de ${n} es`) && [[`¿En qué presentación se vende ${n}?`, `¿Cómo se presenta ${n}?`, `¿Qué presentación tiene ${n}?`], faqPres(v, `${n} se presenta`, `La presentación de ${n} es`)],
      v.laboratorio && [[`¿Quién fabrica ${n}?`, `¿Qué laboratorio produce ${n}?`, `¿De qué laboratorio es ${n}?`], [`${n} es desarrollado por ${labTxt}.`, `${cap(labTxt)} desarrolla ${n}.`]],
      v.categoria && [[`¿A qué categoría pertenece ${n}?`, `¿En qué categoría se encuentra ${n}?`], [`${n} pertenece a la categoría ${v.categoria}.`, `${n} se encuentra en la categoría ${v.categoria}.`]],
      [[`¿Cómo se conserva ${n}?`, `¿Cómo se debe almacenar ${n}?`], LEGEND.medConservacion]
    ];
  },
  cos: (v, n) => {
    const act = cosActivos(v), art = COS_ART[firstWord(v.tipo)], lab = v.fabricante, attrs = cosAttrs(v).ok, tono = /^(?:tono|color)\b/i.test(v.variante || '');
    return [
      v.tipo && [[`¿Qué es ${n}?`, `¿Qué tipo de producto es ${n}?`], [`Es ${art || 'un'} ${lc(v.tipo)}${lab ? ` de ${lab}` : ''}${act ? `, ${art ? (art === 'una' ? 'formulada' : 'formulado') + ' ' : ''}con ${lc(act)}` : ''}.`]],
      v.beneficio && [[`¿Para qué sirve ${n}?`, `¿Qué beneficio ofrece ${n}?`, `¿Qué beneficios tiene ${n}?`, `¿Qué hace ${n}?`], [`Ofrece ${lc(v.beneficio)}.`, `Su beneficio principal es ${lc(v.beneficio)}.`]],
      act && [[`¿Qué contiene ${n}?`, `¿Qué activos tiene ${n}?`], [`Contiene ${lc(act)}.`, `Su fórmula incluye ${lc(act)}.`]],
      v.inci && [[`¿Cuál es la lista completa de ingredientes de ${n}?`, `¿Qué ingredientes (INCI) tiene ${n}?`], v.inci],
      v.piel && [[`¿Para qué tipo de piel o necesidad es ${n}?`, `¿Quién puede usar ${n}?`], [`Está formulado para ${lc(v.piel)}.`, `Está desarrollado para ${lc(v.piel)}.`]],
      v.variante && [[tono ? `¿Qué tono es ${n}?` : `¿Qué variante es ${n}?`, tono ? `¿Cuál es el tono de ${n}?` : `¿Cuál es la variante de ${n}?`], [tono ? `Es el ${lc(v.variante)}.` : `Es la variante ${v.variante}.`]],
      v.modo && [[`¿Cómo se usa ${n}?`, `¿Cómo se aplica ${n}?`], v.modo],
      v.zona && [[`¿Dónde se aplica ${n}?`, `¿En qué zona se usa ${n}?`], [`Se aplica en ${lc(v.zona)}.`, `Su zona de aplicación es ${lc(v.zona)}.`]],
      attrs.length && [[`¿Qué características declara el empaque de ${n}?`, `¿Qué características tiene ${n}?`], attrs.map(cap).join(', ') + '.'],
      v.precauciones && [[`¿Qué precauciones tiene ${n}?`, `¿Qué debo tener en cuenta al usar ${n}?`], v.precauciones],
      (v.fps || v.nivel) && [[`¿Qué protección solar ofrece ${n}?`, `¿Qué FPS tiene ${n}?`], join('. ', v.fps && `Factor de protección solar (FPS) ${v.fps}`, v.nivel && `Nivel de protección: ${lc(v.nivel)}`, v.espectro, v.resistencia) + '.'],
      v.contenido && [[`¿Cuánto producto trae ${n}?`, `¿Qué contenido tiene ${n}?`], v.envase ? `Se presenta ${cosPresent(v, lc)}.` : `Viene en ${lc(v.contenido)}.`],
      lab && [[`¿Quién fabrica ${n}?`, `¿Qué empresa produce ${n}?`], [`Es desarrollado por ${lab}.`, `Lo desarrolla ${lab}.`]],
      v.categoria && [[`¿A qué categoría pertenece ${n}?`, `¿En qué categoría se encuentra ${n}?`], [`Pertenece a la categoría ${v.categoria}.`, `Se encuentra en la categoría ${v.categoria}.`]],
      [[`¿${n} es un medicamento?`, `¿Se considera ${n} un medicamento?`], `No. ${LEGEND.cosResp}`]
    ];
  },
  beb: (v, n) => {
    const attrs = cosAttrs(v, v.ingredientes).ok, ben = bebBeneficio(v), art = BEB_ART[firstWord(v.tipo)] === undefined ? 'una' : BEB_ART[firstWord(v.tipo)];
    return [
      v.tipo && [[`¿Qué es ${n}?`, `¿Qué tipo de bebida es ${n}?`], [`Es ${art ? art + ' ' : ''}${lc(v.tipo)}${v.fabricante ? ` de ${v.fabricante}` : ''}${bebSabor(v) ? ` sabor ${lc(bebSabor(v))}` : ''}${v.etapa ? `, ${lc(v.etapa)}` : ''}.`]],
      ben && [[`¿Para qué sirve ${n}?`, `¿Qué beneficio ofrece ${n}?`, `¿Qué beneficios tiene ${n}?`], [`Ofrece ${lc(ben)}.`, `Su beneficio principal es ${lc(ben)}.`]],
      bebSabor(v) && [[`¿Qué sabor tiene ${n}?`, `¿Cuál es el sabor de ${n}?`], [`Su sabor es ${lc(bebSabor(v))}.`, `Es sabor ${lc(bebSabor(v))}.`]],
      v.publico && [[`¿Para quién es ${n}?`, `¿A quién está dirigido ${n}?`, `¿Qué personas pueden tomar ${n}?`].concat(/\b(?:\d+\s*(?:a[ñn]os?|meses)|adultos?|ni[ñn]os?|ni[ñn]as?|lactantes|adolescentes|mayores)\b/i.test(v.publico) ? [`¿Para qué edad es ${n}?`] : []), [`Está dirigido a ${lc(v.publico)}.`, `Va dirigido a ${lc(v.publico)}.`]],
      v.etapa && [[`¿Qué etapa es ${n}?`, `¿Cuál es la etapa de ${n}?`], [`Es ${lc(v.etapa)}.`]],
      v.modo && [[`¿Cómo se consume ${n}?`, `¿Cómo se debe tomar ${n}?`].concat(/\b(?:ma[ñn]ana|noche|desayuno|comida|cena|alimentos|ayunas|antes de|despu[eé]s de|al despertar|al acostarse|entre comidas)\b/i.test(v.modo) ? [`¿Cuándo se recomienda tomar ${n}?`] : []), v.modo],
      v.ingredientes && [[`¿Cuáles son los ingredientes de ${n}?`, `¿Qué ingredientes tiene ${n}?`], v.ingredientes],
      v.alergenos && [[`¿${n} contiene alérgenos?`, `¿Qué alérgenos declara ${n}?`], v.alergenos],
      v.leyenda && [[`¿Qué sellos o leyendas lleva ${n}?`, `¿Qué leyendas declara el empaque de ${n}?`], v.leyenda],
      attrs.length && [[`¿Qué características declara el empaque de ${n}?`, `¿Qué características tiene ${n}?`], attrs.map(cap).join(', ') + '.'],
      nutriFact(v, NUTRI_FIND.energia) && [[`¿Cuántas calorías tiene ${n}?`, `¿Cuántas calorías aporta ${n}?`], `Según su tabla nutrimental, aporta ${nutriFact(v, NUTRI_FIND.energia).value}${nutriFact(v, NUTRI_FIND.energia).head}.`],
      nutriFact(v, NUTRI_FIND.proteina) && [[`¿Cuánta proteína tiene ${n}?`, `¿Cuánta proteína aporta ${n}?`], `Según su tabla nutrimental, aporta ${nutriFact(v, NUTRI_FIND.proteina).value} de proteína${nutriFact(v, NUTRI_FIND.proteina).head}.`],
      nutriFact(v, NUTRI_FIND.azucar) && [[`¿Cuánta azúcar tiene ${n}?`, `¿Cuántos azúcares aporta ${n}?`], `Según su tabla nutrimental, tiene ${nutriFact(v, NUTRI_FIND.azucar).value} de azúcares${nutriFact(v, NUTRI_FIND.azucar).head}.`],
      v.contenido && [[/\bx\b|pieza|unidad/i.test(v.contenido) ? `¿Cuántas piezas trae ${n}?` : `¿Cuánto trae ${n}?`, `¿Qué contenido tiene ${n}?`], v.envase ? `Se presenta ${bebPresent(v, lc)}.` : `Viene en ${lc(v.contenido)}.`],
      v.fabricante && [[`¿Quién fabrica ${n}?`, `¿Qué empresa elabora ${n}?`], [`Es elaborado por ${v.fabricante}.`, `Lo elabora ${v.fabricante}.`]],
      v.categoria && [[`¿A qué categoría pertenece ${n}?`, `¿En qué categoría se encuentra ${n}?`], [`Pertenece a la categoría ${v.categoria}.`, `Se encuentra en la categoría ${v.categoria}.`]]
    ];
  },
  acc: (v, n) => {
    const plural = accPlural(v), art = ACC_ART[firstWord(accTipo(v))] === undefined ? 'un' : ACC_ART[firstWord(accTipo(v))], nn = v.talla ? `${n} ${lc(accTalla(v))}` : n;
    return [
      accTipo(v) && [[`¿Qué es ${nn}?`, `¿Qué tipo de producto es ${nn}?`], [`${plural ? 'Son' : 'Es'} ${art ? art + ' ' : ''}${lc(accTipo(v))}${v.fabricante ? ` de ${v.fabricante}` : ''}${v.compresion ? `, ${v.compresion}` : ''}.`]],
      v.uso && [[`¿Para qué sirve ${nn}?`, `¿Cuál es el uso de ${nn}?`], [`Es para ${lc(v.uso)}.`, `Su uso es ${lc(v.uso)}.`]],
      accMaterial(v) && [[`¿De qué material es ${nn}?`, `¿Qué material tiene ${nn}?`], [`Es de ${lc(accMaterial(v))}.`]],
      specRows(v.tallas).length && [[`¿Cómo elijo la talla de ${n}?`, `¿Qué medidas tiene cada talla de ${n}?`], specRows(v.tallas).map(r => `${r[0]}: ${lc(r[1])}`).join('; ') + '.'],
      v.lado && [[`¿Para qué lado es ${nn}?`, `¿Qué lado es ${nn}?`], [`Se vende en la versión ${lc(v.lado)}.`]],
      v.compresion && [[`¿Qué nivel de compresión tiene ${nn}?`, `¿Cuánta compresión ofrece ${nn}?`], [`Según su empaque, ${v.compresion}.`]],
      v.compatibilidad && [[`¿Con qué es compatible ${nn}?`, `¿${nn} es compatible con otros productos?`], [`Es compatible con ${lc(v.compatibilidad)}.`]],
      v.registro && [[`¿${nn} tiene registro sanitario?`, `¿Cuál es el registro sanitario de ${nn}?`], [`Según su empaque, su registro sanitario es ${String(v.registro).replace(/^(?:registro sanitario|reg(?:istro)?\.?(?:\s*(?:no|n[uú]m)\.?)?)\s*:?\s*/i, '').trim()}.`]],
      v.modo && [[`¿Cómo se usa ${nn}?`, `¿Cómo se coloca ${nn}?`], v.modo],
      v.cuidados && [[`¿Cómo se limpia ${nn}?`, `¿Cómo se cuida ${nn}?`], v.cuidados],
      v.advertencias && [[`¿Qué advertencias tiene ${nn}?`, `¿Qué debo tener en cuenta al usar ${nn}?`], v.advertencias],
      v.contenido && [[/pieza|par\b|unidad/i.test(v.contenido) ? `¿Cuántas piezas trae ${nn}?` : `¿Cuánto trae ${nn}?`, `¿Qué contenido tiene ${nn}?`], v.envase ? `Se presenta ${accPresent(v, lc)}.` : `Viene en ${lc(v.contenido)}.`],
      v.fabricante && [[`¿Quién fabrica ${nn}?`, `¿Qué empresa produce ${nn}?`], [`Es fabricado por ${v.fabricante}.`, `Lo fabrica ${v.fabricante}.`]],
      v.categoria && [[`¿A qué categoría pertenece ${nn}?`, `¿En qué categoría se encuentra ${nn}?`], [`Pertenece a la categoría ${v.categoria}.`, `Se encuentra en la categoría ${v.categoria}.`]]
    ];
  },
  hig: (v, n) => {
    const attrs = cosAttrs(v).ok, ben = higBeneficio(v), plural = HIG_PLURAL.has(firstWord(v.tipo)), art = HIG_ART[firstWord(v.tipo)] || 'un';
    return [
      v.tipo && [[`¿Qué es ${n}?`, `¿Qué tipo de producto es ${n}?`], [`${plural ? 'Son' : 'Es'} ${plural ? '' : art + ' '}${lc(v.tipo)}${v.fabricante ? ` de ${v.fabricante}` : ''}${v.fluor ? ', con flúor' : ''}${v.ingredientes ? `, con ${lc(v.ingredientes)}` : ''}.`]],
      ben && [[`¿Para qué sirve ${n}?`, `¿Qué beneficio ofrece ${n}?`], [`Ofrece ${lc(ben)}.`, `Su beneficio principal es ${lc(ben)}.`]],
      v.publico && [[`¿Para quién es ${n}?`, `¿A quién está dirigido ${n}?`], [`Está dirigido a ${lc(v.publico)}.`, `Va dirigido a ${lc(v.publico)}.`]],
      v.talla && [[`¿Qué talla o etapa es ${n}?`, `¿Cuál es la talla de ${n}?`], [`Es ${lc(v.talla)}.`]],
      v.variante && [[`¿Qué variante es ${n}?`, `¿Cuál es la variante de ${n}?`], [`Es la variante ${v.variante}.`]],
      v.fluor && [[`¿Cuánto flúor declara ${n}?`, `¿Qué flúor tiene ${n}?`], [`Según su empaque, declara ${v.fluor}.`]],
      v.duracion && [[`¿Cuánto dura la protección de ${n}?`, `¿Qué duración declara ${n}?`], [`Según su empaque, declara ${lc(v.duracion)}.`]],
      v.modo && [[`¿Cómo se usa ${n}?`, `¿Cómo se aplica ${n}?`], v.modo],
      v.inci && [[`¿Cuál es la lista completa de ingredientes de ${n}?`, `¿Qué ingredientes (INCI) tiene ${n}?`], v.inci],
      attrs.length && [[`¿Qué características declara el empaque de ${n}?`, `¿Qué características tiene ${n}?`], attrs.map(cap).join(', ') + '.'],
      v.precauciones && [[`¿Qué precauciones tiene ${n}?`, `¿Qué debo tener en cuenta al usar ${n}?`], v.precauciones],
      v.contenido && [[/pieza|unidad/i.test(v.contenido) ? `¿Cuántas piezas trae ${n}?` : `¿Cuánto producto trae ${n}?`, `¿Qué contenido tiene ${n}?`], v.envase ? `Se presenta ${higPresent(v, lc)}.` : `Viene en ${lc(v.contenido)}.`],
      v.fabricante && [[`¿Quién fabrica ${n}?`, `¿Qué empresa produce ${n}?`], [`Es desarrollado por ${v.fabricante}.`, `Lo desarrolla ${v.fabricante}.`]],
      v.categoria && [[`¿A qué categoría pertenece ${n}?`, `¿En qué categoría se encuentra ${n}?`], [`Pertenece a la categoría ${v.categoria}.`, `Se encuentra en la categoría ${v.categoria}.`]],
      higAviso(v) && [[`¿${n} es un medicamento?`, `¿Se considera ${n} un medicamento?`], `No. ${LEGEND.cosResp}`]
    ];
  },
  sup: (v, n) => [
    /* S1: solo si el componente describe el producto (no «suplemento», «producto», «alimento»). El nombre ya lleva el componente, así que la respuesta agrega forma y fabricante. */
    supQueEs(v, n) && [[`¿Qué es ${n}?`, `¿Qué tipo de producto es ${n}?`], supQueEs(v, n)],
    v.composicion && [[`¿Qué contiene ${n}?`, `¿Cuál es la composición de ${n}?`], [`Contiene ${lc(flatBullets(v.composicion))}.`, `Su composición incluye ${lc(flatBullets(v.composicion))}.`]],
    v.modo && [[`¿Cómo se consume ${n}?`, `¿Cómo se debe tomar ${n}?`].concat(/\b(?:ma[ñn]ana|noche|desayuno|comida|cena|alimentos|ayunas|antes de|despu[eé]s de|al despertar|al acostarse)\b/i.test(v.modo) ? [`¿Cuándo se recomienda tomar ${n}?`] : []), v.modo],
    v.ingredientes && [[`¿Cuáles son los ingredientes de ${n}?`, `¿Qué ingredientes tiene ${n}?`], v.ingredientes],
    v.alergenos && [[`¿${n} contiene alérgenos?`, `¿Qué alérgenos declara ${n}?`], v.alergenos],
    v.atributos && [[`¿Qué atributos tiene ${n}?`, `¿Qué atributos declara el empaque de ${n}?`], v.atributos],
    v.publico && [[`¿Para quién es ${n}?`, `¿A quién está dirigido ${n}?`, `¿Qué personas pueden tomar ${n}?`].concat(/\b(?:\d+\s*(?:a[ñn]os?|meses)|adultos?|ni[ñn]os?|ni[ñn]as?|lactantes|adolescentes|mayores)\b/i.test(v.publico) ? [`¿Para qué edad es ${n}?`] : []), [`Está dirigido a ${lc(v.publico)}.`, `Va dirigido a ${lc(v.publico)}.`]],
    v.advertencias && [[`¿Qué advertencias tiene ${n}?`, `¿Qué precauciones tiene ${n}?`], v.advertencias],
    v.sabor && [[`¿Qué sabor tiene ${n}?`, `¿Cuál es el sabor de ${n}?`], [`Su sabor es ${String(v.sabor).replace(/^sabor\s+/i, '').toLowerCase()}.`, `Es sabor ${String(v.sabor).replace(/^sabor\s+/i, '').toLowerCase()}.`]],
    vitMin(v) && [[`¿Qué vitaminas y minerales aporta ${n}?`, `¿Cuántas vitaminas y minerales tiene ${n}?`], vitMin(v)],
    nutriFact(v, NUTRI_FIND.energia) && [[`¿Cuántas calorías tiene ${n}?`, `¿Cuántas calorías aporta ${n}?`], `Según su tabla nutrimental, aporta ${nutriFact(v, NUTRI_FIND.energia).value}${nutriFact(v, NUTRI_FIND.energia).head}.`],
    nutriFact(v, NUTRI_FIND.proteina) && [[`¿Cuánta proteína tiene ${n}?`, `¿Cuánta proteína aporta ${n}?`], `Según su tabla nutrimental, aporta ${nutriFact(v, NUTRI_FIND.proteina).value} de proteína${nutriFact(v, NUTRI_FIND.proteina).head}.`],
    nutriFact(v, NUTRI_FIND.azucar) && [[`¿Cuánta azúcar tiene ${n}?`, `¿Cuántos azúcares aporta ${n}?`], `Según su tabla nutrimental, tiene ${nutriFact(v, NUTRI_FIND.azucar).value} de azúcares${nutriFact(v, NUTRI_FIND.azucar).head}.`],
    v.porciones && !isSingleServing(v) && [[`¿Cuántas porciones trae ${n}?`, `¿Cuántas porciones tiene cada envase de ${n}?`], [`Trae ${v.porciones} porciones por envase${v.porcion ? `, con un tamaño de porción de ${lc(v.porcion)}` : ''}.`]],
    (v.forma || v.contenido) && [[`¿En qué presentación se vende ${n}?`, `¿Cómo se presenta ${n}?`], `Se presenta ${presentPhrase(v)}.`],
    v.fabricante && [[`¿Quién fabrica ${n}?`, `¿Qué empresa elabora ${n}?`], [`Es elaborado por ${v.fabricante}.`, `Lo elabora ${v.fabricante}.`]],
    v.categoria && [[`¿A qué categoría pertenece ${n}?`, `¿En qué categoría se encuentra ${n}?`], [`Pertenece a la categoría ${v.categoria}.`, `Se encuentra en la categoría ${v.categoria}.`]],
    [[`¿${n} es un medicamento?`, `¿Se considera ${n} un medicamento?`], `No. ${LEGEND.supResp}`],
    [[`¿Cómo se conserva ${n}?`, `¿Cómo se debe almacenar ${n}?`], LEGEND.supConservacion]
  ],
  dis: (v, n) => {
    const plural = disPlural(v), rango = specRows(v.especificaciones).filter(r => /rango/i.test(r[0]));
    return [
      v.tipo && [[`¿Qué es ${n}?`, `¿Qué tipo de producto es ${n}?`], [`${plural ? 'Son' : 'Es'} ${plural ? 'unas' : (DIS_ART[firstWord(v.tipo)] || 'un')} ${lc(v.tipo)}${v.fabricante ? ` de ${v.fabricante}` : ''}${disTec(v) ? `, ${lc(disTec(v))}` : ''}.`]],
      v.uso && [[`¿Para qué sirve ${n}?`, `¿Cuál es el uso previsto de ${n}?`], [`Su uso previsto es ${lc(v.uso)}.`, `Está diseñado para ${lc(v.uso)}.`]],
      v.registro && [[`¿${n} tiene registro sanitario?`, `¿Cuál es el registro sanitario de ${n}?`], `Según su empaque, su registro sanitario es ${String(v.registro).replace(/^(?:registro sanitario|reg(?:istro)?\.?(?:\s*(?:no|n[uú]m)\.?)?)\s*:?\s*/i, '').trim()}.`],
      ...rango.map(r => [[`¿Cuál es el ${lc(r[0])} de ${n}?`, `¿Qué ${lc(r[0])} tiene ${n}?`], `${r[1]}.`]),
      disList(v.paquete).length && [[`¿Qué incluye el empaque de ${n}?`, `¿Qué trae ${n} en la caja?`], [`Incluye ${disList(v.paquete).map(lc).join(', ')}.`, `El empaque contiene ${disList(v.paquete).map(lc).join(', ')}.`]],
      v.compatibilidad && [[`¿Con qué es compatible ${n}?`, `¿${n} es compatible con otros productos?`], `Es compatible con ${lc(v.compatibilidad)}.`],
      v.contenido && [[/pieza|unidad|tira|lanceta/i.test(v.contenido) ? `¿Cuántas piezas trae ${n}?` : `¿Cuánto trae ${n}?`, `¿Qué contenido tiene ${n}?`], [`Se presenta ${disPresent(v)}.`]],
      v.modo && [[`¿Cómo se usa ${n}?`, `¿Cómo se utiliza ${n}?`], v.modo],
      v.advertencias && [[`¿Qué advertencias tiene ${n}?`, `¿Qué debo tener en cuenta al usar ${n}?`], v.advertencias],
      v.fabricante && [[`¿Quién fabrica ${n}?`, `¿Qué empresa produce ${n}?`], [`Es fabricado por ${v.fabricante}.`, `Lo fabrica ${v.fabricante}.`]],
      v.categoria && [[`¿A qué categoría pertenece ${n}?`, `¿En qué categoría se encuentra ${n}?`], [`Pertenece a la categoría ${v.categoria}.`, `Se encuentra en la categoría ${v.categoria}.`]],
      !v.modo && [[`¿Cómo se debe utilizar ${n}?`, `¿Cómo se usa ${n}?`], LEGEND.disMc]
    ];
  }
};
const faqGeneric = (v, n) => [
  v.contenido && [[`¿Qué contenido tiene ${n}?`, `¿Cuánto trae ${n}?`], [`Se presenta en ${lc(v.contenido)}.`, `Su contenido es ${lc(v.contenido)}.`]],
  v.fabricante && [[`¿Quién fabrica ${n}?`, `¿Qué empresa produce ${n}?`], [`Es fabricado por ${v.fabricante}.`, `Lo fabrica ${v.fabricante}.`]],
  v.categoria && [[`¿A qué categoría pertenece ${n}?`, `¿En qué categoría se encuentra ${n}?`], [`Pertenece a la categoría ${v.categoria}.`, `Se encuentra en la categoría ${v.categoria}.`]]
];
/* `seed` solo se pasa en pruebas para recorrer todas las variantes. */
/* Las preguntas frecuentes visibles también son publicidad: una pregunta o respuesta con promesa prohibida no se publica. */
function faqClaim(c, t) { return RED.some(([re, , tipo]) => tipo === 'claim' && re.test(t)) || (c.id === 'cos' || c.id === 'hig') && [...COS_CLAIM, ...COS_MED].some(([re]) => re.test(t)); }
function buildFaq(c, v, seed) {
  const n = faqName(c, v);
  if (!n) return { items: [], html: '' };
  const h = seed == null ? faqSeed(c, v) : seed;
  const pick = (arr, i) => Array.isArray(arr) ? arr[(h + i) % arr.length] : arr;
  const items = (FAQ_RULES[c.id] || faqGeneric)(v, n).filter(Boolean).map(([q, a], i) => [pick(q, i), sentence(pick(a, i)).replace(/([.!?])\.+$/, '$1')]).filter(([, a]) => a.length <= FAQ_ANSWER_MAX).filter(([q, a]) => !faqClaim(c, q + ' ' + a));
  if (items.length < FAQ_MIN) return { items: [], html: '' };
  return { items, html: '<h2>Preguntas frecuentes:</h2>\n' + items.map(([q, a]) => `<h3>${escT(q)}</h3>\n<p>${escP(a)}</p>`).join('\n') };
}

/* ---------- Datos estructurados JSON-LD dentro del HTML de Magento ----------
 * Se construyen con los valores ya filtrados por gateSource y con las mismas preguntas que buildFaq imprimió. Solo texto plano que está
 * publicado en la ficha visible. Cualquier propiedad vacía, retenida o con promesa prohibida (faqClaim) se omite. */
const LD_RE = /<script type="application\/ld\+json">[\s\S]*?<\/script>/g;
const plainLd = t => String(t == null ? '' : t).replace(/<\/?(?:br|strong|b|em|i|u|p|span|div|a|h[1-6]|ul|ol|li|table|thead|tbody|tr|th|td|caption|script)\b[^>]*>/gi, ' ').replace(/\s+/g, ' ').trim();
const ldScript = o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/<\//g, '<\\/').replace(/<!--/g, '<\\u0021--') + '</script>';
function buildLd(c, v, faqItems) {
  const out = [];
  if (faqItems && faqItems.length) out.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems.map(([q, a]) => ({ '@type': 'Question', name: plainLd(q), acceptedAnswer: { '@type': 'Answer', text: plainLd(a) } })) });
  const txt = k => { const t = plainLd(v[k]); return t && !faqClaim(c, t) ? t : ''; };
  const org = n => { n = plainLd(n); return n ? { '@type': 'Organization', name: n } : ''; };
  const pack = (type, props) => {
    const o = { '@context': 'https://schema.org', '@type': type };
    Object.entries(props).forEach(([k, x]) => { if (x) o[k] = x; });
    return Object.keys(o).length > 3 ? o : null;
  };
  let d = null;
  if (c.id === 'med') {
    d = pack('Drug', {
      name: plainLd(join(' ', v.marca, join(' / ', v.concentracion, v.volumen))), activeIngredient: txt('principio'), dosageForm: txt('forma'), administrationRoute: txt('via'),
      prescriptionStatus: v.receta === 'si' ? 'https://schema.org/PrescriptionOnly' : v.receta === 'no' && v.otc === 'si' ? 'https://schema.org/OTC' : '', manufacturer: org(v.laboratorio),
      targetPopulation: txt('poblacion'), contraindication: txt('contraindicaciones'), indication: v.otc === 'si' ? txt('indicaciones') : ''
    });
  } else if (c.id === 'dis') {
    d = pack('MedicalDevice', { name: plainLd(join(' ', v.marca, v.modelo, v.tipo)), manufacturer: org(v.fabricante), identifier: txt('registro'), indication: txt('uso'), targetPopulation: txt('publico'), contraindication: txt('advertencias') });
  } else if (c.id === 'sup') {
    /* «Tipo o componente principal» a veces es un tipo («Suplemento nutricional líquido»), no un ingrediente: en ese caso no se declara como activeIngredient.
       La forma que el componente ya dice no se repite en el nombre. */
    const comp = txt('componente'), esTipo = /\b(?:suplemento|complemento|f[oó]rmula|bebida|alimento|producto|multivitam[ií]nico)\b/i.test(comp);
    const forma = v.forma && !foldTok(v.forma).every(t => foldTok(comp).includes(t)) ? v.forma : '';
    d = pack('DietarySupplement', { name: plainLd(join(' ', v.marca, v.componente, forma, v.contenido)), activeIngredient: esTipo ? '' : comp, manufacturer: org(v.fabricante), targetPopulation: txt('publico'), recommendedIntake: txt('modo'), safetyConsideration: txt('advertencias') });
  }
  if (d) out.push(d);
  return out;
}
/* opts.jsonld === false apaga los esquemas (interruptor de Ajustes). Sin opción, encendido. */
function buildMg(c, v, fv, opts) {
  const blocked = [];
  if (c.id === 'med' && !v.receta) blocked.push('Indica si el producto requiere receta médica. Es un dato regulatorio obligatorio.');
  (c.vital || []).forEach(k => { if (!v[k]) blocked.push(`${labelOf(c, k)}. No se infiere ni se inventa.`); });
  if (c.vitalAny && !c.vitalAny.some(k => v[k])) blocked.push(`${c.vitalAny.map(k => labelOf(c, k)).join(', ')}: captura al menos uno. No se infiere ni se inventa.`);
  const omitted = c.mgUses.filter(k => !v[k]).map(k => labelOf(c, k));
  const meta = { categoria: c.name, receta: recetaMeta(c, v) };
  if (blocked.length) return { blocked, omitted, html: '', meta };
  const g = gateSource(c, v); v = g.v;
  const faq = buildFaq(c, v);
  const html = c.mg(v, fv || 0);
  const ld = opts && opts.jsonld === false ? [] : buildLd(c, v, faq.items);
  /* M4: dos mensajes opuestos en una misma ficha. Solo avisa; no cambia el HTML. */
  const avisos = c.id === 'med' && v.receta === 'si' && v.otc === 'si' ? ['«Requiere receta médica» y «Es de venta libre (OTC)» están los dos en Sí. La ficha publicaría «¿Para qué se usa?» y a la vez que requiere receta. Revisa cuál es el correcto.'] : [];
  return { blocked: null, omitted, avisos, retenidos: g.retenidos, fuente: g.estado, html: [html, faq.html, ...ld.map(ldScript)].filter(Boolean).join('\n'), faq: faq.items, meta, jsonld: ld };
}

function computeFor(catId, raw, keep, metaCfg, flags) {
  const c = CATS[catId];
  const vt = values(c, raw, 'mL', keep);
  const vm = values(c, raw, 'ml', keep);
  const fv = (flags && flags.famVar) | 0;
  const title = buildTitle(c, vt.v, fv);
  const meta = buildMeta(c, vt.v, buildTitle(c, vt.v), metaCfg && metaCfg.cats && metaCfg.cats[catId], metaCfg && metaCfg.tienda, flags);
  return { c, vt, vm, title, mc: buildMC(c, gateSource(c, vt.v).v), mg: buildMg(c, vm.v, fv, { jsonld: !(metaCfg && metaCfg.jsonld === false) }), meta };
}


/* Un texto en mayúsculas sostenidas, con mayúsculas y minúsculas normales (respeta las marcas protegidas). Lo que ya viene con minúsculas no se toca. */
const titleCaps = (t, keep) => fixCaps(String(t == null ? '' : t), keep || new Set(), 'title');

/* ---------- Correcciones automáticas de formato (carga masiva) ----------
 * Usa lo mismo que ya se aplica al armar los textos —unidades, abreviaturas de forma y presentación, vía— pero sobre el dato guardado.
 * Solo campos de formato; nunca marca, sustancia, laboratorio, claims ni datos regulatorios. */
const AUTOFIX_KEYS = ['concentracion', 'volumen', 'forma', 'contenido', 'envase', 'via'];
function autoFix(catId, raw, keep) {
  const c = CATS[catId], out = { ...raw }, changes = [];
  if (!c) return { raw: out, changes };
  const r = values(c, raw, 'mL', keep).v;
  for (const k of AUTOFIX_KEYS) {
    const fd = c.fields.find(f => f.key === k); if (!fd || fd.type === 'select') continue;
    const from = String(raw[k] == null ? '' : raw[k]).replace(/\s+/g, ' ').trim(), to = String(r[k] == null ? '' : r[k]).trim();
    if (!from && !to) continue;
    if (from === to) { if (String(raw[k]) !== from) out[k] = from; continue; }
    out[k] = to; changes.push({ field: k, label: fd.label, from, to, rule: 'auto.formato' });
  }
  return { raw: out, changes };
}

/* ---------- Revisión de lenguaje ---------- */
const RED = [
  [/\bcur(?:a|ar|an|as)\b/i, 'cura', 'claim'], [/\belimin(?:a|an|ar)\b/i, 'elimina', 'claim'],
  [/\bprevien(?:e|en)\b|\bprevenir\b/i, 'previene', 'claim'], [/\bgarantiz(?:a|an|ado|ada|ados|adas)\b/i, 'garantiza', 'claim'],
  [/100\s?%\s*efectiv[oa]/i, '100% efectivo', 'claim'], [/\b(?:el|la|los|las)\s+mejor(?:es)?\b|\bmejor opción\b/i, 'el mejor', 'claim'],
  [/sin efectos secundarios/i, 'sin efectos secundarios', 'claim'], [/\bsustituy(?:e|en)\b|\bsustituir\b/i, 'sustituye', 'claim'],
  [/\bincreíbles?\b/i, 'increíble', 'vacio'], [/\bpráctic[oa]s?\b/i, 'práctico', 'vacio'], [/\bcómod[oa]s?\b/i, 'cómodo', 'vacio'],
  [/\bideal(?:es)?\b/i, 'ideal', 'vacio'], [/\bperfect[oa]s?\b/i, 'perfecto', 'vacio'], [/\bexcelentes?\b/i, 'excelente', 'vacio'],
  [/\bmodern[oa]s?\b/i, 'moderno', 'vacio'], [/\bsencill[oa]s?\b/i, 'sencillo', 'vacio'], [/\bsegur[oa]s?\b/i, 'seguro', 'vacio'],
  [/\bexact[oa]s?\b/i, 'exacto', 'vacio'], [/\bresponsable\b/i, 'responsable', 'vacio'], [/\boptimizad[oa]s?\b/i, 'optimizado', 'vacio'],
  [/\bdelicado\b/i, 'delicado', 'vacio'], [/\bmáxim[oa]s?\b/i, 'máximo', 'vacio']
];
const AMBER = [
  [/piel sensible/i, 'para piel sensible'], [/hidratación intensa/i, 'hidratación intensa'], [/comedog/i, 'no comedogénico'],
  [/alta precisión/i, 'alta precisión'], [/absorción rápida/i, 'absorción rápida']
];
/* Cosméticos (NOM-141-SSA1/SCFI-2012): sin promesas absolutas de protección ni acciones propias de medicamentos */
const COS_CLAIM = [
  [/\bbloqueador(?:es)?\b|\bbloqueante(?:s)?\b/i, 'bloqueador solar'],
  [/\bprotecci[oó]n total\b|\bprotecci[oó]n al 100\s?%|\b100\s?% de protecci[oó]n\b/i, 'protección total o al 100%'],
  [/\btodo el d[ií]a\b/i, 'todo el día'],
  [/\bsin (?:necesidad de )?reaplicar\b|\bno (?:necesitas|requiere) reaplicar\b/i, 'sin reaplicar']
];
const COS_MED = [
  [/\btrat(?:a|an|ar)\b/i, 'trata'], [/\bmedicinal(?:es)?\b/i, 'medicinal'], [/\bterap[eé]utic[oa]s?\b/i, 'terapéutico'],
  [/\bantiinflamatori[oa]s?\b|\bdesinflam\w+/i, 'antiinflamatorio'], [/\bcicatriz\w*/i, 'cicatrizante'],
  [/\bantibi[oó]tic[oa]s?\b|\bantimic[oó]tic[oa]s?\b/i, 'antibiótico o antimicótico'],
  [/\b(?:dermatitis|psoriasis|rosacea|rosácea|eczema|eccema)\b/i, 'enfermedad de la piel']
];
/* Tabla de la norma: 6 a 14 baja, 15 a 29 media, 30 a 50 alta, 50+ muy alta */
function nivelPorFps(fps) {
  const m = String(fps || '').match(/(\d+)\s*(\+)?/);
  if (!m) return { n: null, nivel: '' };
  const n = +m[1];
  if (n < 6) return { n, nivel: '' };
  if (n < 15) return { n, nivel: 'Baja' };
  if (n < 30) return { n, nivel: 'Media' };
  if (n < 50 || (n === 50 && !m[2])) return { n, nivel: 'Alta' };
  return { n, nivel: 'Muy alta' };
}
const langCount = L => L.claim.length + L.vacio.length + L.amber.length + (L.med ? L.med.length : 0);
/* Alérgenos frecuentes: [nombre, cómo se reconoce en la lista de ingredientes, cómo debe aparecer declarado]. Solo para avisar. */
const ALERGENOS = [
  ['leche', /\b(leche|l[aá]cte[oa]s?|lactosuero|case[ií]n\w*|suero de leche)\b/i, /\b(leche|l[aá]cte[oa]s?)\b/i],
  ['soya', /\b(soya|soja)\b/i, /\b(soya|soja)\b/i],
  ['trigo', /\btrigo\b/i, /\btrigo\b/i],
  ['huevo', /\b(huevos?|alb[uú]mina)\b/i, /\bhuevos?\b/i],
  ['pescado', /\bpescados?\b/i, /\bpescados?\b/i],
  ['crustáceos', /\b(camar[oó]n|langosta|cangrejo|crust[aá]ceos?)\b/i, /\b(crust[aá]ceos?|camar[oó]n|langosta|cangrejo)\b/i],
  ['cacahuate', /\b(cacahuates?|man[ií])\b/i, /\b(cacahuates?|man[ií])\b/i],
  ['frutos secos', /\b(nueces|nuez|almendras?|avellanas?|pistaches?|anacardos?|casta[nñ]as?)\b/i, /\b(frutos secos|nueces|nuez|almendras?|avellanas?|pistaches?|anacardos?)\b/i],
  ['ajonjolí', /\b(ajonjol[ií]|s[eé]samo)\b/i, /\b(ajonjol[ií]|s[eé]samo)\b/i]
];
const QTY_RE = /\b\d+(?:[.,]\d+)?\s*(?:mg|mcg|µg|g|kg|ml|l|ui|piezas?|pzas?|pz|tabletas?|c[aá]psulas?|sobres?|unidades?|gomitas?|ampolletas?|tiras?)\b/i;
function lint(c, raw) {
  raw = placeFields(c, raw).raw;
  const out = { claim: [], vacio: [], amber: [], med: [], check: [] };
  for (const fd of c.fields) {
    if (fd.type === 'select' || fd.raw || fd.sentence) continue;
    const t = raw[fd.key] || '';
    if (!t) continue;
    RED.forEach(([re, name, kind]) => { if (re.test(t)) out[kind].push({ term: name, field: fd.label }); });
    AMBER.forEach(([re, name]) => { if (re.test(t)) out.amber.push({ term: name, field: fd.label }); });
    if (c.id === 'acc') { ACC_MED.forEach(([re, name]) => { if (re.test(t)) out.med.push({ term: name, field: fd.label }); }); ACC_AMBER.forEach(([re, name]) => { if (re.test(t)) out.amber.push({ term: name, field: fd.label }); }); }
    if (c.id === 'dis') DIS_AMBER.forEach(([re, name]) => { if (re.test(t)) out.amber.push({ term: name, field: fd.label }); });
    if (c.id === 'cos') {
      COS_CLAIM.forEach(([re, name]) => { if (re.test(t)) out.claim.push({ term: name, field: fd.label }); });
      COS_MED.forEach(([re, name]) => { if (re.test(t)) out.med.push({ term: name, field: fd.label }); });
    }
  }
  if (c.id === 'acc') {
    if (ACC_DISP.test(String(raw.tipo || raw.producto || '')) && !String(raw.registro || '').trim()) out.check.push('Este tipo de producto suele ser un dispositivo médico en México (COFEPRIS reclasificó algunos que ya no necesitan registro y no pude ver el listado). Captura el registro sanitario si lo tiene o pide a Regulatorio que confirme si debe ir en Dispositivos médicos. La ficha no afirma nada.');
    const sinBarra = String(raw.tallas || '').split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.includes('|'));
    if (sinBarra.length) out.check.push(`En «Guía de tallas y medidas» estas líneas no llevan «|» y no salen en la tabla: ${sinBarra.slice(0, 2).map(x => '«' + x + '»').join(', ')}. Escríbelas como «Talla | Medida».`);
    if (raw.talla && !specRows(raw.tallas).length) out.check.push('Capturaste la talla pero no la guía de tallas y medidas. Es lo que más ayuda a elegir bien.');
  }
  if (c.id === 'dis') {
    if (!String(raw.registro || '').trim()) out.check.push('No capturaste el registro sanitario. Los dispositivos médicos suelen requerirlo (COFEPRIS reclasificó algunos que ya no lo necesitan). La ficha sale igual; confirma con Regulatorio.');
    const sinBarra = String(raw.especificaciones || '').split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.includes('|'));
    if (sinBarra.length) out.check.push(`En «Especificaciones técnicas» estas líneas no llevan «|» y no salen en la tabla: ${sinBarra.slice(0, 2).map(x => '«' + x + '»').join(', ')}. Escríbelas como «Nombre | Valor».`);
    if (disMedidor(raw) && !specRows(raw.especificaciones).some(r => /rango/i.test(r[0]))) out.check.push('Es un dispositivo de medición y las especificaciones no incluyen el rango de medición. Es lo que más se compara.');
  }
  if (c.id === 'hig') {
    cosAttrs(raw).bad.forEach(b => out.check.push(`«${b.attr}», pero la lista de ingredientes (INCI) incluye ${ATTR_WHY[b.why]}. Una de las dos está mal: esa característica no se publica hasta que lo resuelvas.`));
    if (raw.duracion) out.check.push(`La duración «${String(raw.duracion).trim()}» es una afirmación que requiere sustento. Se publica solo como declarada en el empaque; pide a Regulatorio que la revise.`);
    const tp = String(raw.tipo || raw.producto || '');
    if (/pa[nñ]al/i.test(tp) && !raw.talla) out.check.push('Pañales sin talla o etapa. Es lo que más se compara; captúrala tal como aparece en el empaque.');
    if (/pa[nñ]al|toalla|tampon|tampón/i.test(tp) && raw.contenido && !/\b(?:piezas?|pzas?|unidades?)\b/i.test(raw.contenido) && !/\d\s*(?:pz|pzas?)\b/i.test(raw.contenido)) out.check.push('Escribe cuántas piezas trae el paquete, por ejemplo «60 piezas». Es lo que más se compara en este producto.');
  }
  if (c.id === 'cos') {
    const ca = cosAttrs(raw);
    ca.bad.forEach(b => out.check.push(`«${b.attr}», pero la lista de ingredientes (INCI) incluye ${ATTR_WHY[b.why]}. Una de las dos está mal: esa característica no se publica hasta que lo resuelvas.`));
    ca.warn.forEach(b => out.check.push(b.why === 'fragancia' ? `«${b.attr}», pero el INCI trae componentes que suelen venir de fragancias (por ejemplo linalool o limonene). Revisa el empaque.` : `«${b.attr}», pero los ingredientes incluyen ${b.why === 'gluten' ? 'avena, que puede contener gluten' : b.why}. Revisa el empaque.`));
    const zt = COS_ZONA.find(([tipoRe, zonaMal, zonaBien]) => tipoRe.test(raw.tipo || '') && zonaMal.test(raw.zona || '') && !zonaBien.test(raw.zona || ''));
    if (zt) out.check.push(`El tipo «${raw.tipo}» y la zona de aplicación «${raw.zona}» no coinciden. Revisa cuál está mal.`);
    const fps = String(raw.fps || '').trim(), nivel = raw.nivel || '';
    if (fps) {
      const { n, nivel: esperado } = nivelPorFps(fps);
      if (n === null) out.check.push(`No se entiende el FPS "${fps}". Usa un número, por ejemplo 50 o 50+.`);
      else if (n < 6) out.check.push('El FPS es menor a 6. La norma fija un factor mínimo de 6 para los protectores solares.');
      else if (nivel && nivel !== esperado) out.check.push(`El nivel "${nivel}" no coincide con la tabla de la norma para FPS ${fps} (${esperado}). Confírmalo con el empaque.`);
      else if (!nivel) out.check.push(`Según la tabla de la norma, FPS ${fps} corresponde a nivel ${esperado}. Confírmalo con el empaque y captúralo.`);
      if (!raw.modo) out.check.push('Protector solar sin modo de uso. La norma pide instrucciones de uso en los protectores solares.');
      if (!raw.precauciones) out.check.push('Protector solar sin precauciones. Captura las leyendas del empaque.');
    } else if (nivel) out.check.push('Capturaste un nivel de protección sin FPS.');
  }
  if (c.id === 'sup' && /^\s*(suplementos?(\s+alimenticios?)?|productos?|alimentos?)\s*$/i.test(raw.componente || '')) out.check.push(`«${String(raw.componente).trim()}» no describe el producto. Escribe qué es o su ingrediente principal, por ejemplo «Fórmula hipercalórica» o «Vitamina C».`);
  /* El tipo y el contenido no se mezclan: el tipo dice qué es el producto y el contenido cuánto trae. */
  const tipoKey = (c.id === 'hig' || c.id === 'acc') && raw.tipo ? 'tipo' : { sup: 'componente', cos: 'tipo', beb: 'tipo', hig: 'producto', acc: 'producto' }[c.id];
  if (tipoKey && raw[tipoKey]) {
    const t = String(raw[tipoKey]).trim(), lbl = (c.fields.find(f => f.key === tipoKey) || {}).label || tipoKey;
    if (QTY_RE.test(t) && !/\b(?:vitamina|omega|b\d+|d\d|q\d+)\b/i.test(t.replace(QTY_RE, ''))) out.check.push(`«${t}» parece una cantidad o presentación y va en «Contenido». En «${lbl}» escribe qué es el producto.`);
  }
  if (tipoKey && raw.contenido) {
    const n = String(raw.contenido).trim();
    if (!/\d/.test(n) && !/\b(?:[uú]nic[oa]|par|kit|pieza|unidad)\b/i.test(n)) out.check.push(`«${n}» no lleva una cantidad. En «Contenido» escribe cuánto trae, por ejemplo «200 mL» o «Frasco con 30 cápsulas»; el tipo va en «${(c.fields.find(f => f.key === tipoKey) || {}).label || tipoKey}».`);
  }
  if (c.id === 'beb') {
    cosAttrs(raw, raw.ingredientes).bad.forEach(b => out.check.push(`«${b.attr}», pero los ingredientes incluyen ${ATTR_WHY[b.why]}. Una de las dos está mal: esa característica no se publica hasta que lo resuelvas.`));
    if (raw.ingredientes && EDULC_RE.test(raw.ingredientes) && !/edulcorante/i.test(raw.leyenda || '')) out.check.push('Los ingredientes incluyen un edulcorante, pero no capturaste la leyenda «CONTIENE EDULCORANTES, NO RECOMENDABLE EN NIÑOS». Según la modificación de 2020 de la NOM-051 es obligatoria cuando hay edulcorantes; revisa el empaque y captúrala.');
    if (raw.ingredientes && /\bcafe[ií]na\b/i.test(raw.ingredientes) && !/cafe[ií]na/i.test(raw.leyenda || '')) out.check.push('Los ingredientes incluyen cafeína, pero no capturaste la leyenda «CONTIENE CAFEINA, EVITAR EN NIÑOS». Según la modificación de 2020 de la NOM-051 es obligatoria; revisa el empaque y captúrala.');
    if (bebSuero(raw)) out.check.push('Los sueros orales pueden estar registrados como medicamento en México. Esta ficha no afirma si el producto es o no un medicamento: confirma con Regulatorio dónde debe vivir.');
    if (bebFormula(raw)) out.check.push('La publicidad de las fórmulas infantiles tiene reglas especiales (entiendo que la NOM-131-SSA1-2012; no pude verificarla). La herramienta no genera frases de beneficio para este tipo: pide a Regulatorio que revise la ficha.');
  }
  if ((c.id === 'sup' || c.id === 'beb') && /^\d+(?:[.,]\d+)?$/.test(String(raw.porcion || '').trim())) out.check.push(`El tamaño de porción «${String(raw.porcion).trim()}» no tiene unidad. Escríbelo como aparece en la etiqueta, por ejemplo «${String(raw.porcion).trim()} mL» o «1 cápsula».`);
  if ((c.id === 'sup' || c.id === 'beb') && raw.ingredientes) {
    const faltan = ALERGENOS.filter(([, enIng, decl]) => enIng.test(raw.ingredientes) && !decl.test(raw.alergenos || '')).map(a => a[0]);
    if (faltan.length) out.check.push(`Los ingredientes mencionan ${faltan.join(', ')}, pero «Alérgenos» no ${faltan.length > 1 ? 'los' : 'lo'} menciona. Revisa la etiqueta: esta herramienta no declara alérgenos por ti.`);
  }
  if ((c.id === 'sup' || c.id === 'beb') && raw.nutrimental) { const np = parseNutrition(raw.nutrimental); out.check.push(...np.problems, ...nutriConsistency(np)); }
  if (raw.atc && !ATC_RE.test(String(raw.atc).toUpperCase().replace(/\s+/g, ''))) out.check.push(`El código ATC "${raw.atc}" no tiene el formato esperado. Ejemplos: A10, A10BX, A10BX16.`);
  return out;
}

/* ---------- CSV ---------- */
const quote = (s, sep) => { s = String(s ?? ''); const re = sep === '\t' ? /[\t\n\r"]/ : /[,\n\r"]/; return re.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const toSheet = (rows, sep, eol) => rows.map(r => r.map(x => quote(x, sep)).join(sep)).join(eol || '\n');
const normHeader = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function parseCSV(text) {
  text = String(text).replace(/^\uFEFF/, '');
  const first = text.split(/\r?\n/, 1)[0] || '';
  const cnt = d => first.split(d).length - 1;
  let delim = ',';
  if (cnt(';') > cnt(',') && cnt(';') >= cnt('\t')) delim = ';';
  else if (cnt('\t') > cnt(',')) delim = '\t';
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += ch;
    } else if (ch === '"' && cell === '') q = true;
    else if (ch === delim) { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch === '\r') { /* se ignora */ }
    else cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return { rows: rows.filter(r => r.some(c => String(c).trim() !== '')), delim };
}

function resolveCat(txt) {
  const n = normHeader(txt);
  if (!n) return null;
  if (CATS[n]) return n;
  if (/dispositiv/.test(n)) return 'dis';
  if (/medic/.test(n)) return 'med';
  if (/dermo|derma|cosmet/.test(n)) return 'cos';
  if (/suplement/.test(n)) return 'sup';
  if (/bebida|hidrata/.test(n)) return 'beb';
  if (/higiene|personal/.test(n)) return 'hig';
  if (/accesorio|general/.test(n)) return 'acc';
  return null;
}
function parseReceta(t) {
  const n = normHeader(t);
  if (!n) return '';
  if (/^(no|n|0|false|sin)\b/.test(n)) return 'no';
  if (/^(si|s|yes|y|1|true|requiere|con)\b/.test(n)) return 'si';
  return '';
}

const ALIAS = {
  contenido: ['presentacion', 'contenido neto', 'piezas', 'contenido piezas', 'contenido o piezas'],
  principio: ['principio activo', 'sustancia activa'],
  laboratorio: ['fabricante'],
  via: ['via de administracion', 'via administracion'],
  tecnologia: ['zona de medicion', 'tecnologia zona de medicion'],
  receta: ['receta', 'receta medica', 'requiere receta']
};
const LOOKUP = {};
function lookupFor(catId) {
  if (LOOKUP[catId]) return LOOKUP[catId];
  const m = new Map();
  CATS[catId].fields.forEach(fd => { m.set(normHeader(fd.label), fd.key); m.set(fd.key.toLowerCase(), fd.key); m.set(normHeader(fd.key), fd.key); });
  CATS[catId].fields.forEach(fd => (ALIAS[fd.key] || []).forEach(a => { if (!m.has(a)) m.set(a, fd.key); }));
  return (LOOKUP[catId] = m);
}

function templateRows(catId) {
  const c = CATS[catId];
  return [
    ['SKU', 'Categoría', ...c.fields.map(f => f.label), 'Imagen principal (opcional)', 'Datos crudos (opcional)'],
    ['EJEMPLO', c.name, ...c.fields.map(f => f.key === 'receta' ? 'Sí' : (f.type === 'select' ? '' : (f.ph || ''))), '', '']
  ];
}

function parseBulk(text, defaultCat) {
  const { rows: cells, delim } = parseCSV(text);
  if (cells.length < 2) return { rows: [], ignored: [], delim, skippedExample: 0 };
  const headers = cells[0].map(h => String(h).trim());
  const H = headers.map(normHeader);
  const skuI = H.findIndex(h => ['sku', 'referencia', 'referencia interna', 'sku o referencia interna', 'codigo', 'codigo sku'].includes(h));
  const catI = H.findIndex(h => h === 'categoria');
  const rawI = H.findIndex(h => /crud|sucio/.test(h));
  const imgI = H.findIndex(h => /^(imagen|archivo de imagen|archivo imagen|base image)/.test(h));
  const used = new Set();
  const out = []; let skippedExample = 0;
  cells.slice(1).forEach((r, idx) => {
    const get = j => (j >= 0 && r[j] != null) ? String(r[j]).trim() : '';
    const sku = get(skuI);
    if (/^ejemplo\b/i.test(sku)) { skippedExample++; return; }
    const catText = get(catI), raw = get(rawI);
    let cat = catText ? resolveCat(catText) : null;
    let error = '', pending = false, v = {};
    if (catText && !cat) error = `Categoría no reconocida: ${catText}`;
    if (!error) {
      const mapCat = cat || defaultCat || null;
      if (mapCat) {
        const lk = lookupFor(mapCat);
        H.forEach((h, j) => {
          if (j === skuI || j === catI || j === rawI || j === imgI) return;
          const k = lk.get(h);
          if (!k) return;
          used.add(j);
          const x = get(j);
          if (x && !v[k]) v[k] = x;
        });
        if (v.receta) { const rc = parseReceta(v.receta); if (rc) v.receta = rc; else delete v.receta; }
        if (v.especialidad) { const ae = parseReceta(v.especialidad); if (ae) v.especialidad = ae; else delete v.especialidad; }
        if (v.nivel) { const nv = { baja: 'Baja', media: 'Media', alta: 'Alta', 'muy alta': 'Muy alta' }[normHeader(v.nivel)]; if (nv) v.nivel = nv; else delete v.nivel; }
      }
      if (Object.keys(v).length) cat = mapCat;
      else if (raw) { pending = true; cat = mapCat; v = {}; }
      else if (!mapCat) error = 'Sin categoría. Agrega la columna Categoría o elige una por defecto.';
      else error = 'Fila sin datos del producto.';
    }
    out.push({ n: idx + 2, sku, img: get(imgI), cat, v, raw, pending, error, err: '' });
  });
  const ignored = headers.filter((h, j) => h && j !== skuI && j !== catI && j !== rawI && j !== imgI && !used.has(j));
  return { rows: out, ignored, delim, skippedExample };
}

/* ---------- Meta etiquetas, alt y exportación a Magento ---------- */
const META_MED = {
  /* «Comprar» es opcional: si el meta title pasa de 60, se omite antes de quitar la sustancia o la concentración. */
  mt: { tpl: '[Comprar ]{marca} {concentracion}\n{principio}\n{laboratorio}', sep: ' | ', max: 60 },
  md: { tpl: 'El {marca} de {concentracion} contiene {principio} por {laboratorio}\nVenta en línea {receta_txt:o} de forma segura', sep: ' | ', max: 155 }
};
const META_GEN = {
  mt: { tpl: '{seg1}\n{seg2}\n{tienda}', sep: ' | ', max: 60 },
  md: { tpl: '{seg1}\n{seg2}\n{seg3}\n{seg4}\n{tienda}', sep: '. ', max: 155 }
};
/* Suplementos: la variante (sabor y tamaño) va antes que el tipo, que se omite si no cabe, porque cada sabor y tamaño suele ser su propia página y
   necesita un título distinto. Entre corchetes va lo opcional. */
const META_SUP = {
  mt: { tpl: '{marca}[ {tipo_seo}]\n{variante_seo}\n[{tienda}]', sep: ' | ', max: 60 },
  md: { tpl: '{marca} {tipo_seo}, {variante_seo}\n{fabricante}\n[{caracteristica1}]', sep: '. ', max: 155 }
};
/* Cosméticos: la variante (tono, aroma, tamaño) va antes que el activo, que se omite si no cabe. */
const META_COS = {
  mt: { tpl: '{marca} {nombre_seo}[ {con_activo}]\n{variante_seo}\n[{tienda}]', sep: ' | ', max: 60 },
  md: { tpl: '{marca} {nombre}[ {con_activo}]\n{beneficio_piel}\n{presentacion}\n[Compra en {tienda}]', sep: '. ', max: 155 }
};
/* Cuidado personal: lo que distingue a cada variante (aroma, talla, cantidad) va antes de la tienda. */
const META_HIG = {
  mt: { tpl: '{marca} {nombre_seo}\n{variante_seo}\n[{tienda}]', sep: ' | ', max: 60 },
  md: { tpl: '{marca} {nombre}\n{beneficio_pub}\n{presentacion}\n[Compra en {tienda}]', sep: '. ', max: 155 }
};
/* Bebidas: sabor, etapa y cantidad primero. */
const META_BEB = {
  mt: { tpl: '{marca} {nombre_seo}\n{variante_seo}\n[{tienda}]', sep: ' | ', max: 60 },
  md: { tpl: '{marca} {nombre}\n{beneficio_pub}\n{presentacion}\n[Compra en {tienda}]', sep: '. ', max: 155 }
};
/* Dispositivos: marca, modelo y tipo primero; la tecnología y la cantidad distinguen a cada producto. */
const META_DIS = {
  mt: { tpl: '{marca} {modelo} {nombre_seo}\n{variante_seo}\n[{tienda}]', sep: ' | ', max: 60 },
  md: { tpl: '{marca} {modelo} {nombre_seo}\n{uso_pub}\n[Compra en {tienda}]', sep: '. ', max: 155 }
};
/* Accesorios: la variante (compresión, talla, lado, color, cantidad) va antes que la tienda. */
const META_ACC = {
  mt: { tpl: '{marca} {nombre_seo}\n{variante_seo}\n[{tienda}]', sep: ' | ', max: 60 },
  md: { tpl: '{marca} {nombre}\n{uso_pub}\n{presentacion}\n[Compra en {tienda}]', sep: '. ', max: 155 }
};
const ALT_DEF = {
  med: '{marca} {concentracion}\n{principio}\n{contenido:lc}',
  dis: '{marca} {modelo} {tipo:lc}\n{tecnologia:lc}',
  cos: '{marca} {producto} {tipo:lc}\n{contenido:lc}',
  sup: '{marca} {componente}\n{contenido:lc}',
  beb: '{marca} {tipo:lc}\nsabor {sabor:lc}\n{contenido}',
  hig: '{marca} {producto}\n{contenido:lc}',
  acc: '{marca} {producto}\n{contenido:lc}'
};
const defMetaCat = id => ({
  confirmed: id === 'med',
  mt: { ...(id === 'med' ? META_MED.mt : id === 'sup' ? META_SUP.mt : id === 'cos' ? META_COS.mt : id === 'hig' ? META_HIG.mt : id === 'beb' ? META_BEB.mt : id === 'dis' ? META_DIS.mt : id === 'acc' ? META_ACC.mt : META_GEN.mt) },
  md: { ...(id === 'med' ? META_MED.md : id === 'sup' ? META_SUP.md : id === 'cos' ? META_COS.md : id === 'hig' ? META_HIG.md : id === 'beb' ? META_BEB.md : id === 'dis' ? META_DIS.md : id === 'acc' ? META_ACC.md : META_GEN.md) },
  alt: { tpl: ALT_DEF[id] || '{marca} {producto}', sep: ', ', max: 125 }
});
/* Lo guardado con la plantilla genérica de antes pasa a la nueva de suplementos, salvo que la persona ya haya confirmado esa estructura. */
function migrateMeta(m) {
  const med = m && m.cats && m.cats.med;
  if (med && med.mt && med.mt.tpl === 'Comprar {marca} {concentracion}\n{principio}\n{laboratorio}') med.mt = { ...med.mt, tpl: META_MED.mt.tpl };
  const sup = m && m.cats && m.cats.sup;
  if (sup && !sup.confirmed) {
    if (sup.mt && sup.mt.tpl === META_GEN.mt.tpl) sup.mt = { ...sup.mt, tpl: META_SUP.mt.tpl };
    if (sup.md && sup.md.tpl === META_GEN.md.tpl) sup.md = { ...sup.md, tpl: META_SUP.md.tpl };
  }
  const cos = m && m.cats && m.cats.cos;
  if (cos && !cos.confirmed) {
    if (cos.mt && cos.mt.tpl === META_GEN.mt.tpl) cos.mt = { ...cos.mt, tpl: META_COS.mt.tpl };
    if (cos.md && cos.md.tpl === META_GEN.md.tpl) cos.md = { ...cos.md, tpl: META_COS.md.tpl };
  }
  const hig = m && m.cats && m.cats.hig;
  if (hig && !hig.confirmed) {
    if (hig.mt && hig.mt.tpl === META_GEN.mt.tpl) hig.mt = { ...hig.mt, tpl: META_HIG.mt.tpl };
    if (hig.md && hig.md.tpl === META_GEN.md.tpl) hig.md = { ...hig.md, tpl: META_HIG.md.tpl };
  }
  const beb = m && m.cats && m.cats.beb;
  if (beb && !beb.confirmed) {
    if (beb.mt && beb.mt.tpl === META_GEN.mt.tpl) beb.mt = { ...beb.mt, tpl: META_BEB.mt.tpl };
    if (beb.md && beb.md.tpl === META_GEN.md.tpl) beb.md = { ...beb.md, tpl: META_BEB.md.tpl };
  }
  const dis = m && m.cats && m.cats.dis;
  if (dis && !dis.confirmed) {
    if (dis.mt && dis.mt.tpl === META_GEN.mt.tpl) dis.mt = { ...dis.mt, tpl: META_DIS.mt.tpl };
    if (dis.md && dis.md.tpl === META_GEN.md.tpl) dis.md = { ...dis.md, tpl: META_DIS.md.tpl };
  }
  const acc = m && m.cats && m.cats.acc;
  if (acc && !acc.confirmed) {
    if (acc.mt && acc.mt.tpl === META_GEN.mt.tpl) acc.mt = { ...acc.mt, tpl: META_ACC.mt.tpl };
    if (acc.md && acc.md.tpl === META_GEN.md.tpl) acc.md = { ...acc.md, tpl: META_ACC.md.tpl };
  }
  return m;
}
const defMeta = () => ({ tienda: '', jsonld: true, cats: Object.fromEntries(Object.keys(CATS).map(id => [id, defMetaCat(id)])) });
const defExp = () => ({ attr: 'categoria_prod', enc: 'cp1252', incF: false, excL: false, incIA: false, incRel: true });
const TITLE_MAX = 150; // Límite del título para Google Merchant Center (criterio de la herramienta)
const ALT_BAD_START_RE = /^(imagen|foto|fotograf[ií]a)\b/i; // El alt no debe empezar con «imagen de» o «foto de»
const COMERCIAL_RE = /\b(compra|comprar|compre|oferta|ofertas|descuento|descuentos|promoci[oó]n|env[ií]o gratis|mejor precio|barato|econ[oó]mic[oa])\b/i;
function scanRed(text, catId) {
  const f = [];
  RED.forEach(([re, name]) => { if (re.test(text)) f.push(name); });
  if (catId === 'cos') COS_CLAIM.forEach(([re, name]) => { if (re.test(text)) f.push(name); });
  return f;
}

/* Lo que va entre [corchetes] en una plantilla es opcional: si el texto pasa del límite se omite de derecha a izquierda. Un grupo cuyos datos
   están vacíos desaparece solo. `drop` es cuántos grupos se omiten, contados desde la derecha. */
function expandMetaBrackets(tpl, tokens, drop) {
  const inners = [];
  String(tpl || '').replace(/\[([^\[\]]*)\]/g, (m, inner) => { inners.push(inner); return m; });
  const from = inners.length - (drop || 0), texts = [];
  let gi = 0;
  const out = String(tpl || '').replace(/\[([^\[\]]*)\]/g, (m, inner) => {
    const i = gi++, toks = [...inner.matchAll(/\{(\w+)(?::(lc|o))?\}/g)];
    const empty = toks.length && toks.every(t => t[2] === 'o' || !tokens[t[1]]);
    const shown = inner.replace(/\{(\w+)(?::(lc|o))?\}/g, (mm, k, mod) => { let val = tokens[k] || ''; if (val && mod === 'lc') val = lc(val); return val; }).trim();
    texts[i] = empty ? '' : shown;
    return empty || i >= from ? '' : inner;
  });
  return { tpl: out, groups: inners.length, texts };
}
function renderMetaTpl(tpl, sep, tokens, drop) {
  const ex = expandMetaBrackets(tpl, tokens, drop);
  tpl = ex.tpl;
  const lines = String(tpl || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const out = [], unknown = new Set(), skipped = [];
  const dotSep = /^\s*\./.test(sep || '');
  for (const line of lines) {
    let anyReq = false, allEmpty = true;
    let txt = line.replace(/\{(\w+)(?::(lc|o))?\}/g, (m, k, mod) => {
      if (!(k in tokens)) { unknown.add(k); return ''; }
      let val = tokens[k] || '';
      if (val && mod === 'lc') val = lc(val);
      if (mod !== 'o') { anyReq = true; if (val) allEmpty = false; }
      return val;
    });
    if (anyReq && allEmpty) { skipped.push(line); continue; }
    txt = txt.replace(/\(\s*\)/g, '').replace(/\s+/g, ' ')
      .replace(/(\s*[\/,\-–]\s*)+$/, '').replace(/^(\s*[\/,\-–]\s*)+/, '')
      .replace(/\s+(por|de|con|en)$/i, '').trim();
    if (dotSep) txt = txt.replace(/\.+$/, '');
    if (txt) out.push(txt); else skipped.push(line);
  }
  let text = out.join(sep == null ? ' ' : sep);
  if (dotSep && text && !/[.!?]$/.test(text)) text += '.';
  return { text: text.trim(), unknown: [...unknown], skipped, blocks: lines.length, groups: ex.groups, groupTexts: ex.texts };
}

/* Versión corta de un meta title que supera el límite: se omite primero el bloque de la tienda y luego los últimos bloques,
 * de atrás hacia adelante. Nunca se corta una palabra ni se quita el primer bloque. Solo devuelve algo si así llega al límite. */
function shortenMeta(tpl, sep, tokens, max, drop, protect) {
  tpl = expandMetaBrackets(tpl, tokens, drop || 0).tpl;
  const lines = String(tpl || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (!max || lines.length < 2) return null;
  const render = idx => renderMetaTpl(idx.map(i => lines[i]).join('\n'), sep, tokens);
  const isStore = i => /\{tienda(?::\w+)?\}/.test(lines[i]);
  /* Al acortar sola (protect), la variante (sabor, talla, tamaño) y la presentación no se omiten: es lo que distingue una página de otra y evita metas repetidas.
   * Tampoco se omiten los datos que identifican al producto (sustancia, concentración, modelo, nombre): el meta title debe llevarlos.
   * La sugerencia manual sí puede proponerlo; la persona decide. */
  const isKeep = i => /\{(?:variante_seo|presentacion|principio|componente|concentracion|modelo|producto|nombre|nombre_seo|tipo_seo)(?::\w+)?\}/.test(lines[i]);
  const rest = lines.map((_, i) => i).slice(1);
  const order = [...rest.filter(isStore), ...rest.filter(i => !isStore(i) && !(protect && isKeep(i))).reverse()];
  let keep = lines.map((_, i) => i);
  const dropped = [];
  for (const i of order) {
    if (render(keep).text.length <= max) break;
    keep = keep.filter(x => x !== i);
    const shown = render([i]).text;
    if (shown) dropped.push(shown);
  }
  const r = render(keep);
  if (!dropped.length || !r.text || r.text.length > max) return null;
  return { text: r.text, len: r.text.length, dropped };
}

function buildMeta(c, v, title, cfg, tienda, flags) {
  const conf = cfg || defMetaCat(c.id);
  const tokens = { titulo: title.title, categoria: c.name, tienda: (tienda || '').trim(), receta_txt: v.receta === 'si' ? 'con receta médica' : '' };
  const dv = dedupeFields(v);
  c.fields.forEach(fd => { tokens[fd.key] = dv[fd.key] || ''; });
  /* {seg1} a {seg4} son los segmentos del título que sí tienen texto, en orden: un segmento opcional vacío (por ejemplo el sabor) no deja un hueco. */
  const segTexts = title.segs.map((x, i) => ({ t: x && (x.mtext != null ? x.mtext : x.text), o: x && x.mo != null ? x.mo : i })).filter(x => x.t).sort((a, b) => a.o - b.o).map(x => x.t);
  for (let i = 1; i <= 4; i++) tokens['seg' + i] = segTexts[i - 1] || '';
  /* Datos pensados para el SEO: el tipo corto (o el tipo completo), lo que distingue a una variante (sabor y tamaño) y la primera frase de las características. */
  tokens.tipo_seo = dv.tipoCorto || dv.componente || dv.tipo || dv.producto || dv.modelo || '';
  tokens.variante_seo = [dv.sabor || dv.variante, dv.talla, dv.contenido].filter(Boolean).join(', ');
  if (c.id === 'acc') {
    const nm = tipo => mergeTipo(dv.producto, tipo), tp = dv.tipo || '';
    tokens.nombre = nm(tp);
    tokens.nombre_seo = nm(dv.tipoCorto || tp);
    tokens.variante_seo = [dv.compresion, accTalla(dv), dv.lado, dv.color, dv.contenido].filter(Boolean).join(', ');
    tokens.uso_pub = cap(dv.uso || accMaterial(dv) || '');
    tokens.presentacion = dv.contenido ? (dv.envase ? `${dv.envase} con ${dv.contenido}` : dv.contenido) : (dv.envase || '');
  }
  if (c.id === 'dis') {
    tokens.nombre_seo = dv.tipoCorto || dv.tipo || '';
    tokens.variante_seo = [cap(disTec(dv)), dv.contenido].filter(Boolean).join(', ');
    tokens.uso_pub = cap(dv.uso || '');
  }
  if (c.id === 'beb') {
    const nm = tipo => mergeTipo(dv.producto, tipo), ben = bebBeneficio(dv);
    tokens.nombre = nm(dv.tipo);
    tokens.nombre_seo = nm(dv.tipoCorto || dv.tipo);
    tokens.variante_seo = [dv.sabor && saborTxt(dv.sabor), dv.etapa, dv.contenido].filter(Boolean).join(', ');
    tokens.beneficio_pub = ben ? (dv.publico ? `${ben} para ${lc(dv.publico)}` : ben) : (dv.publico ? `Para ${lc(dv.publico)}` : '');
    tokens.presentacion = dv.contenido ? (dv.envase ? (isPackQty(dv.contenido) ? `${dv.envase} (${dv.contenido})` : `${dv.envase} de ${dv.contenido}`) : dv.contenido) : '';
  }
  if (c.id === 'hig') {
    const nm = tipo => mergeTipo(dv.producto, tipo), ben = dv.beneficio || dv.uso;
    tokens.nombre = nm(dv.tipo);
    tokens.nombre_seo = nm(dv.tipoCorto || dv.tipo);
    tokens.beneficio = ben || '';
    tokens.beneficio_pub = ben ? (dv.publico ? `${ben} para ${lc(dv.publico)}` : ben) : (dv.publico ? `Para ${lc(dv.publico)}` : '');
    tokens.presentacion = dv.contenido ? (dv.envase ? `${dv.envase} de ${dv.contenido}` : dv.contenido) : '';
  }
  if (c.id === 'cos') {
    const nm = tipo => mergeTipo(dv.producto, tipo);
    tokens.nombre = nm(dv.tipo);
    tokens.nombre_seo = nm(dv.tipoCorto || dv.tipo);
    tokens.con_activo = dv.fps ? `FPS ${dv.fps}` : (dv.atributo && !isFpsText(dv.atributo) ? `con ${lc(dv.atributo)}` : '');
    tokens.piel_lc = lc(dv.piel || '');
    tokens.beneficio_piel = dv.beneficio ? (dv.piel ? `${dv.beneficio} para ${lc(dv.piel)}` : dv.beneficio) : (dv.piel ? `Para ${lc(dv.piel)}` : '');
    tokens.presentacion = dv.contenido ? (dv.envase ? `${dv.envase} de ${dv.contenido}` : dv.contenido) : '';
  }
  tokens.caracteristica1 = String(dv.caracteristicas || '').split(/(?<=[.!?])\s+/)[0].trim().replace(/\.$/, '');
  const out = {}, warns = [], notes = [];
  [['mt', 'Meta title'], ['md', 'Meta description'], ['alt', 'Alt de imagen']].forEach(([k, label]) => {
    const t = conf[k] || { tpl: '', sep: ' ', max: 0 };
    const max = Number(t.max) || 0;
    let r = renderMetaTpl(t.tpl, t.sep, tokens, 0), drop = 0, bracketDropped = [];
    const fullText = r.text;
    if (max && r.text.length > max && r.groups) {
      for (let d = 1; d <= r.groups; d++) { drop = d; r = renderMetaTpl(t.tpl, t.sep, tokens, d); if (r.text.length <= max) break; }
      bracketDropped = r.groupTexts.slice(r.groups - drop).filter(Boolean).reverse();
      if (bracketDropped.length) notes.push(`${label}: se omitió ${bracketDropped.map(x => '«' + x + '»').join(', ')} (opcional en la plantilla) para no pasar de ${max} caracteres.`);
    }
    let text = r.text, shortInfo = null, shortened = false;
    /* Si sigue largo, se omiten bloques enteros de la plantilla (la tienda primero, luego los últimos); nunca se corta una palabra.
     * Viene activado salvo que se apague en Ajustes. El meta title además se puede acortar por producto. */
    const autoOn = t.auto !== false;
    if (max && text.length > max) {
      shortInfo = shortenMeta(t.tpl, t.sep, tokens, max, drop);
      const manual = k === 'mt' && flags && flags.mtShort;
      const used = manual ? shortInfo : (autoOn ? shortenMeta(t.tpl, t.sep, tokens, max, drop, true) : null);
      if (used) { text = used.text; shortened = true; if (used !== shortInfo) shortInfo = used; }
    }
    out[k] = { text, len: text.length, max, over: !!(max && text.length > max), unknown: r.unknown, skipped: r.skipped, blocks: r.blocks };
    if (shortInfo) out[k].short = shortInfo;
    if (bracketDropped.length) { out[k].bracketDropped = bracketDropped; out[k].fullText = fullText; }
    if (shortened) { out[k].shortened = true; out[k].original = r.text; out[k].autoShort = autoOn && !(k === 'mt' && flags && flags.mtShort); }
    if (r.unknown.length) warns.push(`${label}: token desconocido ${r.unknown.map(x => '{' + x + '}').join(', ')}.`);
    if (out[k].over) warns.push(`${label}: ${text.length} caracteres, supera el límite de ${max}.`);
    const red = (k === 'alt' || !conf.confirmed) ? scanRed(text, c.id) : [];
    if (red.length) warns.push(`${label}: contiene «${red.join('», «')}».`);
    if (k === 'alt' && ALT_BAD_START_RE.test(r.text)) warns.push('Alt de imagen: no empieces con "imagen de" o "foto de". El lector de pantalla ya lo anuncia.');
    if (k !== 'alt' && c.id === 'med' && !conf.confirmed && COMERCIAL_RE.test(r.text)) warns.push(`${label}: lenguaje comercial en un medicamento. Confirma con Regulatorio que sea aceptable.`);
  });
  out.warns = warns;
  out.notes = [...notes, ...[['mt', 'Meta title acortado'], ['md', 'Meta description acortada'], ['alt', 'Alt acortado']].filter(([k]) => out[k].shortened).map(([k, label]) => `${label}: se omitió ${out[k].short.dropped.map(x => '«' + x + '»').join(', ')}.`)];
  out.confirmed = !!conf.confirmed;
  return out;
}

/* ---------- Formato Batch de Magento (104 columnas, mismo orden que el archivo de carga) ---------- */
const MAG_HEADER = [
  'sku', 'store_view_code', 'attribute_set_code', 'product_type', 'categories', 'product_websites', 'name', 'description',
  'short_description', 'weight', 'product_online', 'tax_class_name', 'visibility', 'price', 'special_price', 'special_price_from_date',
  'special_price_to_date', 'url_key', 'meta_title', 'meta_keywords', 'meta_description', 'base_image', 'base_image_label', 'small_image',
  'small_image_label', 'thumbnail_image', 'thumbnail_image_label', 'swatch_image', 'swatch_image_label', 'created_at', 'updated_at', 'new_from_date',
  'new_to_date', 'display_product_options_in', 'map_price', 'msrp_price', 'map_enabled', 'gift_message_available', 'custom_design', 'custom_design_from',
  'custom_design_to', 'custom_layout_update', 'page_layout', 'product_options_container', 'msrp_display_actual_price_type', 'country_of_manufacture', 'additional_attributes', 'qty',
  'out_of_stock_qty', 'use_config_min_qty', 'is_qty_decimal', 'allow_backorders', 'use_config_backorders', 'min_cart_qty', 'use_config_min_sale_qty', 'max_cart_qty',
  'use_config_max_sale_qty', 'is_in_stock', 'notify_on_stock_below', 'use_config_notify_stock_qty', 'manage_stock', 'use_config_manage_stock', 'use_config_qty_increments', 'qty_increments',
  'use_config_enable_qty_inc', 'enable_qty_increments', 'is_decimal_divided', 'website_id', 'deferred_stock_update', 'use_config_deferred_stock_update', 'related_skus', 'related_position',
  'crosssell_skus', 'crosssell_position', 'upsell_skus', 'upsell_position', 'additional_images', 'additional_image_labels', 'hide_from_product_page', 'custom_options',
  'giftcard_type', 'giftcard_allow_open_amount', 'giftcard_open_amount_min', 'giftcard_open_amount_max', 'giftcard_amount', 'use_config_is_redeemable', 'giftcard_is_redeemable', 'use_config_lifetime',
  'giftcard_lifetime', 'use_config_allow_message', 'giftcard_allow_message', 'use_config_email_template', 'giftcard_email_template', 'bundle_price_type', 'bundle_sku_type', 'bundle_price_view',
  'bundle_weight_type', 'bundle_values', 'bundle_shipment_type', 'configurable_variations', 'configurable_variation_labels', 'downloadable_links', 'downloadable_samples', 'associated_skus'
];
const MAG_ONES = ['product_online', 'use_config_min_qty', 'use_config_min_sale_qty', 'use_config_max_sale_qty', 'use_config_notify_stock_qty', 'use_config_manage_stock'];
const MAG_IDX = Object.fromEntries(MAG_HEADER.map((h, i) => [h, i]));

/* Contrato de exportación Magento:
 * - La coma separa columnas.
 * - Los campos de texto generados por la ficha no contienen comas internas.
 * - Los campos multivalor reservan '|' como separador interno explícito.
 * - Los saltos de línea internos se eliminan de las celdas.
 * - Antes de descargar se valida que cada fila conserve exactamente el mismo número de columnas.
 * Esto evita depender del escape CSV para textos normales y deja el CSV más predecible para el flujo de carga.
 */
const MAG_CONTRACT = { fieldSeparator: ',', multiValueSeparator: '|', requireFixedColumns: true, forbidInternalComma: true, forbidInternalNewline: true };
const MAG_MULTI_FIELDS = new Set(['categories', 'product_websites', 'related_skus', 'related_position', 'crosssell_skus', 'crosssell_position', 'upsell_skus', 'upsell_position', 'additional_images', 'additional_image_labels']);
const sanitizeMagentoCell = (value, key) => {
  /* Los bloques JSON-LD conservan sus comas y comillas: se separan del HTML visible, se sanea el resto y se vuelven a unir. */
  const raw = String(value ?? '');
  if (key === 'description' && raw.includes('application/ld+json')) {
    const blocks = raw.match(LD_RE) || [];
    if (blocks.length) { const rest = raw.split(LD_RE); return rest.map((t, i) => sanitizeMagentoCell(t, 'description_html') + (blocks[i] ? blocks[i].replace(/[\r\n\t]+/g, ' ') : '')).join(''); }
  }
  let s = raw;
  s = s.replace(/[\r\n]+/g, ' ').replace(/[\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
  if (MAG_MULTI_FIELDS.has(key)) s = s.replace(/\s*,\s*/g, MAG_CONTRACT.multiValueSeparator);
  else if (key === 'name' || key === 'meta_title') s = s.replace(/\s*,\s*/g, ' ');       // en un título una coma suelta se quita; nunca se ve «;»
  else s = s.replace(/,/g, ';');
  return s;
};
const sanitizeMagentoRow = row => row.map((v, i) => sanitizeMagentoCell(v, MAG_HEADER[i]));
function validateMagentoExport(ex) {
  const errors = [];
  if (!ex || !Array.isArray(ex.header) || ex.header.length !== MAG_HEADER.length) errors.push(`Cabecera Magento: se esperaban ${MAG_HEADER.length} columnas.`);
  (ex?.rows || []).forEach((row, ri) => {
    if (!Array.isArray(row) || row.length !== MAG_HEADER.length) errors.push(`Fila ${ri + 2}: tiene ${row?.length || 0} columnas; se esperaban ${MAG_HEADER.length}.`);
    (row || []).forEach((v, ci) => {
      const s = MAG_HEADER[ci] === 'description' ? String(v ?? '').replace(LD_RE, '') : String(v ?? '');
      if (MAG_CONTRACT.forbidInternalNewline && /[\r\n]/.test(s)) errors.push(`Fila ${ri + 2}, ${MAG_HEADER[ci] || ci + 1}: contiene salto de línea.`);
      if (MAG_CONTRACT.forbidInternalComma && !MAG_MULTI_FIELDS.has(MAG_HEADER[ci]) && s.includes(',')) errors.push(`Fila ${ri + 2}, ${MAG_HEADER[ci] || ci + 1}: contiene coma interna.`);
    });
  });
  return { ok: errors.length === 0, errors };
}

/* Quién puede recomendarse como complemento. Fuera de medicamentos cualquier producto. Un medicamento solo si declaró
   que no requiere receta y que no es de alta especialidad; sin declarar cuenta como no elegible. */
const complementEligible = (cat, v) => cat !== 'med' || (!!v && v.receta === 'no' && v.especialidad === 'no');

/* ---------- Productos relacionados, alternativas e insumos compatibles ----------
 * Solo con productos del mismo lote y con reglas fijas:
 * - Alternativas (upsell_skus): medicamento con el mismo principio activo, concentración, forma y presentación, y la misma
 *   condición de receta, de otra marca. Una concentración o presentación distinta nunca es alternativa.
 * - Relacionados (related_skus): misma categoría y la misma marca, o el mismo laboratorio o fabricante, que no sean alternativas.
 * - Compatibles (crosssell_skus): los SKU que la persona capturó en «compat». Nunca se deducen, y solo los productos elegibles
 *   como complemento (ver complementEligible) pueden aparecer. */
const REL_MAX = 4;
const relKey = x => String(x ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const relSet = x => relKey(x).split(' ').filter(Boolean).sort().join(' ');
function relations(entries, allow) {
  const list = entries.filter(e => e && e.sku).map(e => {
    const v = e.v || {};
    return { sku: e.sku, cat: e.cat, elig: complementEligible(e.cat, v), marca: relKey(v.marca), org: relKey(v.laboratorio || v.fabricante), compat: String(v.compat || ''),
      alt: e.cat === 'med' && v.principio && v.concentracion && v.forma && v.contenido && v.receta
        ? [relSet(v.principio), relKey(join(' / ', v.concentracion, v.volumen)), relKey(v.forma), relKey(v.contenido), v.receta].join('|') : '' };
  });
  const bySku = new Map(list.map(e => [e.sku.toLowerCase(), e]));
  const out = new Map();
  for (const e of list) {
    const others = list.filter(o => o.sku.toLowerCase() !== e.sku.toLowerCase() && (!allow || allow(o.sku)));
    const upsell = e.alt ? others.filter(o => o.alt === e.alt && o.marca !== e.marca) : [];
    const used = new Set(upsell.map(o => o.sku.toLowerCase()));
    const related = others.filter(o => o.cat === e.cat && !used.has(o.sku.toLowerCase()) && ((e.marca && o.marca === e.marca) || (e.org && o.org === e.org)))
      .sort((a, b) => ((b.marca === e.marca) - (a.marca === e.marca)) || a.sku.localeCompare(b.sku));
    const cross = [...new Set(e.compat.split(/[\s,;|]+/).filter(Boolean).map(x => x.toLowerCase()))]
      .filter(k => k !== e.sku.toLowerCase() && bySku.has(k) && bySku.get(k).elig).map(k => bySku.get(k));
    const by = (a, b) => a.sku.localeCompare(b.sku);
    out.set(e.sku.toLowerCase(), {
      upsell: upsell.sort(by).slice(0, REL_MAX).map(o => o.sku),
      related: related.slice(0, REL_MAX).map(o => o.sku),
      crosssell: cross.map(o => o.sku)
    });
  }
  return out;
}

function magentoBatch(items, keep, metaCfg, opts) {
  const ex = { sinSku: 0, bloqueadas: 0, faltantes: 0, lenguaje: 0, duplicadas: 0, sinMeta: 0, sinImagen: 0, altLargos: 0, mtLargos: 0, mtCortos: 0, mdCortas: 0, altCortos: 0, ia: 0, sinFuente: 0, conEsquema: 0, rxOtc: 0 };
  const bySku = new Map(), entries = new Map();
  const attr = String(opts.attr || '').trim() || 'categoria_prod';
  for (const it of items) {
    const sku = String(it.sku || '').trim();
    if (!sku) { ex.sinSku++; continue; }
    if (!opts.incIA && Object.values(it.ai || {}).some(v => v === 'sugerido' || v === 'imagen')) { ex.ia++; continue; }
    const res = computeFor(it.cat, it.v, keep, metaCfg, { mtShort: !!it.mtShort, famVar: it.famVar });
    if (res.mg.blocked) { ex.bloqueadas++; continue; }
    if (res.title.missing.length && !opts.incFaltantes) { ex.faltantes++; continue; }
    if (opts.excLenguaje) { const L = lint(res.c, it.v); if (langCount(L)) { ex.lenguaje++; continue; } }
    if (res.mg.retenidos && res.mg.retenidos.length) ex.sinFuente++;
    if (res.mg.jsonld && res.mg.jsonld.length) ex.conEsquema++;
    if (res.mg.avisos && res.mg.avisos.length) ex.rxOtc++;
    const row = new Array(MAG_HEADER.length).fill('');
    const set = (k, val) => { row[MAG_IDX[k]] = sanitizeMagentoCell(val, k); };
    set('sku', sku);
    set('description', res.mg.html.replace(/\n\s*/g, ''));
    if (res.meta.confirmed) {
      set('short_description', res.meta.md.text);
      set('meta_title', res.meta.mt.text);
      if (res.meta.mt.over) ex.mtLargos++;
      if (res.meta.mt.shortened) ex.mtCortos++;
      if (res.meta.md.shortened) ex.mdCortas++;
      set('meta_description', res.meta.md.text);
    } else ex.sinMeta++;
    MAG_ONES.forEach(k => set(k, '1'));
    set('additional_attributes', `${attr}=${res.title.title}`);
    if (res.meta.alt.text) { set('base_image_label', res.meta.alt.text); if (res.meta.alt.over) ex.altLargos++; if (res.meta.alt.shortened) ex.altCortos++; }
    const img = String(it.img || '').trim();
    if (img) set('base_image', img); else ex.sinImagen++;
    const key = sku.toLowerCase();
    if (bySku.has(key)) ex.duplicadas++;
    bySku.set(key, row);
    entries.set(key, { sku, cat: it.cat, v: { ...res.vt.v, compat: it.v && it.v.compat } });
  }
  const rel = { upsell: 0, related: 0, crosssell: 0 };
  if (opts.relations) {
    /* Alternativas y relacionados se calculan con el archivo y con el catálogo, pero solo cuentan los SKU del archivo o los que Magento ya conoce. */
    const known = opts.knownSkus, allow = sku => entries.has(sku.toLowerCase()) || !!(known && known.has(sku.toLowerCase()));
    const extras = (opts.catalogRel || []).filter(x => x && x.sku && !entries.has(String(x.sku).toLowerCase())).map(x => ({ sku: x.sku, cat: x.cat, v: x.v || {} }));
    const map = relations([...entries.values(), ...extras], allow);
    for (const [key, row] of bySku) {
      const r = map.get(key) || ((opts.relOver && opts.relOver.has(key)) ? { upsell: [], related: [], crosssell: [] } : null);
      if (!r) continue;
      /* Complementos confirmados en el catálogo interno: solo si el SKU va en este archivo o ya se exportó antes. */
      const extra = ((opts.catalogCross && opts.catalogCross.get(key)) || []).filter(c => bySku.has(c.toLowerCase()) || (opts.knownSkus && opts.knownSkus.has(c.toLowerCase())));
      const cross = [...new Set([...r.crosssell, ...extra])];
      const ov = (opts.relOver && opts.relOver.get(key)) || {};
      const man = (list, o) => { const del = new Set(((o && o.del) || []).map(x => x.toLowerCase())); const add = ((o && o.add) || []).filter(c => bySku.has(c.toLowerCase()) || (opts.knownSkus && opts.knownSkus.has(c.toLowerCase()))); return [...new Set([...list.filter(x => !del.has(x.toLowerCase())), ...add])]; };
      const vals = { upsell: man(r.upsell, ov.upsell), related: man(r.related, ov.related), crosssell: cross };
      [['upsell_skus', 'upsell'], ['related_skus', 'related'], ['crosssell_skus', 'crosssell']].forEach(([col, k]) => {
        if (vals[k].length) { row[MAG_IDX[col]] = sanitizeMagentoCell(vals[k].join(','), col); rel[k]++; }
      });
    }
  }
  const rows = [...bySku.values()].map(sanitizeMagentoRow);
  return { header: MAG_HEADER, rows, excluded: ex, relations: rel, total: items.length, contract: validateMagentoExport({ header: MAG_HEADER, rows }) };
}
const batchCsv = ex => {
  const check = ex.contract || validateMagentoExport(ex);
  if (!check.ok) throw new Error('Exportación Magento inválida: ' + check.errors.join(' | '));
  return toSheet([MAG_HEADER, ...ex.rows], MAG_CONTRACT.fieldSeparator, '\r\n') + '\r\n';
};


/* ---------- Merchant Center ----------
 * Archivo para cargar en la plataforma que alimenta Merchant Center: id (el SKU), título y descripción. Se empareja por id, así que no lleva
 * precio, disponibilidad ni enlace. Google limita el título a 150 caracteres y la descripción a 5,000. */
const MC_HEADER = ['id', 'title', 'description'];
const MC_DESC_MAX = 5000;
function merchantFeed(items, keep, metaCfg, opts) {
  opts = opts || {};
  const ex = { sinSku: 0, faltantes: 0, sinDescripcion: 0, ia: 0, duplicadas: 0, tituloLargo: 0, descLarga: 0 };
  const rows = new Map();
  for (const it of items) {
    const sku = String(it.sku || '').trim();
    if (!sku) { ex.sinSku++; continue; }
    if (!opts.incIA && Object.values(it.ai || {}).some(v => v === 'sugerido' || v === 'imagen')) { ex.ia++; continue; }
    const res = computeFor(it.cat, it.v, keep, metaCfg, { famVar: it.famVar });
    if (res.title.missing.length && !opts.incFaltantes) { ex.faltantes++; continue; }
    const title = String(res.title.title || '').trim(), description = String(res.mc.text || '').trim();
    if (!title || !description) { ex.sinDescripcion++; continue; }
    if (title.length > TITLE_MAX) ex.tituloLargo++;
    if (description.length > MC_DESC_MAX) ex.descLarga++;
    const key = sku.toLowerCase();
    if (rows.has(key)) ex.duplicadas++;
    rows.set(key, [sku, title, description]);
  }
  return { header: MC_HEADER, rows: [...rows.values()], excluded: ex, total: items.length };
}
/* format: 'txt' (tabuladores, el que pide Google) o 'csv'. Los tabuladores y saltos de línea dentro de un texto se vuelven espacios. */
function merchantText(feed, format) {
  const clean = x => String(x == null ? '' : x).replace(/[\t\r\n]+/g, ' ').trim();
  const all = [feed.header, ...feed.rows].map(r => r.map(clean));
  return format === 'csv' ? toSheet(all, ',', '\r\n') + '\r\n' : all.map(r => r.join('\t')).join('\n') + '\n';
}

const CP1252_EXTRA = { '€': 0x80, '‚': 0x82, 'ƒ': 0x83, '„': 0x84, '…': 0x85, '†': 0x86, '‡': 0x87, 'ˆ': 0x88, '‰': 0x89, 'Š': 0x8A, '‹': 0x8B, 'Œ': 0x8C, 'Ž': 0x8E, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, '˜': 0x98, '™': 0x99, 'š': 0x9A, '›': 0x9B, 'œ': 0x9C, 'ž': 0x9E, 'Ÿ': 0x9F };
function encodeCp1252(str) {
  const bytes = []; let lost = 0;
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    if (cp < 0x80 || (cp >= 0xA0 && cp <= 0xFF)) bytes.push(cp);
    else if (CP1252_EXTRA[ch] != null) bytes.push(CP1252_EXTRA[ch]);
    else { bytes.push(0x3F); lost++; }
  }
  return { bytes: new Uint8Array(bytes), lost };
}

/* ---------- Extracción de datos crudos por reglas (sin IA) ---------- */
/* Copia solo lo que aparece en el texto. Marca, laboratorio y principio activo salen de los diccionarios del usuario. */
const FOLD_FROM = 'áàäâéèëêíìïîóòöôúùüûñÁÀÄÂÉÈËÊÍÌÏÎÓÒÖÔÚÙÜÛÑ';
const FOLD_TO = 'aaaaeeeeiiiioooouuuunAAAAEEEEIIIIOOOOUUUUN';
const fold = s => String(s ?? '').replace(/[áàäâéèëêíìïîóòöôúùüûñÁÀÄÂÉÈËÊÍÌÏÎÓÒÖÔÚÙÜÛÑ]/g, c => FOLD_TO[FOLD_FROM.indexOf(c)]);
const escRe = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function parseDic(text) {
  const out = [];
  String(text || '').split(/[\r\n;]+/).map(l => l.trim()).filter(Boolean).forEach(l => {
    const i = l.indexOf('=');
    const alias = (i >= 0 ? l.slice(0, i) : l).trim(), canon = (i >= 0 ? l.slice(i + 1) : l).trim();
    if (alias) out.push({ alias, canon: canon || alias });
  });
  return out.sort((a, b) => b.alias.length - a.alias.length);
}

function makeScanner(text) {
  const f = fold(text), used = new Array(text.length).fill(false);
  const find = (re, mark = true) => {
    if (!re.global) throw new Error('La expresión debe ser global');
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(f))) {
      if (m[0] === '') { re.lastIndex++; continue; }
      const s = m.index, e = s + m[0].length;
      let clash = false;
      for (let i = s; i < e; i++) if (used[i]) { clash = true; break; }
      if (!clash) { if (mark) for (let i = s; i < e; i++) used[i] = true; return { s, e, text: text.slice(s, e), f: f.slice(s, e), m }; }
    }
    return null;
  };
  return { f, text, used, find };
}

const NUM = '\\d+(?:[.,]\\d+)?';
const UNIT = '(?:mg|mcg|ug|gr|grs|g|ui|iu|ml|l|%)';
const mkDoseRe = () => new RegExp(`${NUM}\\s*${UNIT}(?![a-z0-9])(?:\\s*\\/\\s*(?:${NUM}\\s*)?${UNIT}(?![a-z0-9]))*`, 'gi');
const CONT = '(?:caj(?:a)?|fco|frasco|blister|blis|sobres?|estuche|tubo|bolsa|botella|bote|tarro|lata|pouch|display|vial)';
const NOUN = '(?:tab(?:s|letas?)?|caps?(?:ulas?)?|comp(?:rimidos?)?|pzas?|pz|piezas?|amp(?:olletas?)?|plumas?|sobres?|grag(?:eas?)?|parches?|tiras?|lancetas?|gomitas?|ovulos?|supositorios?|unidades|unidad|pastillas?|perlas?|softgels?|sachets?|barras?|shots?|chicles?|porciones|viales?)';
const LIBS = '(?:\\s+(?:de\\s+)?(?:lib(?:eracion)?\\.?\\s*)?(?:prolongada|retardada|modificada))?';
const mkPiecesRe = () => new RegExp(`(?:\\b${CONT}\\.?\\s*)?(?:\\bc\\/\\s*|\\bx\\s*|\\bcon\\s+)\\d+(?:\\s*${NOUN}\\b\\.?${LIBS})?|\\b\\d+\\s*${NOUN}\\b\\.?${LIBS}`, 'gi');
const MASS_UNITS = new Set(['mg', 'mcg', 'ug', 'g', 'gr', 'grs', 'ui', 'iu', '%']);
const VOL_UNITS = new Set(['ml', 'l']);

const FORMS = [
  [/\b(?:tab(?:s|letas?)?|comp(?:rimidos?)?)\.?\s*mast(?:icables?)?\b\.?/gi, 'Tableta masticable', 0],
  [/\b(?:tab(?:s|letas?)?|comp(?:rimidos?)?)\.?\s*efervesc(?:entes?)?\b\.?|\befervescentes?\b/gi, 'Tableta efervescente', 0],
  [/\b(?:tab(?:s|letas?)?|comp(?:rimidos?)?)\.?\s*sublingual(?:es)?\b/gi, 'Tableta sublingual', 1],
  [/\bcaps?(?:ulas?)?\.?\s*blandas?\b|\bsoftgels?\b|\bperlas?\b/gi, 'Cápsula blanda', 0],
  [/\bcaps?(?:ulas?)?\.?\s*(?:vegetales?|veg)\b/gi, 'Cápsula vegetal', 0],
  [/\bsol(?:ucion)?\.?\s*iny(?:ectable)?\b\.?/gi, 'Solución inyectable', 1],
  [/\bsusp(?:ension)?\.?\s*iny(?:ectable)?\b\.?/gi, 'Suspensión inyectable', 1],
  [/\bsol(?:ucion)?\.?\s*oral\b/gi, 'Solución oral', 1],
  [/\bsusp(?:ension)?\.?\s*oral\b/gi, 'Suspensión oral', 1],
  [/\bsol(?:ucion)?\.?\s*(?:oft|oftalmica)\b\.?/gi, 'Solución oftálmica', 1],
  [/\bsusp(?:ension)?\b\.?/gi, 'Suspensión', 1],
  [/\bsol(?:ucion)?\b\.?/gi, 'Solución', 1],
  [/\btab(?:s|letas?)?\b\.?/gi, 'Tableta', 1],
  [/\bcomp(?:rimidos?)?\b\.?/gi, 'Comprimido', 1],
  [/\bcaps?(?:ulas?)?\b\.?/gi, 'Cápsula', 1],
  [/\bgrag(?:eas?)?\b\.?/gi, 'Gragea', 1],
  [/\b(?:jbe|jarabe)\b\.?/gi, 'Jarabe', 1],
  [/\bamp(?:olletas?)?\b\.?/gi, 'Ampolleta', 1],
  [/\bgotas\b/gi, 'Gotas', 1],
  [/\bsupositorios?\b/gi, 'Supositorio', 1],
  [/\bovulos?\b/gi, 'Óvulo', 1],
  [/\bung(?:uento)?\b\.?/gi, 'Ungüento', 1],
  [/\bgomitas?\b/gi, 'Gomita', 0],
  [/\bpolvo\b/gi, 'Polvo', 0],
  [/\bliquido\b/gi, 'Líquido', 0],
  [/\bshots?\b/gi, 'Shot', 0],
  [/\bbarras?\b/gi, 'Barra', 0],
  [/\bchicles?\b/gi, 'Chicle', 0],
  [/\bpastillas?\b/gi, 'Pastilla', 0],
  [/\bgranulado\b/gi, 'Granulado', 0],
  [/\b(?:spray|aerosol)\b/gi, 'Spray', 0],
  [/\baceite\b/gi, 'Aceite', 0],
  [/\bemulsion\b/gi, 'Emulsión', 0],
  [/\bcrema\b/gi, 'Crema', 0],
  [/\bgel\b/gi, 'Gel', 0]
];
const FORM_PLURAL = { 'Tableta': 'tabletas', 'Comprimido': 'comprimidos', 'Cápsula': 'cápsulas', 'Gragea': 'grageas', 'Ampolleta': 'ampolletas', 'Supositorio': 'supositorios', 'Óvulo': 'óvulos', 'Gomita': 'gomitas', 'Tableta masticable': 'tabletas masticables', 'Tableta efervescente': 'tabletas efervescentes', 'Tableta sublingual': 'tabletas sublinguales', 'Cápsula blanda': 'cápsulas blandas', 'Cápsula vegetal': 'cápsulas vegetales', 'Pastilla': 'pastillas', 'Chicle': 'chicles', 'Barra': 'barras', 'Shot': 'shots' };
const VIAS = [
  [/\boral\b/gi, 'Oral'], [/\bsubcut(?:anea)?\b|\bs\.?c\.?(?![a-z0-9])/gi, 'Subcutánea'], [/\bintramuscular\b/gi, 'Intramuscular'],
  [/\bintravenosa\b|\bendovenosa\b/gi, 'Intravenosa'], [/\btopic[oa]\b/gi, 'Tópica'], [/\boftalmica\b/gi, 'Oftálmica'],
  [/\bnasal\b/gi, 'Nasal'], [/\bsublingual\b/gi, 'Sublingual'], [/\brectal\b/gi, 'Rectal'], [/\bvaginal\b/gi, 'Vaginal'], [/\binhalada\b/gi, 'Inhalada']
];
const TYPE_DICT = {
  dis: { key: 'tipo', list: [[/\bpulsioximetro\b/gi, 'Pulsioxímetro'], [/\besfigmomanometro\b/gi, 'Esfigmomanómetro'], [/\bestetoscopio\b/gi, 'Estetoscopio'], [/\btiras reactivas\b/gi, 'Tiras reactivas'], [/\blancetas\b/gi, 'Lancetas'], [/\blancetero\b/gi, 'Lancetero'], [/\bbascula(?: digital)?\b/gi, 'Báscula'], [/\bhumidificador\b/gi, 'Humidificador'], [/\bvaporizador\b/gi, 'Vaporizador'], [/\baspirador nasal\b/gi, 'Aspirador nasal'], [/\b(?:electroestimulador|tens)\b/gi, 'Electroestimulador'], [/\bmasajeador\b/gi, 'Masajeador'], [/\bbaumanometro\b/gi, 'Baumanómetro'], [/\btensiometro\b/gi, 'Tensiómetro'], [/\bglucometro\b/gi, 'Glucómetro'], [/\btermometro\b/gi, 'Termómetro'], [/\boximetro\b/gi, 'Oxímetro'], [/\bnebulizador\b/gi, 'Nebulizador'], [/\binhalocamara\b/gi, 'Inhalocámara']] },
  cos: { key: 'tipo', list: [[/\bbalsamo labial\b/gi, 'Bálsamo labial'], [/\bprotector labial\b/gi, 'Protector labial'], [/\bleche limpiadora\b/gi, 'Leche limpiadora'], [/\bdesmaquillante\b/gi, 'Desmaquillante'], [/\bexfoliante\b/gi, 'Exfoliante'], [/\baceite\b/gi, 'Aceite'], [/\bbruma\b/gi, 'Bruma'], [/\bfluido\b/gi, 'Fluido'], [/\bcrema para ojos\b/gi, 'Contorno de ojos'], [/\b(?:gel de ducha|gel de bano)\b/gi, 'Gel de baño'], [/\bcrema hidratante\b/gi, 'Crema hidratante'], [/\bcrema facial\b/gi, 'Crema facial'], [/\bcrema corporal\b/gi, 'Crema corporal'], [/\bcrema de manos\b/gi, 'Crema de manos'], [/\bgel limpiador\b/gi, 'Gel limpiador'], [/\bgel facial\b/gi, 'Gel facial'], [/\bespuma limpiadora\b/gi, 'Espuma limpiadora'], [/\bagua micelar\b/gi, 'Agua micelar'], [/\blocion hidratante\b/gi, 'Loción hidratante'], [/\blocion corporal\b/gi, 'Loción corporal'], [/\bemulsion hidratante\b/gi, 'Emulsión hidratante'], [/\bserum\b/gi, 'Sérum'], [/\bprotector solar\b/gi, 'Protector solar'], [/\bcontorno de ojos\b/gi, 'Contorno de ojos'], [/\bcrema\b/gi, 'Crema'], [/\bgel\b/gi, 'Gel'], [/\blocion\b/gi, 'Loción'], [/\bemulsion\b/gi, 'Emulsión'], [/\bbalsamo\b/gi, 'Bálsamo'], [/\bmascarilla\b/gi, 'Mascarilla'], [/\btonico\b/gi, 'Tónico'], [/\blimpiador\b/gi, 'Limpiador']] },
  hig: { key: 'producto', list: [[/\bjabon liquido\b/gi, 'Jabón líquido'], [/\bgel antibacterial\b/gi, 'Gel antibacterial'], [/\bacondicionador\b/gi, 'Acondicionador'], [/\btoallas sanitarias\b/gi, 'Toallas sanitarias'], [/\btampones\b/gi, 'Tampones'], [/\bprotectores? diarios?\b/gi, 'Protectores diarios'], [/\bpanales\b/gi, 'Pañales'], [/\balgodon\b/gi, 'Algodón'], [/\bcotonetes\b/gi, 'Cotonetes'], [/\brastrillo\b/gi, 'Rastrillo'], [/\brepelente\b/gi, 'Repelente'], [/\btalco\b/gi, 'Talco'], [/\bpreservativos?\b/gi, 'Preservativos'], [/\bpasta dental\b|\bcrema dental\b/gi, 'Pasta dental'], [/\b(?:shampoo|champu)\b/gi, 'Shampoo'], [/\bdesodorante\b/gi, 'Desodorante'], [/\bjabon\b/gi, 'Jabón'], [/\benjuague bucal\b/gi, 'Enjuague bucal'], [/\bcepillo dental\b/gi, 'Cepillo dental'], [/\bhilo dental\b/gi, 'Hilo dental'], [/\btoallas humedas\b/gi, 'Toallas húmedas']] },
  acc: { key: 'producto', list: [[/\brodillera\b/gi, 'Rodillera'], [/\btobillera\b/gi, 'Tobillera'], [/\bcollarin\b/gi, 'Collarín'], [/\bcabestrillo\b/gi, 'Cabestrillo'], [/\bmuletas?\b/gi, 'Muletas'], [/\bbaston\b/gi, 'Bastón'], [/\bplantillas?\b/gi, 'Plantillas'], [/\bmedias de compresion\b/gi, 'Medias de compresión'], [/\bpastillero\b/gi, 'Pastillero'], [/\bguantes\b/gi, 'Guantes'], [/\bbolsa para hielo\b/gi, 'Bolsa para hielo'], [/\bparches? termicos?\b/gi, 'Parches térmicos'], [/\bvenda\b/gi, 'Venda'], [/\bfaja\b/gi, 'Faja'], [/\bmunequera\b/gi, 'Muñequera'], [/\bbolsa termica\b/gi, 'Bolsa térmica'], [/\b(?:cubrebocas|tapabocas)\b/gi, 'Cubrebocas']] },
  beb: { key: 'tipo', list: [[/\bnutricion oral\b/gi, 'Nutrición oral'], [/\bbebida (?:de )?proteina\b/gi, 'Bebida de proteína'], [/\bbebida deportiva\b/gi, 'Bebida deportiva'], [/\bbebida con electrolitos\b/gi, 'Bebida con electrolitos'], [/\bagua alcalina\b/gi, 'Agua alcalina'], [/\bagua\b/gi, 'Agua'], [/\bjugo\b/gi, 'Jugo'], [/\bleche\b/gi, 'Leche'], [/\bformula infantil\b/gi, 'Fórmula infantil'], [/\bsuero oral\b/gi, 'Suero oral'], [/\bbebida (?:hidratante|isotonica)\b/gi, 'Bebida hidratante'], [/\bisotonica\b/gi, 'Bebida isotónica'], [/\brehidratante\b/gi, 'Bebida rehidratante']] },
  sup: { key: 'componente', list: [[/\bcolageno hidrolizado\b/gi, 'Colágeno hidrolizado'], [/\bacido folico\b/gi, 'Ácido fólico'], [/\bcoenzima q ?10\b/gi, 'Coenzima Q10'], [/\bcalcio\b/gi, 'Calcio'], [/\bhierro\b/gi, 'Hierro'], [/\bbiotina\b/gi, 'Biotina'], [/\bashwagandha\b/gi, 'Ashwagandha'], [/\bcurcuma\b/gi, 'Cúrcuma'], [/\bfibra\b/gi, 'Fibra'], [/\bglutamina\b/gi, 'Glutamina'], [/\bprebioticos?\b/gi, 'Prebiótico'], [/\blecitina\b/gi, 'Lecitina'], [/\bluteina\b/gi, 'Luteína'], [/\b(?:espirulina|spirulina)\b/gi, 'Espirulina'], [/\bjengibre\b/gi, 'Jengibre'], [/\bginkgo(?: biloba)?\b/gi, 'Ginkgo biloba'], [/\bvaleriana\b/gi, 'Valeriana'], [/\bpotasio\b/gi, 'Potasio'], [/\bselenio\b/gi, 'Selenio'], [/\bl-?carnitina\b/gi, 'L-carnitina'], [/\bbcaa\b/gi, 'BCAA'], [/\baminoacidos\b/gi, 'Aminoácidos'], [/\b(?:proteina whey|whey)\b/gi, 'Proteína whey'], [/\belectrolitos\b/gi, 'Electrolitos'], [/\bvitamina [a-z]\d*\b/gi, null], [/\bomega ?-?3\b/gi, 'Omega 3'], [/\bcolageno\b/gi, 'Colágeno'], [/\bprobioticos?\b/gi, 'Probiótico'], [/\bmultivitaminico\b/gi, 'Multivitamínico'], [/\bmagnesio\b/gi, 'Magnesio'], [/\bzinc\b/gi, 'Zinc'], [/\bmelatonina\b/gi, 'Melatonina'], [/\bcreatina\b/gi, 'Creatina'], [/\bproteina\b/gi, 'Proteína']] }
};
/* Sugerencias para los campos de texto (lista de ayuda: se puede escribir cualquier valor). */
const FORM_SUG = {
  med: ['Tableta', 'Tableta de liberación prolongada', 'Tableta masticable', 'Tableta efervescente', 'Tableta sublingual', 'Comprimido', 'Cápsula', 'Cápsula blanda', 'Gragea', 'Solución inyectable', 'Suspensión inyectable', 'Solución oral', 'Suspensión oral', 'Jarabe', 'Gotas', 'Solución oftálmica', 'Ungüento', 'Crema', 'Gel', 'Supositorio', 'Óvulo', 'Polvo', 'Parche', 'Spray', 'Ampolleta'],
  sup: ['Cápsulas', 'Cápsulas blandas', 'Cápsulas vegetales', 'Tabletas', 'Tabletas masticables', 'Tabletas efervescentes', 'Gomitas', 'Polvo', 'Polvo para preparar bebida', 'Líquido', 'Gotas', 'Shot', 'Barra', 'Chicle', 'Pastillas', 'Sobres', 'Spray', 'Aceite', 'Jarabe', 'Granulado', 'Perlas']
};
const FLAVORS = [['coco', 'Coco'], ['fresa', 'Fresa'], ['limon', 'Limón'], ['naranja', 'Naranja'], ['uva', 'Uva'], ['manzana', 'Manzana'], ['mora azul', 'Mora azul'], ['mora', 'Mora'], ['menta', 'Menta'], ['vainilla', 'Vainilla'], ['chocolate', 'Chocolate'], ['mango', 'Mango'], ['pina', 'Piña'], ['durazno', 'Durazno'], ['sandia', 'Sandía'], ['maracuya', 'Maracuyá'], ['cereza', 'Cereza'], ['toronja', 'Toronja'], ['mandarina', 'Mandarina'], ['jamaica', 'Jamaica'], ['tamarindo', 'Tamarindo'], ['frutos rojos', 'Frutos rojos'], ['frutos del bosque', 'Frutos del bosque'], ['platano', 'Plátano'], ['cafe', 'Café'], ['caramelo', 'Caramelo'], ['galleta', 'Galleta'], ['cookies', 'Cookies'], ['moka', 'Moka'], ['citricos', 'Cítricos'], ['guayaba', 'Guayaba'], ['frambuesa', 'Frambuesa'], ['arandano', 'Arándano'], ['lima', 'Lima']];
const BEB_ATTR = [[/\bsin azucar(?:es)?\b/gi, 'Sin azúcar'], [/\bsin lactosa\b/gi, 'Sin lactosa'], [/\bsin gluten\b|\blibre de gluten\b/gi, 'Sin gluten'], [/\bsin calorias\b/gi, 'Sin calorías'], [/\bbajo en sodio\b/gi, 'Bajo en sodio'], [/\bzero\b/gi, 'Zero'], [/\blight\b/gi, 'Light']];
const COS_ACT = [[/\bacido hialuronico\b/gi, 'Ácido hialurónico'], [/\bniacinamida\b/gi, 'Niacinamida'], [/\bretinol\b/gi, 'Retinol'], [/\bceramidas\b/gi, 'Ceramidas'], [/\bpeptidos\b/gi, 'Péptidos'], [/\bacido salicilico\b/gi, 'Ácido salicílico'], [/\bacido glicolico\b/gi, 'Ácido glicólico'], [/\bcentella asiatica\b/gi, 'Centella asiática'], [/\bvitamina c\b/gi, 'Vitamina C']];
const DIS_TECH = [[/\bautomatico de brazo\b/gi, 'Automático de brazo'], [/\bautomatico de muneca\b/gi, 'Automático de muñeca'], [/\bde brazo\b/gi, 'De brazo'], [/\bde muneca\b/gi, 'De muñeca'], [/\binfrarrojo\b/gi, 'Infrarrojo'], [/\bautomatico\b/gi, 'Automático']];
const typeSug = cat => [...new Set(TYPE_DICT[cat].list.map(([, name]) => name).filter(Boolean))];
{
  const put = (cat, key, list) => { const fd = CATS[cat].fields.find(x => x.key === key); if (fd) fd.sug = list; };
  put('med', 'forma', FORM_SUG.med); put('sup', 'forma', FORM_SUG.sup);
  put('sup', 'componente', [...typeSug('sup'), 'Vitamina C', 'Vitamina D3', 'Vitamina B12', 'Vitamina E', 'Omega 3']);
  ['dis', 'cos', 'beb'].forEach(c => put(c, 'tipo', typeSug(c)));
  put('sup', 'envase', ['Frasco', 'Bote', 'Tarro', 'Sobre', 'Sachet', 'Caja', 'Blíster', 'Botella', 'Lata', 'Pouch', 'Estuche']);
  ['hig', 'acc'].forEach(c => { put(c, 'producto', typeSug(c)); put(c, 'tipo', typeSug(c)); });
}
const CAT_KW = {
  dis: /\b(baumanometro|tensiometro|glucometro|termometro|oximetro|nebulizador|inhalocamara|estetoscopio|tiras reactivas|lancetas?|lancetero|esfigmomanometro|pulsioximetro|bascula|humidificador|vaporizador|aspirador nasal)\b/i,
  cos: /\b(crema (?:hidratante|facial|corporal|de manos)|gel (?:limpiador|facial)|agua micelar|espuma limpiadora|serum|protector solar|fps|spf|contorno de ojos|mascarilla|limpiador|tonico|acido hialuronico|niacinamida|retinol|ceramidas|locion|emulsion|exfoliante|desmaquillante|balsamo labial|protector labial|bruma)\b/i,
  sup: /\b(vitamina [a-z]|multivitaminico|omega ?-?3|colageno|probioticos?|magnesio|zinc|melatonina|creatina|proteina|gomitas?|calcio|hierro|biotina|ashwagandha|curcuma|colageno hidrolizado|espirulina|glutamina|bcaa|aminoacidos|coenzima q ?10|acido folico|electrolitos|whey)\b/i,
  beb: /\b(suero oral|electrolit|electrolitos|bebida|sabor|isotonica|rehidratante|nutricion oral|agua alcalina|formula infantil|bebida (?:de )?proteina)\b/i,
  hig: /\b(pasta dental|crema dental|shampoo|champu|desodorante|jabon|enjuague bucal|cepillo dental|hilo dental|toallas humedas|acondicionador|gel antibacterial|toallas sanitarias|tampones|panales|cotonetes|rastrillo|repelente|preservativos?|jabon liquido)\b/i,
  acc: /\b(parches? termicos?|venda|faja|munequera|bolsa termica|cubrebocas|tapabocas|rodillera|tobillera|collarin|cabestrillo|muletas?|baston|medias de compresion|pastillero)\b/i
};
const CAT_ORDER = ['dis', 'cos', 'hig', 'beb', 'acc', 'sup', 'med'];
const CAP_TITLE = s => s.toLowerCase().replace(/\b\p{L}/gu, c => c.toUpperCase());

function detectCat(sc) {
  const has = re => !!sc.find(re, false);
  const score = Object.fromEntries(CAT_ORDER.map(c => [c, 0])), why = Object.fromEntries(CAT_ORDER.map(c => [c, []]));
  const add = (c, n, w) => { score[c] += n; why[c].push(w); };
  if (has(mkDoseRe()) && /\d+(?:[.,]\d+)?\s*(?:mg|mcg|ug|ui|iu)\b/i.test(sc.f)) add('med', 2, 'dosis en mg, mcg o UI');
  if (FORMS.some(([re, , med]) => med && has(new RegExp(re.source, 'gi')))) add('med', 2, 'forma farmacéutica');
  if (has(/\b(?:con receta|sin receta|requiere receta|c\/receta|rx|otc)\b/gi)) add('med', 2, 'receta');
  if (VIAS.some(([re]) => has(new RegExp(re.source, 'gi')))) add('med', 1, 'vía de administración');
  Object.entries(CAT_KW).forEach(([c, re]) => { if (re.test(sc.f)) add(c, 3, 'palabras clave'); });
  if (/\bsuplemento\b/i.test(sc.f)) add('sup', 4, 'dice "suplemento"');
  const ranked = CAT_ORDER.map(c => [c, score[c]]).sort((a, b) => b[1] - a[1] || CAT_ORDER.indexOf(a[0]) - CAT_ORDER.indexOf(b[0]));
  if (!ranked[0][1]) return { cat: null, why: [], ambiguous: null };
  const second = ranked[1];
  return { cat: ranked[0][0], why: why[ranked[0][0]], ambiguous: second[1] > 0 && ranked[0][1] - second[1] <= 1 ? second[0] : null };
}

function parseDose(hit) {
  const parts = hit.text.split(/\s*\/\s*/).map(p => {
    const m = p.match(/^(\d+(?:[.,]\d+)?)?\s*([a-zA-Z%]+)$/);
    if (!m) return null;
    const u = m[2].toLowerCase();
    const canon = u === 'ml' ? 'mL' : u === 'l' ? 'L' : (u === 'ui' || u === 'iu') ? 'UI' : (u === 'gr' || u === 'grs') ? 'g' : (u === 'ug') ? m[2] : u;
    return { num: m[1] || '', unit: u, text: `${m[1] ? m[1] + ' ' : ''}${canon}` };
  }).filter(Boolean);
  return { hit, parts, hasMass: parts.some(p => MASS_UNITS.has(p.unit)), lastVol: parts.length > 0 && VOL_UNITS.has(parts[parts.length - 1].unit) };
}

function extractRaw(text, opts) {
  opts = opts || {};
  const raw = String(text || '').replace(/\s+/g, ' ').trim();
  const dic = opts.dic || {};
  const sc = makeScanner(raw);
  const notes = [];
  let cat = opts.cat && CATS[opts.cat] ? opts.cat : null, why = [], ambiguous = null;
  if (!raw) return { cat: null, fields: {}, leftover: [], notes, ambiguous: null, why: [] };
  if (!cat) { const d = detectCat(sc); cat = d.cat; why = d.why; ambiguous = d.ambiguous; }
  if (!cat) return { cat: null, fields: {}, leftover: raw.split(' '), notes, ambiguous: null, why: [] };

  const F = {}, labKey = cat === 'med' ? 'laboratorio' : 'fabricante';
  const dicFind = (entries, all) => {
    const hits = [];
    for (const e of entries || []) {
      const re = new RegExp('\\b' + escRe(fold(e.alias)).replace(/\s+/g, '\\s+') + '\\b', 'gi');
      let h;
      while ((h = sc.find(re))) { hits.push(e.canon); if (!all) return hits; }
    }
    return hits;
  };
  // 1) diccionarios del usuario
  const marcas = dicFind(dic.marcas, false); if (marcas.length) F.marca = marcas[0];
  const labs = dicFind(dic.labs, false); if (labs.length) F[labKey] = labs[0];
  if (cat === 'med') { const pa = dicFind(dic.principios, true); if (pa.length) F.principio = [...new Set(pa)].join(', '); }

  // 2) receta (solo si el texto la declara)
  if (sc.find(/\b(?:sin receta|venta libre|otc)\b/gi)) { if (cat === 'med') F.receta = 'no'; }
  else if (sc.find(/\b(?:con receta|requiere receta|c\/receta|c\/rx|rx)\b/gi)) { if (cat === 'med') F.receta = 'si'; }

  // 3) dosis y volúmenes
  const doses = []; let dh; const doseRe = mkDoseRe();
  while ((dh = sc.find(doseRe))) doses.push(parseDose(dh));
  let volContent = null;
  if (cat === 'med') {
    const mi = doses.findIndex(x => x.hasMass);
    if (mi >= 0) {
      const x = doses[mi];
      if (x.parts.length >= 2 && x.lastVol && x.parts[x.parts.length - 1].num) { F.volumen = x.parts[x.parts.length - 1].text; F.concentracion = x.parts.slice(0, -1).map(p => p.text).join(' / '); }
      else F.concentracion = x.parts.map(p => p.text).join(' / ');
    }
    volContent = doses.find((x, i) => i !== mi && !x.hasMass) || null;
    doses.forEach((x, i) => { if (i !== mi && x !== volContent) notes.push(`Dosis sin asignar: ${x.parts.map(p => p.text).join(' / ')}.`); });
  } else {
    volContent = doses[0] || null;
    doses.slice(1).forEach(x => notes.push(`Dosis sin asignar: ${x.parts.map(p => p.text).join(' / ')}.`));
  }
  const withContainer = x => {
    const before = sc.f.slice(0, x.hit.s), m = before.match(/\b(caj(?:a)?|fco|frasco|botella|tubo|bolsa)\.?\s*$/i);
    if (m && !sc.used.slice(before.length - m[0].length, before.length).some(Boolean)) {
      for (let i = before.length - m[0].length; i < before.length; i++) sc.used[i] = true;
      return `${sc.text.slice(before.length - m[0].length, before.length).trim()} ${x.parts.map(p => p.text).join(' / ')}`;
    }
    return x.parts.map(p => p.text).join(' / ');
  };

  // 4) forma farmacéutica (medicamentos y suplementos)
  if (cat === 'med' || cat === 'sup') {
    for (const [re, canon] of FORMS) { if (sc.find(new RegExp(re.source, 'gi'))) { F.forma = canon; break; } }
    if (F.forma && /oral$/i.test(F.forma) && cat === 'med') F.via = 'Oral';
  }
  // 5) vía de administración explícita
  if (cat === 'med' && !F.via) for (const [re, canon] of VIAS) { if (sc.find(new RegExp(re.source, 'gi'))) { F.via = canon; break; } }
  // 6) liberación prolongada
  let lib = '';
  if (F.forma) {
    const l = sc.find(/\b(?:de\s+)?(?:lib(?:eracion)?\.?\s*)?(prolongada|retardada|modificada)\b|\b(?:lp|xr|er|sr)\b/gi);
    if (l) lib = ' de liberación ' + (/retard/i.test(l.f) ? 'retardada' : /modific/i.test(l.f) ? 'modificada' : 'prolongada');
  }
  // 7) presentación
  const pcs = sc.find(mkPiecesRe());
  let cont = pcs ? pcs.text : (volContent ? withContainer(volContent) : '');
  if (pcs && volContent) notes.push(`Volumen sin asignar: ${volContent.parts.map(p => p.text).join(' / ')}.`);
  if (cont && pcs && !new RegExp(NOUN, 'i').test(fold(cont)) && F.forma && FORM_PLURAL[F.forma]) cont += ' ' + FORM_PLURAL[F.forma];
  if (cont && lib) cont += lib; else if (lib) notes.push('Liberación prolongada detectada, pero no hay presentación a la cual agregarla.');
  if (cont) F.contenido = cont;

  // 8) reglas propias de cada categoría
  const td = TYPE_DICT[cat];
  if (td) for (const [re, canon] of td.list) {
    const h = sc.find(new RegExp(re.source, 'gi'));
    if (h) { F[td.key] = canon || h.f.replace(/^vitamina ([a-z])(\d*)$/i, (m, a, d) => 'Vitamina ' + a.toUpperCase() + d); break; }
  }
  if (cat === 'dis') {
    if (F.tipo && sc.find(/\bdigital\b/gi)) F.tipo += ' digital';
    for (const [re, canon] of DIS_TECH) { if (sc.find(new RegExp(re.source, 'gi'))) { F.tecnologia = canon; break; } }
    const mod = sc.find(/\b[a-z]{1,6}-?\d{2,6}[a-z0-9-]*\b/gi); if (mod) F.modelo = mod.text;
  }
  if (cat === 'cos') {
    for (const [re, canon] of COS_ACT) { if (sc.find(new RegExp(re.source, 'gi'))) { F.atributo = canon; break; } }
    const sp = sc.find(/\b(?:fps|spf) ?\d+\+?/gi);
    if (sp) { const n = sp.text.replace(/^\D+/, '').replace(/\s+/g, ''); F.fps = n; }
  }
  if (cat === 'sup') {
    sc.find(/\bsabor(?: a)?\b/gi);
    for (const [k, canon] of FLAVORS) { if (sc.find(new RegExp('\\b' + k + '\\b', 'gi'))) { F.sabor = canon; break; } }
  }
  if (cat === 'beb') {
    for (const [re, canon] of BEB_ATTR) { if (sc.find(new RegExp(re.source, 'gi'))) { F.atributo = canon; break; } }
    sc.find(/\bsabor(?: a)?\b/gi);
    for (const [k, canon] of FLAVORS) { if (sc.find(new RegExp('\\b' + k + '\\b', 'gi'))) { F.sabor = canon; break; } }
  }

  // 9) marca por posición (opcional, siempre con aviso)
  if (!F.marca && opts.suggestBrand) {
    let i = 0; while (i < raw.length && !sc.used[i]) i++;
    const lead = raw.slice(0, i).trim();
    if (lead && lead.split(' ').length <= 3 && /\p{L}/u.test(lead)) { F.marca = lead; for (let k = 0; k < i; k++) sc.used[k] = true; notes.push('La marca es una sugerencia por posición. Verifícala.'); }
  }

  // 10) texto sin asignar
  const junk = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'con', 'en', 'y', 'e', 'o', 'a', 'al', 'c', 'x', 'para', 'por', 'un', 'una', 'caj', 'caja', 'fco', 'frasco']);
  const tokens = []; let cur = '';
  for (let i = 0; i < raw.length; i++) { if (!sc.used[i] && !/[\s,;|/.()]/.test(raw[i])) cur += raw[i]; else { if (cur) tokens.push(cur); cur = ''; } }
  if (cur) tokens.push(cur);
  const leftover = tokens.filter(t => !junk.has(fold(t).toLowerCase()) && /[\p{L}\d]/u.test(t));

  const allowed = new Set(CATS[cat].fields.map(f => f.key)), fields = {};
  Object.entries(F).forEach(([k, v]) => { if (v && allowed.has(k)) fields[k] = v; });
  return { cat, fields, leftover, notes, ambiguous, why };
}

function extractRows(rows, defaultCat, opts) {
  let n = 0;
  rows.forEach(r => {
    if (!r.pending) return;
    const res = extractRaw(r.raw, { ...(opts || {}), cat: r.cat || defaultCat || null });
    r.pending = false;
    if (!res.cat) { r.error = 'No se detectó la categoría. Agrega la columna Categoría o elige una por defecto.'; return; }
    if (!Object.keys(res.fields).length) { r.cat = res.cat; r.error = 'No se encontraron datos en el texto crudo.'; return; }
    r.cat = res.cat; r.v = res.fields; r.note = res.leftover.join(' '); r.extracted = true; n++;
  });
  return n;
}

const api = {
  ALIAS,
  ALT_BAD_START_RE,
  ALT_DEF,
  AMBER, ACC_AMBER, ACC_MED, DIS_AMBER, FUENTE_MED,
  BEB_ATTR,
  CAP_TITLE,
  CATS,
  CAT_KW,
  CAT_ORDER,
  COMERCIAL_RE,
  CONT,
  COS_ACT,
  COUNT_NOUN_RE,
  TITLE_MAX, autoFix, VIA_MAP, titleCaps, MC_HEADER, MC_DESC_MAX, merchantFeed, merchantText,
  dupBrand,
  CP1252_EXTRA,
  DIS_TECH,
  F,
  FLAVORS,
  FOLD_FROM,
  FOLD_TO,
  FORMS,
  FORM_PLURAL,
  LIBS,
  LOOKUP,
  MAG_HEADER,
  MAG_IDX,
  MAG_CONTRACT,
  MAG_MULTI_FIELDS,
  MAG_ONES,
  MASS_UNITS,
  META_GEN,
  META_MED,
  NOTA_SUP,
  NOUN,
  NUM,
  RED,
  S,
  SMALL,
  TYPE_DICT,
  FORM_SUG,
  UNIT,
  UNIT_MAP,
  VIAS,
  VOL_UNITS,
  assemble,
  batchCsv,
  buildMC,
  buildMeta,
  buildMg,
  buildFaq, faqClaim, gateSource, fuenteEstado, fuenteKeys, FUENTE_KEYS,
  shortenMeta,
  migrateMeta,
  META_SUP,
  META_COS,
  META_HIG,
  META_BEB,
  META_DIS,
  META_ACC,
  specRows,
  RUTINAS,
  rutinaDe,
  mergeTipo,
  cosAttrs,
  expandMetaBrackets,
  parseNutrition,
  nutriConsistency,
  relations,
  complementEligible,
  AREAS,
  ATC_RE,
  buildTitle,
  cap,
  capNouns,
  computeFor,
  defExp,
  defMeta,
  defMetaCat,
  detectCat,
  encodeCp1252,
  escRe,
  escT,
  expandPres,
  extractRaw,
  extractRows,
  fixCaps,
  fold,
  hasVowel,
  join,
  joinForm,
  labelOf,
  lc,
  liRows,
  lint,
  lookupFor,
  magentoBatch,
  sanitizeMagentoCell,
  sanitizeMagentoRow,
  validateMagentoExport,
  makeScanner,
  mgFull,
  mkDoseRe,
  mkPiecesRe,
  normHeader,
  normUnits,
  parseBulk,
  parseCSV,
  parseDic,
  parseDose,
  parseReceta,
  quote,
  recetaMeta,
  renderMetaTpl,
  resolveCat,
  saborTxt,
  scanRed,
  LEGEND,
  dedupeFields,
  sentenceCase,
  langCount,
  nivelPorFps,
  COS_CLAIM,
  COS_MED,
  seg,
  sentence,
  templateRows,
  toSheet,
  values
};
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else root.Fichas = api;
})(typeof self !== 'undefined' ? self : this);
