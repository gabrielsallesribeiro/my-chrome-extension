const toggleBtn = document.getElementById("toggle");
const statusEl = document.getElementById("status");

chrome.storage.local.get("darkMode", (data) => {
  statusEl.textContent = data.darkMode ? "Ativo" : "Desativado";
});

toggleBtn.addEventListener("click", async () => {
  chrome.storage.local.get("darkMode", (data) => {
    const newState = !data.darkMode;
    chrome.storage.local.set({ darkMode: newState });
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      // Evita executar scripts em páginas proibidas
      if (tab && tab.url &&
        !tab.url.startsWith("chrome://") &&
        !tab.url.startsWith("chrome-extension://")
      ) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: (dark) => {
            document.body.style.backgroundColor = dark ? "#121212" : "";
            document.body.style.color = dark ? "#e0e0e0" : "";
          },
          args: [newState],
        });
      } else {
        alert("Não é possível executar nesta página.");
      }
    });
    statusEl.textContent = newState ? "Ativo" : "Desativado";
  });
});