chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.action === "openFrontend") {
    const encodedText = encodeURIComponent(message.text);
    const popupUrl = chrome.runtime.getURL("popup.html") + "?query=" + encodedText;

    // open your extension popup as a new tab
    // chrome.tabs.create({ url: popupUrl });
  }
});
