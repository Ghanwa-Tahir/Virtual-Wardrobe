document.addEventListener("DOMContentLoaded", () => {
  const imageGrid = document.getElementById("image-grid");
  const message = document.getElementById("message");

  // Simulate a database call
  const userImages = []; // Replace with fetched images from the database

  if (userImages.length === 0) {
    message.style.display = "block"; // Show the "empty" message
  } else {
    userImages.forEach(image => {
      const imgElement = document.createElement("img");
      imgElement.src = image.url; // Ensure the `url` property exists in your database schema
      imgElement.alt = "Saved Wardrobe Item";
      imageGrid.appendChild(imgElement);
    });
  }
});
