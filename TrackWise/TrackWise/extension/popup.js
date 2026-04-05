const list = document.getElementById("list");

chrome.storage.local.get(["timeData"], (result) => {
  const data = result.timeData || {};

  let productiveTime = 0;
  let unproductiveTime = 0;

  const productiveSites = ["github.com", "chatgpt.com", "stackoverflow.com"];
  const unproductiveSites = ["youtube.com", "instagram.com", "facebook.com"];

  list.innerHTML = "";

  for (let site in data) {
    const li = document.createElement("li");
    li.textContent = `${site} - ${data[site]}s`;
    list.appendChild(li);

    if (productiveSites.includes(site)) {
      productiveTime += data[site];
    } else if (unproductiveSites.includes(site)) {
      unproductiveTime += data[site];
    }
  }

  // summary
  const summary = document.createElement("div");
  summary.innerHTML = `
    <hr/>
    <p style="color:green;">🟢 Productive: ${productiveTime}s</p>
    <p style="color:red;">🔴 Unproductive: ${unproductiveTime}s</p>
  `;

  list.appendChild(summary);
});