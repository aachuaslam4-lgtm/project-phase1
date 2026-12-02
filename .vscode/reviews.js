
// SUBMIT REVIEW FUNCTION

document.getElementById("reviewForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get user details

    let name = document.getElementById("username").value;

    let product = document.getElementById("productName").value;

    let rating = Number(document.getElementById("userRating").value);

    let review = document.getElementById("userReview").value;


    // Create new review card

    let card = document.createElement("div");

    card.className = "review-card";


    let heading = document.createElement("h3");
    heading.textContent = name;

    let productText = document.createElement("p");
    productText.className = "product-name";
    productText.textContent = "Product: " + product;

    let stars = document.createElement("p");
    stars.className = "stars";
    stars.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);

    let reviewText = document.createElement("p");
    reviewText.textContent = review;


    // Add details to card

    card.appendChild(heading);
    card.appendChild(productText);
    card.appendChild(stars);
    card.appendChild(reviewText);


    // Display new review

    document.querySelector(".reviews-container").appendChild(card);


    // Success message

    document.getElementById("message").textContent =
        "Your review has been submitted successfully!";


    // Clear form

    document.getElementById("reviewForm").reset();

});
