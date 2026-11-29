'use strict'

/**
 * Política de cierre de la ventana principal y menú de la bandeja.
 *
 * Este módulo no depende de Electron para poder probarse con `node:test`.
 */

/**
 * Decide qué hacer cuando el usuario intenta cerrar la ventana principal.
 *
 * @param {{ quitting: boolean, trayAvailable: boolean }} options
 * @returns {'hide' | 'close'}
 */
function resolveCloseAction({ quitting, trayAvailable }) {
  if (quitting) return 'close'
  return trayAvailable ? 'hide' : 'close'
}

/**
 * Construye la plantilla del menú contextual de la bandeja.
 *
 * @param {{ appName: string, onShow: Function, onQuit: Function }} options
 * @returns {Array<object>}
 */
function buildTrayMenuTemplate({ appName, onShow, onQuit } = {}) {
  if (typeof appName !== 'string' || appName.trim() === '') {
    throw new TypeError('appName debe ser una cadena no vacía')
  }
  if (typeof onShow !== 'function') {
    throw new TypeError('onShow debe ser una función')
  }
  if (typeof onQuit !== 'function') {
    throw new TypeError('onQuit debe ser una función')
  }

  return [
    { label: 'Mostrar ventana', click: onShow },
    { type: 'separator' },
    { label: `Cerrar ${appName}`, click: onQuit },
  ]
}

module.exports = { resolveCloseAction, buildTrayMenuTemplate }
