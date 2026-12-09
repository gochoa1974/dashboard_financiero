/* glosario_cb_v1.12 (9 dic 2026): «Pago de Airbnb» pasa a llamarse «Pago neto al anfitrión» (en las fórmulas, «Pago neto al Anf.»; «Centro de resoluciones» se abrevia «Resoluciones»). ADR AirDNA y ADR ajustado usan ese nombre. Solo cambian textos. Vuelta atrás: poner glosario_cb_v1.11. */
/* glosario_cb_v1.11 (8 dic 2026): «ADR ajustado» (la cifra de Gustavo: pago de la plataforma − costo real de limpieza) se suma a ADR PriceLabs y ADR AirDNA. «Las tres miradas» pasa a llamarse «Las miradas» y cambia sus columnas; «ADR» y «Bases de cálculo» explican las tres versiones (ADR PriceLabs, ADR AirDNA, ADR ajustado); «Neto, bruto, con y sin limpieza» suma «Pago de Airbnb» y «Todo descontado». Vuelta atrás: poner glosario_cb_v1.10.
   glosario_cb_v1.10 (8 dic 2026): «Ingreso ganado» e «Ingreso por ganar» reemplazan a «ya durmió» y «por dormir» en todo lo que es dinero; entradas nuevas «Ingreso ganado», «Ingreso por ganar» y «Forecast del mes». Las noches se siguen contando como dormidas / por dormir. Las definiciones de Hotelería no cambian.
   glosario_cb_v1.9 (26 nov 2026 16:03): «Cobro por cancelación» (Paquete B). Entrada nueva; «Noche vendida», «Ocupación», «ADR» e «Ingresos» aclaran que en una reserva cancelada con cobro solo cuentan las noches que el huésped durmió.
   glosario_cb_v1.8 (26 nov 2026 15:40): «Una sola historia del dinero». «Devengado» pasa a llamarse «Ingresos» y «Caja», «Cobrado» (se conservan las direcciones #devengado y #caja). Entradas nuevas: Escalera del dinero, Extras, Gastos, Capital de la hipoteca, Gastos + capital, Por pagar, Salió del banco, Queda después de la deuda. Las definiciones de Hotelería no cambian.
   glosario_cb_v1.7 (20 oct 2026 13:15): etiqueta de color por base en el ADR y cada nota dice qué base (Mi ingreso, PriceLabs o AirDNA) usa cada criterio.
   glosario_cb_v1.6 (20 oct 2026 12:30): entrada nueva «Las tres miradas» (tabla Mi ingreso / PriceLabs / AirDNA) y nota de marcas.
   glosario_cb_v1.5 (20 oct 2026 11:45): entradas nuevas (rangos móviles, fecha de reserva y de llegada, mediana y promedio, datos de mercado estimados); ADR y RevPAR revisados.
/* glosario_cb_v1.4 (20 oct 2026 11:30): nueva entrada «Bases de cálculo»; ventana y duración según la base.
   glosario_cb_v1 (20 oct 2026 10:00): fuente única de definiciones + ayuda ⓘ + hoja de ayuda. Lo usan Hotelería y la pantalla Glosario. */
(function(){
var T={
base:{g:"Dinero",t:"Neto, bruto, con y sin limpieza",q:"Cada cifra dice en qué base está calculada, para que puedas compararla con otras herramientas sin confundirte.",
  lista:[["Neto","Ingreso neto: lo que recibes tú, después de restar la comisión de Airbnb u otra plataforma (OTA). Lo usa el ADR ajustado."],["Bruto","Ingreso bruto: lo que paga el huésped, antes de restar la comisión de Airbnb u otra plataforma (OTA). Lo usa el ADR PriceLabs."],["Pago neto al anfitrión","Lo que recibes de la plataforma (Airbnb), ya sin su comisión. En las fórmulas se abrevia «Pago neto al Anf.». Es la base del ADR AirDNA y el punto de partida del ADR ajustado."],["Sin limpieza","No cuenta la tarifa de limpieza que cobras al huésped. Lo usa el ADR PriceLabs."],["Con limpieza","Suma la tarifa de limpieza que cobras al huésped. Lo usa el ADR AirDNA."],["Todo descontado","Ya sin la comisión de la plataforma y sin lo que de verdad cuesta limpiar. Es el ADR ajustado."]],
  v:"Hotelería, Resultados"},
bases:{g:"Dinero",t:"Bases de cálculo",q:"En Hotelería eliges con qué reglas se calculan el ADR y el RevPAR. Cambian los números, los nombres y las etiquetas; la ocupación no cambia.",
  lista:[["ADR PriceLabs","(Bruto − limpieza) ÷ noches. Ventana de reserva, duración de estadía y reservas: mediana de las reservas hechas en el período."],["ADR AirDNA","(Pago neto al Anf. + extras de Resoluciones) ÷ noches. Pago neto al anfitrión (Anf.) = lo que recibes, ya sin la comisión de la plataforma."],["ADR ajustado","(Pago neto al Anf. − limpieza real) ÷ noches. Lo que de verdad te queda por noche."]],
  o:"Según la documentación pública de PriceLabs, consultada el 20 oct 2026; no está confirmado si su ADR incluye impuestos (es probable que no). El «Precio promedio diario» del reporte de reservas de PriceLabs coincide con el ADR PriceLabs en las 9 reservas comparadas el 8 dic 2026. El costo real de limpieza se lee de Parámetros y rige desde la fecha de check-in.",v:"Hotelería"},
tres_miradas:{g:"Dinero",t:"Las miradas",q:"Una tabla que muestra el mismo período con tres formas de calcular el ADR a la vez: ADR PriceLabs, ADR AirDNA y ADR ajustado. Cada fila es un indicador y cada columna, una forma de calcularlo.",
  lista:[["ADR PriceLabs","(Bruto − limpieza) ÷ noches. Es la referencia: las otras dos se comparan contra ella. Ventana de reserva, duración de estadía y reservas, por fecha de reserva."],["ADR AirDNA","(Pago neto al Anf. + extras de Resoluciones) ÷ noches. Incluye la limpieza."],["ADR ajustado","(Pago neto al Anf. − limpieza real) ÷ noches. Lo que de verdad te queda por noche: la comisión y la limpieza que gastas ya están descontadas."]],
  c:["Pago neto al Anf. = pago neto al anfitrión: lo que recibes, ya sin la comisión de la plataforma.","La ocupación y las noches son iguales en las tres columnas: no dependen del dinero.","La columna de la base que tienes activa arriba va sombreada.","Sigue el período que elijas (mes, 7, 30 o 365 días, año).","Con menos de 10 noches vendidas la cifra se mueve mucho: la tarjeta lo avisa como «muestra pequeña»."],
  o:"PriceLabs y AirDNA son marcas de sus respectivos dueños. Cima Blanca no está afiliada a ellas y replica sus metodologías públicas solo para comparar. Los colores de cada columna son propios.",v:"Hotelería"},
noche_disp:{g:"Noches",t:"Noche disponible",q:"Una noche que se podía vender. En Hotelería es cada día transcurrido desde la primera reserva, hasta ayer.",f:"Cada día transcurrido, menos las noches bloqueadas o de cortesía",e:"Del 1 al 18 de octubre hay 18 noches; si 1 fue de cortesía, quedan 17 disponibles.",
  o:"Una noche de cortesía (por ejemplo, regalada a un familiar) se trata como bloqueada: sale de las disponibles y de las vendidas, y no tiene ingreso. AirDNA y PriceLabs también sacan las noches bloqueadas. Hoy se detectan las extensiones sin pago; los bloqueos del panel Cancelaciones y bloqueos aún no llegan al maestro.",v:"Hotelería"},
noche_vend:{g:"Noches",t:"Noche vendida",q:"Una noche con huésped que pagó. La noche de salida no cuenta. Incluye las extensiones de estadía pagadas; las noches de cortesía no cuentan.",f:"Cada noche entre la llegada y la salida",e:"Llega el 9 y sale el 11 = 2 noches vendidas.",
  o:"Si el huésped canceló y Airbnb pagó por la política, solo cuentan las noches que de verdad durmió. Lo que se pagó por las noches libres no es una noche vendida: se llama «Cobro por cancelación».",v:"Hotelería, Ingresos"},
ocupacion:{g:"Indicadores",t:"Ocupación",q:"Qué parte de las noches disponibles tuvo huésped.",f:"Noches vendidas ÷ noches disponibles",e:"9 ÷ 18 = 50%.",
  c:["Una noche pagada por una cancelación que nadie durmió no cuenta como ocupada.","PriceLabs y AirDNA sacan las noches bloqueadas del cálculo.","La ocupación de mercado de PriceLabs es estimada y promedia todos los listados del set, incluidos los inactivos: no es comparable directo con la tuya."],v:"Hotelería"},
adr:{g:"Indicadores",t:"ADR · tarifa media por noche",q:"Cuánto se cobra, en promedio, por cada noche vendida. Las noches vacías no cuentan. El cobro por cancelación tampoco entra: no es una noche vendida.",f:"Ingreso de hospedaje ÷ noches vendidas",e:"2 noches a $100 cada una = ADR de $100.",
  tt:"Tres versiones. Ejemplo: 2 noches a $100 + $30 de limpieza = $230 de bruto. Airbnb cobra 15,5% y el pago neto al anfitrión es $194,35. Tu limpieza real cuesta $20",
  tabla:[["ADR PriceLabs","($230 − $30) ÷ 2","$100,00","pl"],["ADR AirDNA","$194,35 ÷ 2","$97,18","adna"],["ADR ajustado","($194,35 − $20) ÷ 2","$87,18","aj"]],
  c:["ADR PriceLabs: bruto menos la limpieza. Desde el 15 sep 2026 la comisión de Airbnb va dentro de la tarifa del mercado (históricos y precios actuales).","ADR AirDNA: pago neto al anfitrión (lo que recibes, ya sin la comisión) más lo que cobra el Centro de resoluciones; incluye la limpieza.","ADR ajustado es tu cifra: al pago neto al anfitrión le resta lo que de verdad gastas en limpiar. El remanente de la limpieza queda adentro: de los $30 cobrados, Airbnb se queda $4,65 y te llegan $25,35; menos los $20 que gastas, te sobran $5,35."],v:"Hotelería, Resultados"},
revpar:{g:"Indicadores",t:"RevPAR",q:"Cuánto rinde cada noche disponible, se venda o no. Baja tanto con noches vacías como con precios bajos, por eso es el mejor resumen.",f:"Ingreso ÷ noches disponibles = ADR × ocupación",e:"$82,43 × 50% = $41,22.",
  c:["AirDNA y PriceLabs sacan las noches bloqueadas de las disponibles.","Mi ingreso: RevPAR neto y sin limpieza.","PriceLabs: RevPAR bruto y sin limpieza.","AirDNA: RevPAR bruto y con limpieza."],v:"Hotelería, Resultados"},
duracion:{g:"Indicadores",t:"Duración de estadía",q:"Cuántas noches se queda cada huésped. Antes se llamaba «Estadía media».",f:"Noches por reserva con check-in en el período",e:"Reservas de 1, 2 y 6 noches: promedio 3, mediana 2.",
  c:["PriceLabs usa la mediana, para que una estadía larga no distorsione. Aquí ves la mediana y el promedio.","Mi ingreso y AirDNA cuentan las reservas con llegada en el período."],o:"Con la base PriceLabs se cuentan las reservas hechas en el período, como hace PriceLabs; con Mi ingreso y AirDNA, las que llegan en el período.",v:"Hotelería"},
ventana:{g:"Indicadores",t:"Ventana de reserva",q:"Con cuántos días de anticipación reservan tus huéspedes. Antes se llamaba «Anticipación».",f:"Fecha de llegada − fecha de reserva",e:"Reservó el 1 oct, llega el 9 oct = 8 días.",c:["Mismo nombre que PriceLabs.","PriceLabs muestra la mediana de las reservas hechas en el período. Con la base PriceLabs verás lo mismo; con Mi ingreso y AirDNA, el promedio."],v:"Hotelería"},
cancelaciones:{g:"Indicadores",t:"Cancelaciones",q:"Reservas canceladas, contadas por la fecha de check-in.",f:"Cancelaciones registradas con check-in en el período",
  o:"Todavía no distingue quién canceló. Para la meta de Superhost (menos del 1%) solo cuentan las canceladas por el anfitrión.",v:"Hotelería, Cancelaciones"},
rangos_moviles:{g:"Períodos y datos",t:"Rangos móviles: 7, 30 y 365 días",q:"Los últimos 7, 30 o 365 días contados hacia atrás desde ayer. Avanzan cada día. Son los mismos rangos que usa PriceLabs.",f:"Desde (ayer − N + 1 días) hasta ayer",e:"Hoy 20 oct, «30 días» va del 20 sep al 19 oct.",
  c:["PriceLabs compara cada rango con el período anterior de igual duración; Hotelería hace lo mismo."],
  o:"Si el período anterior empieza antes de tu primera reserva, no se muestra la variación. Un día de diferencia con PriceLabs se nota en 7 días y casi nada en 365. Los rangos móviles solo están en KPIs · Hotelería, no en Ingresos, Gastos ni Resultados.",v:"Hotelería"},
fechas:{g:"Períodos y datos",t:"Fecha de reserva y fecha de llegada",q:"La fecha de reserva es el día en que el huésped reservó. La fecha de llegada (check-in) es el día en que se hospeda. El mismo período da cifras distintas según cuál se use.",f:"Ventana de reserva = fecha de llegada − fecha de reserva",e:"Reservó el 28 sep y llega el 5 oct: cuenta en septiembre por fecha de reserva y en octubre por fecha de llegada.",
  c:["PriceLabs cuenta ventana de reserva, duración de estadía y reservas por fecha de reserva, sobre las reservas hechas en el período."],
  o:"Con la base PriceLabs, Hotelería hace lo mismo. Con Mi ingreso y AirDNA usa la fecha de llegada. La ocupación, el ADR y el RevPAR siempre se cuentan por noche vendida.",v:"Hotelería"},
mediana:{g:"Períodos y datos",t:"Mediana y promedio",q:"El promedio suma todo y divide. La mediana es el valor del medio. Una estadía muy larga sube el promedio, pero casi no mueve la mediana.",f:"Mediana: ordena los valores y toma el del centro. Promedio: suma ÷ cantidad",e:"Estadías de 1, 2 y 6 noches: promedio 3 y mediana 2.",
  c:["PriceLabs muestra la mediana (percentil 50) en la duración de estadía y en la ventana de reserva."],v:"Hotelería"},
mercado:{g:"Períodos y datos",t:"Datos de mercado estimados",q:"Las cifras de PriceLabs y AirDNA son de un conjunto de anuncios del mercado y son estimadas. Las tuyas son reales y de tu apartamento.",
  c:["Nunca coinciden al decimal: sirven para ver el nivel y la tendencia.","Compara el mismo período y la misma base de cálculo.","El «ingreso estimado por renta» de PriceLabs es un promedio por anuncio: no se compara con tu ADR ni con tu RevPAR.","Los «listados disponibles» son la cantidad de anuncios del set; es contexto, no un indicador tuyo."],
  o:"Para compararte, elige la base PriceLabs o AirDNA y usa el mismo rango que en su panel.",v:"Hotelería"},
bruto:{g:"Dinero",t:"Ingreso bruto",q:"Lo que paga el huésped, antes de restar la comisión de Airbnb u otra plataforma (OTA).",f:"Lo cobrado al huésped por el hospedaje",e:"Reserva de $230: el ingreso bruto es $230.",o:"PriceLabs y AirDNA reportan en bruto: PriceLabs sin limpieza y AirDNA con limpieza. Para compararte con cada una, elige su base en Hotelería.",v:"Resultados, Ingresos"},
neto:{g:"Dinero",t:"Ingreso neto",q:"El ingreso que recibes tú, después de restar la comisión de Airbnb u otra plataforma (OTA).",f:"Ingreso bruto − comisión de la plataforma",e:"Reserva de $230 con comisión 15,5% = $194,35.",o:"Es la base Mi ingreso, tu indicador propio. Ni PriceLabs ni AirDNA usan el neto.",v:"Resultados, Ingresos"},
por_liquidar:{g:"Dinero",t:"Por liquidar",q:"Dinero esperado que Airbnb todavía no transfiere.",v:"Ingresos"},
escalera:{g:"Dinero",t:"Escalera del dinero",q:"La misma cuenta en todas las pantallas: Ingresos − Gastos = Resultado − Capital de la hipoteca = lo que queda después de la deuda. Cada fila se suma o se resta a la anterior.",
  lista:[["Ingresos","Noches + cobro por cancelación + extras cobrados, netos de comisión: es el ingreso ganado."],["Gastos","Recurrentes + variables. Sin el capital de la hipoteca."],["Resultado","Ingresos − Gastos, antes de depreciación."],["Capital de la hipoteca","Baja tu deuda. No es gasto, pero sí sale de tu caja."],["Queda después de la deuda","Resultado − capital de la hipoteca."]],
  o:"No es el saldo de tu banco: falta lo que Airbnb aún no te transfiere (por liquidar). Si hay gastos anotados que aún no pagas, la escalera los muestra como una fila «Por pagar».",v:"Ingresos, Gastos, Resultados, Hoy"},
devengado:{g:"Dinero",t:"Ingresos",q:"Lo que generó el negocio en el período: el ingreso ganado de las noches que ya pasaron y de los cobros por cancelación, netos de la comisión de Airbnb, más los extras cobrados. Incluye lo que Airbnb aún no te transfiere.",f:"Noches (neto) + cobro por cancelación + extras cobrados",o:"El «ingreso por ganar» (noches que aún no pasan) no cuenta hasta que pasen las noches. No es plata en tu banco: para eso mira «Cobrado».",v:"Ingresos, Resultados, Hoy"},
ingreso_ganado:{g:"Dinero",t:"Ingreso ganado",q:"El ingreso neto de las noches que ya pasaron, más los extras ya cobrados. Antes decía «ya durmió».",f:"Noches ya dormidas (neto) + cobro por cancelación + extras cobrados",e:"Reserva de 3 noches a $100 netos cada una: si ya pasaron 2 noches, el ingreso ganado es $200.",o:"Es el número grande de Ingresos y de Hoy. No es plata en tu banco: para eso mira «Cobrado».",v:"Ingresos, Resultados, Hoy"},
ingreso_por_ganar:{g:"Dinero",t:"Ingreso por ganar",q:"El ingreso neto de las noches reservadas que todavía no pasan, más los extras de reservas futuras. Antes decía «por dormir».",f:"Noches reservadas que faltan (neto) + extras de reservas futuras",e:"Reserva de 3 noches a $100 netos cada una: si falta 1 noche, el ingreso por ganar es $100.",o:"Todavía no cuenta en Ingresos: suma cuando pasan las noches. Si una reserva se cancela, deja de contar.",v:"Ingresos, Hoy"},
forecast:{g:"Dinero",t:"Forecast del mes",q:"Lo que se espera ingresar en el mes si todo lo reservado se cumple: lo ya ganado más lo que falta por ganar.",f:"Ingreso ganado + ingreso por ganar",o:"Solo cuenta lo que ya está reservado: no incluye reservas que aún no llegan. Se ve en Hoy.",v:"Hoy"},
caja:{g:"Dinero",t:"Cobrado",q:"Lo que ya entró a tu cuenta: neto ya liquidado por Airbnb más extras cobrados.",f:"Neto liquidado + extras cobrados",v:"Ingresos (Liquidaciones)"},
cobro_cancelacion:{g:"Dinero",t:"Cobro por cancelación",q:"Lo que Airbnb te paga cuando un huésped cancela y se aplica la política de cancelación. Es ingreso tuyo, pero no es una noche vendida: no entra a las noches, la ocupación ni al ADR.",f:"Lo pagado por las noches que quedaron libres",e:"Paola reservó 3 noches y canceló: Airbnb pagó $167,45. Katherine durmió 2 de esas noches a su tarifa. Las 3 noches de Paola no cuentan; los $167,45 son «Cobro por cancelación».",
  o:"Se cuenta en el mes de llegada de la reserva cancelada. El total de Ingresos no cambia; solo cambia cómo se reparte entre noches y cobro. Si el huésped durmió parte de las noches (María: 1 de 3), esa noche cuenta a su tarifa y lo demás es cobro. Se lee de Cancelaciones (casos «con compensación» y «con cobro por política»).",v:"Ingresos, Hotelería, Cancelaciones"},
extras:{g:"Dinero",t:"Extras",q:"Lo que cobras aparte del hospedaje: servicios extra y extensiones de estadía. Se cuenta en el mes de entrada de su reserva.",o:"Los extras suman a Ingresos, pero no entran al ADR; la excepción son las noches de una extensión de estadía.",v:"Ingresos, Adicionales"},
gastos:{g:"Dinero",t:"Gastos",q:"Lo que costó operar en el período: gastos recurrentes y variables, incluso los que aún no pagas. Nunca incluye el capital de la hipoteca.",f:"Recurrentes + variables",v:"Gastos, Resultados, Hoy"},
capital:{g:"Dinero",t:"Capital de la hipoteca",q:"La parte de la cuota que baja tu deuda. No es gasto (no reduce el Resultado), pero sí sale de tu caja.",v:"Gastos, Resultados"},
gastos_capital:{g:"Dinero",t:"Gastos + capital",q:"Los gastos más el capital de la hipoteca: todo lo que costó, deuda incluida. Antes se llamaba «Total egreso».",f:"Gastos + capital de la hipoteca",e:"Gastos $1.000 + capital $200 = $1.200.",v:"Gastos, Resultados"},
por_pagar:{g:"Dinero",t:"Por pagar",q:"Un gasto que ya ocurrió pero todavía no sale de tu cuenta; por ejemplo, la limpieza que se paga junta más adelante.",v:"Gastos"},
salio_banco:{g:"Dinero",t:"Salió del banco",q:"Lo que ya se pagó desde tu banco en el período: gastos + capital, menos lo pagado en efectivo y lo que aún no pagas.",f:"Gastos + capital − efectivo − por pagar",v:"Gastos"},
queda:{g:"Dinero",t:"Queda después de la deuda",q:"Lo que deja el negocio una vez pagado el capital de la hipoteca. Antes se llamaba «Caja del período» o «Flujo de caja».",f:"Resultado − capital de la hipoteca (más los gastos anotados que aún no pagas, porque todavía no salieron)",o:"No es el saldo de tu cuenta: falta lo que Airbnb aún no te transfiere.",v:"Resultados, Hoy"},
margen_limpieza:{g:"Dinero",t:"Margen de limpieza",q:"Lo que sobra de la limpieza cobrada, después de la comisión y del costo real de limpiar.",f:"Limpieza cobrada × (1 − comisión) − costo de limpieza",e:"$30 × 0,845 − $20 = $5,35.",v:"Ingresos, Resultados"}
};
var ORDER=["base","bases","tres_miradas","noche_disp","noche_vend","ocupacion","adr","revpar","duracion","ventana","cancelaciones","rangos_moviles","fechas","mediana","mercado","bruto","neto","escalera","devengado","ingreso_ganado","ingreso_por_ganar","forecast","cobro_cancelacion","extras","gastos","capital","gastos_capital","por_pagar","salio_banco","queda","por_liquidar","caja","margen_limpieza"];
var URL_G="../glosario/";
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}

var css=".gl-i{display:inline-flex;align-items:center;justify-content:center;flex:none;width:22px;height:22px;border-radius:99px;border:1.5px solid currentColor;font:800 12px/1 var(--fuente,system-ui);font-style:normal;opacity:.8}"
+".gl-h{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:44px;margin:-8px 0 0;padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}"
+".gl-h:focus-visible,.gl-t:focus-visible{outline:2px solid var(--acento,#0b7a55);outline-offset:2px;border-radius:8px}"
+".gl-t{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0;border:0;background:transparent;color:inherit;font:inherit;text-transform:inherit;letter-spacing:inherit;cursor:pointer}"
+".gl-bg{position:fixed;inset:0;background:rgba(5,16,24,.55);opacity:0;pointer-events:none;transition:opacity .2s;z-index:30}.gl-bg.on{opacity:1;pointer-events:auto}"
+".gl-sh{position:fixed;left:0;right:0;bottom:0;max-width:560px;max-height:86vh;overflow:auto;margin:0 auto;background:var(--tarjeta,#fff);color:var(--texto,#0a2233);border-radius:24px 24px 0 0;padding:16px 18px calc(20px + env(safe-area-inset-bottom));z-index:31;transform:translateY(105%);visibility:hidden;transition:transform .25s,visibility 0s .25s;font-family:var(--fuente,system-ui)}"
+".gl-sh.on{transform:none;visibility:visible;transition:transform .25s}"
+"@media(min-width:760px){.gl-sh{top:50%;bottom:auto;border-radius:24px;transform:translateY(-46%);opacity:0}.gl-sh.on{transform:translateY(-50%);opacity:1}}"
+"@media(prefers-reduced-motion:reduce){.gl-sh,.gl-bg{transition:none}}"
+".gl-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}.gl-top h3{margin:0;font-size:19px;font-weight:800;letter-spacing:-.01em}"
+".gl-x{flex:none;min-width:44px;min-height:44px;margin:-8px -10px 0 0;border:0;background:transparent;color:var(--texto-2,#4a5d6b);font:700 14px var(--fuente,system-ui);cursor:pointer}"
+".gl-q{font-size:14.5px;line-height:1.5;margin:8px 0 0}"
+".gl-box{background:color-mix(in srgb,var(--texto,#0a2233) 6%,transparent);border-radius:12px;padding:10px 12px;margin-top:10px;font-size:13px;line-height:1.55}"
+".gl-tb .bs{display:inline-block;margin:4px 0 0;padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:800;line-height:1.3}.gl-tb .bs-aj{background:#eaf6f1;color:#0b7a55}.gl-tb .bs-ab,.gl-tb .bs-mi{background:#eef2f4;color:#4a5f6e}"
+".gl-tb{margin-top:12px}.gl-tb .tt{font-size:12.5px;font-weight:800;margin:0 0 6px}.gl-tb .tr{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--linea,#dbe4ea);border-bottom-width:0;font-size:13px}.gl-tb .tr:first-of-type{border-radius:12px 12px 0 0}.gl-tb .tr:last-child{border-bottom-width:1px;border-radius:0 0 12px 12px}.gl-tb .tr small{display:block;color:var(--texto-2,#4a5d6b);font-size:12px;font-weight:500;margin-top:1px}.gl-tb .tr b.v{font-size:15px;white-space:nowrap}"
+".gl-c{margin-top:12px;border-left:4px solid var(--acento,#0b7a55);background:color-mix(in srgb,var(--acento,#0b7a55) 10%,transparent);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.5}.gl-c ul,.gl-o ul{margin:4px 0 0;padding-left:18px}"
+".gl-o{margin-top:12px;border-left:4px solid var(--pendiente,#b45309);background:color-mix(in srgb,var(--pendiente,#b45309) 11%,transparent);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.5}"
+".gl-v{font-size:12.5px;color:var(--texto-2,#4a5d6b);margin-top:10px}"
+".gl-ln{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;color:var(--acento-texto,#0b7a55);font-weight:800;font-size:14px;text-decoration:none}"
+".gl-ls{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:6px;font-size:13.5px;line-height:1.45}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function body(k,full){
  var d=T[k];if(!d)return"";
  var h='<p class="gl-q">'+esc(d.q)+'</p>';
  if(d.lista)h+='<ul class="gl-ls">'+d.lista.map(function(x){return'<li><b>'+esc(x[0])+':</b> '+esc(x[1])+'</li>';}).join("")+'</ul>';
  if(d.f||d.e)h+='<div class="gl-box">'+(d.f?'<b>Fórmula:</b> '+esc(d.f):"")+(d.f&&d.e?"<br>":"")+(d.e?'<b>Ejemplo:</b> '+esc(d.e):"")+'</div>';
  if(d.tabla)h+='<div class="gl-tb"><p class="tt">'+esc(d.tt)+'</p>'+d.tabla.map(function(r){return'<div class="tr"><div><b>'+esc(r[0])+'</b>'+(function(t){return t?'<span class="bs bs-'+r[3]+'">'+t+'</span>':'';})(({aj:'Tu cifra'})[r[3]])+'<small>'+esc(r[1])+'</small></div><b class="v">'+esc(r[2])+'</b></div>';}).join("")+'</div>';
  if(d.c)h+='<div class="gl-c"><b>Comparar con otras herramientas</b><ul>'+d.c.map(function(x){return'<li>'+esc(x)+'</li>';}).join("")+'</ul></div>';
  if(d.o)h+='<div class="gl-o"><b>Ojo al comparar</b><div>'+esc(d.o)+'</div></div>';
  if(d.v)h+='<div class="gl-v">En Cima Blanca lo ves en: '+esc(d.v)+'</div>';
  return h;
}

var bg,sh,last=null;
function mk(){
  if(sh)return;
  bg=document.createElement("div");bg.className="gl-bg";
  sh=document.createElement("div");sh.className="gl-sh";sh.setAttribute("role","dialog");sh.setAttribute("aria-modal","true");sh.setAttribute("aria-hidden","true");sh.setAttribute("aria-labelledby","glT");
  document.body.appendChild(bg);document.body.appendChild(sh);
  bg.addEventListener("click",close);
}
function open(k,from){
  var d=T[k];if(!d)return;mk();last=from||document.activeElement;
  sh.innerHTML='<div class="gl-top"><h3 id="glT">'+esc(d.t)+'</h3><button class="gl-x" type="button" aria-label="Cerrar">Cerrar ✕</button></div>'+body(k)+'<a class="gl-ln" href="'+URL_G+'#'+k+'">Ver en el glosario →</a>';
  sh.querySelector(".gl-x").addEventListener("click",close);
  bg.classList.add("on");sh.classList.add("on");sh.setAttribute("aria-hidden","false");
  setTimeout(function(){var x=sh.querySelector(".gl-x");if(x)x.focus();},50);
}
function close(){
  if(!sh)return;bg.classList.remove("on");sh.classList.remove("on");sh.setAttribute("aria-hidden","true");
  if(last&&last.focus)try{last.focus();}catch(e){}
}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-gl]");if(b){e.preventDefault();open(b.getAttribute("data-gl"),b);}});
document.addEventListener("keydown",function(e){if(e.key==="Escape")close();});

window.GLO={
  T:T,ORDER:ORDER,open:open,close:close,body:body,esc:esc,
  /* título de tarjeta con ⓘ: todo el título es un botón */
  head:function(k,label){return'<button type="button" class="gl-h" data-gl="'+k+'" aria-label="Qué es: '+esc(label)+'"><span>'+esc(label)+'</span><i class="gl-i" aria-hidden="true">i</i></button>';},
  /* texto + ⓘ en línea (para el héroe) */
  inline:function(k,label){return'<button type="button" class="gl-t" data-gl="'+k+'" aria-label="Qué es: '+esc(label)+'"><span>'+esc(label)+'</span><i class="gl-i" aria-hidden="true">i</i></button>';}
};
})();
