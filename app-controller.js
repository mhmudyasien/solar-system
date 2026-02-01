console.log('We are inside client.js');

window.onload = function() {
    fetch("/os")
        .then(res => res.ok ? res.json() : Promise.reject('OS fetch failed'))
        .then(data => {
            document.getElementById('hostname').innerHTML = `Pod - ${data.os}`;
        })
        .catch(err => console.log(err));
};

const btn = document.getElementById('submit');
if (btn) {
    btn.addEventListener('click', func);
}

function func() {
    const planet_id = document.getElementById("planetID").value;
    console.log("onClick Submit - Request Planet ID - " + planet_id);

    fetch("/planet", {
            method: "POST",
            body: JSON.stringify({ id: planet_id }),
            headers: { "Content-type": "application/json; charset=UTF-8" }
        })
        .then(function(response) {
            // If planet is not found (404), this will handle it
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.error || 'Not Found') });
            }
            return response.json();
        })
        .then(function(data) {
            // Successfully got data
            document.getElementById('planetName').innerHTML = ` ${data.name} `;

            const element = document.getElementById("planetImage");
            element.style.backgroundImage = `url(${data.image})`;

            const description = data.description || "";
            document.getElementById('planetDescription').innerHTML = description.replace(/(.{80})/g, "$1<br>");
        })
        .catch(function(error) {
            alert("Ooops, Planet not found!\nEnter a number from 1 - 8");
            console.error("Fetch Error:", error);
            
            // Reset display on error
            document.getElementById('planetName').innerHTML = "Planet Not Found";
            document.getElementById('planetDescription').innerHTML = "Please try again with a different ID.";
        });
}