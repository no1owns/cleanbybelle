var form = document.querySelector('form');
form.addEventListener('submit', function(e) {
  e.preventDefault();
  var formData = new FormData(form);
  fetch(form.action, {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  }).then(function(response) {
    if (response.ok) {
      alert('Message sent!');
      form.reset();
    } else {
      alert('Error sending message. Please try again.');
    }
  }).catch(function(error) {
    alert('Error sending message. Please try again.');
  });
});