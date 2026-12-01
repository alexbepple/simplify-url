/* global chrome */

import cleanUrl from './clean-url.js'

const offscreenDocumentPath = 'offscreen.html'

// MV3 service workers have no DOM, so copying happens in an offscreen document.
async function ensureOffscreenDocument() {
  const contexts = await chrome.runtime.getContexts({
    contextTypes: ['OFFSCREEN_DOCUMENT'],
    documentUrls: [chrome.runtime.getURL(offscreenDocumentPath)],
  })
  if (contexts.length > 0) return

  await chrome.offscreen.createDocument({
    url: offscreenDocumentPath,
    reasons: ['CLIPBOARD'],
    justification: 'Copy the simplified URL to the clipboard',
  })
}

async function copyToClipboard(text) {
  await ensureOffscreenDocument()
  await chrome.runtime.sendMessage({
    target: 'offscreen',
    type: 'copy-to-clipboard',
    text,
  })
}

chrome.action.onClicked.addListener(async (tab) => {
  const cleanedUrl = cleanUrl(tab.url)

  await chrome.tabs.update(tab.id, { url: cleanedUrl })
  await copyToClipboard(cleanedUrl)
})
