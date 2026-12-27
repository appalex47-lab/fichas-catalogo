# Ejemplos completos del HTML de Magento con esquemas JSON-LD, por categoría

Productos inventados, con datos de prueba. El HTML y los scripts son la salida real de `computeFor(...).mg.html` con el interruptor de esquema **activado** (valor por defecto). El HTML se muestra con saltos de línea para leerlo; en el CSV de Magento se une en una sola línea y las comas del HTML visible pasan a punto y coma, pero las del JSON se conservan.

El bloque FAQPage repite exactamente las preguntas y respuestas del bloque «Preguntas frecuentes» visible. No son productos reales ni están aprobados por FESA.

---

## Medicamentos: Paracetamol 500 mg (venta sin receta, confirmado como OTC)

Bloques al final: FAQPage + Drug. Preguntas frecuentes: 12.

```html
<p><strong>Dolorex (Paracetamol) 500 mg</strong> es un medicamento desarrollado por el laboratorio <strong>Laboratorios Ejemplo</strong>. Esta presentación en <strong>Tabletas</strong> está indicada para su administración por vía <strong>Oral</strong>, proporcionando la dosificación prescrita según las indicaciones de los profesionales de la salud.</p>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Nombre Comercial:</strong> Dolorex</li>
  <li><strong>Sustancia Activa:</strong> Paracetamol</li>
  <li><strong>Concentración:</strong> 500 mg</li>
  <li><strong>Forma Farmacéutica:</strong> Tabletas</li>
  <li><strong>Presentación:</strong> Caja con 20 tabletas</li>
  <li><strong>Vía de Administración:</strong> Oral</li>
  <li><strong>Laboratorio:</strong> Laboratorios Ejemplo</li>
  <li><strong>Categoría:</strong> Analgésicos</li>
</ul>
<h2>Indicaciones:</h2>
<p>Alivio temporal del dolor leve a moderado y de la fiebre</p>
<h2>Cómo se usa:</h2>
<p>Adultos: 1 tableta cada 8 horas. No exceder 3 tabletas en 24 horas</p>
<h2>Población a la que va dirigido:</h2>
<p>Adultos y niños mayores de 12 años</p>
<h2>Contraindicaciones y advertencias:</h2>
<p>No usar en caso de hipersensibilidad al paracetamol. Consulte a su médico si padece enfermedad del hígado</p>
<h2>Condiciones de conservación:</h2>
<p>Consérvese en su empaque original protegido de la luz y la humedad. Manténgase a la temperatura indicada en el envase. Fuera del alcance de los niños.</p>
<h2>Aviso legal y de seguridad:</h2>
<ul>
  <li>Dosis: La que el médico señale.</li>
  <li>Léase instructivo anexo impreso en el empaque del medicamento.</li>
  <li>Consulte a su médico.</li>
  <li>Evite automedicarse.</li>
</ul>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué sustancia activa tiene Dolorex?</h3>
<p>Su sustancia activa es Paracetamol 500 mg.</p>
<h3>¿Para qué se usa Dolorex?</h3>
<p>Alivio temporal del dolor leve a moderado y de la fiebre.</p>
<h3>¿Cuál es la dosis de Dolorex?</h3>
<p>Adultos: 1 tableta cada 8 horas. No exceder 3 tabletas en 24 horas.</p>
<h3>¿Qué concentración tiene Dolorex?</h3>
<p>Su concentración es 500 mg.</p>
<h3>¿Por qué vía se administra Dolorex?</h3>
<p>Su vía de administración es oral.</p>
<h3>¿Quién puede usar Dolorex?</h3>
<p>Adultos y niños mayores de 12 años.</p>
<h3>¿Qué contraindicaciones tiene Dolorex?</h3>
<p>No usar en caso de hipersensibilidad al paracetamol. Consulte a su médico si padece enfermedad del hígado.</p>
<h3>¿Es necesaria la receta médica para Dolorex?</h3>
<p>No requiere receta médica. Consulte a su médico y evite automedicarse.</p>
<h3>¿Cómo se presenta Dolorex?</h3>
<p>Su presentación es en tabletas, caja con 20 tabletas.</p>
<h3>¿De qué laboratorio es Dolorex?</h3>
<p>Es desarrollado por el laboratorio Laboratorios Ejemplo.</p>
<h3>¿En qué categoría se encuentra Dolorex?</h3>
<p>Se encuentra en la categoría Analgésicos.</p>
<h3>¿Cómo se conserva Dolorex?</h3>
<p>Consérvese en su empaque original protegido de la luz y la humedad. Manténgase a la temperatura indicada en el envase. Fuera del alcance de los niños.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué sustancia activa tiene Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Su sustancia activa es Paracetamol 500 mg."}},{"@type":"Question","name":"¿Para qué se usa Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Alivio temporal del dolor leve a moderado y de la fiebre."}},{"@type":"Question","name":"¿Cuál es la dosis de Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Adultos: 1 tableta cada 8 horas. No exceder 3 tabletas en 24 horas."}},{"@type":"Question","name":"¿Qué concentración tiene Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Su concentración es 500 mg."}},{"@type":"Question","name":"¿Por qué vía se administra Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Su vía de administración es oral."}},{"@type":"Question","name":"¿Quién puede usar Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Adultos y niños mayores de 12 años."}},{"@type":"Question","name":"¿Qué contraindicaciones tiene Dolorex?","acceptedAnswer":{"@type":"Answer","text":"No usar en caso de hipersensibilidad al paracetamol. Consulte a su médico si padece enfermedad del hígado."}},{"@type":"Question","name":"¿Es necesaria la receta médica para Dolorex?","acceptedAnswer":{"@type":"Answer","text":"No requiere receta médica. Consulte a su médico y evite automedicarse."}},{"@type":"Question","name":"¿Cómo se presenta Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Su presentación es en tabletas, caja con 20 tabletas."}},{"@type":"Question","name":"¿De qué laboratorio es Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Es desarrollado por el laboratorio Laboratorios Ejemplo."}},{"@type":"Question","name":"¿En qué categoría se encuentra Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Analgésicos."}},{"@type":"Question","name":"¿Cómo se conserva Dolorex?","acceptedAnswer":{"@type":"Answer","text":"Consérvese en su empaque original protegido de la luz y la humedad. Manténgase a la temperatura indicada en el envase. Fuera del alcance de los niños."}}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Drug","name":"Dolorex 500 mg","activeIngredient":"Paracetamol","dosageForm":"Tabletas","administrationRoute":"Oral","prescriptionStatus":"https://schema.org/OTC","manufacturer":{"@type":"Organization","name":"Laboratorios Ejemplo"},"targetPopulation":"Adultos y niños mayores de 12 años","contraindication":"No usar en caso de hipersensibilidad al paracetamol. Consulte a su médico si padece enfermedad del hígado","indication":"Alivio temporal del dolor leve a moderado y de la fiebre"}</script>
```

---

## Dispositivos médicos: Baumanómetro digital de brazo

Bloques al final: FAQPage + MedicalDevice. Preguntas frecuentes: 10.

```html
<p><strong>CardioMed CM-7200</strong> es un baumanómetro digital de <strong>CardioMed Devices</strong>, <strong>automático de brazo</strong>, para adultos. Su uso previsto es <strong>medir la presión arterial y la frecuencia del pulso</strong>. Se presenta en una caja con <strong>1 pieza</strong>.</p>
<h2>Características principales:</h2>
<ul>
  <li>Pantalla grande</li>
  <li>Memoria para 90 lecturas</li>
  <li>Detector de pulso irregular</li>
</ul>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> CardioMed</li>
  <li><strong>Modelo:</strong> CM-7200</li>
  <li><strong>Tipo de dispositivo:</strong> Baumanómetro digital</li>
  <li><strong>Tecnología o zona de medición:</strong> Automático de brazo</li>
  <li><strong>Dirigido a:</strong> Adultos</li>
  <li><strong>Registro sanitario:</strong> Reg. No. 0000X2026 SSA</li>
  <li><strong>Contenido:</strong> 1 pieza</li>
  <li><strong>Presentación:</strong> Caja</li>
  <li><strong>Fabricante:</strong> CardioMed Devices</li>
  <li><strong>Categoría:</strong> Monitoreo</li>
</ul>
<h2>Especificaciones técnicas:</h2>
<table id="especificaciones-tecnicas" class="tabla-especificaciones" aria-label="Especificaciones técnicas" width="100%" border="1" cellspacing="0" cellpadding="6" style="display:table;width:100%;border-collapse:collapse;margin:8px 0">
<tbody style="display:table-row-group">
  <tr style="display:table-row"><th scope="row" align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell;font-weight:600;width:40%">Rango de presión</th><td align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell">0 a 299 mmHg</td></tr>
  <tr style="display:table-row"><th scope="row" align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell;font-weight:600;width:40%">Alimentación</th><td align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell">4 pilas AA</td></tr>
</tbody>
</table>
<h2>Contenido del paquete:</h2>
<ul>
  <li>Baumanómetro</li>
  <li>Brazalete</li>
  <li>Estuche</li>
  <li>Manual</li>
</ul>
<h2>Instrucciones de uso:</h2>
<p>Colocar el brazalete a la altura del corazón y presionar el botón de inicio</p>
<h2>Advertencias:</h2>
<p>No usar en recién nacidos. Úsese conforme al instructivo del fabricante</p>
<p>Utilice el dispositivo conforme al instructivo del fabricante. Consulte a su médico ante cualquier duda sobre sus mediciones.</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué tipo de producto es CardioMed CM-7200?</h3>
<p>Es un baumanómetro digital de CardioMed Devices, automático de brazo.</p>
<h3>¿Para qué sirve CardioMed CM-7200?</h3>
<p>Su uso previsto es medir la presión arterial y la frecuencia del pulso.</p>
<h3>¿Cuál es el registro sanitario de CardioMed CM-7200?</h3>
<p>Según su empaque, su registro sanitario es 0000X2026 SSA.</p>
<h3>¿Cuál es el rango de presión de CardioMed CM-7200?</h3>
<p>0 a 299 mmHg.</p>
<h3>¿Qué trae CardioMed CM-7200 en la caja?</h3>
<p>El empaque contiene baumanómetro, brazalete, estuche, manual.</p>
<h3>¿Cuántas piezas trae CardioMed CM-7200?</h3>
<p>Se presenta en una caja con 1 pieza.</p>
<h3>¿Cómo se utiliza CardioMed CM-7200?</h3>
<p>Colocar el brazalete a la altura del corazón y presionar el botón de inicio.</p>
<h3>¿Qué advertencias tiene CardioMed CM-7200?</h3>
<p>No usar en recién nacidos. Úsese conforme al instructivo del fabricante.</p>
<h3>¿Qué empresa produce CardioMed CM-7200?</h3>
<p>Lo fabrica CardioMed Devices.</p>
<h3>¿A qué categoría pertenece CardioMed CM-7200?</h3>
<p>Pertenece a la categoría Monitoreo.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué tipo de producto es CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"Es un baumanómetro digital de CardioMed Devices, automático de brazo."}},{"@type":"Question","name":"¿Para qué sirve CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"Su uso previsto es medir la presión arterial y la frecuencia del pulso."}},{"@type":"Question","name":"¿Cuál es el registro sanitario de CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"Según su empaque, su registro sanitario es 0000X2026 SSA."}},{"@type":"Question","name":"¿Cuál es el rango de presión de CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"0 a 299 mmHg."}},{"@type":"Question","name":"¿Qué trae CardioMed CM-7200 en la caja?","acceptedAnswer":{"@type":"Answer","text":"El empaque contiene baumanómetro, brazalete, estuche, manual."}},{"@type":"Question","name":"¿Cuántas piezas trae CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en una caja con 1 pieza."}},{"@type":"Question","name":"¿Cómo se utiliza CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"Colocar el brazalete a la altura del corazón y presionar el botón de inicio."}},{"@type":"Question","name":"¿Qué advertencias tiene CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"No usar en recién nacidos. Úsese conforme al instructivo del fabricante."}},{"@type":"Question","name":"¿Qué empresa produce CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"Lo fabrica CardioMed Devices."}},{"@type":"Question","name":"¿A qué categoría pertenece CardioMed CM-7200?","acceptedAnswer":{"@type":"Answer","text":"Pertenece a la categoría Monitoreo."}}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"MedicalDevice","name":"CardioMed CM-7200 Baumanómetro digital","manufacturer":{"@type":"Organization","name":"CardioMed Devices"},"identifier":"Reg. No. 0000X2026 SSA","indication":"Medir la presión arterial y la frecuencia del pulso","targetPopulation":"Adultos","contraindication":"No usar en recién nacidos. Úsese conforme al instructivo del fabricante"}</script>
```

---

## Dermocosméticos / Cosméticos: Sérum facial hidratante

Bloques al final: FAQPage. Preguntas frecuentes: 13.

```html
<p><strong>DermaLine Hyalu Plus</strong> es un sérum facial de <strong>Laboratorios DermaLine</strong>, formulado con ácido hialurónico, para piel normal a seca. Se aplica en rostro y cuello. Se presenta en un frasco con gotero de <strong>30 ml</strong>.</p>
<h2>Beneficios principales:</h2>
<ul>
  <li>Hidrata la piel</li>
  <li>Deja una sensación de suavidad</li>
</ul>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> DermaLine</li>
  <li><strong>Línea o nombre:</strong> Hyalu Plus</li>
  <li><strong>Tipo de producto:</strong> Sérum facial</li>
  <li><strong>Zona de aplicación:</strong> Rostro y cuello</li>
  <li><strong>Tipo de piel:</strong> Piel normal a seca</li>
  <li><strong>Activo principal:</strong> Ácido hialurónico</li>
  <li><strong>Contenido neto:</strong> 30 ml</li>
  <li><strong>Presentación:</strong> Frasco con gotero</li>
  <li><strong>Laboratorio:</strong> Laboratorios DermaLine</li>
  <li><strong>Duración después de abierto (PAO):</strong> 12 meses</li>
  <li><strong>País de origen:</strong> Francia</li>
  <li><strong>Categoría:</strong> Cuidado facial</li>
</ul>
<h2>Modo de uso:</h2>
<p>Aplicar 2 o 3 gotas sobre la piel limpia, mañana y noche</p>
<h2>Ingredientes:</h2>
<p id="lista-ingredientes">Aqua, Glycerin, Sodium Hyaluronate, Panthenol</p>
<h2>Características:</h2>
<ul>
  <li>Sin fragancia</li>
  <li>No comedogénico</li>
</ul>
<h2>Precauciones:</h2>
<p>Uso externo. Evitar el contacto con los ojos</p>
<p>Este producto no es un medicamento.</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué es DermaLine Hyalu Plus?</h3>
<p>Es un sérum facial de Laboratorios DermaLine, formulado con ácido hialurónico.</p>
<h3>¿Qué beneficio ofrece DermaLine Hyalu Plus?</h3>
<p>Su beneficio principal es hidratación.</p>
<h3>¿Qué contiene DermaLine Hyalu Plus?</h3>
<p>Contiene ácido hialurónico.</p>
<h3>¿Qué ingredientes (INCI) tiene DermaLine Hyalu Plus?</h3>
<p>Aqua, Glycerin, Sodium Hyaluronate, Panthenol.</p>
<h3>¿Para qué tipo de piel o necesidad es DermaLine Hyalu Plus?</h3>
<p>Está formulado para piel normal a seca.</p>
<h3>¿Cómo se aplica DermaLine Hyalu Plus?</h3>
<p>Aplicar 2 o 3 gotas sobre la piel limpia, mañana y noche.</p>
<h3>¿Dónde se aplica DermaLine Hyalu Plus?</h3>
<p>Se aplica en rostro y cuello.</p>
<h3>¿Qué características tiene DermaLine Hyalu Plus?</h3>
<p>Sin fragancia, No comedogénico.</p>
<h3>¿Qué precauciones tiene DermaLine Hyalu Plus?</h3>
<p>Uso externo. Evitar el contacto con los ojos.</p>
<h3>¿Qué contenido tiene DermaLine Hyalu Plus?</h3>
<p>Se presenta en un frasco con gotero de 30 ml.</p>
<h3>¿Quién fabrica DermaLine Hyalu Plus?</h3>
<p>Es desarrollado por Laboratorios DermaLine.</p>
<h3>¿En qué categoría se encuentra DermaLine Hyalu Plus?</h3>
<p>Se encuentra en la categoría Cuidado facial.</p>
<h3>¿DermaLine Hyalu Plus es un medicamento?</h3>
<p>No. Este producto no es un medicamento.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué es DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Es un sérum facial de Laboratorios DermaLine, formulado con ácido hialurónico."}},{"@type":"Question","name":"¿Qué beneficio ofrece DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Su beneficio principal es hidratación."}},{"@type":"Question","name":"¿Qué contiene DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Contiene ácido hialurónico."}},{"@type":"Question","name":"¿Qué ingredientes (INCI) tiene DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Aqua, Glycerin, Sodium Hyaluronate, Panthenol."}},{"@type":"Question","name":"¿Para qué tipo de piel o necesidad es DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Está formulado para piel normal a seca."}},{"@type":"Question","name":"¿Cómo se aplica DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Aplicar 2 o 3 gotas sobre la piel limpia, mañana y noche."}},{"@type":"Question","name":"¿Dónde se aplica DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Se aplica en rostro y cuello."}},{"@type":"Question","name":"¿Qué características tiene DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Sin fragancia, No comedogénico."}},{"@type":"Question","name":"¿Qué precauciones tiene DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Uso externo. Evitar el contacto con los ojos."}},{"@type":"Question","name":"¿Qué contenido tiene DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en un frasco con gotero de 30 ml."}},{"@type":"Question","name":"¿Quién fabrica DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Es desarrollado por Laboratorios DermaLine."}},{"@type":"Question","name":"¿En qué categoría se encuentra DermaLine Hyalu Plus?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Cuidado facial."}},{"@type":"Question","name":"¿DermaLine Hyalu Plus es un medicamento?","acceptedAnswer":{"@type":"Answer","text":"No. Este producto no es un medicamento."}}]}</script>
```

---

## Suplementos alimenticios: Vitamina C en cápsulas

Bloques al final: FAQPage + DietarySupplement. Preguntas frecuentes: 15.

```html
<p><strong>VitaPlus (Vitamina C)</strong> es un producto alimenticio elaborado por el laboratorio <strong>VitaPlus Nutrición</strong>. Este suplemento se presenta en forma de <strong>cápsulas</strong>, en un <strong>frasco con 60 cápsulas</strong>. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa. Este producto no es un medicamento.</p>
<h2>Ficha técnica del suplemento:</h2>
<ul>
  <li><strong>Marca:</strong> VitaPlus</li>
  <li><strong>Tipo o Componente Principal:</strong> Vitamina C</li>
  <li><strong>Forma:</strong> Cápsulas</li>
  <li><strong>Sabor:</strong> Naranja</li>
  <li><strong>Contenido Neto/Piezas:</strong> Frasco con 60 cápsulas</li>
  <li><strong>Tipo de Envase:</strong> Frasco</li>
  <li><strong>Tamaño de Porción:</strong> 1 cápsula</li>
  <li><strong>Porciones por Envase:</strong> 60</li>
  <li><strong>Dirigido a:</strong> Adultos</li>
  <li><strong>Laboratorio:</strong> VitaPlus Nutrición</li>
  <li><strong>Categoría:</strong> Vitaminas</li>
</ul>
<h2>Composición:</h2>
<p>Cada cápsula aporta 500 mg de vitamina C</p>
<h2>Ingredientes:</h2>
<p>Ácido ascórbico, celulosa microcristalina, gelatina</p>
<h2>Alérgenos:</h2>
<p>No contiene alérgenos declarados</p>
<h2>Atributos:</h2>
<ul>
  <li>Sin gluten</li>
  <li>Vegano</li>
</ul>
<h2>Modo de consumo:</h2>
<p>Tomar 1 cápsula al día con alimentos</p>
<h2>Advertencias:</h2>
<p>Consulte a su médico si está embarazada o en lactancia. Manténgase fuera del alcance de los niños</p>
<h2>Condiciones de conservación:</h2>
<p>Consérvese bien cerrado en un lugar fresco y seco. No se deje al alcance de los niños.</p>
<h2>Información nutrimental:</h2>
<table id="tabla-nutrimental" class="tabla-nutrimental" aria-label="Información nutrimental" width="100%" border="1" cellspacing="0" cellpadding="6" style="display:table;width:100%;border-collapse:collapse;margin:8px 0">
  <thead style="display:table-header-group"><tr style="display:table-row"><th scope="col" align="left" valign="top" style="padding:6px 8px;border-bottom:2px solid #999;text-align:left;vertical-align:top;display:table-cell;font-weight:700">Nutriente</th><th scope="col" align="left" valign="top" style="padding:6px 8px;border-bottom:2px solid #999;text-align:left;vertical-align:top;display:table-cell;font-weight:700">Por porción</th><th scope="col" align="left" valign="top" style="padding:6px 8px;border-bottom:2px solid #999;text-align:left;vertical-align:top;display:table-cell;font-weight:700">% VD</th></tr></thead>
  <tbody style="display:table-row-group">
    <tr style="display:table-row"><th scope="row" align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell;font-weight:600">Vitamina C</th><td align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell">500 mg</td><td align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell">556 %</td></tr>
  </tbody>
</table>
<h2>Preguntas frecuentes:</h2>
<h3>¿Cuál es la composición de VitaPlus Vitamina C?</h3>
<p>Su composición incluye cada cápsula aporta 500 mg de vitamina C.</p>
<h3>¿Cómo se consume VitaPlus Vitamina C?</h3>
<p>Tomar 1 cápsula al día con alimentos.</p>
<h3>¿Qué ingredientes tiene VitaPlus Vitamina C?</h3>
<p>Ácido ascórbico, celulosa microcristalina, gelatina.</p>
<h3>¿VitaPlus Vitamina C contiene alérgenos?</h3>
<p>No contiene alérgenos declarados.</p>
<h3>¿Qué atributos declara el empaque de VitaPlus Vitamina C?</h3>
<p>Sin gluten, Vegano.</p>
<h3>¿Para quién es VitaPlus Vitamina C?</h3>
<p>Está dirigido a adultos.</p>
<h3>¿Qué precauciones tiene VitaPlus Vitamina C?</h3>
<p>Consulte a su médico si está embarazada o en lactancia. Manténgase fuera del alcance de los niños.</p>
<h3>¿Qué sabor tiene VitaPlus Vitamina C?</h3>
<p>Su sabor es naranja.</p>
<h3>¿Cuántas vitaminas y minerales tiene VitaPlus Vitamina C?</h3>
<p>Según su tabla nutrimental, aporta vitamina C 500 mg, por porción.</p>
<h3>¿Cuántas porciones trae VitaPlus Vitamina C?</h3>
<p>Trae 60 porciones por envase, con un tamaño de porción de 1 cápsula.</p>
<h3>¿Cómo se presenta VitaPlus Vitamina C?</h3>
<p>Se presenta en forma de cápsulas, en un frasco con 60 cápsulas.</p>
<h3>¿Quién fabrica VitaPlus Vitamina C?</h3>
<p>Es elaborado por VitaPlus Nutrición.</p>
<h3>¿En qué categoría se encuentra VitaPlus Vitamina C?</h3>
<p>Se encuentra en la categoría Vitaminas.</p>
<h3>¿VitaPlus Vitamina C es un medicamento?</h3>
<p>No. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa. Este producto no es un medicamento.</p>
<h3>¿Cómo se debe almacenar VitaPlus Vitamina C?</h3>
<p>Consérvese bien cerrado en un lugar fresco y seco. No se deje al alcance de los niños.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Cuál es la composición de VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Su composición incluye cada cápsula aporta 500 mg de vitamina C."}},{"@type":"Question","name":"¿Cómo se consume VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Tomar 1 cápsula al día con alimentos."}},{"@type":"Question","name":"¿Qué ingredientes tiene VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Ácido ascórbico, celulosa microcristalina, gelatina."}},{"@type":"Question","name":"¿VitaPlus Vitamina C contiene alérgenos?","acceptedAnswer":{"@type":"Answer","text":"No contiene alérgenos declarados."}},{"@type":"Question","name":"¿Qué atributos declara el empaque de VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Sin gluten, Vegano."}},{"@type":"Question","name":"¿Para quién es VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Está dirigido a adultos."}},{"@type":"Question","name":"¿Qué precauciones tiene VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Consulte a su médico si está embarazada o en lactancia. Manténgase fuera del alcance de los niños."}},{"@type":"Question","name":"¿Qué sabor tiene VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Su sabor es naranja."}},{"@type":"Question","name":"¿Cuántas vitaminas y minerales tiene VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Según su tabla nutrimental, aporta vitamina C 500 mg, por porción."}},{"@type":"Question","name":"¿Cuántas porciones trae VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Trae 60 porciones por envase, con un tamaño de porción de 1 cápsula."}},{"@type":"Question","name":"¿Cómo se presenta VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en forma de cápsulas, en un frasco con 60 cápsulas."}},{"@type":"Question","name":"¿Quién fabrica VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Es elaborado por VitaPlus Nutrición."}},{"@type":"Question","name":"¿En qué categoría se encuentra VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Vitaminas."}},{"@type":"Question","name":"¿VitaPlus Vitamina C es un medicamento?","acceptedAnswer":{"@type":"Answer","text":"No. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa. Este producto no es un medicamento."}},{"@type":"Question","name":"¿Cómo se debe almacenar VitaPlus Vitamina C?","acceptedAnswer":{"@type":"Answer","text":"Consérvese bien cerrado en un lugar fresco y seco. No se deje al alcance de los niños."}}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"DietarySupplement","name":"VitaPlus Vitamina C Cápsulas Frasco con 60 cápsulas","activeIngredient":"Vitamina C","manufacturer":{"@type":"Organization","name":"VitaPlus Nutrición"},"targetPopulation":"Adultos","recommendedIntake":"Tomar 1 cápsula al día con alimentos","safetyConsideration":"Consulte a su médico si está embarazada o en lactancia. Manténgase fuera del alcance de los niños"}</script>
```

---

## Bebidas e hidratación: Bebida con electrolitos

Bloques al final: FAQPage. Preguntas frecuentes: 10.

```html
<p><strong>HidraMax</strong> es una bebida con electrolitos de <strong>HidraMax México</strong> sabor <strong>coco</strong>, sin azúcar añadida, para adultos. Se presenta en una botella de <strong>625 ml</strong>.</p>
<h2>Beneficios principales:</h2>
<ul>
  <li>Reposición de líquidos y electrolitos</li>
</ul>
<h2>Ficha técnica de la bebida:</h2>
<ul>
  <li><strong>Marca:</strong> HidraMax</li>
  <li><strong>Tipo de bebida:</strong> Bebida con electrolitos</li>
  <li><strong>Sabor:</strong> Coco</li>
  <li><strong>Dirigido a:</strong> Adultos</li>
  <li><strong>Atributo verificado:</strong> Sin azúcar añadida</li>
  <li><strong>Contenido neto:</strong> 625 ml</li>
  <li><strong>Presentación:</strong> Botella</li>
  <li><strong>Laboratorio:</strong> HidraMax México</li>
  <li><strong>Categoría:</strong> Hidratación</li>
</ul>
<h2>Modo de consumo:</h2>
<p>Beber frío. Agitar antes de abrir</p>
<h2>Ingredientes:</h2>
<p>Agua, sodio, potasio, sucralosa</p>
<h2>Sellos y leyendas del empaque:</h2>
<p>CONTIENE EDULCORANTES. NO RECOMENDABLE EN NIÑOS</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué es HidraMax Bebida con electrolitos?</h3>
<p>Es una bebida con electrolitos de HidraMax México sabor coco.</p>
<h3>¿Qué beneficio ofrece HidraMax Bebida con electrolitos?</h3>
<p>Su beneficio principal es reposición de líquidos y electrolitos.</p>
<h3>¿Qué sabor tiene HidraMax Bebida con electrolitos?</h3>
<p>Su sabor es coco.</p>
<h3>¿A quién está dirigido HidraMax Bebida con electrolitos?</h3>
<p>Va dirigido a adultos.</p>
<h3>¿Cómo se consume HidraMax Bebida con electrolitos?</h3>
<p>Beber frío. Agitar antes de abrir.</p>
<h3>¿Qué ingredientes tiene HidraMax Bebida con electrolitos?</h3>
<p>Agua, sodio, potasio, sucralosa.</p>
<h3>¿Qué sellos o leyendas lleva HidraMax Bebida con electrolitos?</h3>
<p>CONTIENE EDULCORANTES. NO RECOMENDABLE EN NIÑOS.</p>
<h3>¿Qué contenido tiene HidraMax Bebida con electrolitos?</h3>
<p>Se presenta en una botella de 625 ml.</p>
<h3>¿Quién fabrica HidraMax Bebida con electrolitos?</h3>
<p>Es elaborado por HidraMax México.</p>
<h3>¿En qué categoría se encuentra HidraMax Bebida con electrolitos?</h3>
<p>Se encuentra en la categoría Hidratación.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué es HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Es una bebida con electrolitos de HidraMax México sabor coco."}},{"@type":"Question","name":"¿Qué beneficio ofrece HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Su beneficio principal es reposición de líquidos y electrolitos."}},{"@type":"Question","name":"¿Qué sabor tiene HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Su sabor es coco."}},{"@type":"Question","name":"¿A quién está dirigido HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Va dirigido a adultos."}},{"@type":"Question","name":"¿Cómo se consume HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Beber frío. Agitar antes de abrir."}},{"@type":"Question","name":"¿Qué ingredientes tiene HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Agua, sodio, potasio, sucralosa."}},{"@type":"Question","name":"¿Qué sellos o leyendas lleva HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"CONTIENE EDULCORANTES. NO RECOMENDABLE EN NIÑOS."}},{"@type":"Question","name":"¿Qué contenido tiene HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en una botella de 625 ml."}},{"@type":"Question","name":"¿Quién fabrica HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Es elaborado por HidraMax México."}},{"@type":"Question","name":"¿En qué categoría se encuentra HidraMax Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Hidratación."}}]}</script>
```

---

## Cuidado personal e higiene: Pasta dental con flúor

Bloques al final: FAQPage. Preguntas frecuentes: 12.

```html
<p><strong>SonrisaPlus Total</strong> es una pasta dental de <strong>SonrisaPlus Laboratorios</strong> en variante <strong>menta</strong>, con flúor, para adultos. Se presenta en un tubo de <strong>100 ml</strong>.</p>
<h2>Beneficios principales:</h2>
<ul>
  <li>Cuidado bucal diario</li>
</ul>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> SonrisaPlus</li>
  <li><strong>Línea o nombre:</strong> Total</li>
  <li><strong>Tipo de producto:</strong> Pasta dental</li>
  <li><strong>Variante o aroma:</strong> Menta</li>
  <li><strong>Dirigido a:</strong> Adultos</li>
  <li><strong>Contenido neto:</strong> 100 ml</li>
  <li><strong>Presentación:</strong> Tubo</li>
  <li><strong>Flúor declarado:</strong> 1,450 ppm</li>
  <li><strong>Laboratorio:</strong> SonrisaPlus Laboratorios</li>
  <li><strong>Categoría:</strong> Higiene bucal</li>
</ul>
<h2>Modo de uso:</h2>
<p>Cepillar los dientes dos veces al día durante dos minutos</p>
<h2>Ingredientes:</h2>
<p id="lista-ingredientes">Aqua, Sorbitol, Hydrated Silica, Sodium Fluoride</p>
<h2>Precauciones:</h2>
<p>No tragar. Manténgase fuera del alcance de los niños</p>
<p>Este producto no es un medicamento.</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué tipo de producto es SonrisaPlus Total?</h3>
<p>Es una pasta dental de SonrisaPlus Laboratorios, con flúor.</p>
<h3>¿Para qué sirve SonrisaPlus Total?</h3>
<p>Ofrece cuidado bucal diario.</p>
<h3>¿A quién está dirigido SonrisaPlus Total?</h3>
<p>Va dirigido a adultos.</p>
<h3>¿Qué variante es SonrisaPlus Total?</h3>
<p>Es la variante Menta.</p>
<h3>¿Qué flúor tiene SonrisaPlus Total?</h3>
<p>Según su empaque, declara 1,450 ppm.</p>
<h3>¿Cómo se usa SonrisaPlus Total?</h3>
<p>Cepillar los dientes dos veces al día durante dos minutos.</p>
<h3>¿Qué ingredientes (INCI) tiene SonrisaPlus Total?</h3>
<p>Aqua, Sorbitol, Hydrated Silica, Sodium Fluoride.</p>
<h3>¿Qué precauciones tiene SonrisaPlus Total?</h3>
<p>No tragar. Manténgase fuera del alcance de los niños.</p>
<h3>¿Qué contenido tiene SonrisaPlus Total?</h3>
<p>Se presenta en un tubo de 100 ml.</p>
<h3>¿Quién fabrica SonrisaPlus Total?</h3>
<p>Es desarrollado por SonrisaPlus Laboratorios.</p>
<h3>¿En qué categoría se encuentra SonrisaPlus Total?</h3>
<p>Se encuentra en la categoría Higiene bucal.</p>
<h3>¿SonrisaPlus Total es un medicamento?</h3>
<p>No. Este producto no es un medicamento.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué tipo de producto es SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Es una pasta dental de SonrisaPlus Laboratorios, con flúor."}},{"@type":"Question","name":"¿Para qué sirve SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Ofrece cuidado bucal diario."}},{"@type":"Question","name":"¿A quién está dirigido SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Va dirigido a adultos."}},{"@type":"Question","name":"¿Qué variante es SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Es la variante Menta."}},{"@type":"Question","name":"¿Qué flúor tiene SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Según su empaque, declara 1,450 ppm."}},{"@type":"Question","name":"¿Cómo se usa SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Cepillar los dientes dos veces al día durante dos minutos."}},{"@type":"Question","name":"¿Qué ingredientes (INCI) tiene SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Aqua, Sorbitol, Hydrated Silica, Sodium Fluoride."}},{"@type":"Question","name":"¿Qué precauciones tiene SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"No tragar. Manténgase fuera del alcance de los niños."}},{"@type":"Question","name":"¿Qué contenido tiene SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en un tubo de 100 ml."}},{"@type":"Question","name":"¿Quién fabrica SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Es desarrollado por SonrisaPlus Laboratorios."}},{"@type":"Question","name":"¿En qué categoría se encuentra SonrisaPlus Total?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Higiene bucal."}},{"@type":"Question","name":"¿SonrisaPlus Total es un medicamento?","acceptedAnswer":{"@type":"Answer","text":"No. Este producto no es un medicamento."}}]}</script>
```

---

## Accesorios y generales: Muñequera de neopreno

Bloques al final: FAQPage. Preguntas frecuentes: 11.

```html
<p><strong>FlexSoporte</strong> es una muñequera de <strong>FlexSoporte Ortopedia</strong>, de neopreno, para adultos. Se presenta en una bolsa con <strong>1 pieza</strong>.</p>
<h2>Beneficios principales:</h2>
<ul>
  <li>Soporte de la muñeca</li>
</ul>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> FlexSoporte</li>
  <li><strong>Tipo de accesorio:</strong> Muñequera</li>
  <li><strong>Material:</strong> Neopreno</li>
  <li><strong>Talla:</strong> M</li>
  <li><strong>Lado:</strong> Derecha</li>
  <li><strong>Color:</strong> Negro</li>
  <li><strong>Dirigido a:</strong> Adultos</li>
  <li><strong>Contenido:</strong> 1 pieza</li>
  <li><strong>Presentación:</strong> Bolsa</li>
  <li><strong>Fabricante:</strong> FlexSoporte Ortopedia</li>
  <li><strong>Categoría:</strong> Soportes</li>
</ul>
<h2>Guía de tallas y medidas:</h2>
<table id="guia-de-tallas" class="tabla-especificaciones" aria-label="Guía de tallas y medidas" width="100%" border="1" cellspacing="0" cellpadding="6" style="display:table;width:100%;border-collapse:collapse;margin:8px 0">
<tbody style="display:table-row-group">
  <tr style="display:table-row"><th scope="row" align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell;font-weight:600;width:40%">Mediana</th><td align="left" valign="top" style="padding:6px 8px;border-bottom:1px solid #d9d9d9;text-align:left;vertical-align:top;display:table-cell">Muñeca de 15 a 18 cm</td></tr>
</tbody>
</table>
<h2>Modo de uso:</h2>
<p>Colocar sobre la muñeca y ajustar la cinta</p>
<h2>Cuidado y limpieza:</h2>
<p>Lavar a mano con agua fría. No usar blanqueador</p>
<h2>Advertencias:</h2>
<p>Suspenda su uso si siente molestias</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué tipo de producto es FlexSoporte Muñequera talla M?</h3>
<p>Es una muñequera de FlexSoporte Ortopedia.</p>
<h3>¿Para qué sirve FlexSoporte Muñequera talla M?</h3>
<p>Es para soporte de la muñeca.</p>
<h3>¿Qué material tiene FlexSoporte Muñequera talla M?</h3>
<p>Es de neopreno.</p>
<h3>¿Cómo elijo la talla de FlexSoporte Muñequera?</h3>
<p>Mediana: muñeca de 15 a 18 cm.</p>
<h3>¿Qué lado es FlexSoporte Muñequera talla M?</h3>
<p>Se vende en la versión derecha.</p>
<h3>¿Cómo se usa FlexSoporte Muñequera talla M?</h3>
<p>Colocar sobre la muñeca y ajustar la cinta.</p>
<h3>¿Cómo se cuida FlexSoporte Muñequera talla M?</h3>
<p>Lavar a mano con agua fría. No usar blanqueador.</p>
<h3>¿Qué advertencias tiene FlexSoporte Muñequera talla M?</h3>
<p>Suspenda su uso si siente molestias.</p>
<h3>¿Qué contenido tiene FlexSoporte Muñequera talla M?</h3>
<p>Se presenta en una bolsa con 1 pieza.</p>
<h3>¿Quién fabrica FlexSoporte Muñequera talla M?</h3>
<p>Es fabricado por FlexSoporte Ortopedia.</p>
<h3>¿En qué categoría se encuentra FlexSoporte Muñequera talla M?</h3>
<p>Se encuentra en la categoría Soportes.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué tipo de producto es FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Es una muñequera de FlexSoporte Ortopedia."}},{"@type":"Question","name":"¿Para qué sirve FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Es para soporte de la muñeca."}},{"@type":"Question","name":"¿Qué material tiene FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Es de neopreno."}},{"@type":"Question","name":"¿Cómo elijo la talla de FlexSoporte Muñequera?","acceptedAnswer":{"@type":"Answer","text":"Mediana: muñeca de 15 a 18 cm."}},{"@type":"Question","name":"¿Qué lado es FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Se vende en la versión derecha."}},{"@type":"Question","name":"¿Cómo se usa FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Colocar sobre la muñeca y ajustar la cinta."}},{"@type":"Question","name":"¿Cómo se cuida FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Lavar a mano con agua fría. No usar blanqueador."}},{"@type":"Question","name":"¿Qué advertencias tiene FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Suspenda su uso si siente molestias."}},{"@type":"Question","name":"¿Qué contenido tiene FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en una bolsa con 1 pieza."}},{"@type":"Question","name":"¿Quién fabrica FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Es fabricado por FlexSoporte Ortopedia."}},{"@type":"Question","name":"¿En qué categoría se encuentra FlexSoporte Muñequera talla M?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Soportes."}}]}</script>
```



---

# Parte 2. Ejemplos con productos reales de la base de Supabase

Fuente: proyecto de Supabase «tablero-ecommerce» (tabla `comercial_lineas`: SKU, nombre del producto y categoría; se tomó el producto más vendido de cada categoría equivalente). Esa base **no tiene los campos de una ficha** (principio activo, indicaciones, composición, INCI, fabricante, registro sanitario…). Por eso solo se usó lo que el nombre permite deducir y cada ejemplo dice qué se supuso. Todo lo no capturado simplemente no sale en el HTML ni en el esquema.

No se leyeron datos de clientes ni de pedidos; solo SKU, nombre y categoría.

---

## Medicamentos: KETOROLACO SUBLINGUAL GE 30 mg 6 TAB

SKU 7501349023369 · categoría en la base: Analgésicos. Supuestos del ejemplo: receta = sí y otc = no (no vienen de la base). No se capturó laboratorio, indicaciones ni posología, así que no salen.

Bloques al final: FAQPage + Drug. Preguntas frecuentes: 7.

```html
<p><strong>Ketorolaco genérico (Ketorolaco) 30 mg</strong> es un medicamento. Esta presentación en <strong>Tabletas sublinguales</strong> está indicada para su administración por vía <strong>Sublingual</strong>, proporcionando la dosificación prescrita según las indicaciones de los profesionales de la salud. Su venta y suministro requiere receta médica para garantizar su control sanitario.</p>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Nombre Comercial:</strong> Ketorolaco genérico</li>
  <li><strong>Sustancia Activa:</strong> Ketorolaco</li>
  <li><strong>Concentración:</strong> 30 mg</li>
  <li><strong>Forma Farmacéutica:</strong> Tabletas sublinguales</li>
  <li><strong>Presentación:</strong> Caja con 6 tabletas</li>
  <li><strong>Vía de Administración:</strong> Sublingual</li>
  <li><strong>Categoría:</strong> Analgésicos</li>
</ul>
<h2>Condiciones de conservación:</h2>
<p>Consérvese en su empaque original protegido de la luz y la humedad. Manténgase a la temperatura indicada en el envase. Fuera del alcance de los niños.</p>
<h2>Aviso legal y de seguridad:</h2>
<ul>
  <li>Dosis: La que el médico señale.</li>
  <li>Léase instructivo anexo impreso en el empaque del medicamento.</li>
  <li>Consulte a su médico.</li>
  <li>Evite automedicarse.</li>
</ul>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué sustancia activa tiene Ketorolaco genérico?</h3>
<p>Su sustancia activa es Ketorolaco 30 mg.</p>
<h3>¿Qué concentración tiene Ketorolaco genérico?</h3>
<p>Su concentración es 30 mg.</p>
<h3>¿Por qué vía se administra Ketorolaco genérico?</h3>
<p>Su vía de administración es sublingual.</p>
<h3>¿Es necesaria la receta médica para Ketorolaco genérico?</h3>
<p>Sí. Su venta y suministro requiere receta médica para garantizar su control sanitario.</p>
<h3>¿En qué presentación se vende Ketorolaco genérico?</h3>
<p>Su presentación es en tabletas sublinguales, caja con 6 tabletas.</p>
<h3>¿A qué categoría pertenece Ketorolaco genérico?</h3>
<p>Pertenece a la categoría Analgésicos.</p>
<h3>¿Cómo se debe almacenar Ketorolaco genérico?</h3>
<p>Consérvese en su empaque original protegido de la luz y la humedad. Manténgase a la temperatura indicada en el envase. Fuera del alcance de los niños.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué sustancia activa tiene Ketorolaco genérico?","acceptedAnswer":{"@type":"Answer","text":"Su sustancia activa es Ketorolaco 30 mg."}},{"@type":"Question","name":"¿Qué concentración tiene Ketorolaco genérico?","acceptedAnswer":{"@type":"Answer","text":"Su concentración es 30 mg."}},{"@type":"Question","name":"¿Por qué vía se administra Ketorolaco genérico?","acceptedAnswer":{"@type":"Answer","text":"Su vía de administración es sublingual."}},{"@type":"Question","name":"¿Es necesaria la receta médica para Ketorolaco genérico?","acceptedAnswer":{"@type":"Answer","text":"Sí. Su venta y suministro requiere receta médica para garantizar su control sanitario."}},{"@type":"Question","name":"¿En qué presentación se vende Ketorolaco genérico?","acceptedAnswer":{"@type":"Answer","text":"Su presentación es en tabletas sublinguales, caja con 6 tabletas."}},{"@type":"Question","name":"¿A qué categoría pertenece Ketorolaco genérico?","acceptedAnswer":{"@type":"Answer","text":"Pertenece a la categoría Analgésicos."}},{"@type":"Question","name":"¿Cómo se debe almacenar Ketorolaco genérico?","acceptedAnswer":{"@type":"Answer","text":"Consérvese en su empaque original protegido de la luz y la humedad. Manténgase a la temperatura indicada en el envase. Fuera del alcance de los niños."}}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Drug","name":"Ketorolaco genérico 30 mg","activeIngredient":"Ketorolaco","dosageForm":"Tabletas sublinguales","administrationRoute":"Sublingual","prescriptionStatus":"https://schema.org/PrescriptionOnly"}</script>
```

---

## Dispositivos médicos: ACCU CHEK ACTIVE GLUCOSA TIR CAJ C/50

SKU 4015630064076 · categoría en la base: Artículos de Medición. Supuesto del ejemplo: el uso previsto se deduce del nombre. No se capturó fabricante ni registro sanitario, así que no salen.

Bloques al final: FAQPage + MedicalDevice. Preguntas frecuentes: 5.

```html
<p><strong>Accu-Chek Active</strong> son unas tiras reactivas de glucosa. Su uso previsto es <strong>medición de glucosa en sangre</strong>. Se presenta en una caja con <strong>50 piezas</strong>.</p>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> Accu-Chek</li>
  <li><strong>Modelo:</strong> Active</li>
  <li><strong>Tipo de dispositivo:</strong> Tiras reactivas de glucosa</li>
  <li><strong>Contenido:</strong> 50 piezas</li>
  <li><strong>Presentación:</strong> Caja</li>
  <li><strong>Categoría:</strong> Artículos de Medición</li>
</ul>
<p>Utilice el dispositivo conforme al instructivo del fabricante.</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué es Accu-Chek Active?</h3>
<p>Son unas tiras reactivas de glucosa.</p>
<h3>¿Cuál es el uso previsto de Accu-Chek Active?</h3>
<p>Está diseñado para medición de glucosa en sangre.</p>
<h3>¿Cuántas piezas trae Accu-Chek Active?</h3>
<p>Se presenta en una caja con 50 piezas.</p>
<h3>¿En qué categoría se encuentra Accu-Chek Active?</h3>
<p>Se encuentra en la categoría Artículos de Medición.</p>
<h3>¿Cómo se debe utilizar Accu-Chek Active?</h3>
<p>Utilice el dispositivo conforme al instructivo del fabricante.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué es Accu-Chek Active?","acceptedAnswer":{"@type":"Answer","text":"Son unas tiras reactivas de glucosa."}},{"@type":"Question","name":"¿Cuál es el uso previsto de Accu-Chek Active?","acceptedAnswer":{"@type":"Answer","text":"Está diseñado para medición de glucosa en sangre."}},{"@type":"Question","name":"¿Cuántas piezas trae Accu-Chek Active?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en una caja con 50 piezas."}},{"@type":"Question","name":"¿En qué categoría se encuentra Accu-Chek Active?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Artículos de Medición."}},{"@type":"Question","name":"¿Cómo se debe utilizar Accu-Chek Active?","acceptedAnswer":{"@type":"Answer","text":"Utilice el dispositivo conforme al instructivo del fabricante."}}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"MedicalDevice","name":"Accu-Chek Active Tiras reactivas de glucosa","indication":"Medición de glucosa en sangre"}</script>
```

---

## Dermocosméticos / Cosméticos: CETAPHIL CRE/HUM BOT C/453G

SKU 3466320012838 · categoría en la base: Dermocosméticos. Supuesto del ejemplo: el beneficio «hidratación» se deduce de «HUM» en el nombre. No se capturó laboratorio.

Bloques al final: FAQPage. Preguntas frecuentes: 5.

```html
<p><strong>Cetaphil</strong> es una crema hidratante. Se presenta en un bote de <strong>453 g</strong>.</p>
<h2>Beneficios principales:</h2>
<ul>
  <li>Hidratación</li>
</ul>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> Cetaphil</li>
  <li><strong>Tipo de producto:</strong> Crema hidratante</li>
  <li><strong>Contenido neto:</strong> 453 g</li>
  <li><strong>Presentación:</strong> Bote</li>
  <li><strong>Categoría:</strong> Dermocosméticos</li>
</ul>
<p>Este producto no es un medicamento.</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué tipo de producto es Cetaphil Crema hidratante?</h3>
<p>Es una crema hidratante.</p>
<h3>¿Para qué sirve Cetaphil Crema hidratante?</h3>
<p>Ofrece hidratación.</p>
<h3>¿Qué contenido tiene Cetaphil Crema hidratante?</h3>
<p>Se presenta en un bote de 453 g.</p>
<h3>¿A qué categoría pertenece Cetaphil Crema hidratante?</h3>
<p>Pertenece a la categoría Dermocosméticos.</p>
<h3>¿Se considera Cetaphil Crema hidratante un medicamento?</h3>
<p>No. Este producto no es un medicamento.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué tipo de producto es Cetaphil Crema hidratante?","acceptedAnswer":{"@type":"Answer","text":"Es una crema hidratante."}},{"@type":"Question","name":"¿Para qué sirve Cetaphil Crema hidratante?","acceptedAnswer":{"@type":"Answer","text":"Ofrece hidratación."}},{"@type":"Question","name":"¿Qué contenido tiene Cetaphil Crema hidratante?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en un bote de 453 g."}},{"@type":"Question","name":"¿A qué categoría pertenece Cetaphil Crema hidratante?","acceptedAnswer":{"@type":"Answer","text":"Pertenece a la categoría Dermocosméticos."}},{"@type":"Question","name":"¿Se considera Cetaphil Crema hidratante un medicamento?","acceptedAnswer":{"@type":"Answer","text":"No. Este producto no es un medicamento."}}]}</script>
```

---

## Suplementos alimenticios: SUPPORTAN CAPUCHINO BOT 200 ML

SKU 7501052716022 · categoría en la base: Vitaminas , Minerales. Supuestos del ejemplo: el tipo «suplemento nutricional líquido» y la forma se deducen del nombre. No se capturó fabricante, modo de consumo, advertencias ni público, así que el segundo script sale con pocas propiedades.

Bloques al final: FAQPage. Preguntas frecuentes: 5.

```html
<p><strong>Supportan (Suplemento nutricional líquido)</strong> es un producto alimenticio. Este suplemento se presenta en forma de <strong>líquido</strong>, en un bote de <strong>200 ml</strong>. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa. Este producto no es un medicamento.</p>
<h2>Ficha técnica del suplemento:</h2>
<ul>
  <li><strong>Marca:</strong> Supportan</li>
  <li><strong>Tipo o Componente Principal:</strong> Suplemento nutricional líquido</li>
  <li><strong>Forma:</strong> Líquido</li>
  <li><strong>Sabor:</strong> Capuchino</li>
  <li><strong>Contenido Neto/Piezas:</strong> 200 ml</li>
  <li><strong>Tipo de Envase:</strong> Bote</li>
  <li><strong>Categoría:</strong> Vitaminas y minerales</li>
</ul>
<h2>Condiciones de conservación:</h2>
<p>Consérvese bien cerrado en un lugar fresco y seco. No se deje al alcance de los niños.</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Cuál es el sabor de Supportan Suplemento nutricional líquido?</h3>
<p>Es sabor capuchino.</p>
<h3>¿En qué presentación se vende Supportan Suplemento nutricional líquido?</h3>
<p>Se presenta en forma de líquido, en un bote de 200 ml.</p>
<h3>¿En qué categoría se encuentra Supportan Suplemento nutricional líquido?</h3>
<p>Se encuentra en la categoría Vitaminas y minerales.</p>
<h3>¿Supportan Suplemento nutricional líquido es un medicamento?</h3>
<p>No. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa. Este producto no es un medicamento.</p>
<h3>¿Cómo se debe almacenar Supportan Suplemento nutricional líquido?</h3>
<p>Consérvese bien cerrado en un lugar fresco y seco. No se deje al alcance de los niños.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Cuál es el sabor de Supportan Suplemento nutricional líquido?","acceptedAnswer":{"@type":"Answer","text":"Es sabor capuchino."}},{"@type":"Question","name":"¿En qué presentación se vende Supportan Suplemento nutricional líquido?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en forma de líquido, en un bote de 200 ml."}},{"@type":"Question","name":"¿En qué categoría se encuentra Supportan Suplemento nutricional líquido?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Vitaminas y minerales."}},{"@type":"Question","name":"¿Supportan Suplemento nutricional líquido es un medicamento?","acceptedAnswer":{"@type":"Answer","text":"No. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa. Este producto no es un medicamento."}},{"@type":"Question","name":"¿Cómo se debe almacenar Supportan Suplemento nutricional líquido?","acceptedAnswer":{"@type":"Answer","text":"Consérvese bien cerrado en un lugar fresco y seco. No se deje al alcance de los niños."}}]}</script>
```

---

## Bebidas e hidratación: ELECTROLIT SOL FCO C/625ML COCO PLAST

SKU 7501125104411 · categoría en la base: Sueros. Supuesto del ejemplo: el tipo se deduce del nombre y de la categoría. No se capturó laboratorio.

Bloques al final: FAQPage. Preguntas frecuentes: 4.

```html
<p><strong>Electrolit</strong> es una bebida con electrolitos sabor <strong>coco</strong>. Se presenta en un frasco de <strong>625 ml</strong>.</p>
<h2>Ficha técnica de la bebida:</h2>
<ul>
  <li><strong>Marca:</strong> Electrolit</li>
  <li><strong>Tipo de bebida:</strong> Bebida con electrolitos</li>
  <li><strong>Sabor:</strong> Coco</li>
  <li><strong>Contenido neto:</strong> 625 ml</li>
  <li><strong>Presentación:</strong> Frasco</li>
  <li><strong>Categoría:</strong> Sueros</li>
</ul>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué tipo de bebida es Electrolit Bebida con electrolitos?</h3>
<p>Es una bebida con electrolitos sabor coco.</p>
<h3>¿Qué sabor tiene Electrolit Bebida con electrolitos?</h3>
<p>Su sabor es coco.</p>
<h3>¿Qué contenido tiene Electrolit Bebida con electrolitos?</h3>
<p>Se presenta en un frasco de 625 ml.</p>
<h3>¿A qué categoría pertenece Electrolit Bebida con electrolitos?</h3>
<p>Pertenece a la categoría Sueros.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué tipo de bebida es Electrolit Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Es una bebida con electrolitos sabor coco."}},{"@type":"Question","name":"¿Qué sabor tiene Electrolit Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Su sabor es coco."}},{"@type":"Question","name":"¿Qué contenido tiene Electrolit Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en un frasco de 625 ml."}},{"@type":"Question","name":"¿A qué categoría pertenece Electrolit Bebida con electrolitos?","acceptedAnswer":{"@type":"Answer","text":"Pertenece a la categoría Sueros."}}]}</script>
```

---

## Cuidado personal e higiene: ORAL B CEP CLASICO 60 CEP BLI C/1

SKU 7501086494286 · categoría en la base: Cuidado Oral. Supuesto del ejemplo: «Clásico 60» se toma como variante. No se capturó laboratorio.

Bloques al final: FAQPage. Preguntas frecuentes: 4.

```html
<p><strong>Oral-B</strong> es un cepillo dental en variante <strong>clásico 60</strong>. Se presenta en blíster de <strong>1 pieza</strong>.</p>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> Oral-B</li>
  <li><strong>Tipo de producto:</strong> Cepillo dental</li>
  <li><strong>Variante o aroma:</strong> Clásico 60</li>
  <li><strong>Contenido neto:</strong> 1 pieza</li>
  <li><strong>Presentación:</strong> Blíster</li>
  <li><strong>Categoría:</strong> Cuidado oral</li>
</ul>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué es Oral-B Cepillo dental?</h3>
<p>Es un cepillo dental.</p>
<h3>¿Cuál es la variante de Oral-B Cepillo dental?</h3>
<p>Es la variante Clásico 60.</p>
<h3>¿Cuántas piezas trae Oral-B Cepillo dental?</h3>
<p>Se presenta en blíster de 1 pieza.</p>
<h3>¿En qué categoría se encuentra Oral-B Cepillo dental?</h3>
<p>Se encuentra en la categoría Cuidado oral.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué es Oral-B Cepillo dental?","acceptedAnswer":{"@type":"Answer","text":"Es un cepillo dental."}},{"@type":"Question","name":"¿Cuál es la variante de Oral-B Cepillo dental?","acceptedAnswer":{"@type":"Answer","text":"Es la variante Clásico 60."}},{"@type":"Question","name":"¿Cuántas piezas trae Oral-B Cepillo dental?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en blíster de 1 pieza."}},{"@type":"Question","name":"¿En qué categoría se encuentra Oral-B Cepillo dental?","acceptedAnswer":{"@type":"Answer","text":"Se encuentra en la categoría Cuidado oral."}}]}</script>
```

---

## Accesorios y generales: ULTRA-FINE AGUJAS PARA PLUMA 32GX4MM PZA CAJ C/10

SKU 0383017017835 · categoría en la base: Material de Curación. Supuestos del ejemplo: la marca BD se toma del otro SKU de la misma línea en la base. No se capturó fabricante.

Bloques al final: FAQPage. Preguntas frecuentes: 3.

```html
<p><strong>BD Ultra-Fine</strong> es un agujas para pluma. Se presenta en una caja con <strong>10 piezas</strong>.</p>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> BD</li>
  <li><strong>Línea o nombre:</strong> Ultra-Fine</li>
  <li><strong>Tipo de accesorio:</strong> Agujas para pluma</li>
  <li><strong>Contenido:</strong> 10 piezas</li>
  <li><strong>Presentación:</strong> Caja</li>
  <li><strong>Categoría:</strong> Material de curación</li>
</ul>
<h2>Características:</h2>
<p>Calibre 32 g x 4 mm</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué es BD Ultra-Fine?</h3>
<p>Es un agujas para pluma.</p>
<h3>¿Qué contenido tiene BD Ultra-Fine?</h3>
<p>Se presenta en una caja con 10 piezas.</p>
<h3>¿A qué categoría pertenece BD Ultra-Fine?</h3>
<p>Pertenece a la categoría Material de curación.</p>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué es BD Ultra-Fine?","acceptedAnswer":{"@type":"Answer","text":"Es un agujas para pluma."}},{"@type":"Question","name":"¿Qué contenido tiene BD Ultra-Fine?","acceptedAnswer":{"@type":"Answer","text":"Se presenta en una caja con 10 piezas."}},{"@type":"Question","name":"¿A qué categoría pertenece BD Ultra-Fine?","acceptedAnswer":{"@type":"Answer","text":"Pertenece a la categoría Material de curación."}}]}</script>
```

