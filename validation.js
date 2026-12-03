
function validateTicket(name, email, category, priority) {

    let errors = [];

    // Check requester name
    if (name.trim() === "") {
        errors.push("Requester name is required.");
    } else if (!/^[a-zA-Z\s'-]+$/.test(name)) {
        errors.push("Name contains invalid characters.");
    }

    // Check email
    if (email.trim() === "") {
        errors.push("Email is required.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    // Check category
    if (!["Hardware", "Software", "Network"].includes(category)) {
        errors.push("Please select a valid category.");
    }

    // Check priority
    if (!["Low", "Medium", "High"].includes(priority)) {
        errors.push("Please select a valid priority.");
    }

    // Display validation results
    if (errors.length > 0) {
        return {
            valid: false,
            errors: errors
        };
    }

    return {
        valid: true,
        message: "Ticket information is valid."
    };
}

console.log(
    validateTicket(
        "Aobakwe Dladla",
        "aobakwedladla@gmail.com",
        "Software",
        "Medium"
    )
);