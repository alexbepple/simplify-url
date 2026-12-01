/* global chrome, document */

// navigator.clipboard requires a focused document, which an offscreen
// document never is, so fall back to execCommand('copy').
chrome.runtime.onMessage.addListener((message) => {
  if (message.target !== 'offscreen' || message.type !== 'copy-to-clipboard')
    return

  const textarea = document.querySelector('#clipboard')
  textarea.value = message.text
  textarea.select()
  document.execCommand('copy')
})
