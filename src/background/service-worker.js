chrome.runtime.onInstalled.addListener(() => {
  console.log("Dark Mode Toggle instalado.");
  chrome.storage.local.set({ darkMode: false });
});