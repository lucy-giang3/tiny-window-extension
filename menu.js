document.getElementById("pipBtn").addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "pip" });
  window.close();
});

document.getElementById("minimalBtn").addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "minimal" });
  window.close();
});
