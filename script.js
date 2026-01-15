// Get all the card elements
const cards = document.querySelectorAll('.card');

// Iterate over each card element
cards.forEach(card => {
    // Add mouseover event listener to each card
    card.addEventListener('mouseover', () => {
        // Change the color of the text to white
        card.querySelector('p').style.color = 'white';
    });

    // Add mouseout event listener to each card
    card.addEventListener('mouseout', () => {
        // Change the color of the text back to its original color
        card.querySelector('p').style.color = '';
    });
});

// form event listener
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('feedbackForm');

    form.addEventListener('submit', function(event) {
      event.preventDefault();

      // Retrieve values from the form fields
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('area').value;

      // Process or validate the form data
      if (name && email && message) {
        // For example, log the data to the console
        console.log('Form submitted successfully!');
        console.log(`Name: ${name}`);
        console.log(`Email: ${email}`);
        console.log(`Message: ${message}`);
        
        // Perform further processing here, such as sending the data to a server or displaying a success message
        alert('Feedback submitted successfully!');
      } else {
        // Display an error message if any field is empty
        alert('All fields are required.');
      }
    });
  });

//   search
document.addEventListener('DOMContentLoaded', function () {
    const footer = document.querySelector('footer');

    // Add mouseover event listener to the footer
    footer.addEventListener('mouseover', function () {
        // Change the font of the footer text
        document.getElementById('footer-text').style.fontFamily = 'Arial, sans-serif';
    });

    // Add mouseout event listener to the footer
    footer.addEventListener('mouseout', function () {
        // Change the font of the footer text back to its original font
        document.getElementById('footer-text').style.fontFamily = '';
    });
});