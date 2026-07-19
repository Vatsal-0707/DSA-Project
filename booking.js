async function findRoute() {

    const pickup = document.getElementById("pickup").value;
    const destination = document.getElementById("destination").value;
    const vehicle = document.getElementById("vehicle").value;

    if (pickup === "" || destination === "") {
        alert("Please select Pickup and Destination.");
        return;
    }

    if (pickup === destination) {
        alert("Pickup and Destination cannot be the same.");
        return;
    }

    try {

        const response = await fetch("http://localhost:3000/findRoute", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                pickup: pickup,
                destination: destination
            })

        });

        const data = await response.json();

        if (!data.success) {
            alert(data.message);
            return;
        }

        document.getElementById("result").style.display = "block";

        document.getElementById("result").innerHTML = `
            <h2>Ride Details</h2>
            <p><b>Pickup:</b> ${pickup}</p>
            <p><b>Destination:</b> ${destination}</p>
            <p><b>Vehicle:</b> ${vehicle}</p>
            <pre>${data.result}</pre>

            <button onclick="bookNow()">
                Confirm Ride
            </button>
        `;

    }
    catch (err) {

        console.log(err);
        alert("Cannot connect to the backend server.");

    }

}

function bookNow() {

    alert("Ride Booked Successfully!");

}