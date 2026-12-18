/* Cima Blanca · nombres de huésped corregidos, compartido v1 · 17 dic 2026 19:40 (Ecuador)
   Guarda por CÓDIGO de reserva (nunca por nombre) el nombre corregido y el original de Airbnb.
   Fuente de verdad: hoja NOMBRES_CORREGIDOS (Apps Script de Parámetros v8). Aquí solo hay una copia guardada en el dispositivo.
   Sincronizar v18 aplica esta tabla al maestro; KPI la aplica al leer y trae el lápiz para corregir. */
(function () {
  'use strict';
  var URL = 'https://script.google.com/macros/s/AKfycbxJX9a0T36KJWdDB4sGZ0FAGufRCTRwQgxmUwGQqZAlXu5754Jh2ghxv6nU8wkMmqV8xw/exec';
  var KC = 'cb_nombres_v1', KCLAVE = 'cimablanca_clave', MAX = 80;
  var RE = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\s'’.\-]*$/;
  var D = null;
  try { D = JSON.parse(localStorage.getItem(KC) || 'null'); } catch (e) { D = null; }
  /* quita las marcas invisibles de dirección que a veces trae el CSV de Airbnb y junta espacios */
  function limpio(s) { return String(s == null ? '' : s).replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim(); }
  function clave() { try { return localStorage.getItem(KCLAVE) || ''; } catch (e) { return ''; } }
  function usuario() { try { var p = window.CB && window.CB.perfil; return p ? String(p.usuario || p.nombre || '') : ''; } catch (e) { return ''; } }
  function guardar(j) {
    D = { t: Date.now(), nombres: j.nombres || [], anulados: j.anulados || [] };
    try { localStorage.setItem(KC, JSON.stringify(D)); } catch (e) {}
    try { window.dispatchEvent(new Event('cb-nombres')); } catch (e) {}
    return D;
  }
  function llamar(body) {
    var k = clave(); if (!k) return Promise.reject(new Error('Sin sesión: vuelve a entrar.'));
    return fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ clave: k, usuario: usuario() }, body)) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.ok) {
          var m = String(j.error || '');
          if (/desconocida/i.test(m)) throw new Error('Falta instalar el parche v8 del Apps Script de Parámetros (nombres corregidos).');
          throw new Error(m || 'Error en los nombres corregidos');
        }
        return j;
      });
  }
  var N = window.NombresCB = {
    limpio: limpio,
    MAX: MAX,
    /* '' si el nombre sirve; si no, el motivo en palabras simples (mismas reglas que Cancelaciones y el Apps Script) */
    validar: function (s) {
      s = limpio(s);
      if (!s) return 'Escribe el nombre completo.';
      if (s.length > MAX) return 'Máximo ' + MAX + ' letras.';
      if (!RE.test(s)) return 'Usa solo letras, espacios, punto, apóstrofo o guion.';
      return '';
    },
    /* { CÓDIGO: {codigo, nombre, original, editado_en, editado_por} } de la copia guardada */
    mapa: function () {
      var m = {};
      if (D && D.nombres) D.nombres.forEach(function (x) { if (x && x.codigo && x.nombre) m[String(x.codigo).toUpperCase()] = x; });
      return m;
    },
    /* { CÓDIGO: nombre de Airbnb } de los nombres que se devolvieron al original (hasta el próximo Sincronizar el maestro aún trae el corregido) */
    restaurados: function () {
      var m = {};
      if (D && D.anulados) D.anulados.forEach(function (x) { if (x && x.codigo && x.original) m[String(x.codigo).toUpperCase()] = x.original; });
      return m;
    },
    datos: function () { return D; },
    cargar: function () { return llamar({ accion: 'listarNombres' }).then(guardar); },
    /* antes = nombre corregido que este aparato veía (para no pisar un cambio hecho en otro aparato) */
    corregir: function (codigo, nombre, original, antes) { return llamar({ accion: 'corregirNombre', codigo: codigo, nombre: limpio(nombre), original: limpio(original), antes: limpio(antes) }).then(guardar); },
    restaurar: function (codigo, antes) { return llamar({ accion: 'corregirNombre', codigo: codigo, restaurar: true, antes: limpio(antes) }).then(guardar); }
  };
  /* Refresco silencioso: si hay sesión y la copia tiene más de 10 minutos, la actualiza en segundo plano. */
  if (!D || Date.now() - (D.t || 0) > 600000) setTimeout(function () { if (clave()) N.cargar().catch(function () {}); }, 2500);
})();
