let currentTab = "";
let startTime = Date.now();

// define categories
const productiveSites = ["github.com", "chatgpt.com", "stackoverflow.com"];
const unproductiveSites = ["youtube.com", "instagram.com", "facebook.com"];

// save time
function saveTime(site, time) {
  chrome.storage.local.get(["timeData"], (result) => {
    let data = result.timeData || {};

    if (!data[site]) {
      data[site] = 0;
    }

    data[site] += time;

    chrome.storage.local.set({ timeData: data });
  });
}

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);

  if (tab.url && tab.url.startsWith("http")) {
    const newTab = new URL(tab.url).hostname;

    if (currentTab) {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      saveTime(currentTab, timeSpent);
    }

    currentTab = newTab;
    startTime = Date.now();
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url && tab.url.startsWith("http")) {
    currentTab = new URL(tab.url).hostname;
    startTime = Date.now();
  }
});