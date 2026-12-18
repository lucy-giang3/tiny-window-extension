// --- MINIMAL UI LOGIC ---
let popoutWindowId = null;

function openMinimalUI(tab) {
  if (!tab.url) return;
  chrome.windows.create({
    url: tab.url,
    type: "popup",
    width: 800,
    height: 600
  }, (newWindow) => {
    popoutWindowId = newWindow.id;
  });
}

// --- MESSAGE ROUTER ---
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.action === "pip") {
    // inject function inline instead of referencing
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]?.id) return;
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        func: () => {
          const video = document.querySelector("video");
          if (!video) {
            alert("No video found on this page!");
            return;
          }

          const src = video.currentSrc || video.src;
          if (src && !src.includes("blob:")) {
            window.open(
              chrome.runtime.getURL("player.html") + "?src=" + encodeURIComponent(src),
              "_blank",
              "width=800,height=600,resizable=yes"
            );
          } else if (video.requestPictureInPicture) {
            video.requestPictureInPicture();
          }
        }
      });
    });
  }

  if (msg.action === "minimal") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) openMinimalUI(tabs[0]);
    });
  }
});
