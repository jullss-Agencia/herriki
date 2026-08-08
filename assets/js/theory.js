/* =========================================================
   PER · Apuntes de teoría de las 11 unidades
   ========================================================= */
window.PER_THEORY = {};

/* ---------- Piezas gráficas reutilizables ---------- */
var SVG_LATERAL = `
<figure>
<svg viewBox="0 0 500 190" role="img" aria-label="Marcas laterales IALA región A">
  <style>
    .lbl{font:600 11px system-ui,sans-serif;fill:currentColor}
    .sub{font:10px system-ui,sans-serif;fill:currentColor;opacity:.65}
    .out{stroke:currentColor;stroke-width:1;opacity:.9}
  </style>
  <!-- Babor: lata roja -->
  <g transform="translate(20,20)">
    <rect class="out" x="43" y="8" width="24" height="14" fill="#d32f2f"/>
    <rect class="out" x="39" y="30" width="32" height="62" fill="#d32f2f"/>
    <line x1="55" y1="22" x2="55" y2="30" class="out"/>
    <text class="lbl" x="55" y="112" text-anchor="middle">Babor</text>
    <text class="sub" x="55" y="126" text-anchor="middle">Rojo · cilindro</text>
    <text class="sub" x="55" y="139" text-anchor="middle">Luz roja</text>
    <text class="sub" x="55" y="152" text-anchor="middle">Se deja a babor</text>
  </g>
  <!-- Estribor: cónica verde -->
  <g transform="translate(140,20)">
    <polygon class="out" points="55,4 67,24 43,24" fill="#2e7d32"/>
    <polygon class="out" points="55,30 71,92 39,92" fill="#2e7d32"/>
    <text class="lbl" x="55" y="112" text-anchor="middle">Estribor</text>
    <text class="sub" x="55" y="126" text-anchor="middle">Verde · cono</text>
    <text class="sub" x="55" y="139" text-anchor="middle">Luz verde</text>
    <text class="sub" x="55" y="152" text-anchor="middle">Se deja a estribor</text>
  </g>
  <!-- Bifurcación: canal principal a estribor -->
  <g transform="translate(260,20)">
    <rect class="out" x="43" y="8" width="24" height="14" fill="#d32f2f"/>
    <rect class="out" x="39" y="30" width="32" height="62" fill="#d32f2f"/>
    <rect class="out" x="39" y="50" width="32" height="20" fill="#2e7d32"/>
    <line x1="55" y1="22" x2="55" y2="30" class="out"/>
    <text class="lbl" x="55" y="112" text-anchor="middle">Bifurcación</text>
    <text class="sub" x="55" y="126" text-anchor="middle">Rojo, banda verde</text>
    <text class="sub" x="55" y="139" text-anchor="middle">Gp D(2+1) R</text>
    <text class="sub" x="55" y="152" text-anchor="middle">Canal ppal. a estribor</text>
  </g>
  <!-- Bifurcación: canal principal a babor -->
  <g transform="translate(380,20)">
    <polygon class="out" points="55,4 67,24 43,24" fill="#2e7d32"/>
    <polygon class="out" points="55,30 71,92 39,92" fill="#2e7d32"/>
    <polygon class="out" points="49.7,50 60.3,50 65.5,70 44.5,70" fill="#d32f2f"/>
    <text class="lbl" x="55" y="112" text-anchor="middle">Bifurcación</text>
    <text class="sub" x="55" y="126" text-anchor="middle">Verde, banda roja</text>
    <text class="sub" x="55" y="139" text-anchor="middle">Gp D(2+1) V</text>
    <text class="sub" x="55" y="152" text-anchor="middle">Canal ppal. a babor</text>
  </g>
</svg>
<figcaption>Marcas laterales, región A. Se interpretan siempre en el <b>sentido convencional de balizamiento</b>: entrando a puerto, río o siguiendo el sentido de las agujas del reloj alrededor de los continentes.</figcaption>
</figure>`;

var SVG_CARDINAL = `
<figure>
<svg viewBox="0 0 484 210" role="img" aria-label="Marcas cardinales IALA">
  <style>
    .lbl{font:700 12px system-ui,sans-serif;fill:currentColor}
    .sub{font:10px system-ui,sans-serif;fill:currentColor;opacity:.7}
    .out{stroke:currentColor;stroke-width:1;opacity:.9}
  </style>
  <!-- Norte: conos arriba-arriba, negro sobre amarillo -->
  <g transform="translate(6,14)">
    <polygon class="out" points="34,2 44,18 24,18" fill="#111"/>
    <polygon class="out" points="34,20 44,36 24,36" fill="#111"/>
    <rect class="out" x="20" y="44" width="28" height="30" fill="#111"/>
    <rect class="out" x="20" y="74" width="28" height="30" fill="#f2c200"/>
    <text class="lbl" x="34" y="124" text-anchor="middle">NORTE</text>
    <text class="sub" x="34" y="140" text-anchor="middle">Negro / Amarillo</text>
    <text class="sub" x="34" y="154" text-anchor="middle">Ce. continuo</text>
    <text class="sub" x="34" y="168" text-anchor="middle">Pasar por el N</text>
  </g>
  <!-- Este: conos base con base, negro-amarillo-negro -->
  <g transform="translate(122,14)">
    <polygon class="out" points="34,2 44,18 24,18" fill="#111"/>
    <polygon class="out" points="24,20 44,20 34,36" fill="#111"/>
    <rect class="out" x="20" y="44" width="28" height="20" fill="#111"/>
    <rect class="out" x="20" y="64" width="28" height="20" fill="#f2c200"/>
    <rect class="out" x="20" y="84" width="28" height="20" fill="#111"/>
    <text class="lbl" x="34" y="124" text-anchor="middle">ESTE</text>
    <text class="sub" x="34" y="140" text-anchor="middle">N / Amarillo / N</text>
    <text class="sub" x="34" y="154" text-anchor="middle">Ce(3) 10s</text>
    <text class="sub" x="34" y="168" text-anchor="middle">Pasar por el E</text>
  </g>
  <!-- Sur: conos abajo-abajo, amarillo sobre negro -->
  <g transform="translate(238,14)">
    <polygon class="out" points="24,2 44,2 34,18" fill="#111"/>
    <polygon class="out" points="24,20 44,20 34,36" fill="#111"/>
    <rect class="out" x="20" y="44" width="28" height="30" fill="#f2c200"/>
    <rect class="out" x="20" y="74" width="28" height="30" fill="#111"/>
    <text class="lbl" x="34" y="124" text-anchor="middle">SUR</text>
    <text class="sub" x="34" y="140" text-anchor="middle">Amarillo / Negro</text>
    <text class="sub" x="34" y="154" text-anchor="middle">Ce(6)+D.L. 15s</text>
    <text class="sub" x="34" y="168" text-anchor="middle">Pasar por el S</text>
  </g>
  <!-- Oeste: conos punta con punta (copa), amarillo-negro-amarillo -->
  <g transform="translate(354,14)">
    <polygon class="out" points="24,2 44,2 34,18" fill="#111"/>
    <polygon class="out" points="34,20 44,36 24,36" fill="#111"/>
    <rect class="out" x="20" y="44" width="28" height="20" fill="#f2c200"/>
    <rect class="out" x="20" y="64" width="28" height="20" fill="#111"/>
    <rect class="out" x="20" y="84" width="28" height="20" fill="#f2c200"/>
    <text class="lbl" x="34" y="124" text-anchor="middle">OESTE</text>
    <text class="sub" x="34" y="140" text-anchor="middle">A / Negro / A</text>
    <text class="sub" x="34" y="154" text-anchor="middle">Ce(9) 15s</text>
    <text class="sub" x="34" y="168" text-anchor="middle">Pasar por el W</text>
  </g>
</svg>
<figcaption>Las marcas cardinales indican <b>por dónde hay que pasar</b>: una cardinal Norte se rebasa por el norte. Los conos “apuntan” a la banda negra y el número de centelleos sigue la esfera del reloj (3 = E, 6 = S, 9 = W).</figcaption>
</figure>`;

var SVG_OTRAS = `
<figure>
<svg viewBox="0 0 540 195" role="img" aria-label="Otras marcas IALA">
  <style>
    .lbl{font:700 11px system-ui,sans-serif;fill:currentColor}
    .sub{font:10px system-ui,sans-serif;fill:currentColor;opacity:.7}
    .out{stroke:currentColor;stroke-width:1;opacity:.9}
  </style>
  <!-- Peligro aislado -->
  <g transform="translate(6,14)">
    <circle class="out" cx="65" cy="12" r="8" fill="#111"/>
    <circle class="out" cx="65" cy="30" r="8" fill="#111"/>
    <rect class="out" x="51" y="44" width="28" height="60" fill="#111"/>
    <rect class="out" x="51" y="64" width="28" height="16" fill="#d32f2f"/>
    <text class="lbl" x="65" y="122" text-anchor="middle">Peligro aislado</text>
    <text class="sub" x="65" y="137" text-anchor="middle">Negro, bandas rojas</text>
    <text class="sub" x="65" y="150" text-anchor="middle">2 esferas negras</text>
    <text class="sub" x="65" y="163" text-anchor="middle">Gp D(2) blanca</text>
  </g>
  <!-- Aguas navegables -->
  <g transform="translate(136,14)">
    <circle class="out" cx="65" cy="24" r="10" fill="#d32f2f"/>
    <rect class="out" x="51" y="44" width="28" height="60" fill="#fff"/>
    <rect class="out" x="51" y="44" width="7" height="60" fill="#d32f2f"/>
    <rect class="out" x="65" y="44" width="7" height="60" fill="#d32f2f"/>
    <text class="lbl" x="65" y="122" text-anchor="middle">Aguas navegables</text>
    <text class="sub" x="65" y="137" text-anchor="middle">Franjas rojas y blancas</text>
    <text class="sub" x="65" y="150" text-anchor="middle">Esfera roja</text>
    <text class="sub" x="65" y="163" text-anchor="middle">Iso, Oc, D.L.10s o Mo(A)</text>
  </g>
  <!-- Marca especial -->
  <g transform="translate(266,14)">
    <path class="out" d="M57 14 L73 30 M73 14 L57 30" stroke="#f2c200" stroke-width="4" fill="none"/>
    <rect class="out" x="51" y="44" width="28" height="60" fill="#f2c200"/>
    <text class="lbl" x="65" y="122" text-anchor="middle">Marca especial</text>
    <text class="sub" x="65" y="137" text-anchor="middle">Amarilla, aspa amarilla</text>
    <text class="sub" x="65" y="150" text-anchor="middle">Luz amarilla</text>
    <text class="sub" x="65" y="163" text-anchor="middle">No delimita canal</text>
  </g>
  <!-- Nuevo peligro -->
  <g transform="translate(396,14)">
    <path class="out" d="M57 14 L73 30 M73 14 L57 30" stroke="#f2c200" stroke-width="4" fill="none"/>
    <rect class="out" x="51" y="44" width="28" height="60" fill="#f2c200"/>
    <rect class="out" x="51" y="44" width="7" height="60" fill="#1565c0"/>
    <rect class="out" x="65" y="44" width="7" height="60" fill="#1565c0"/>
    <text class="lbl" x="65" y="122" text-anchor="middle">Nuevo peligro</text>
    <text class="sub" x="65" y="137" text-anchor="middle">Azul y amarillo vertical</text>
    <text class="sub" x="65" y="150" text-anchor="middle">Aspa amarilla</text>
    <text class="sub" x="65" y="163" text-anchor="middle">Alt. azul/amarilla</text>
  </g>
</svg>
<figcaption>Marcas de peligro aislado, aguas navegables, especiales y de nuevos peligros (esta última se usa para señalar peligros recién descubiertos, como un pecio).</figcaption>
</figure>`;

var SVG_SECTORES = `
<figure>
<svg viewBox="0 0 360 275" role="img" aria-label="Sectores de las luces de navegación">
  <style>
    .lbl{font:600 10px system-ui,sans-serif;fill:currentColor}
    .sub{font:10px system-ui,sans-serif;fill:currentColor;opacity:.75}
    .hull{fill:none;stroke:currentColor;stroke-width:1.6}
    .ax{stroke:currentColor;stroke-width:.6;opacity:.35;stroke-dasharray:3 3}
  </style>
  <!-- sectores dibujados alrededor de un barco visto desde arriba, proa arriba -->
  <g transform="translate(180,118)">
    <!-- luz de costado babor: 112,5° desde la proa hacia babor -->
    <path d="M0,0 L0,-95 A95,95 0 0,0 -87.8,36.3 Z" fill="#d32f2f" opacity=".32"/>
    <!-- luz de costado estribor -->
    <path d="M0,0 L0,-95 A95,95 0 0,1 87.8,36.3 Z" fill="#2e7d32" opacity=".32"/>
    <!-- luz de alcance: 135° centrada en la popa -->
    <path d="M0,0 L-87.8,36.3 A95,95 0 0,0 87.8,36.3 Z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width=".5"/>
    <line class="ax" x1="0" y1="-108" x2="0" y2="108"/>
    <line class="ax" x1="-108" y1="0" x2="108" y2="0"/>
    <!-- casco -->
    <path class="hull" d="M0,-34 C10,-20 13,6 10,30 L-10,30 C-13,6 -10,-20 0,-34 Z"/>
    <text class="lbl" x="-60" y="-50" text-anchor="middle">112,5°</text>
    <text class="lbl" x="60" y="-50" text-anchor="middle">112,5°</text>
    <text class="lbl" x="0" y="72" text-anchor="middle">135°</text>
    <text class="lbl" x="0" y="-101" text-anchor="middle">PROA</text>
  </g>
  <text class="sub" x="12" y="248">Costado babor: <tspan fill="#d32f2f">rojo</tspan>, 112,5°</text>
  <text class="sub" x="12" y="264">Costado estribor: <tspan fill="#2e7d32">verde</tspan>, 112,5°</text>
  <text class="sub" x="205" y="248">Alcance: blanca, 135°</text>
  <text class="sub" x="205" y="264">Tope: blanca, 225°</text>
</svg>
<figcaption>Sectores de visibilidad. La luz de tope (225°) cubre exactamente lo mismo que las dos luces de costado juntas: de proa hasta 22,5° a popa del través de cada banda. Tope + alcance = 360°.</figcaption>
</figure>`;

/* =========================================================
   UT1 · NOMENCLATURA NÁUTICA
   ========================================================= */
window.PER_THEORY.ut01 = `
<p>Esta unidad es puro vocabulario. No hay que razonar nada: hay que <b>reconocer la palabra</b>. Son 4 preguntas del examen y son las más fáciles de asegurar.</p>

<h3>1. Dimensiones del buque</h3>
<div class="tablewrap"><table>
<thead><tr><th>Término</th><th>Definición</th></tr></thead>
<tbody>
<tr><td><b>Eslora total</b></td><td>Longitud máxima del casco de proa a popa, sin contar apéndices (bauprés, plataformas de baño, púlpitos).</td></tr>
<tr><td><b>Eslora de flotación</b></td><td>Longitud del casco medida en la línea de flotación.</td></tr>
<tr><td><b>Manga</b></td><td>Anchura máxima del barco, medida en la cuaderna maestra.</td></tr>
<tr><td><b>Puntal</b></td><td>Altura desde la quilla hasta la cubierta, medida en el costado.</td></tr>
<tr><td><b>Calado</b></td><td>Distancia vertical desde la línea de flotación hasta el punto más bajo de la quilla. Es lo que el barco “mete” en el agua.</td></tr>
<tr><td><b>Francobordo</b></td><td>Distancia desde la línea de flotación hasta la cubierta. <b>Puntal = calado + francobordo.</b></td></tr>
<tr><td><b>Desplazamiento</b></td><td>Peso del barco = peso del volumen de agua que desaloja (principio de Arquímedes). Se mide en toneladas.</td></tr>
<tr><td><b>Arqueo</b></td><td>Volumen interior del barco, en unidades de arqueo (GT). No es un peso.</td></tr>
<tr><td><b>Porte</b></td><td>Peso máximo de carga que puede transportar.</td></tr>
</tbody></table></div>

<div class="keybox"><p><b>Truco de examen:</b> puntal, calado y francobordo se miden en <b>vertical</b>. El puntal es la suma de los otros dos.</p></div>

<h3>2. Partes del casco</h3>
<ul>
<li><b>Proa:</b> parte delantera. <b>Popa:</b> parte trasera.</li>
<li><b>Babor:</b> banda izquierda mirando a proa (luz <b>roja</b>). <b>Estribor:</b> banda derecha (luz <b>verde</b>).</li>
<li><b>Amuras:</b> zonas curvas del costado próximas a la proa. <b>Aletas:</b> las próximas a la popa.</li>
<li><b>Través:</b> dirección perpendicular a la línea proa-popa (marcación 90°).</li>
<li><b>Obra viva</b> (o carena): parte del casco sumergida. <b>Obra muerta</b>: la que queda por encima de la flotación.</li>
<li><b>Línea de flotación:</b> línea que separa obra viva de obra muerta.</li>
<li><b>Quilla:</b> pieza longitudinal más baja, la “columna vertebral” del barco.</li>
<li><b>Roda:</b> pieza que continúa la quilla por proa. <b>Codaste:</b> la que la continúa por popa.</li>
<li><b>Cuadernas:</b> “costillas” transversales. <b>Cuaderna maestra:</b> la de mayor manga.</li>
<li><b>Baos:</b> refuerzos transversales que soportan la cubierta. <b>Varengas:</b> refuerzos transversales en el fondo.</li>
<li><b>Mamparos:</b> tabiques verticales que dividen el interior; los estancos aumentan la seguridad.</li>
<li><b>Sentina:</b> parte más baja del interior donde se acumula el agua.</li>
<li><b>Regala:</b> borde superior del costado. <b>Candeleros</b> y <b>guardamancebos</b>: los “barandillas” de seguridad de cubierta.</li>
<li><b>Imbornales:</b> aberturas que evacuan al mar el agua embarcada en cubierta o en la bañera.</li>
<li><b>Espejo de popa:</b> superficie plana de la popa. <b>Bañera:</b> zona hundida de cubierta desde donde se gobierna.</li>
<li><b>Piques</b> de proa y de popa: compartimentos extremos, normalmente estancos.</li>
</ul>

<h3>3. Timón y propulsión</h3>
<ul>
<li><b>Pala:</b> superficie plana del timón que actúa sobre el agua.</li>
<li><b>Mecha:</b> eje vertical sobre el que gira el timón. <b>Limera:</b> orificio del casco por donde pasa la mecha.</li>
<li><b>Caña</b> o <b>rueda</b>: elemento con el que se gobierna. Con caña, el barco cae hacia el lado <b>contrario</b> al que la movemos.</li>
<li><b>Hélice:</b> propulsor. El <b>paso</b> es la distancia teórica que avanzaría en una vuelta completa.</li>
<li><b>Eje</b>, <b>bocina</b> (pasa el eje por el casco) y <b>arbotante</b> (soporte exterior del eje).</li>
<li><b>Hélice de paso a la derecha:</b> gira en sentido horario vista desde popa marchando avante.</li>
</ul>

<h3>4. Aparejo de un velero</h3>
<ul>
<li><b>Jarcia firme:</b> cables fijos que sujetan el palo — <b>obenques</b> (transversales), <b>stay</b> o estay de proa, <b>burdas</b> y <b>backstay</b> (a popa), <b>crucetas</b>.</li>
<li><b>Jarcia de labor:</b> cabos que se manejan — <b>drizas</b> (izan velas), <b>escotas</b> (cazan velas), <b>amantillo</b> (sostiene la botavara), <b>contra</b> (tira de la botavara hacia abajo).</li>
<li><b>Palo</b> o mástil, <b>botavara</b> (horizontal, en el pie de la mayor), <b>tangón</b> (para el spinnaker).</li>
<li>Partes de una vela: <b>grátil</b> (borde de proa), <b>baluma</b> (borde de popa), <b>pujamen</b> (borde inferior), <b>puños</b> de driza (arriba), de amura (abajo-proa) y de escota (abajo-popa).</li>
<li><b>Rizos:</b> sistema para reducir superficie vélica cuando aumenta el viento.</li>
<li>Velas: <b>mayor</b>, <b>foque</b>, <b>génova</b>, <b>spinnaker</b>, <b>trinquetilla</b>, <b>tormentín</b> (vela pequeña de mal tiempo).</li>
</ul>

<h3>5. Movimientos del barco</h3>
<div class="tablewrap"><table>
<thead><tr><th>Movimiento</th><th>Eje</th><th>Descripción</th></tr></thead>
<tbody>
<tr><td><b>Balance</b></td><td>Longitudinal</td><td>Oscilación de banda a banda (babor–estribor).</td></tr>
<tr><td><b>Cabeceo</b></td><td>Transversal</td><td>Oscilación de proa a popa.</td></tr>
<tr><td><b>Guiñada</b></td><td>Vertical</td><td>Desvío del rumbo a un lado y a otro.</td></tr>
<tr><td><b>Arfada</b></td><td>Vertical</td><td>Movimiento de subida y bajada del barco en conjunto.</td></tr>
<tr><td><b>Deriva</b></td><td>—</td><td>Desplazamiento lateral producido por la <b>corriente</b>.</td></tr>
<tr><td><b>Abatimiento</b></td><td>—</td><td>Desplazamiento lateral producido por el <b>viento</b>.</td></tr>
</tbody></table></div>

<h3>6. Vocabulario de a bordo</h3>
<ul>
<li><b>Avante</b>: hacia adelante. <b>Atrás</b>: marcha atrás. <b>Adrizado</b>: barco vertical, sin escora.</li>
<li><b>Escora:</b> inclinación transversal. <b>Asiento:</b> diferencia entre el calado de proa y el de popa.</li>
<li><b>Barlovento:</b> la banda por donde viene el viento. <b>Sotavento:</b> la contraria.</li>
<li><b>Orzar:</b> acercar la proa al viento. <b>Arribar</b> (o derivar): alejar la proa del viento.</li>
<li><b>Zafarrancho</b>, <b>zafar</b> (soltar/liberar), <b>arriar</b> (bajar), <b>izar</b> (subir), <b>cazar</b> (tensar una escota), <b>lascar</b> o <b>amollar</b> (soltar escota).</li>
<li><b>Adujar:</b> recoger un cabo en vueltas ordenadas. <b>Tomar rizos:</b> reducir vela.</li>
</ul>
`;

/* =========================================================
   UT2 · ELEMENTOS DE AMARRE Y FONDEO
   ========================================================= */
window.PER_THEORY.ut02 = `
<p>Solo 2 preguntas en el examen, pero son de respuesta muy directa: nombres de cabos, de nudos, partes del ancla y reglas prácticas de fondeo.</p>

<h3>1. Cabos: partes y materiales</h3>
<ul>
<li><b>Firme:</b> la parte del cabo que trabaja o que está fija.</li>
<li><b>Chicote:</b> cada uno de los extremos del cabo.</li>
<li><b>Seno:</b> la curva que forma un cabo cuando no está tenso.</li>
<li><b>Gaza:</b> lazo u ojal hecho en el extremo del cabo.</li>
<li><b>Falcaceadura:</b> ligada en el chicote para que no se descolche.</li>
<li><b>Mena:</b> grosor del cabo (su diámetro o perímetro, según el sistema).</li>
</ul>
<div class="tablewrap"><table>
<thead><tr><th>Material</th><th>Características</th></tr></thead>
<tbody>
<tr><td><b>Nailon (poliamida)</b></td><td>Muy elástico y resistente. Ideal para <b>amarras y fondeo</b> porque absorbe tirones. Se hunde.</td></tr>
<tr><td><b>Poliéster</b></td><td>Poco elástico, resistente al sol. Ideal para <b>jarcia de labor</b> (drizas y escotas). Se hunde.</td></tr>
<tr><td><b>Polipropileno</b></td><td><b>Flota</b>. Barato pero se degrada con el sol. Se usa para guías y cabos de rescate.</td></tr>
<tr><td>Fibras naturales (cáñamo, esparto)</td><td>Se pudren y pierden resistencia al mojarse. En desuso.</td></tr>
</tbody></table></div>

<h3>2. Nudos que hay que conocer</h3>
<ul>
<li><b>As de guía:</b> hace una gaza fija que no corre ni se aprieta. El nudo más útil a bordo (rescate de un hombre al agua, amarrar a un noray).</li>
<li><b>Ballestrinque:</b> para dar vuelta a un poste, candelero o defensa. Rápido, pero se afloja si el tiro no es constante.</li>
<li><b>Nudo llano (o de rizo):</b> une dos cabos del <b>mismo</b> grosor. Sirve para tomar rizos.</li>
<li><b>Nudo de escota (o de tejedor):</b> une dos cabos de <b>distinto</b> grosor.</li>
<li><b>Vuelta de rezón (o de ancla):</b> para hacer firme un cabo al arganeo de un ancla.</li>
<li><b>Cote</b> y <b>vuelta mordida</b>: refuerzos para asegurar otros nudos.</li>
<li><b>Nudo de ocho:</b> nudo de tope, evita que un cabo se escape por un motón.</li>
<li><b>Margarita:</b> acorta un cabo sin cortarlo, o aísla una zona deteriorada.</li>
</ul>

<h3>3. Amarras y elementos de amarre</h3>
<ul>
<li><b>Largo:</b> amarra que sale hacia proa desde la proa (o hacia popa desde la popa); sujeta el barco longitudinalmente.</li>
<li><b>Través:</b> amarra perpendicular al muelle; mantiene el barco arrimado.</li>
<li><b>Spring (o esprín):</b> amarra cruzada que impide el movimiento avante/atrás. Es la clave para atracar y desatracar.</li>
<li><b>Codera:</b> amarra dada desde la popa hacia el muelle o a un muerto.</li>
<li><b>Bita / bolardo / noray:</b> puntos fijos del muelle donde se hace firme la amarra.</li>
<li><b>Cornamusa:</b> pieza de a bordo, en forma de T, para hacer firme un cabo.</li>
<li><b>Gatera</b> y <b>guía</b>: aberturas por donde pasan las amarras.</li>
<li><b>Defensas:</b> protegen el costado del roce con el muelle u otro barco.</li>
</ul>

<h3>4. El ancla y el equipo de fondeo</h3>
<p>Partes de un ancla tipo almirantazgo: <b>arganeo</b> (anilla donde se hace firme la cadena), <b>caña</b> (cuerpo central), <b>cepo</b> (barra transversal que la obliga a morder), <b>brazos</b>, <b>uñas</b> y <b>mapas</b> (las palas triangulares).</p>
<div class="tablewrap"><table>
<thead><tr><th>Tipo</th><th>Uso</th></tr></thead>
<tbody>
<tr><td><b>Almirantazgo</b></td><td>Clásica, con cepo. Agarra bien en casi todos los fondos pero es incómoda de estibar.</td></tr>
<tr><td><b>Danforth</b></td><td>Ligera y plana. Excelente en <b>arena y fango</b>, mala en roca y alga.</td></tr>
<tr><td><b>Arado o CQR</b></td><td>Muy usada en recreo. Buena en arena y fango, se reengancha bien si abate.</td></tr>
<tr><td><b>Bruce</b></td><td>Agarre rápido, buena polivalencia.</td></tr>
<tr><td><b>Rezón</b></td><td>Ancla pequeña de 4 o 5 uñas, sin cepo. Para embarcaciones menores y fondos de roca.</td></tr>
</tbody></table></div>
<p>Otros elementos: <b>cadena</b> y <b>calabrote</b> (línea de fondeo), <b>grillete</b> (une cadena y ancla), <b>molinete</b> (maquinilla que vira la cadena), <b>escobén</b> (orificio de cubierta por donde entra la cadena), <b>caja de cadenas</b>, <b>boza</b> (cabo que sujeta la cadena para que no trabaje el molinete), <b>orinque</b> (cabo desde la cruz del ancla hasta un <b>boyarín</b> en superficie, para recuperarla si se enroca).</p>

<h3>5. Cómo fondear</h3>
<ol>
<li>Elegir un fondeadero abrigado del viento y la mar prevista, con buena tenida (arena o fango mejor que roca o alga) y sin cables ni tuberías submarinas.</li>
<li>Aproximarse <b>proa al viento</b> o a la corriente y parar la arrancada.</li>
<li>Largar el ancla con el barco parado o con muy poca arrancada atrás. Nunca “tirarla” con arrancada avante.</li>
<li>Filar la cadena mientras el barco cae hacia atrás, hasta la longitud necesaria.</li>
<li>Comprobar que ha <b>agarrado</b> tomando marcaciones o enfilaciones en tierra, o dando atrás con el motor.</li>
</ol>
<div class="keybox">
<p><b>Longitud de fondeo (regla práctica):</b></p>
<ul style="margin-bottom:0">
<li>Con <b>cadena</b>: unas <b>3 veces</b> la profundidad.</li>
<li>Con <b>cabo</b> o línea mixta: unas <b>5 veces</b> la profundidad.</li>
<li>Con mal tiempo, siempre más. La profundidad a usar es la sonda <b>más</b> la altura del francobordo y <b>más</b> la marea prevista.</li>
</ul>
</div>
<p><b>Garrear</b> es que el ancla no sujeta y el barco se desplaza arrastrándola. Se detecta porque cambian las marcaciones a tierra. Solución: filar más cadena y, si no basta, levar y volver a fondear en otro sitio.</p>
<p>El <b>círculo de borneo</b> es la superficie que barre el barco al girar sobre su ancla con el viento o la corriente. Hay que asegurarse de que en ese círculo no hay peligros ni otros barcos.</p>
`;

/* =========================================================
   UT3 · SEGURIDAD EN LA MAR
   ========================================================= */
window.PER_THEORY.ut03 = `
<p>4 preguntas del examen. Mezcla conceptos de estabilidad, material de seguridad obligatorio y prevención.</p>

<h3>1. Estabilidad</h3>
<ul>
<li><b>Centro de gravedad (G):</b> punto donde se considera aplicado el peso total del barco. Actúa hacia abajo.</li>
<li><b>Centro de carena (C):</b> centro geométrico del volumen sumergido. Es donde actúa el <b>empuje</b>, hacia arriba. Se desplaza cuando el barco escora.</li>
<li><b>Metacentro (M):</b> punto de corte de la vertical del empuje con el plano de crujía al escorar.</li>
<li><b>Altura metacéntrica (GM):</b> distancia entre G y M. Es el indicador de estabilidad.</li>
</ul>
<div class="keybox">
<p><b>Regla de oro:</b> si <b>M está por encima de G</b> el barco tiene estabilidad positiva y se adriza solo. Si G sube por encima de M, la estabilidad es negativa y el barco vuelca.</p>
<p style="margin-bottom:0">Bajar pesos (lastre, motor, depósitos abajo) <b>baja G</b> y aumenta la estabilidad. Subir pesos a cubierta o al palo la reduce.</p>
</div>
<ul>
<li><b>Barco duro:</b> mucha GM. Se adriza bruscamente, con balances cortos e incómodos.</li>
<li><b>Barco blando:</b> poca GM. Balances lentos y amplios, más cómodos pero con menos margen de seguridad.</li>
<li><b>Superficies libres:</b> el agua suelta en sentina o en un tanque medio lleno se corre a la banda de la escora y <b>reduce</b> la estabilidad. Por eso hay que achicar y llevar los tanques llenos o vacíos.</li>
</ul>

<h3>2. Estanqueidad y prevención de vías de agua</h3>
<ul>
<li>Revisar <b>grifos de fondo</b>, pasacascos y abrazaderas: son el origen más frecuente de una vía de agua.</li>
<li>Mantener limpios los <b>imbornales</b> y desagües de bañera.</li>
<li>Cerrar escotillas y portillos con mal tiempo.</li>
<li>Llevar <b>tapones de madera cónicos</b> junto a cada pasacascos.</li>
<li>Achique: bomba de achique (eléctrica o manual), baldes y la propia bomba del motor de refrigeración como recurso de emergencia.</li>
<li>Ante una vía de agua: <b>localizarla</b>, taponarla, achicar, dar aviso y, si procede, dar avante para “sacarla” del agua o navegar amurado a la banda contraria.</li>
</ul>

<h3>3. Prevención y lucha contra incendios</h3>
<div class="tablewrap"><table>
<thead><tr><th>Clase</th><th>Material</th><th>Agente adecuado</th></tr></thead>
<tbody>
<tr><td><b>A</b></td><td>Sólidos (madera, tela, papel)</td><td>Agua, espuma, polvo</td></tr>
<tr><td><b>B</b></td><td>Líquidos inflamables (combustible, aceite)</td><td>Espuma, polvo, CO₂ — <b>nunca agua a chorro</b></td></tr>
<tr><td><b>C</b></td><td>Gases</td><td>Polvo. Lo primero es cortar el suministro</td></tr>
<tr><td><b>D</b></td><td>Metales</td><td>Polvos especiales</td></tr>
<tr><td><b>Eléctricos</b></td><td>Cuadros e instalación</td><td>CO₂ o polvo. Cortar corriente. <b>Nunca agua</b></td></tr>
</tbody></table></div>
<p>El fuego necesita <b>combustible + oxígeno + calor</b> (triángulo del fuego). Se apaga eliminando uno de los tres: sofocación, enfriamiento o aislamiento del combustible.</p>
<div class="warnbox"><p>Precauciones con el <b>gas</b>: las botellas van en un cofre estanco con desagüe al exterior, porque el butano y el propano son <b>más pesados que el aire</b> y se acumulan en la sentina. Con el <b>combustible</b>: parar el motor al repostar, no fumar, cerrar aberturas y ventilar la cámara antes de arrancar.</p></div>

<h3>4. Zonas de navegación</h3>
<p>El material de seguridad exigible depende de la zona en la que la embarcación esté autorizada a navegar:</p>
<div class="tablewrap"><table>
<thead><tr><th>Zona</th><th>Alcance</th></tr></thead>
<tbody>
<tr><td><b>1</b></td><td>Navegación ilimitada</td></tr>
<tr><td><b>2</b></td><td>Hasta 60 millas de la costa</td></tr>
<tr><td><b>3</b></td><td>Hasta 25 millas de la costa</td></tr>
<tr><td><b>4</b></td><td>Hasta 12 millas de la costa</td></tr>
<tr><td><b>5</b></td><td>Hasta 5 millas de un abrigo</td></tr>
<tr><td><b>6</b></td><td>Hasta 2 millas de un abrigo</td></tr>
<tr><td><b>7</b></td><td>Aguas protegidas en general</td></tr>
</tbody></table></div>
<p>El <b>PER</b> habilita para navegar hasta <b>12 millas</b> de la costa, es decir, hasta zona <b>4</b>.</p>

<h3>5. Material de seguridad</h3>
<ul>
<li><b>Chalecos salvavidas:</b> uno por persona a bordo, homologados. Los de niños deben ser de talla adecuada.</li>
<li><b>Aros salvavidas</b> con rabiza y luz de encendido automático.</li>
<li><b>Arnés y línea de vida:</b> obligatorio su uso con mal tiempo o navegando de noche en solitario.</li>
<li><b>Balsa salvavidas:</b> obligatoria en las zonas más alejadas. Debe revisarse periódicamente y estibarse en un lugar de zafado rápido.</li>
<li><b>Señales pirotécnicas:</b>
  <ul>
  <li><b>Cohetes con luz roja y paracaídas:</b> visibles a gran distancia, para pedir socorro.</li>
  <li><b>Bengalas de mano rojas:</b> para señalar la posición al que ya se acerca.</li>
  <li><b>Señales fumígenas naranjas:</b> flotantes, para uso diurno y para que el helicóptero vea el viento.</li>
  </ul>
  Caducan y deben reponerse.</li>
<li><b>Radiobaliza EPIRB (406 MHz):</b> transmite la alerta vía satélite (COSPAS-SARSAT) con la identidad del barco y su posición. Con <b>zafa hidrostática</b> se libera y se activa sola al hundirse el barco (a unos 4 m de profundidad).</li>
<li><b>Respondedor de radar (SART):</b> al ser interrogado por un radar de 9 GHz genera una serie de puntos en la pantalla del buque que busca.</li>
<li><b>Reflector de radar:</b> lo más alto posible; mejora enormemente el eco de una embarcación de fibra o madera.</li>
<li><b>Espejo de señales, linterna estanca, bocina, código de banderas, botiquín, extintores, bomba de achique, baldes con rabiza, ancla y cabo, luces de navegación, compás, cartas y libro de instrucciones.</b></li>
</ul>
`;

/* =========================================================
   UT4 · LEGISLACIÓN
   ========================================================= */
window.PER_THEORY.ut04 = `
<p>2 preguntas en el examen. Lo más preguntado son las <b>atribuciones del PER</b>, la documentación y las limitaciones de velocidad cerca de la costa.</p>

<h3>1. Atribuciones del título de PER</h3>
<div class="keybox">
<p>El <b>Patrón de Embarcación de Recreo</b> habilita, con carácter general, para el gobierno de embarcaciones de recreo de hasta <b>15 metros de eslora</b>, con navegación hasta <b>12 millas</b> de la costa (o entre islas dentro de ese límite), y para el gobierno de <b>motos náuticas</b>.</p>
<p style="margin-bottom:0">Ampliaciones:</p>
<ul style="margin-bottom:0">
<li>Realizando <b>prácticas de navegación</b> complementarias (24 horas), se amplía a embarcaciones de hasta <b>24 metros</b> y a la navegación <b>entre las islas Baleares</b>.</li>
<li>Realizando el <b>módulo de vela</b>, habilita también para el gobierno de embarcaciones de vela.</li>
</ul>
</div>
<p>Otros títulos, de menor a mayor: <b>Licencia de navegación</b> (hasta 6 m, 2 millas), <b>Patrón para Navegación Básica (PNB)</b> (hasta 8 m, 5 millas), <b>PER</b>, <b>Patrón de Yate</b> (hasta 24 m, 150 millas) y <b>Capitán de Yate</b> (sin límite de eslora ni distancia).</p>

<h3>2. Listas de matrícula</h3>
<ul>
<li><b>Lista 6ª:</b> embarcaciones de recreo dedicadas a <b>alquiler o explotación comercial</b> (chárter).</li>
<li><b>Lista 7ª:</b> embarcaciones de recreo de <b>uso particular</b>, sin ánimo de lucro.</li>
</ul>
<p>El nombre de la embarcación y el número de matrícula deben ir marcados en el casco. La matrícula tiene la forma <code>7ª-BA-2-345-24</code>: lista, provincia marítima, distrito, número de orden y año.</p>

<h3>3. Documentación a bordo</h3>
<ul>
<li><b>Certificado de Registro Español</b> (hoja de asiento o certificado de matrícula).</li>
<li><b>Certificado de navegabilidad</b>, en vigor tras las inspecciones periódicas.</li>
<li><b>Póliza del seguro obligatorio</b> de responsabilidad civil y recibo pagado.</li>
<li><b>Licencia de estación de barco</b>, si lleva equipos radioeléctricos.</li>
<li><b>Título del patrón</b> y, si procede, certificado de operador de radio.</li>
<li><b>Rol o despacho</b>, según el caso, y el <b>libro de registro</b> en lista 6ª.</li>
</ul>

<h3>4. Marcado CE y categorías de diseño</h3>
<div class="tablewrap"><table>
<thead><tr><th>Categoría</th><th>Navegación</th><th>Viento</th><th>Altura significativa de ola</th></tr></thead>
<tbody>
<tr><td><b>A — Oceánica</b></td><td>Alta mar</td><td>Más de fuerza 8</td><td>Más de 4 m</td></tr>
<tr><td><b>B — En alta mar</b></td><td>Alta mar próxima</td><td>Hasta fuerza 8</td><td>Hasta 4 m</td></tr>
<tr><td><b>C — En aguas costeras</b></td><td>Costera, bahías, estuarios</td><td>Hasta fuerza 6</td><td>Hasta 2 m</td></tr>
<tr><td><b>D — En aguas protegidas</b></td><td>Aguas abrigadas</td><td>Hasta fuerza 4</td><td>Hasta 0,3 m</td></tr>
</tbody></table></div>

<h3>5. Limitaciones de navegación cerca de la costa</h3>
<div class="warnbox">
<ul style="margin-bottom:0">
<li>En los <b>200 primeros metros</b> desde las <b>playas</b> y en los <b>50 primeros metros</b> del <b>resto de la costa</b>, la velocidad máxima es de <b>3 nudos</b>.</li>
<li>Dentro de una <b>zona de baño balizada</b> está <b>prohibida</b> la navegación y el fondeo.</li>
<li>En los <b>canales de acceso</b> balizados (boyas cónicas amarillas) la velocidad máxima es de <b>3 nudos</b> y hay que entrar y salir perpendicularmente a la playa.</li>
<li>Está prohibido <b>varar</b> en playas y practicar esquí náutico o motos de agua dentro de esas zonas.</li>
</ul>
</div>

<h3>6. Protección del medio marino (MARPOL)</h3>
<ul>
<li><b>Prohibido en todo momento y en cualquier lugar</b> arrojar al mar <b>plásticos</b>, cabos sintéticos, redes y bolsas de basura.</li>
<li><b>Hidrocarburos:</b> prohibido descargar mezclas oleosas. Hay que llevar las aguas de sentina contaminadas a puerto.</li>
<li><b>Aguas sucias (negras):</b> solo pueden descargarse fuera de las distancias que marque la norma y con el barco en marcha; en puertos y zonas protegidas, nunca. Lo correcto es llevar tanque de retención.</li>
<li>En <b>reservas marinas</b> y espacios protegidos suele estar limitado o prohibido el fondeo, la pesca y el buceo sin autorización.</li>
<li>Está prohibido el uso de pinturas antiincrustantes con TBT.</li>
</ul>

<h3>7. Salvamento y organismos</h3>
<ul>
<li><b>Salvamento Marítimo (SASEMAR)</b> coordina la búsqueda y el rescate desde los <b>Centros de Coordinación de Salvamento (CCS)</b>. Teléfono <b>900 202 202</b>.</li>
<li>La <b>Dirección General de la Marina Mercante (DGMM)</b> depende del ministerio competente y es quien regula las titulaciones náuticas de recreo.</li>
<li>Las <b>Capitanías Marítimas</b> son la administración marítima en cada puerto.</li>
<li>Teléfono general de emergencias: <b>112</b>. Canal de socorro en VHF: <b>canal 16</b>.</li>
</ul>
`;

/* =========================================================
   UT5 · BALIZAMIENTO
   ========================================================= */
window.PER_THEORY.ut05 = `
<div class="warnbox"><p><b>Materia eliminatoria.</b> Son 5 preguntas y solo se permiten <b>2 errores</b>. Hay que llevarla perfecta: es memorización pura y siempre caen las mismas cosas.</p></div>

<h3>1. El sistema IALA</h3>
<p>El sistema de balizamiento marítimo de la IALA divide el mundo en dos regiones. La diferencia está <b>solo en el color de las marcas laterales</b>:</p>
<ul>
<li><b>Región A</b> (Europa, África, Asia, Australia): babor <b>rojo</b>, estribor <b>verde</b>. Es la que se aplica en España.</li>
<li><b>Región B</b> (América, Japón, Corea, Filipinas): babor <b>verde</b>, estribor <b>rojo</b>.</li>
</ul>
<p>El resto de marcas (cardinales, peligro aislado, aguas navegables y especiales) son <b>idénticas en ambas regiones</b>.</p>

<h3>2. Sentido convencional de balizamiento</h3>
<p>Las marcas laterales solo tienen sentido si se sabe hacia dónde se navega. El <b>sentido convencional</b> es:</p>
<ul>
<li>El de entrada a un puerto, río, estuario o vía navegable desde el mar.</li>
<li>En zonas abiertas, el que resulta de rodear los continentes <b>en el sentido de las agujas del reloj</b>.</li>
</ul>

<h3>3. Marcas laterales</h3>
${SVG_LATERAL}
<div class="keybox"><p><b>Mnemotécnica:</b> la marca de <b>babor</b> es <b>roja</b>, <b>cilíndrica</b> (una lata) y su marca de tope es un <b>cilindro rojo</b>. La de <b>estribor</b> es <b>verde</b>, <b>cónica</b> y su marca de tope un <b>cono verde con el vértice hacia arriba</b>. En las de bifurcación manda el <b>color de los extremos</b>: el color de la banda central indica por dónde queda el canal <i>secundario</i>.</p></div>

<h3>4. Marcas cardinales</h3>
${SVG_CARDINAL}
<div class="tablewrap"><table>
<thead><tr><th>Cardinal</th><th>Conos</th><th>Colores</th><th>Luz blanca</th></tr></thead>
<tbody>
<tr><td><b>Norte</b></td><td>Los dos hacia <b>arriba</b></td><td>Negro sobre amarillo</td><td>Centelleante continuo (Ce o Ce.R)</td></tr>
<tr><td><b>Este</b></td><td>Base con base</td><td>Negro-amarillo-negro</td><td>Ce(3) 10s / Ce.R(3) 5s</td></tr>
<tr><td><b>Sur</b></td><td>Los dos hacia <b>abajo</b></td><td>Amarillo sobre negro</td><td>Ce(6) + destello largo 15s</td></tr>
<tr><td><b>Oeste</b></td><td>Punta con punta (copa)</td><td>Amarillo-negro-amarillo</td><td>Ce(9) 15s</td></tr>
</tbody></table></div>
<div class="keybox">
<p><b>Cómo no olvidarlas:</b></p>
<ul style="margin-bottom:0">
<li>Los conos <b>apuntan hacia la banda negra</b>: Norte, conos arriba, negro arriba.</li>
<li>Los grupos de centelleos siguen la esfera de un reloj: <b>3</b> en el Este, <b>6</b> en el Sur, <b>9</b> en el Oeste. El Norte es continuo (las 12).</li>
<li>Solo el <b>Sur</b> lleva el destello largo al final, para no confundirlo con el Oeste (6 y 9 son fáciles de contar mal).</li>
<li>Una cardinal indica <b>por dónde se pasa</b>: la cardinal Sur se deja al norte de nosotros, porque nosotros pasamos por el sur de ella.</li>
</ul>
</div>

<h3>5. Marcas de peligro aislado, aguas navegables, especiales y nuevos peligros</h3>
${SVG_OTRAS}
<ul>
<li><b>Peligro aislado:</b> se fondea <b>encima</b> de un peligro de extensión reducida rodeado de aguas navegables. Negra con una o más bandas rojas, dos <b>esferas negras</b> superpuestas, luz blanca de grupos de <b>2 destellos</b>.</li>
<li><b>Aguas navegables</b> (o de recalada, o de eje de canal): indica que <b>alrededor hay aguas navegables</b>, no un peligro. Franjas <b>verticales</b> rojas y blancas, una <b>esfera roja</b> de tope, luz <b>blanca</b> isofase, de ocultaciones, un destello largo cada 10 s o Morse “A”.</li>
<li><b>Marcas especiales:</b> amarillas con aspa amarilla y luz amarilla. No señalan peligros para la navegación: indican zonas de baño, conducciones, zonas de prácticas, boyas oceanográficas, campos de boyas, etc.</li>
<li><b>Marca de nuevo peligro:</b> señala un peligro recién descubierto y aún no publicado (un pecio, por ejemplo). Se baliza como cardinal o lateral, y si se quiere destacar especialmente se usa la marca de franjas <b>verticales azules y amarillas</b> con luz alternativa azul y amarilla.</li>
</ul>

<h3>6. Ritmos de luces</h3>
<div class="tablewrap"><table>
<thead><tr><th>Abreviatura</th><th>Nombre</th><th>Características</th></tr></thead>
<tbody>
<tr><td><b>F / Fija</b></td><td>Luz fija</td><td>Luz continua sin interrupción.</td></tr>
<tr><td><b>D / Fl</b></td><td>Destellos</td><td>La duración de la luz es <b>menor</b> que la de oscuridad.</td></tr>
<tr><td><b>Oc</b></td><td>Ocultaciones</td><td>La duración de la luz es <b>mayor</b> que la de oscuridad.</td></tr>
<tr><td><b>Iso</b></td><td>Isofase</td><td>Luz y oscuridad de <b>igual</b> duración.</td></tr>
<tr><td><b>Ce / Q</b></td><td>Centelleante</td><td>Entre 50 y 79 centelleos por minuto (normalmente 60).</td></tr>
<tr><td><b>Ce.R / VQ</b></td><td>Centelleante rápido</td><td>Entre 80 y 159 centelleos por minuto (normalmente 120).</td></tr>
<tr><td><b>D.L. / LFl</b></td><td>Destello largo</td><td>Destello de 2 segundos o más.</td></tr>
<tr><td><b>Alt</b></td><td>Alternativa</td><td>Cambia de color.</td></tr>
<tr><td><b>Mo(A)</b></td><td>Morse</td><td>Emite una letra en Morse; “A” es punto-raya.</td></tr>
<tr><td><b>Gp D(2+1)</b></td><td>Grupo compuesto</td><td>Dos destellos, pausa, un destello. Típico de las marcas de bifurcación.</td></tr>
</tbody></table></div>
<p>En la carta, una luz se describe así: <code>Gp D(3) V 10s 15m 8M</code> = grupo de 3 destellos verdes, periodo 10 segundos, elevación 15 metros sobre el nivel del mar, alcance 8 millas.</p>
`;

/* =========================================================
   UT6 · REGLAMENTO (RIPA)
   ========================================================= */
window.PER_THEORY.ut06 = `
<div class="warnbox"><p><b>La materia más importante del examen:</b> 10 preguntas de 45 y máximo <b>5 errores</b>. Es donde más se suspende y donde más se gana estudiando.</p></div>

<h3>1. Qué es y a quién se aplica</h3>
<p>El <b>Reglamento Internacional para Prevenir los Abordajes en la Mar (RIPA o COLREG 72)</b> se aplica a <b>todos los buques</b> en alta mar y en todas las aguas conectadas navegables por buques de navegación marítima. Se estructura en cinco partes (A a E) y cuatro anexos.</p>

<h3>2. Reglas generales</h3>
<ul>
<li><b>Regla 5 — Vigilancia:</b> todo buque mantendrá en todo momento una eficaz vigilancia <b>visual y auditiva</b>, y utilizará todos los medios disponibles (incluido el radar).</li>
<li><b>Regla 6 — Velocidad de seguridad:</b> se navegará siempre a una velocidad que permita <b>parar a la distancia adecuada</b> a las circunstancias. Se tienen en cuenta la visibilidad, la densidad de tráfico, la maniobrabilidad, el estado de la mar, el calado y las prestaciones del radar.</li>
<li><b>Regla 7 — Riesgo de abordaje:</b> existe riesgo de abordaje si la <b>demora</b> de un buque que se aproxima <b>no varía de forma apreciable</b>. En caso de duda, se considerará que el riesgo existe.</li>
<li><b>Regla 8 — Maniobras:</b> toda maniobra para evitar un abordaje será <b>positiva, con la debida antelación y clara para el otro buque</b>. Es preferible un cambio <b>amplio de rumbo</b> a una serie de cambios pequeños. Si es necesario, se reducirá la velocidad o se parará.</li>
<li><b>Regla 9 — Canales angostos:</b> se navegará <b>lo más cerca posible del límite exterior de estribor</b>. Los buques de menos de 20 m, los veleros y los que estén pescando <b>no estorbarán</b> el tránsito de un buque que solo pueda navegar dentro del canal.</li>
<li><b>Regla 10 — Dispositivos de separación de tráfico:</b> se navega en el sentido de la vía. Si hay que cruzarlos, se hará con rumbo <b>lo más perpendicular posible</b> a la dirección general del tráfico. Las embarcaciones de menos de 20 m y los veleros no estorbarán a los buques que sigan la vía.</li>
</ul>

<h3>3. Buques a la vista uno del otro</h3>
<h4>Regla 12 — Buques de vela</h4>
<ul>
<li>Si reciben el viento por <b>bandas distintas</b>, se aparta el que lo recibe por <b>babor</b>.</li>
<li>Si lo reciben por la <b>misma banda</b>, se aparta el que está a <b>barlovento</b>.</li>
<li>Si un velero con viento por babor ve a otro a barlovento y no puede determinar por qué banda recibe el viento, se apartará.</li>
</ul>
<h4>Regla 13 — Alcance</h4>
<p>Alcanza el buque que se aproxima a otro desde una dirección de <b>más de 22,5° a popa del través</b> (es decir, de noche solo vería la luz de alcance). <b>El buque que alcanza siempre se aparta</b>, sea cual sea su tipo: hasta un velero debe apartarse de un buque a motor si lo está alcanzando. Y en caso de duda sobre si se está alcanzando o no, se supondrá que sí.</p>
<h4>Regla 14 — Vuelta encontrada</h4>
<p>Dos buques de propulsión mecánica que navegan de vuelta encontrada (proa con proa o casi) <b>caen ambos a estribor</b> para pasarse por su banda de babor.</p>
<h4>Regla 15 — Cruce</h4>
<p>Cuando dos buques de propulsión mecánica se cruzan, <b>se aparta el que ve al otro por su estribor</b>, y evitará cortarle la proa.</p>
<h4>Reglas 16 y 17</h4>
<ul>
<li><b>Regla 16 (buque que cede el paso):</b> maniobrará con <b>antelación suficiente y de forma decidida</b>.</li>
<li><b>Regla 17 (buque que sigue a rumbo):</b> <b>mantendrá su rumbo y velocidad</b>. Puede maniobrar por sí solo si ve que el otro no está haciendo lo necesario, y <b>debe</b> maniobrar cuando el abordaje ya no pueda evitarse solo con la maniobra del otro. Si es de propulsión mecánica y maniobra en situación de cruce, <b>no caerá a babor</b> si el otro está por su babor.</li>
</ul>

<h4>Regla 18 — Obligaciones entre categorías de buques</h4>
<div class="keybox">
<p><b>Orden de prioridad</b> (de mayor a menor privilegio). Cada uno se aparta de los que están por encima:</p>
<ol style="margin-bottom:0">
<li>Buque <b>sin gobierno</b></li>
<li>Buque con <b>capacidad de maniobra restringida</b></li>
<li>Buque <b>restringido por su calado</b> (solo respecto a los de propulsión mecánica)</li>
<li>Buque <b>dedicado a la pesca</b></li>
<li>Buque de <b>vela</b></li>
<li>Buque de <b>propulsión mecánica</b></li>
<li><b>Hidroavión</b> (se mantendrá apartado de todos)</li>
</ol>
</div>
<p>Regla mnemotécnica clásica: <b>“Si No Ceden Paso Van Mal”</b> → <b>S</b>in gobierno, <b>N</b>o... mejor: <b>Sin gobierno – Maniobra restringida – Calado – Pesca – Vela – Motor</b>.</p>

<h4>Regla 19 — Visibilidad reducida</h4>
<p>Se aplica a buques que <b>no están a la vista</b> uno del otro. Aquí <b>no hay buque privilegiado</b>: todos navegan a velocidad de seguridad, con las máquinas listas para maniobrar. Si se detecta a otro solo por radar, se evitará:</p>
<ul>
<li>Un cambio de rumbo <b>a babor</b> para un buque situado a proa del través (salvo que se le esté alcanzando).</li>
<li>Un cambio de rumbo <b>hacia un buque situado en el través o a popa del través</b>.</li>
</ul>
<p>Si se oye a proa del través la señal de niebla de otro buque, se reducirá la velocidad a la mínima de gobierno y, si es necesario, se <b>parará por completo</b>.</p>

<h3>4. Luces y marcas</h3>
${SVG_SECTORES}
<div class="tablewrap"><table>
<thead><tr><th>Luz</th><th>Color</th><th>Sector</th></tr></thead>
<tbody>
<tr><td><b>Tope</b></td><td>Blanca</td><td>225° (de proa a 22,5° a popa del través de cada banda)</td></tr>
<tr><td><b>Costado</b></td><td>Roja (babor) / verde (estribor)</td><td>112,5° cada una</td></tr>
<tr><td><b>Alcance</b></td><td>Blanca</td><td>135°, centrada en la popa</td></tr>
<tr><td><b>Remolque</b></td><td>Amarilla</td><td>135°, sobre la luz de alcance</td></tr>
<tr><td><b>Todo horizonte</b></td><td>Según el caso</td><td>360°</td></tr>
</tbody></table></div>

<h4>Alcances mínimos de las luces (Regla 22)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Eslora</th><th>Tope</th><th>Costados</th><th>Alcance</th><th>Todo horizonte</th></tr></thead>
<tbody>
<tr><td><b>≥ 50 m</b></td><td>6 M</td><td>3 M</td><td>3 M</td><td>3 M</td></tr>
<tr><td><b>12 a 50 m</b></td><td>5 M (3 M si &lt; 20 m)</td><td>2 M</td><td>2 M</td><td>2 M</td></tr>
<tr><td><b>&lt; 12 m</b></td><td>2 M</td><td>1 M</td><td>2 M</td><td>2 M</td></tr>
</tbody></table></div>

<h4>Configuraciones que hay que reconocer</h4>
<div class="tablewrap"><table>
<thead><tr><th>Buque</th><th>Luces (de noche)</th><th>Marcas (de día)</th></tr></thead>
<tbody>
<tr><td><b>Propulsión mecánica en navegación</b></td><td>Luz de tope, luces de costado y luz de alcance. Si mide 50 m o más, <b>dos</b> luces de tope (la de popa más alta).</td><td>—</td></tr>
<tr><td><b>Menor de 12 m a motor</b></td><td>Puede llevar una luz blanca todo horizonte y las de costado.</td><td>—</td></tr>
<tr><td><b>Menor de 7 m y menos de 7 nudos</b></td><td>Basta con una luz blanca todo horizonte.</td><td>—</td></tr>
<tr><td><b>Vela en navegación</b></td><td>Luces de costado y de alcance. <b>Nunca luz de tope.</b> Opcionalmente dos todo horizonte en el tope del palo: <b>roja sobre verde</b>.</td><td>—</td></tr>
<tr><td><b>Vela con motor</b></td><td>Es, a todos los efectos, un buque de <b>propulsión mecánica</b>: enciende luz de tope.</td><td><b>Cono negro con el vértice hacia abajo</b> a proa</td></tr>
<tr><td><b>Embarcación de remos</b></td><td>Puede llevar solo una linterna blanca lista para mostrarla a tiempo.</td><td>—</td></tr>
<tr><td><b>Sin gobierno</b></td><td><b>Dos luces rojas todo horizonte</b> en vertical. Si tiene arrancada, además costados y alcance.</td><td>Dos <b>esferas</b> negras</td></tr>
<tr><td><b>Capacidad de maniobra restringida</b></td><td><b>Roja–blanca–roja</b> todo horizonte en vertical</td><td><b>Bola–rombo–bola</b> negros</td></tr>
<tr><td><b>Restringido por su calado</b></td><td><b>Tres luces rojas</b> todo horizonte en vertical</td><td><b>Cilindro</b> negro</td></tr>
<tr><td><b>Pescando (no de arrastre)</b></td><td><b>Roja sobre blanca</b> todo horizonte</td><td>Dos conos unidos por los vértices</td></tr>
<tr><td><b>Arrastre</b></td><td><b>Verde sobre blanca</b> todo horizonte</td><td>Dos conos unidos por los vértices</td></tr>
<tr><td><b>Fondeado</b></td><td>Luz blanca todo horizonte a proa (y otra más baja a popa si mide 50 m o más)</td><td>Una <b>bola</b> negra a proa</td></tr>
<tr><td><b>Varado</b></td><td>Las de fondeado más <b>dos luces rojas</b> todo horizonte en vertical</td><td><b>Tres bolas</b> negras en vertical</td></tr>
<tr><td><b>Práctico de servicio</b></td><td><b>Blanca sobre roja</b> todo horizonte</td><td>—</td></tr>
<tr><td><b>Remolcando</b> (remolque ≤ 200 m)</td><td>Dos luces de tope en vertical, costados, alcance y <b>luz amarilla de remolque</b> sobre la de alcance</td><td>—</td></tr>
<tr><td><b>Remolcando</b> (remolque &gt; 200 m)</td><td><b>Tres</b> luces de tope en vertical</td><td><b>Rombo</b> negro en remolcador y remolcado</td></tr>
</tbody></table></div>
<div class="keybox"><p><b>Trucos:</b> “<b>rojo sobre blanco, pescando ando</b>”. “<b>Rojo, rojo: sin gobierno estoy</b>”. “<b>Verde sobre blanco, arrastrando ando</b>”. El velero <b>nunca</b> lleva luz de tope: si ves luz de tope, es propulsión mecánica.</p></div>

<h3>5. Señales acústicas y luminosas</h3>
<p>Una <b>pitada corta</b> dura 1 segundo; una <b>pitada larga</b>, de 4 a 6 segundos.</p>
<div class="tablewrap"><table>
<thead><tr><th>Señal</th><th>Significado (Regla 34)</th></tr></thead>
<tbody>
<tr><td><b>1 corta</b></td><td>“Caigo a <b>estribor</b>”</td></tr>
<tr><td><b>2 cortas</b></td><td>“Caigo a <b>babor</b>”</td></tr>
<tr><td><b>3 cortas</b></td><td>“Estoy dando <b>atrás</b>” (máquinas atrás)</td></tr>
<tr><td><b>5 cortas o más</b></td><td>Señal de <b>duda o peligro</b>: “no entiendo tus intenciones” o “no estás maniobrando lo suficiente”</td></tr>
<tr><td><b>2 largas + 1 corta</b></td><td>“Pretendo adelantarte por tu <b>estribor</b>” (en canal angosto)</td></tr>
<tr><td><b>2 largas + 2 cortas</b></td><td>“Pretendo adelantarte por tu <b>babor</b>”</td></tr>
<tr><td><b>1 larga, 1 corta, 1 larga, 1 corta</b></td><td>Conformidad del buque alcanzado</td></tr>
<tr><td><b>1 larga</b></td><td>Aviso al acercarse a un recodo sin visibilidad o al salir de un atraque</td></tr>
</tbody></table></div>

<h4>Señales en visibilidad reducida (Regla 35)</h4>
<div class="tablewrap"><table>
<thead><tr><th>Buque</th><th>Señal (cada 2 minutos salvo indicación)</th></tr></thead>
<tbody>
<tr><td>Propulsión mecánica <b>con arrancada</b></td><td><b>1 pitada larga</b></td></tr>
<tr><td>Propulsión mecánica <b>parado, sin arrancada</b></td><td><b>2 pitadas largas</b> seguidas</td></tr>
<tr><td>Sin gobierno, maniobra restringida, restringido por calado, <b>velero</b>, pescando o remolcando</td><td><b>1 larga + 2 cortas</b></td></tr>
<tr><td>Buque <b>remolcado</b> (el último si va tripulado)</td><td><b>1 larga + 3 cortas</b></td></tr>
<tr><td><b>Fondeado</b></td><td>Campana repicada rápidamente <b>5 segundos cada minuto</b> (si mide 100 m o más, campana a proa y gong a popa)</td></tr>
<tr><td><b>Varado</b></td><td>3 golpes de campana + repique de 5 s + 3 golpes, cada minuto</td></tr>
<tr><td>Menor de 12 m</td><td>Puede no dar estas señales, pero entonces dará <b>alguna</b> señal acústica eficaz cada 2 minutos</td></tr>
</tbody></table></div>

<h3>6. Señales de peligro (Anexo IV)</h3>
<p>Cualquiera de estas señales, usada por separado o conjuntamente, indica peligro y necesidad de ayuda:</p>
<ul>
<li>Disparo de cañón u otra señal explosiva a intervalos de <b>un minuto</b>.</li>
<li>Sonido continuo con cualquier aparato de señales de niebla.</li>
<li>Cohetes lanzabengalas que arrojen <b>estrellas rojas</b>, uno a uno y a cortos intervalos.</li>
<li>Señal de radiotelegrafía <b>SOS</b> (··· — — — ···) o radiotelefonía <b>MAYDAY</b>.</li>
<li>Bandera <b>“NC”</b> del Código Internacional de Señales.</li>
<li>Una <b>bandera cuadra</b> con una <b>bola</b> encima o debajo.</li>
<li>Llamas a bordo (bidón ardiendo).</li>
<li><b>Cohete con luz roja y paracaídas</b> o <b>bengala de mano roja</b>.</li>
<li><b>Señal fumígena naranja</b>.</li>
<li>Movimiento lento y repetido de <b>subir y bajar los brazos</b> extendidos lateralmente.</li>
<li>Alerta por <b>LSD (DSC)</b> en canal 70 de VHF o en las frecuencias de socorro de MF/HF.</li>
<li>Señales transmitidas por <b>EPIRB</b> o por sistemas satelitarios.</li>
</ul>
<div class="warnbox"><p>Está <b>prohibido</b> el uso de estas señales para cualquier fin distinto al de indicar peligro.</p></div>
`;

/* =========================================================
   UT7 · MANIOBRA Y NAVEGACIÓN
   ========================================================= */
window.PER_THEORY.ut07 = `
<p>2 preguntas en el examen, muy prácticas: efectos de la hélice, atraques y comportamiento con viento y corriente.</p>

<h3>1. Efectos de la hélice</h3>
<ul>
<li><b>Efecto de paso</b> o efecto evolutivo: además de empujar, la hélice desplaza lateralmente la popa.</li>
<li>Una hélice de <b>paso a la derecha</b> (gira en sentido horario vista desde popa yendo avante):
  <ul>
  <li><b>Avante</b>: la popa cae ligeramente a <b>estribor</b> (la proa cae a babor).</li>
  <li><b>Atrás</b>: la popa cae claramente a <b>babor</b>. Este es el efecto fuerte y el que hay que aprovechar.</li>
  </ul>
</li>
<li>Con hélice de paso a la izquierda, todo al revés.</li>
<li><b>Regla práctica:</b> con hélice de paso a la derecha conviene atracar por <b>babor</b>, porque al dar atrás para parar, la popa se arrima sola al muelle.</li>
<li>En barcos de <b>dos hélices</b> (contrarrotativas) los efectos se anulan; se puede girar sobre sí mismo dando avante con una y atrás con la otra.</li>
</ul>

<h3>2. Curva de evolución</h3>
<ul>
<li><b>Avance:</b> distancia que recorre el barco en la dirección del rumbo inicial hasta haber girado 90°.</li>
<li><b>Traslado:</b> distancia perpendicular al rumbo inicial en ese mismo instante.</li>
<li><b>Diámetro táctico:</b> distancia perpendicular al rumbo inicial cuando ha girado 180°.</li>
<li>Al meter timón, el barco primero <b>escora hacia fuera</b> y la popa barre hacia el exterior de la curva.</li>
</ul>

<h3>3. Atraque y desatraque</h3>
<ul>
<li>Regla general: aproximarse <b>despacio</b> y, siempre que se pueda, <b>proa al viento o a la corriente</b>, porque así se controla mejor la velocidad.</li>
<li>Preparar <b>defensas y amarras</b> antes de empezar la maniobra, con los cabos adujados y listos.</li>
<li>Ángulo de aproximación al muelle: unos <b>20°–30°</b>. Al llegar, se da atrás para parar y arrimar la popa.</li>
<li>Con viento <b>de fuera</b> (que separa del muelle), atracar con más ángulo y dar primero el <b>spring de proa</b>.</li>
<li>Con viento <b>contra el muelle</b>, aproximarse en paralelo y dejar que el viento arrime, protegiendo con defensas.</li>
<li>Para <b>desatracar</b> con el barco pegado al muelle: dar avante contra un <b>spring de proa</b> con el timón a la banda, para abrir la popa; luego largar y salir atrás.</li>
<li><b>Atraque de punta (a la mediterránea):</b> se fondea a una distancia de 4–5 esloras y se va dando atrás filando cadena hasta dar las amarras de popa al muelle.</li>
</ul>

<h3>4. Viento y corriente</h3>
<ul>
<li>La <b>corriente</b> afecta al barco por igual en todo su casco: se traslada con ella. Produce <b>deriva</b>.</li>
<li>El <b>viento</b> actúa sobre la obra muerta y produce <b>abatimiento</b>; su efecto depende de la superficie expuesta y de la velocidad del barco.</li>
<li>A poca velocidad, el barco gobierna mal y el viento manda. Por eso conviene <b>no perder arrancada</b> en maniobras delicadas.</li>
<li>El <b>rumbo de superficie</b> es el rumbo verdadero corregido de abatimiento. El <b>rumbo efectivo</b> es el que resulta de aplicar además la corriente.</li>
</ul>

<h3>5. Navegación con mal tiempo</h3>
<ul>
<li><b>Capear:</b> aguantar el temporal con la proa o la amura al viento y la mar, avanzando lo justo para gobernar.</li>
<li><b>Correr el temporal:</b> navegar con la mar y el viento por la popa. Cuidado con la <b>guiñada</b> y con embarcar agua por popa; a veces se largan cabos por popa para frenar.</li>
<li><b>Aportar:</b> dirigirse a un puerto de refugio.</li>
<li>Preparar el barco: cerrar aberturas, trincar objetos, achicar sentinas, poner chalecos y arneses, avisar por radio de la situación.</li>
<li>Los <b>mares cruzados</b> y las zonas de poco fondo, barras y bocanas son las más peligrosas.</li>
</ul>

<h3>6. Maniobras de vela</h3>
<ul>
<li><b>Rumbos respecto al viento:</b> ceñida (unos 45° del viento), través (90°), largo (135°), popa o empopada (180°). La zona de unos 45° a cada lado del viento real es la <b>zona muerta</b>, donde no se puede navegar.</li>
<li><b>Virar por avante:</b> cambiar de amura pasando la <b>proa</b> por el viento. Es la maniobra segura.</li>
<li><b>Trasluchar (virar en redondo):</b> cambiar de amura pasando la <b>popa</b> por el viento. La botavara cruza con fuerza: hay que controlarla.</li>
<li><b>Tomar rizos:</b> reducir superficie de vela cuando refresca el viento. Se hace <b>antes</b> de necesitarlo.</li>
<li>Un velero <b>ardiente</b> tiende a orzar; uno <b>blando</b> tiende a arribar.</li>
</ul>

<h3>7. Otras maniobras</h3>
<ul>
<li><b>Remolque:</b> dar el cabo desde el barco que remolca, con un cabo elástico y largo, tirando desde un punto fuerte cerca del centro. Se navega despacio y se evitan los tirones.</li>
<li><b>Varada:</b> comprobar primero si hay vía de agua. Intentar salir dando atrás por donde se entró, escorando el barco o esperando a la <b>pleamar</b>.</li>
<li><b>Aguas someras:</b> el barco pierde velocidad, gobierna peor y aumenta el <b>squat</b> (sentarse por popa). Hay que reducir velocidad.</li>
</ul>
`;

/* =========================================================
   UT8 · EMERGENCIAS EN LA MAR
   ========================================================= */
window.PER_THEORY.ut08 = `
<p>3 preguntas del examen. Muy centradas en <b>hombre al agua</b> y en las <b>comunicaciones de socorro</b>.</p>

<h3>1. Hombre al agua</h3>
<ol>
<li>Gritar <b>“¡Hombre al agua!”</b> y lanzar inmediatamente un <b>aro salvavidas</b> con luz y rabiza, lo más cerca posible.</li>
<li>Poner a una persona a <b>señalar sin apartar la vista</b> del náufrago en ningún momento.</li>
<li>Pulsar el <b>MOB</b> del GPS para grabar la posición.</li>
<li>Maniobrar para volver. Ojo con la hélice al aproximarse: hay que <b>pararla</b> antes de llegar.</li>
<li>Hacer la aproximación final con el <b>viento y la mar por la proa o la amura</b>, para poder controlar la velocidad, y detener el barco de modo que el náufrago quede por la <b>banda de sotavento</b>, al abrigo del casco.</li>
<li>Si no se le recupera enseguida, dar <b>MAYDAY</b> por el canal 16.</li>
</ol>
<div class="tablewrap"><table>
<thead><tr><th>Maniobra</th><th>Cuándo</th></tr></thead>
<tbody>
<tr><td><b>Curva de Boutakov</b></td><td>Se mete todo el timón a la banda del hombre al agua, se gira 240° y se vuelve por el mismo rumbo inverso. Rápida, para cuando la caída se ve.</td></tr>
<tr><td><b>Curva de Anderson</b> (giro de 270°)</td><td>La más rápida. Se gira a la banda del accidentado hasta 250°–270° y se llega directamente.</td></tr>
<tr><td><b>Curva de Williamson</b></td><td>Se caen 60° a la banda del accidentado y luego se mete todo a la banda contraria hasta rumbo opuesto. Se usa <b>de noche o con poca visibilidad</b>, porque devuelve al barco exactamente sobre su estela.</td></tr>
</tbody></table></div>

<h3>2. Comunicaciones de socorro</h3>
<p>El sistema mundial se llama <b>GMDSS (SMSSM)</b>. En VHF:</p>
<ul>
<li><b>Canal 16</b> (156,800 MHz): canal internacional de <b>socorro, urgencia y seguridad</b>, y de llamada.</li>
<li><b>Canal 70</b>: exclusivo para <b>llamada selectiva digital (LSD/DSC)</b>. No se habla por él.</li>
<li><b>Canal 9</b>: llamada en algunas zonas. <b>Canal 6</b>: seguridad entre buques y coordinación SAR.</li>
<li><b>MMSI:</b> número de nueve cifras que identifica a la estación; los tres primeros son el código del país (España, 224/225).</li>
</ul>
<div class="tablewrap"><table>
<thead><tr><th>Llamada</th><th>Se repite</th><th>Significado</th></tr></thead>
<tbody>
<tr><td><b>MAYDAY</b></td><td>3 veces</td><td><b>Socorro:</b> peligro grave e inminente para el barco o para una persona. Máxima prioridad.</td></tr>
<tr><td><b>PAN PAN</b></td><td>3 veces</td><td><b>Urgencia:</b> hay un problema serio pero no hay peligro inminente de perder la vida (avería, enfermo a bordo).</td></tr>
<tr><td><b>SÉCURITÉ</b></td><td>3 veces</td><td><b>Seguridad:</b> aviso de navegación o meteorológico.</td></tr>
<tr><td><b>MAYDAY RELAY</b></td><td>3 veces</td><td>Retransmisión de un socorro ajeno que se ha oído y que no ha sido acusado por nadie.</td></tr>
</tbody></table></div>
<div class="keybox">
<p><b>Contenido del mensaje de socorro:</b></p>
<ol style="margin-bottom:0">
<li>MAYDAY, MAYDAY, MAYDAY</li>
<li>“Aquí” + <b>nombre del barco</b> repetido 3 veces y su indicativo o MMSI</li>
<li>MAYDAY + nombre del barco</li>
<li><b>Posición</b> (latitud y longitud, o demora y distancia a un punto conocido)</li>
<li><b>Naturaleza del peligro</b></li>
<li><b>Ayuda que se solicita</b></li>
<li><b>Número de personas a bordo</b> y cualquier otra información útil</li>
<li>“Cambio”</li>
</ol>
</div>
<p>Con radio de <b>LSD</b>, primero se pulsa el botón de <b>DISTRESS</b> (que envía automáticamente identidad y posición por el canal 70) y después se transmite el mensaje hablado por el <b>canal 16</b>.</p>

<h3>3. Otras emergencias</h3>
<ul>
<li><b>Vía de agua:</b> localizar, taponar con lo que haya (cuñas de madera, colchoneta, vela por fuera), achicar, avisar. Si es grande, valorar varar voluntariamente en un fondo blando.</li>
<li><b>Incendio:</b> parar el barco, situar el fuego a sotavento, cortar la corriente y el combustible, atacar con el extintor adecuado a la base de las llamas, cerrar aberturas para sofocarlo.</li>
<li><b>Abordaje:</b> lo primero, comprobar heridos y vías de agua. Los barcos no deben separarse si el casco de uno está taponando la brecha del otro.</li>
<li><b>Fallo de gobierno:</b> gobernar con el timón de emergencia (caña de respeto), con las máquinas si hay dos hélices, o con un remolque de cabos por popa.</li>
<li><b>Abandono del barco:</b> es la <b>última</b> opción. “Solo se sube a la balsa hacia arriba”, es decir, cuando el barco se hunde bajo los pies. Llevar la radiobaliza, la VHF portátil, agua, ropa de abrigo y las bengalas. Ponerse el chaleco y, si es posible, no mojarse.</li>
</ul>

<h3>4. Rescate con helicóptero</h3>
<ul>
<li>Comunicar por el canal indicado y seguir <b>sus instrucciones</b>.</li>
<li>Despejar la cubierta, arriar velas y antenas si es posible, y trincar todo lo suelto.</li>
<li>Navegar a velocidad y rumbo constantes, normalmente con el viento por la <b>amura de babor</b>, para que el helicóptero trabaje sobre la aleta de estribor.</li>
<li><b>Dejar que el cable o el guía toque primero el agua o la cubierta</b> para descargar la electricidad estática antes de tocarlo. Nunca hacer firme el cable al barco.</li>
</ul>

<h3>5. Números y frecuencias útiles</h3>
<ul>
<li><b>Salvamento Marítimo:</b> 900 202 202. <b>Emergencias:</b> 112.</li>
<li><b>VHF canal 16</b> para el socorro hablado; <b>canal 70</b> para LSD.</li>
<li><b>EPIRB 406 MHz</b> vía satélite COSPAS-SARSAT; <b>SART</b> respondedor de radar; <b>AIS-SART</b>.</li>
</ul>
`;

/* =========================================================
   UT9 · METEOROLOGÍA
   ========================================================= */
window.PER_THEORY.ut09 = `
<p>4 preguntas del examen. Conceptos de presión, viento, nubes, frentes, niebla y estado de la mar.</p>

<h3>1. Presión atmosférica</h3>
<ul>
<li>Se mide con el <b>barómetro</b>, en <b>hectopascales (hPa)</b> o milibares. La presión normal al nivel del mar es de <b>1013 hPa</b>.</li>
<li>Las <b>isobaras</b> son las líneas que unen puntos de igual presión.</li>
<li><b>Borrasca, depresión o ciclón (B):</b> zona de <b>baja</b> presión. El aire asciende, se forman nubes y trae <b>mal tiempo</b>.</li>
<li><b>Anticiclón (A):</b> zona de <b>alta</b> presión. El aire desciende, el cielo se despeja: <b>buen tiempo</b>.</li>
<li>Una <b>caída rápida del barómetro</b> anuncia mal tiempo inminente. Una subida rápida también puede traer viento fuerte, aunque de mejoría.</li>
<li>El <b>gradiente de presión</b> (isobaras juntas) indica <b>viento fuerte</b>. Isobaras separadas, viento flojo.</li>
</ul>
<div class="keybox">
<p><b>Ley de Buys-Ballot</b> (hemisferio norte): si te colocas <b>de espaldas al viento</b>, la <b>baja presión queda a tu izquierda</b> (y la alta a la derecha).</p>
<p style="margin-bottom:0">En el hemisferio norte el viento gira <b>en sentido antihorario</b> alrededor de una borrasca y <b>horario</b> alrededor de un anticiclón, soplando hacia dentro en la borrasca y hacia fuera en el anticiclón.</p>
</div>

<h3>2. El viento</h3>
<p>El viento se nombra <b>por donde viene</b>: un viento del NW sopla desde el noroeste. Su intensidad se mide con el <b>anemómetro</b> y se expresa en nudos o en grados de la <b>escala Beaufort</b> (de 0 a 12).</p>
<div class="tablewrap"><table>
<thead><tr><th>Fuerza</th><th>Denominación</th><th>Velocidad (nudos)</th></tr></thead>
<tbody>
<tr><td>0</td><td>Calma</td><td>&lt; 1</td></tr>
<tr><td>1–3</td><td>Ventolina a flojo</td><td>1 – 10</td></tr>
<tr><td>4</td><td>Bonancible</td><td>11 – 16</td></tr>
<tr><td>5</td><td>Fresquito</td><td>17 – 21</td></tr>
<tr><td>6</td><td>Fresco</td><td>22 – 27</td></tr>
<tr><td>7</td><td>Frescachón</td><td>28 – 33</td></tr>
<tr><td>8</td><td>Temporal (duro)</td><td>34 – 40</td></tr>
<tr><td>9</td><td>Temporal fuerte</td><td>41 – 47</td></tr>
<tr><td>10</td><td>Temporal duro</td><td>48 – 55</td></tr>
<tr><td>11</td><td>Temporal muy duro</td><td>56 – 63</td></tr>
<tr><td>12</td><td>Huracán</td><td>&gt; 64</td></tr>
</tbody></table></div>
<p><b>Viento real</b> es el que sopla realmente; <b>viento aparente</b> es el que se siente a bordo, combinación del real con el creado por la propia marcha del barco.</p>

<h4>Vientos locales</h4>
<ul>
<li><b>Virazón (brisa marina):</b> sopla <b>del mar hacia la tierra</b>, durante el <b>día</b>, porque la tierra se calienta más rápido.</li>
<li><b>Terral (brisa terrestre):</b> sopla <b>de la tierra hacia el mar</b>, por la <b>noche</b> y de madrugada. Es más flojo.</li>
<li>Vientos con nombre propio: <b>tramontana</b> (N, Ampurdán y Baleares), <b>mistral o cierzo</b> (NW, golfo de León y valle del Ebro), <b>levante</b> (E, Estrecho), <b>poniente</b> (W), <b>siroco o jaloque</b> (SE), <b>lebeche o garbí</b> (SW), <b>gregal</b> (NE).</li>
</ul>

<h3>3. Nubes</h3>
<div class="tablewrap"><table>
<thead><tr><th>Familia</th><th>Nubes</th><th>Qué anuncian</th></tr></thead>
<tbody>
<tr><td><b>Altas</b> (5–13 km)</td><td>Cirros, cirrocúmulos, cirrostratos</td><td>De hielo. Los cirros en gancho anuncian la llegada de un <b>frente cálido</b> en 12–24 h.</td></tr>
<tr><td><b>Medias</b> (2–7 km)</td><td>Altocúmulos, altostratos</td><td>El cielo se va cubriendo: el frente se acerca.</td></tr>
<tr><td><b>Bajas</b> (&lt; 2 km)</td><td>Estratos, estratocúmulos, nimbostratos</td><td><b>Nimbostratos:</b> lluvia continua y persistente.</td></tr>
<tr><td><b>Desarrollo vertical</b></td><td>Cúmulos, <b>cumulonimbos</b></td><td>El cumulonimbo (yunque) trae <b>chubascos, tormentas, granizo y rachas de viento muy fuertes</b>.</td></tr>
</tbody></table></div>

<h3>4. Frentes</h3>
<ul>
<li><b>Frente cálido:</b> el aire cálido avanza sobre el frío. Nubosidad progresiva (cirros → altostratos → nimbostratos), <b>lluvia continua</b> y suave, viento que rola gradualmente. Pendiente suave y avance lento.</li>
<li><b>Frente frío:</b> el aire frío empuja y levanta al cálido. Nubes de gran desarrollo vertical, <b>chubascos intensos y cortos</b>, rachas fuertes, brusco cambio de viento y descenso de temperatura. Detrás, mejoría rápida con buena visibilidad.</li>
<li><b>Frente ocluido:</b> el frente frío, más rápido, alcanza al cálido y lo levanta del suelo. Es la fase final de la borrasca.</li>
<li>En el mapa: el frente frío se dibuja con <b>triángulos azules</b>, el cálido con <b>semicírculos rojos</b> y el ocluido alternando ambos en morado.</li>
</ul>

<h3>5. Niebla</h3>
<p>Hay niebla cuando la visibilidad es <b>inferior a 1 km</b> (si es de 1 a 2 km se llama neblina).</p>
<ul>
<li><b>Niebla de advección:</b> aire <b>cálido y húmedo</b> que se desplaza sobre un mar <b>frío</b>. Es la más frecuente y peligrosa en el mar, porque persiste aunque haya viento.</li>
<li><b>Niebla de radiación:</b> se forma en <b>tierra</b>, en noches despejadas y sin viento, al enfriarse el suelo. Puede salir al mar de madrugada y se disipa con el sol.</li>
<li><b>Niebla de evaporación (de vapor):</b> aire muy <b>frío</b> sobre agua <b>más cálida</b>. Típica de latitudes altas y de desembocaduras.</li>
<li><b>Niebla frontal:</b> asociada a la lluvia de un frente cálido.</li>
</ul>

<h3>6. El estado de la mar</h3>
<ul>
<li><b>Mar de viento:</b> olas generadas por el viento que sopla en ese momento y en ese lugar. Cortas y desordenadas.</li>
<li><b>Mar de fondo (mar tendida):</b> olas que llegan de lejos, generadas por un viento que ya no sopla aquí. Largas y regulares.</li>
<li><b>Mar combinada:</b> suma de las dos. Cuando se cruzan en distintas direcciones, <b>mar cruzada</b>: muy incómoda y peligrosa.</li>
<li>El tamaño de las olas depende de la <b>intensidad</b> del viento, del <b>tiempo</b> que lleva soplando y del <b>fetch</b> (la distancia de mar libre sobre la que sopla).</li>
<li>La <b>escala Douglas</b> mide el estado de la mar de 0 (calma) a 9 (mar montañosa).</li>
<li>Cerca de la costa, con poco fondo, contra la corriente o en las barras y bocanas, las olas se hacen más altas y rompen: son las zonas más peligrosas.</li>
</ul>

<h3>7. Mareas y corrientes</h3>
<ul>
<li><b>Marea:</b> ascenso y descenso periódico del nivel del mar por la atracción de la Luna y el Sol. <b>Pleamar</b> es el nivel máximo; <b>bajamar</b>, el mínimo.</li>
<li><b>Repunte:</b> el momento en que el nivel se detiene antes de invertirse.</li>
<li><b>Amplitud o carrera:</b> diferencia de altura entre pleamar y bajamar.</li>
<li><b>Mareas vivas (sicigias):</b> las de mayor amplitud, en luna <b>llena y nueva</b>, cuando Sol y Luna se alinean.</li>
<li><b>Mareas muertas (cuadratura):</b> las de menor amplitud, en cuarto creciente y menguante.</li>
<li>Suele haber <b>dos pleamares y dos bajamares</b> al día, con unas 6 h 12 min entre una y otra.</li>
<li>El <b>coeficiente de marea</b> (de 20 a 120) indica su amplitud relativa.</li>
<li>Las <b>corrientes de marea</b> son las asociadas al llenante y vaciante; las <b>corrientes generales</b> (como la del Golfo) son permanentes.</li>
</ul>

<h3>8. Información meteorológica</h3>
<ul>
<li>Los <b>boletines</b> se emiten por VHF (previo aviso en el canal 16), por NAVTEX (518 kHz) y por internet.</li>
<li>Un aviso de <b>temporal</b> corresponde a viento de fuerza 8 o superior; el de <b>vendaval</b>, a fuerza 8–9.</li>
<li>Términos habituales: “inminente” (dentro de 6 h), “pronto” (6–12 h) y “más tarde” (más de 12 h).</li>
</ul>
`;

/* =========================================================
   UT10 · TEORÍA DE NAVEGACIÓN
   ========================================================= */
window.PER_THEORY.ut10 = `
<p>3 preguntas del examen, pero es la base indispensable para resolver la carta (6 preguntas más). Aquí está la aritmética del PER.</p>

<h3>1. La esfera terrestre</h3>
<ul>
<li><b>Ecuador:</b> círculo máximo perpendicular al eje terrestre. Divide la Tierra en hemisferio norte y sur.</li>
<li><b>Meridianos:</b> semicírculos máximos que van de polo a polo. El de referencia es el de <b>Greenwich</b>.</li>
<li><b>Paralelos:</b> círculos menores paralelos al ecuador.</li>
<li><b>Latitud (l):</b> arco de meridiano desde el ecuador hasta el punto. De <b>0° a 90°</b>, N o S.</li>
<li><b>Longitud (L):</b> arco de ecuador desde el meridiano de Greenwich hasta el meridiano del punto. De <b>0° a 180°</b>, E o W.</li>
<li><b>Diferencia de latitud (l)</b> y <b>diferencia de longitud (A)</b>: se suman si son del mismo signo y se restan si son de signos contrarios.</li>
</ul>

<h3>2. Unidades</h3>
<div class="keybox">
<ul style="margin-bottom:0">
<li><b>Milla náutica</b> = <b>1852 metros</b> = 1 minuto de arco de <b>meridiano</b> (o de latitud).</li>
<li><b>Cable</b> = 1/10 de milla = <b>185,2 metros</b>.</li>
<li><b>Nudo</b> = 1 milla náutica por hora. <b>No se dice “nudos por hora”.</b></li>
<li><b>Braza</b> = 1,6718 m. <b>Pie</b> = 0,3048 m.</li>
</ul>
</div>
<p>Para medir distancias en la carta se usa <b>siempre la escala de latitudes</b> (el borde vertical), nunca la de longitudes, y a la altura del punto donde se está midiendo.</p>

<h3>3. Rumbos, nortes y correcciones</h3>
<p>Existen tres “nortes”:</p>
<ul>
<li><b>Norte verdadero (Nv):</b> el geográfico, el del meridiano.</li>
<li><b>Norte magnético (Nm):</b> hacia donde apunta el campo magnético terrestre.</li>
<li><b>Norte de aguja (Na):</b> hacia donde apunta realmente nuestro compás a bordo.</li>
</ul>
<div class="tablewrap"><table>
<thead><tr><th>Magnitud</th><th>Qué es</th><th>Depende de</th></tr></thead>
<tbody>
<tr><td><b>Declinación magnética (dm)</b></td><td>Ángulo entre el norte verdadero y el magnético</td><td>El <b>lugar</b> y el <b>año</b>. Viene en la rosa de la carta con su variación anual.</td></tr>
<tr><td><b>Desvío (Δ)</b></td><td>Ángulo entre el norte magnético y el de aguja</td><td>El <b>rumbo</b> del barco y el hierro y equipos de a bordo. Viene en la tablilla de desvíos.</td></tr>
<tr><td><b>Corrección total (Ct)</b></td><td>Ángulo entre el norte verdadero y el de aguja</td><td><b>Ct = dm + Δ</b></td></tr>
</tbody></table></div>
<div class="keybox">
<p><b>Las dos fórmulas que hay que saber sí o sí:</b></p>
<p style="margin-bottom:0"><b>Rv = Ra + Ct</b> &nbsp;&nbsp;·&nbsp;&nbsp; <b>Ra = Rv − Ct</b> &nbsp;&nbsp;·&nbsp;&nbsp; <b>Rm = Ra + Δ</b> &nbsp;&nbsp;·&nbsp;&nbsp; <b>Rv = Rm + dm</b></p>
</div>
<p>Los valores <b>E (este) son positivos</b> y los <b>W (oeste) negativos</b>. Ejemplo: si <code>dm = 2° W</code> y <code>Δ = 5° E</code>, entonces <code>Ct = −2 + 5 = +3°</code>. Con un rumbo de aguja de 100°, el rumbo verdadero es <code>Rv = 100 + 3 = 103°</code>.</p>
<p>Estas mismas fórmulas se aplican a las <b>demoras</b>: <code>Dv = Da + Ct</code>.</p>

<h3>4. Marcaciones y demoras</h3>
<ul>
<li><b>Demora:</b> ángulo desde el <b>norte</b> hasta el objeto, medido en sentido horario de 0° a 360°. Puede ser verdadera (Dv), magnética (Dm) o de aguja (Da).</li>
<li><b>Marcación:</b> ángulo desde la <b>proa</b> del barco hasta el objeto, de 0° a 180° por babor o por estribor.</li>
<li>Relación: <b>Demora = Rumbo + Marcación</b> (marcación de estribor positiva, de babor negativa).</li>
<li><b>Enfilación:</b> dos objetos alineados vistos desde el barco. Es una línea de posición muy precisa y sirve además para <b>calcular la corrección total</b>: se compara la demora de aguja con la demora verdadera de la enfilación tomada de la carta.</li>
<li><b>Oposición:</b> dos objetos en demoras opuestas.</li>
</ul>

<h3>5. Navegación de estima</h3>
<div class="keybox">
<p style="margin-bottom:0"><b>D = V × t</b> &nbsp;·&nbsp; <b>V = D / t</b> &nbsp;·&nbsp; <b>t = D / V</b><br>
donde D está en millas, V en nudos y t en horas.</p>
</div>
<p>Ejemplos típicos de examen:</p>
<ul>
<li>Navegando a 8 nudos durante 2 h 30 min: <code>D = 8 × 2,5 = 20 millas</code>.</li>
<li>Para recorrer 45 millas en 5 horas hacen falta <code>V = 45 / 5 = 9 nudos</code>.</li>
<li>Recorrer 30 millas a 12 nudos lleva <code>t = 30 / 12 = 2,5 h = 2 h 30 min</code>.</li>
</ul>
<p>Ojo con pasar los minutos a fracción de hora: 15 min = 0,25 h; 20 min = 0,333 h; 30 min = 0,5 h; 45 min = 0,75 h.</p>

<h3>6. Abatimiento y deriva</h3>
<ul>
<li><b>Abatimiento (Ab):</b> ángulo entre el rumbo que llevamos y el que realmente seguimos, por efecto del <b>viento</b>. <code>Rs = Rv + Ab</code> (positivo si el viento viene de babor y nos empuja a estribor).</li>
<li><b>Deriva:</b> desplazamiento por efecto de la <b>corriente</b>. Se resuelve gráficamente en la carta componiendo el vector del barco con el de la corriente.</li>
<li>El <b>rumbo efectivo</b> es el resultante y la <b>velocidad efectiva</b>, la del movimiento real sobre el fondo.</li>
</ul>

<h3>7. Instrumentos</h3>
<ul>
<li><b>Compás magnético:</b> rosa magnética sobre un mortero con líquido. La <b>línea de fe</b> marca la dirección de la proa. Debe instalarse lejos de masas de hierro y de altavoces.</li>
<li><b>Compensación:</b> ajuste del compás para reducir los desvíos, con imanes correctores. Los desvíos residuales se recogen en la <b>tablilla de desvíos</b>.</li>
<li><b>Corredera:</b> mide la velocidad y la distancia navegada <b>respecto al agua</b>.</li>
<li><b>Sonda o ecosonda:</b> mide la profundidad por eco acústico.</li>
<li><b>GPS:</b> da la <b>situación</b>, el rumbo y la velocidad <b>sobre el fondo</b> (COG y SOG). El datum de las cartas españolas suele ser WGS-84 o ED-50: hay que comprobarlo.</li>
<li><b>Radar:</b> da distancia y demora de los ecos; útil con visibilidad reducida.</li>
<li><b>AIS:</b> identifica automáticamente a los buques con su nombre, rumbo, velocidad y datos de aproximación (CPA/TCPA).</li>
<li><b>Sextante:</b> mide alturas de astros y ángulos horizontales.</li>
</ul>

<h3>8. Cartas náuticas</h3>
<ul>
<li>Se usa la <b>proyección Mercator</b>: los meridianos y paralelos son rectas perpendiculares y los <b>rumbos son líneas rectas</b> (loxodrómicas), lo que la hace ideal para navegar.</li>
<li>Su inconveniente: las superficies se deforman al aumentar la latitud, por eso la escala de latitudes es <b>creciente</b>.</li>
<li><b>Escala:</b> una carta de escala 1:50.000 es de mayor detalle que una de 1:300.000. A menor denominador, mayor detalle.</li>
<li>Las <b>sondas</b> se refieren al <b>cero hidrográfico</b> (bajamar máxima viva equinoccial), de modo que la profundidad real casi siempre será algo mayor.</li>
<li>Las <b>alturas</b> de faros y de la costa se miden desde el <b>nivel medio del mar</b>.</li>
<li>Hay que usar siempre cartas <b>corregidas</b> con los últimos avisos a los navegantes.</li>
</ul>
`;

/* =========================================================
   UT11 · CARTA DE NAVEGACIÓN
   ========================================================= */
window.PER_THEORY.ut11 = `
<div class="warnbox"><p><b>Materia eliminatoria.</b> 6 preguntas y solo <b>2 errores</b> permitidos. En el examen se trabaja sobre la <b>carta de prácticas 3150</b> del Instituto Hidrográfico de la Marina con compás de puntas, regla paralela y transportador. Aquí se practica el <b>método y el cálculo</b>; el trazado hay que hacerlo sobre la carta de papel.</p></div>

<h3>1. Material y manejo</h3>
<ul>
<li><b>Compás de puntas:</b> para tomar y trasladar distancias. Se mide siempre en la <b>escala de latitudes</b> del margen vertical, a la altura del punto de trabajo.</li>
<li><b>Regla paralela o escuadra de navegación:</b> para trasladar rumbos y demoras hasta la rosa de la carta.</li>
<li><b>Transportador</b> y <b>lápiz blando (2B) con goma</b>: nunca bolígrafo.</li>
<li>La <b>rosa</b> de la carta tiene dos círculos: el exterior da rumbos <b>verdaderos</b> y el interior, <b>magnéticos</b>, con la declinación y su variación anual anotadas en el centro.</li>
</ul>

<h3>2. Actualizar la declinación magnética</h3>
<p>La rosa indica algo como: <code>dm 2° 20' W (2020), disminuyendo 8' anuales</code>. Para el año actual:</p>
<ol>
<li>Se cuentan los años transcurridos.</li>
<li>Se multiplica por la variación anual.</li>
<li>Se suma o se resta según aumente o disminuya.</li>
</ol>
<p>Ejemplo: <code>2° 20' W</code> en 2020, disminuyendo 8' al año. En 2026 han pasado 6 años → <code>6 × 8' = 48'</code>. Como <b>disminuye</b>: <code>2° 20' − 48' = 1° 32' W</code>.</p>

<h3>3. Los cuatro problemas típicos</h3>

<h4>a) Situación por demoras (marcaciones a dos o tres puntos)</h4>
<ol>
<li>Tomar la demora de aguja a cada objeto (faro, punta, etc.).</li>
<li>Convertirlas en demoras verdaderas: <code>Dv = Da + Ct</code>.</li>
<li>Trazar cada demora desde el objeto en la carta y prolongarla.</li>
<li>El <b>punto de corte</b> es la situación. Con tres demoras suele salir un pequeño triángulo (“sombrero”): la situación se toma en su centro.</li>
</ol>
<p>La situación es tanto más fiable cuanto más se aproximen a <b>90°</b> los ángulos entre las líneas de posición.</p>

<h4>b) Rumbo y distancia entre dos puntos</h4>
<ol>
<li>Marcar los dos puntos por sus coordenadas.</li>
<li>Unirlos con la regla y trasladar la línea a la rosa: se obtiene el <b>rumbo verdadero</b>.</li>
<li>Medir la distancia con el compás y llevarla a la <b>escala de latitudes</b>.</li>
<li>Si se pide el rumbo de aguja: <code>Ra = Rv − Ct</code>.</li>
</ol>

<h4>c) Situación de estima</h4>
<ol>
<li>Partir de la situación conocida (la de salida).</li>
<li>Trazar el rumbo verdadero seguido.</li>
<li>Calcular la distancia navegada: <code>D = V × t</code>.</li>
<li>Llevar esa distancia sobre el rumbo con el compás de puntas: ahí está la situación de estima.</li>
<li>Leer sus coordenadas en los márgenes de la carta.</li>
</ol>

<h4>d) Hora de llegada y velocidad necesaria</h4>
<ul>
<li>Distancia medida en la carta ÷ velocidad = tiempo. Sumarlo a la hora de salida.</li>
<li>Si se pide la velocidad para llegar a una hora concreta: <code>V = D / t</code>.</li>
<li>Cuidado con las <b>horas</b>: pasar los minutos a decimales y volver a convertirlos al final.</li>
</ul>

<h3>4. Símbolos y abreviaturas de la carta</h3>
<div class="tablewrap"><table>
<thead><tr><th>Símbolo</th><th>Significado</th></tr></thead>
<tbody>
<tr><td><b>A / S / F / P / Co / Cn</b></td><td>Naturaleza del fondo: arena, sílice, fango, piedra, coral, conchuela</td></tr>
<tr><td><b>Cifras del fondo</b></td><td>Sondas en metros referidas al cero hidrográfico</td></tr>
<tr><td><b>Cifra subrayada</b></td><td>Zona que <b>queda en seco</b> en bajamar</td></tr>
<tr><td><b>+</b> o <b>*</b></td><td>Roca o bajo peligroso</td></tr>
<tr><td><b>Curvas de nivel del fondo</b></td><td>Isóbatas (líneas de igual profundidad)</td></tr>
<tr><td><b>Gp D(2) B 10s 25m 12M</b></td><td>Faro: grupo de 2 destellos blancos, periodo 10 s, elevación 25 m, alcance 12 millas</td></tr>
<tr><td><b>Ra Ref / Racon</b></td><td>Reflector o baliza respondedora de radar</td></tr>
<tr><td><b>Pecio</b></td><td>Casco hundido, con o sin peligro para la navegación</td></tr>
</tbody></table></div>

<h3>5. Errores que más se cometen</h3>
<div class="warnbox">
<ul style="margin-bottom:0">
<li>Medir distancias en la escala de <b>longitudes</b>: siempre en la de <b>latitudes</b>.</li>
<li>Olvidar el signo: <b>E positivo, W negativo</b>.</li>
<li>Confundir <b>demora</b> (desde el norte) con <b>marcación</b> (desde la proa).</li>
<li>No actualizar la <b>declinación</b> al año en curso.</li>
<li>Trazar la demora desde el barco en lugar de <b>desde el objeto</b> hacia el barco (o usar la demora inversa sin restar/sumar 180°).</li>
<li>Mezclar horas y minutos en la fórmula <code>D = V × t</code>.</li>
</ul>
</div>
`;
