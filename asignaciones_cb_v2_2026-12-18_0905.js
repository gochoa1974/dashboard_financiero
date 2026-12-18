/* Cima Blanca · anuncio asignado por reserva, compartido v2 · 18 dic 2026 09:05 (Ecuador)
   v2: cada asignación guarda su ORIGEN (CSV Airbnb · 6 pax · archivo, KPI · lápiz, KPI · lote por título); detalle(código) lo devuelve; asignar() parte solo en tandas de 400 y avisa cuántas alcanzó si se corta.
   Guarda por CÓDIGO de reserva (nunca por título) a qué anuncio pertenece: 4, 6 u 8 pax (LST-03_4 pax · LST-01_6 pax · LST-02_8 pax).
   El título que publica Airbnb puede cambiar o repetirse; esta asignación no. Mientras exista, manda sobre el catálogo por título.
   Fuente de verdad: hoja ANUNCIO_RESERVA (Apps Script de Parámetros v8b). Aquí solo hay una copia guardada en el dispositivo.
   Sincronizar v19 la aplica al maestro; KPI la aplica al leer y trae el lápiz para asignar. */
(function () {
  'use strict';
  var URL = 'https://script.google.com/macros/s/AKfycbxJX9a0T36KJWdDB4sGZ0FAGufRCTRwQgxmUwGQqZAlXu5754Jh2ghxv6nU8wkMmqV8xw/exec';
  var KC = 'cb_asign_v1', KCLAVE = 'cimablanca_clave';
  var D = null;
  try { D = JSON.parse(localStorage.getItem(KC) || 'null'); } catch (e) { D = null; }
  function clave() { try { return localStorage.getItem(KCLAVE) || ''; } catch (e) { return ''; } }
  function usuario() { try { var p = window.CB && window.CB.perfil; return p ? String(p.usuario || p.nombre || '') : ''; } catch (e) { return ''; } }
  function guardar(j) {
    D = { t: Date.now(), asignaciones: j.asignaciones || [], anuladas: j.anuladas || [] };
    try { localStorage.setItem(KC, JSON.stringify(D)); } catch (e) {}
    try { window.dispatchEvent(new Event('cb-asign')); } catch (e) {}
    return j;
  }
  function llamar(body) {
    var k = clave(); if (!k) return Promise.reject(new Error('Sin sesión: vuelve a entrar.'));
    return fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ clave: k, usuario: usuario() }, body)) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.ok) {
          var m = String(j.error || '');
          if (/desconocida/i.test(m)) throw new Error('Falta instalar el parche v8 del Apps Script de Parámetros (parte B: anuncio por reserva).');
          throw new Error(m || 'Error en el anuncio por reserva');
        }
        return j;
      });
  }
  var A = window.AsignacionesCB = {
    /* { CÓDIGO: 'LST-0X_N pax' } de la copia guardada */
    mapa: function () {
      var m = {};
      if (D && D.asignaciones) D.asignaciones.forEach(function (x) { if (x && x.codigo && x.alias) m[String(x.codigo).toUpperCase()] = x.alias; });
      return m;
    },
    /* { CÓDIGO: 1 } de las asignaciones que se deshicieron (hasta el próximo Sincronizar el maestro aún puede traerlas) */
    anuladas: function () {
      var m = {};
      if (D && D.anuladas) D.anuladas.forEach(function (c) { if (c) m[String(c).toUpperCase()] = 1; });
      return m;
    },
    datos: function () { return D; },
    cargar: function () { return llamar({ accion: 'listarAsignaciones' }).then(guardar); },
    /* items: [{codigo, alias, titulo, antes}]. antes = anuncio que este aparato veía en la tabla ('' si no había).
       Devuelve {aplicadas, omitidas:[{codigo, motivo}]}: las omitidas cambiaron en otro aparato y no se tocaron. */
    asignar: function (items, deshacer, origen) {
      var tandas = [], i, tot = { aplicadas: 0, confirmadas: 0, omitidas: [] }, ult = null;
      for (i = 0; i < items.length; i += 400) tandas.push(items.slice(i, i + 400));
      if (!tandas.length) return Promise.reject(new Error('No hay reservas que asignar.'));
      var p = Promise.resolve();
      tandas.forEach(function (t, k) {
        p = p.then(function () {
          return llamar({ accion: 'asignarAnuncios', items: t, deshacer: !!deshacer, origen: origen || '' }).then(function (j) {
            tot.aplicadas += j.aplicadas || 0; tot.confirmadas += j.confirmadas || 0; tot.omitidas = tot.omitidas.concat(j.omitidas || []); ult = j; guardar(j);
          }, function (e) { e.parcial = { tandas: k, de: tandas.length, aplicadas: tot.aplicadas }; throw e; });
        });
      });
      return p.then(function () { return Object.assign({}, ult, tot); });
    },
    /* {alias, titulo, editado_en, editado_por, origen} de la asignación guardada de ese código, o null */
    detalle: function (codigo) {
      var c = String(codigo || '').toUpperCase(), r = null;
      if (D && D.asignaciones) D.asignaciones.forEach(function (x) { if (x && String(x.codigo).toUpperCase() === c) r = x; });
      return r;
    }
  };
  /* Refresco silencioso: si hay sesión y la copia tiene más de 10 minutos, la actualiza en segundo plano. */
  if (!D || Date.now() - (D.t || 0) > 600000) setTimeout(function () { if (clave()) A.cargar().catch(function () {}); }, 2600);
})();
