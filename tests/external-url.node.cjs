'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const { getExternalWebUrl } = require('../electron/external-url')

test('accepts absolute web URLs', () => {
  assert.equal(getExternalWebUrl('https://example.com/docs'), 'https://example.com/docs')
  assert.equal(getExternalWebUrl('http://example.com'), 'http://example.com/')
})

test('rejects non-web protocols and malformed input', () => {
  for (const url of ['file:///tmp/a', 'javascript:alert(1)', 'data:text/html,abc', 'ssh://example.com', 'mailto:example@example.com', 'https:example.com', 'https:\\example.com', '/relative', '', null]) {
    assert.equal(getExternalWebUrl(url), null)
  }
})

test('rejects embedded credentials and control characters', () => {
  for (const url of ['https://name:password@example.com/', 'https://example.com/\npath', ' https://example.com/']) {
    assert.equal(getExternalWebUrl(url), null)
  }
})
