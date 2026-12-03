// Packers facts stored as objects in an array
const packersFacts = [
    {
        text: "The Green Bay Packers were founded in 1919.",
        category: "history"
    },
    {
        text: "Lambeau Field opened in 1957.",
        category: "stadium"
    },
    {
        text: "The Packers have won 13 league championships.",
        category: "history"
    },
    {
        text: "The Packers are a community-owned football team.",
        category: "history"
    },
    {
        text: "Lambeau Field is located in Green Bay, Wisconsin.",
        category: "stadium"
    }
];

// Select shared page elements
const currentYear = document.querySelector("#current-year");

// Display the current year
function displayYear() {
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
}

displayYear();


// HOMEPAGE FACT FUNCTIONALITY

const factDisplay = document.querySelector("#packers-fact");
const factButton = document.querySelector("#fact-button");

let currentFactIndex = Number(
    localStorage.getItem("lastPackersFact")
);

// Validate saved fact index
if (
    !Number.isInteger(currentFactIndex) ||
    currentFactIndex < 0 ||
    currentFactIndex >= packersFacts.length
) {
    currentFactIndex = 0;
}

// Display a selected Packers fact
function displayFact(index) {
    if (factDisplay) {
        factDisplay.textContent = packersFacts[index].text;

        localStorage.setItem(
            "lastPackersFact",
            index
        );
    }
}

// Change to another random fact
function changeFact() {
    let nextIndex = currentFactIndex;

    if (packersFacts.length > 1) {
        while (nextIndex === currentFactIndex) {
            nextIndex = Math.floor(
                Math.random() * packersFacts.length
            );
        }
    }

    currentFactIndex = nextIndex;
    displayFact(currentFactIndex);
}

if (factDisplay && factButton) {
    displayFact(currentFactIndex);

    factButton.addEventListener("click", changeFact);
}

// Display historical facts using an array method
const historyFacts = packersFacts.filter(
    (fact) => fact.category === "history"
);

const factList = document.querySelector("#fact-list");

if (factList) {
    factList.innerHTML = historyFacts.map(
        (fact) => `<li>${fact.text}</li>`
    ).join("");
}


// TICKET REQUEST FUNCTIONALITY

const ticketForm = document.querySelector("#ticket-form");
const formMessage = document.querySelector("#form-message");
const requestList = document.querySelector("#request-list");

// Load previously saved requests
let ticketRequests = [];

try {
    ticketRequests = JSON.parse(
        localStorage.getItem("packersTicketRequests")
    ) || [];
} catch (error) {
    ticketRequests = [];
}

// Make sure the saved data is an array
if (!Array.isArray(ticketRequests)) {
    ticketRequests = [];
}

// Display saved requests
function displayRequests() {
    if (!requestList) {
        return;
    }

    if (ticketRequests.length === 0) {
        requestList.textContent = "No sample requests have been submitted yet.";
        return;
    }

    requestList.innerHTML = ticketRequests.map(
        (request) => `
            <li class="request-item">
                <strong>${escapeHTML(request.name)}</strong>
                - ${escapeHTML(request.game)}
                - ${escapeHTML(request.quantity)} ticket(s)
            </li>
        `
    ).join("");
}

// Escape user-entered text before inserting it into HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Handle form submission
function submitTicketRequest(event) {
    event.preventDefault();

    const name = document.querySelector("#visitor-name").value.trim();
    const email = document.querySelector("#visitor-email").value.trim();
    const game = document.querySelector("#game").value;
    const quantity = document.querySelector("#quantity").value;
    const comments = document.querySelector("#comments").value.trim();

    // Conditional validation
    if (!name || !email || !game || !quantity) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    if (name.length < 2) {
        formMessage.textContent = "Please enter a valid name.";
        return;
    }

    // Create a request object
    const newRequest = {
        name: name,
        email: email,
        game: game,
        quantity: quantity,
        comments: comments,
        date: new Date().toLocaleDateString()
    };

    // Add the request to the array
    ticketRequests.push(newRequest);

    // Keep only the most recent 10 demonstration requests
    ticketRequests = ticketRequests.slice(-10);

    // Save requests in localStorage
    try {
        localStorage.setItem(
            "packersTicketRequests",
            JSON.stringify(ticketRequests)
        );
    } catch (error) {
        ticketRequests.pop();
        formMessage.textContent =
            "Your request could not be saved in this browser.";
        return;
    }

    // Display a confirmation message
    if (quantity === "1") {
        formMessage.textContent =
            `Thank you, ${name}! Your sample request for 1 ticket has been saved.`;
    } else {
        formMessage.textContent =
            `Thank you, ${name}! Your sample request for ${quantity} tickets has been saved.`;
    }

    // Refresh the displayed requests
    displayRequests();

    // Clear the form
    ticketForm.reset();
}

// Listen for form submission
if (ticketForm) {
    ticketForm.addEventListener("submit", submitTicketRequest);

    displayRequests();
}
