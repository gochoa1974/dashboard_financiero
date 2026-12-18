/* Cima Blanca · anuncio asignado por reserva, compartido v1 · 17 dic 2026 20:12 (Ecuador)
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
    asignar: function (items, deshacer) { return llamar({ accion: 'asignarAnuncios', items: items, deshacer: !!deshacer }).then(guardar); }
  };
  /* Refresco silencioso: si hay sesión y la copia tiene más de 10 minutos, la actualiza en segundo plano. */
  if (!D || Date.now() - (D.t || 0) > 600000) setTimeout(function () { if (clave()) A.cargar().catch(function () {}); }, 2600);
})();
