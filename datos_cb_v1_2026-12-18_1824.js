/* Cima Blanca · lector único del maestro v1 · 18 dic 2026 18:24 (Ecuador)
   Todas las pantallas leen el maestro por aquí.
   · Pregunta al servidor al abrir, al volver a primer plano y al volver la red; si no cambió, no se descarga de nuevo.
   · Como mucho una consulta cada 5 minutos por aparato, salvo que se pida (forzar) o que este aparato acabe de sincronizar.
   · Guarda la copia en «cimablanca_ing_maestro» (la misma de siempre): sin red, las pantallas siguen con ella.
   · Avisa con el evento «cb:maestro» → detail: {data, mod, desactualizado, cambio, motivo}. No redirige a ninguna parte. */
(function () {
  'use strict';
  var KC = 'cimablanca_ing_maestro', KR = 'cb_maestro_rev', KS = 'cimablanca_sync_info';
  var MINIMO = 5 * 60000, OCUPADO = 15000;
  var vuelo = null, auto = false;

  function ld(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function sv(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function leer() { var c = ld(KC); return c && c.data ? c : null; }
  function rev() { return ld(KR) || {}; }
  function anotar(o) { var r = rev(), k; for (k in o) r[k] = o[k]; sv(KR, r); }
  function avisar(d) { try { window.dispatchEvent(new CustomEvent('cb:maestro', { detail: d })); } catch (e) {} }

  /* ¿la copia se puede usar sin preguntar? */
  function reciente() {
    var r = rev(), s = ld(KS), ahora = Date.now();
    if (s && s.t && new Date(s.t).getTime() > (r.t || 0)) return false;          /* se sincronizó después de la última consulta */
    if (r.t && r.t <= ahora && ahora - r.t < MINIMO) return true;
    return !!r.v && r.v <= ahora && ahora - r.v < OCUPADO;                       /* otra pantalla está preguntando ahora */
  }

  /* opciones: forzar (no esperar los 5 minutos) · completo (descargar aunque no haya cambiado) · motivo */
  function traer(op) {
    op = op || {};
    var c = leer();
    if (vuelo && !op.completo) return vuelo;
    if (c && !op.forzar && !op.completo && navigator.onLine !== false && reciente())
      return Promise.resolve({ data: c.data, mod: c.mod, desactualizado: !!rev().desactualizado, cambio: false, motivo: op.motivo || '' });
    if (!window.CB || typeof CB.llamar !== 'function') return Promise.reject(new Error('Sin acceso'));
    var mod = !op.completo && c && typeof c.mod === 'number' ? c.mod : 0;
    anotar({ v: Date.now() });
    var p = CB.llamar('maestro', { modificado: mod }).then(function (j) {
      var antes = leer(), nuevo = !j.igual && j.data ? { mod: j.modificado, data: j.data } : null;
      var usar = nuevo || antes || c;
      if (!usar) throw new Error('El lector no devolvió datos');
      var guardado = nuevo ? sv(KC, nuevo) : true;
      var cambio = !!nuevo && (!antes || antes.mod !== nuevo.mod);
      var meta = { v: 0, desactualizado: !!j.desactualizado };
      if (guardado) meta.t = Date.now();
      if (cambio && guardado) meta.g = Date.now();
      anotar(meta);
      var res = { data: usar.data, mod: usar.mod, desactualizado: !!j.desactualizado, cambio: cambio, motivo: op.motivo || '' };
      avisar(res);
      return res;
    });
    vuelo = p.then(function (r) { vuelo = null; return r; }, function (e) { vuelo = null; anotar({ v: 0 }); throw e; });
    return vuelo;
  }

  function listo() { return !!(window.CB && CB.perfil && !CB.bloqueado); }
  function revisar(motivo) { if (listo()) traer({ motivo: motivo, forzar: motivo === 'online' }).catch(function () {}); }

  /* la pantalla lo llama una vez para refrescarse sola */
  function iniciarAuto() {
    if (auto) return; auto = true;
    if (window.CB && CB.ready) CB.ready.then(function () { revisar('abrir'); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') revisar('visible'); });
    window.addEventListener('online', function () { revisar('online'); });
    /* otra pestaña o marco del mismo aparato guardó una copia nueva */
    window.addEventListener('storage', function (e) {
      if (e.key !== KC) return;
      var c = leer(); if (c) avisar({ data: c.data, mod: c.mod, desactualizado: !!rev().desactualizado, cambio: true, motivo: 'otra' });
    });
  }

  window.CBDatos = { leer: leer, traer: traer, auto: iniciarAuto, recibido: function () { return rev().g || 0; } };
})();
