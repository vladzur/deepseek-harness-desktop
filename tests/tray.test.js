'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')

const { resolveCloseAction, buildTrayMenuTemplate } = require('../src/electron/tray.js')

test('hides the window on close when the tray is available and the app is not quitting', () => {
  assert.equal(resolveCloseAction({ quitting: false, trayAvailable: true }), 'hide')
})

test('closes the window during an explicit quit even if the tray is available', () => {
  assert.equal(resolveCloseAction({ quitting: true, trayAvailable: true }), 'close')
})

test('closes the window when the tray could not be created', () => {
  assert.equal(resolveCloseAction({ quitting: false, trayAvailable: false }), 'close')
})

test('builds a tray menu with show and quit entries', () => {
  const calls = []
  const template = buildTrayMenuTemplate({
    appName: 'DeepSeek Harness',
    onShow: () => calls.push('show'),
    onQuit: () => calls.push('quit'),
  })

  assert.equal(template.length, 3)
  assert.equal(template[0].label, 'Mostrar ventana')
  assert.equal(template[1].type, 'separator')
  assert.equal(template[2].label, 'Cerrar DeepSeek Harness')

  template[0].click()
  template[2].click()
  assert.deepEqual(calls, ['show', 'quit'])
})

test('rejects a tray menu without valid callbacks', () => {
  assert.throws(
    () => buildTrayMenuTemplate({ appName: 'DeepSeek Harness', onShow: () => {}, onQuit: null }),
    TypeError,
  )
  assert.throws(
    () => buildTrayMenuTemplate({ appName: '', onShow: () => {}, onQuit: () => {} }),
    TypeError,
  )
})
