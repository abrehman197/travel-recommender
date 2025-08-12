// main.js
function searchPlaces() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const resultsDiv = document.getElementById("results");
    if (!resultsDiv) return; // If not on home page, skip

    resultsDiv.innerHTML = "";

    let filtered = travelData.filter(place =>
        place.type.includes(input) ||
        place.name.toLowerCase().includes(input)
    );

    if (filtered.length === 0) {
        resultsDiv.innerHTML = "<p>No results found.</p>";
        return;
    }

    filtered.forEach(place => {
        resultsDiv.innerHTML += `
            <div class="card">
                <img src="${place.image}" alt="${place.name}">
                <h3>${place.name}</h3>
            </div>
        `;
    });
}

function clearResults() {
    document.getElementById("searchInput").value = "";
    const resultsDiv = document.getElementById("results");
    if (resultsDiv) resultsDiv.innerHTML = "";
}