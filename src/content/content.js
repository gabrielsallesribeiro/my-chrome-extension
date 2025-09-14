chrome.storage.local.get("darkMode", (data) => {
  if (data.darkMode) {
    document.body.style.backgroundColor = "#121212";
    document.body.style.color = "#e0e0e0";
  }
});