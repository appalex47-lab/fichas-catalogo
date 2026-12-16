#!/usr/bin/env node
'use strict';
/* Genera docs/MATRIZ_REGULATORIA_COMPLETA.md desde js/regulatory.js (única fuente). No inventa nada: solo vuelca la matriz. */
const fs = require('node:fs');
const path = require('node:path');
const R = require('../js/regulatory.js');
const m = R.matrix(), rs = R.resumen(), t = R.porTipo();
const c = x => String(x == null ? '' : x).replace(/\|/g, '/').replace(/\s+/g, ' ');
const out = [];
out.push('# Matriz regulatoria completa', '', `Generada por \`npm run doc:reg\` desde \`js/regulatory.js\` (versión ${R.VERSION}, revisada ${R.REVISADO}). No editar a mano.`, '',
  `**${rs.sinAprobar} de ${rs.total} controles sin aprobar.** Ninguno está aprobado por Legal ni por el Responsable Sanitario de FESA. Los fundamentos normativos están pendientes de validación salvo la referencia a la NOM-141-SSA1/SCFI-2012 que cita el código, cuyos numerales tampoco están verificados.`, '',
  '## Tipos de control', '', ...Object.entries(R.TIPOS_CONTROL).map(([k, d]) => `- **${k}** (${t[k].length}): ${d}`), '',
  '## Controles', '', '| Id | Nombre | Categorías | Campo afectado | Clasificación | Tipo de control | Efecto real | Severidad | Fundamento | Responsable | Aprobación |', '|---|---|---|---|---|---|---|---|---|---|---|');
m.forEach(x => out.push(`| ${x.id} | ${c(x.nombre)} | ${c(x.categoriasTxt)} | ${c(x.campoAfectado)} | ${R.CLASIFICACION[x.clasificacion]} | ${x.tipoControl} | ${c(x.efecto)} | ${x.severidad} | ${c(x.fundamento)} | ${c(x.responsableValidacion)} | ${x.aprobacion} |`));
out.push('', '## Patrones detectados', '', '| Id | Patrón o condición | Origen en el código | Dónde se ejecuta |', '|---|---|---|---|');
m.forEach(x => out.push(`| ${x.id} | ${c(x.patron ? '`' + x.patron.source + '`' : x.condicion)} | ${c(x.origen)} | ${c(x.aplicadaEn)} |`));
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'MATRIZ_REGULATORIA_COMPLETA.md'), out.join('\n') + '\n', 'utf8');
console.log(`docs/MATRIZ_REGULATORIA_COMPLETA.md: ${m.length} controles.`);
