chrome.action.onClicked.addListener(tab => {
  if (tab.id) chrome.tabs.create({url: chrome.runtime.getURL('collector.html') + '?source=' + tab.id});
});
