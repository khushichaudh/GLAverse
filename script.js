
// const searchInput = document.getElementById("searchInput");

// const searchButton = document.getElementById("searchButton");

// const results = document.getElementById("results");

// searchButton.addEventListener("click", function() {

//     let query = searchInput.value;

//     if (query === "") {

//         alert("Please enter something to search!");

//     }

//     else {

//         results.innerHTML = `
//             <h2>Search Results</h2>
//             <p>You searched for: ${query}</p>
//             <p>Welcome to GLAverse!</p>
//         `;

//     }

// });

let events = [

    {
        name: "Hackathon",
        organizer: "Technical Club",
        venue: "GLA Campus"
    },

    {
        name: "Tech Fest",
        organizer: "Cultural Club",
        venue: "University Auditorium"
    },

    {
        name: "Workshop",
        organizer: "IT Department",
        venue: "Computer Lab"
    }

];

// HTML elements select karo

const searchInput = document.getElementById("searchInput");

const searchButton = document.getElementById("searchButton");

const results = document.getElementById("results");


// Search button click event

searchButton.addEventListener("click", function() {

    let query = searchInput.value.toLowerCase().trim();

    results.innerHTML = "";

    if (query === "") {
        results.textContent = "Please enter something to search!";
        return;
    }

    // Events mein matching information find karo

    let foundEvents = events.filter(function(event) {

        return (
            event.name.toLowerCase().includes(query) ||
            event.organizer.toLowerCase().includes(query) ||
            event.venue.toLowerCase().includes(query)
        );

    });

    // Results display karo

    if (foundEvents.length > 0) {

        let heading = document.createElement("h2");
        heading.textContent = "Search Results";
        results.appendChild(heading);

        foundEvents.forEach(function(event) {

            let card = document.createElement("div");

            let name = document.createElement("h3");
            name.textContent = event.name;

            let organizer = document.createElement("p");
            organizer.textContent = "Organizer: " + event.organizer;

            let venue = document.createElement("p");
            venue.textContent = "Venue: " + event.venue;

            card.append(name, organizer, venue);
            results.appendChild(card);

        });

    }

    else {

        results.textContent = "No results found!";

    }

});
