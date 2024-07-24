function myFunction() {
  var x = document.getElementById('myTopnav');
  if (x.className === 'topnav') {
    x.className += ' responsive';
  } else {
    x.className = 'topnav';
  }
}

const openandclosediv = document.getElementById('op-btn');
openandclosediv.onclick = () => myFunction();

$(document).on('click', 'a[href^="#"]', function (event) {
  event.preventDefault();

  $('html, body').animate(
    {
      scrollTop: $($.attr(this, 'href')).offset().top,
    },
    10000
  );
});

document.addEventListener('DOMContentLoaded', function() {
  // Initialize EmailJS
  (function() {
    emailjs.init("2EI-f5ufrbapbyK1l"); // Replace with your EmailJS user ID
  })();

  // Add event listener to the form
  document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Prepare the email parameters
    var templateParams = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value, // Corrected field
      message: document.getElementById('message').value
    };

    // Send the email
    emailjs.send('service_fw5vwqn', 'template_y1iblt8', templateParams)
      .then(function(response) {
        console.log('SUCCESS!', response.status, response.text);
        alert('Message sent successfully!');
        // Reset the form
        document.getElementById('contact-form').reset();
      }, function(error) {
        console.log('FAILED...', error);
        alert('Failed to send message. Please try again later.');
      });
  });
});
