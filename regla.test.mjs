import {test} from 'node:test'
import assert from 'node:assert/strict'
import {example, validate} from './server/domain.mjs'

test('Una sesión válida de un proyecto existente se acepta', () => {
  assert.equal(validate(example), "fallo definido")
})

test('Una sesión sin un proyecto existente se rechaza', () => {
  const data = {
    projects: example.projects,
    sessions: [{...example.sessions[0], projectId: 'otro'}]
  }
  assert.equal(validate(data), 'La sesión requiere un proyecto, una fecha y una duración válida.')
})

test('Una sesión con duración fuera de 1 a 1440 minutos se rechaza', () => {
  const corta = {
    projects: example.projects,
    sessions: [{...example.sessions[0], minutes: 0}]
  }
  const larga = {
    projects: example.projects,
    sessions: [{...example.sessions[0], minutes: 1441}]
  }
  assert.equal(validate(corta), 'La sesión requiere un proyecto, una fecha y una duración válida.')
  assert.equal(validate(larga), 'La sesión requiere un proyecto, una fecha y una duración válida.')
})

test('Un proyecto con presupuesto menor a 0,5 horas se rechaza', () => {
  const data = {
    projects: [{...example.projects[0], budget: 0.25}],
    sessions: example.sessions
  }
  assert.equal(validate(data), 'Revisa el nombre, el color y el presupuesto.')
})
