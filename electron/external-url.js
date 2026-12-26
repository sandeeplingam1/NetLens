'use strict'

/**
 * Accept only absolute HTTP(S) links from renderer-controlled terminal content.
 * Reject credentials embedded in URLs and control characters.
 */
function getExternalWebUrl(value) {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || value.includes('\\') || /[\u0000-\u0020\u007f]/.test(value)) return null

  try {
    const url = new URL(value)
    if (!['https:', 'http:'].includes(url.protocol) || !url.hostname || url.username || url.password) return null
    return url.href
  } catch {
    return null
  }
}

module.exports = { getExternalWebUrl }
