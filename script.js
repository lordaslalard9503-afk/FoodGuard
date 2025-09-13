// Accordion function
document.querySelectorAll(".accordion").forEach((btn) => {
  btn.addEventListener("click", function () {
    let panel = this.nextElementSibling;
    panel.style.display = (panel.style.display === "block") ? "none" : "block";
  });
});

// Show food data
function showFood(food) {
  let result = document.getElementById("result-section");
  if (foodData[food]) {
    let item = foodData[food];
    let html = `<h2>${item.name}</h2>`;
    item.adulterants.forEach((adulterant) => {
      html += `<h3>Adulterant: ${adulterant.name}</h3>`;
      html += `<p><b>Purpose:</b> ${adulterant.purpose}</p>`;
      html += `<p><b>Tests:</b></p><ul>`;
      adulterant.test.forEach((t) => {
        html += `<li>${t}</li>`;
      });
      html += `</ul><p><b>Observation:</b> ${adulterant.observation}</p>`;
    });
    result.innerHTML = html;
  } else {
    result.innerHTML = "<p>No data found for this item.</p>";
  }
}

// Search with suggestions
const searchInput = document.getElementById("search");
const suggestionsBox = document.getElementById("suggestions");

searchInput.addEventListener("input", function () {
  let query = this.value.toLowerCase();
  suggestionsBox.innerHTML = "";
  if (query.length > 0) {
    let matches = Object.keys(foodData).filter(item => item.startsWith(query));
    matches.forEach(match => {
      let div = document.createElement("div");
      div.textContent = foodData[match].name;
      div.onclick = function () {
        searchInput.value = foodData[match].name;
        suggestionsBox.innerHTML = "";
        showFood(match);
      };
      suggestionsBox.appendChild(div);
    });
  }
});

document.getElementById("searchBtn").addEventListener("click", function () {
  let query = searchInput.value.toLowerCase();
  if (foodData[query]) {
    showFood(query);
  } else {
    document.getElementById("result-section").innerHTML = "<p>No data found for this item.</p>";
  }
});
