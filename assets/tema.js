/*
 * Vibe Coding Educativo – tema claro u oscuro
 * SPDX-License-Identifier: GPL-3.0-only
 *
 * Se carga en el <head>, antes de pintar, para que la página no parpadee.
 * Al abrir la web manda el tema del sistema. Lo que se elige con el botón se
 * mantiene mientras el sistema no cambie el suyo (de día a noche, por ejemplo),
 * y solo dura lo que la pestaña abierta: no se recuerda para otra visita
 * (ADR 0003).
 */
(function () {
    var CLAVE = 'vceTema';
    var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function temaSistema() {
        return mq && mq.matches ? 'dark' : 'light';
    }

    function leerEleccion() {
        try {
            return JSON.parse(sessionStorage.getItem(CLAVE) || 'null');
        } catch (e) {
            return null;
        }
    }

    function guardarEleccion(valor) {
        try {
            if (valor) sessionStorage.setItem(CLAVE, JSON.stringify(valor));
            else sessionStorage.removeItem(CLAVE);
        } catch (e) { /* sin almacenamiento: el botón sigue funcionando en esta página */ }
    }

    function aplicar(tema) {
        document.documentElement.dataset.theme = tema;
        document.dispatchEvent(new CustomEvent('vce:tema', { detail: tema }));
    }

    // Lo elegido vale solo si el sistema sigue igual que cuando se eligió
    var eleccion = leerEleccion();
    if (eleccion && eleccion.sistema === temaSistema()) aplicar(eleccion.tema);
    else {
        guardarEleccion(null);
        aplicar(temaSistema());
    }

    if (mq) {
        var alCambiar = function () {
            guardarEleccion(null);
            aplicar(temaSistema());
        };
        if (mq.addEventListener) mq.addEventListener('change', alCambiar);
        else if (mq.addListener) mq.addListener(alCambiar);
    }

    window.vceTema = {
        actual: function () {
            return document.documentElement.dataset.theme;
        },
        alternar: function () {
            var nuevo = this.actual() === 'dark' ? 'light' : 'dark';
            var sistema = temaSistema();
            guardarEleccion(nuevo === sistema ? null : { tema: nuevo, sistema: sistema });
            aplicar(nuevo);
        }
    };
})();
