document.getElementById('feedbackForm').addEventListener('submit', function(e) {
      e.preventDefault();

      let isValid = true;
      document.getElementById('nameError').textContent = '';
      document.getElementById('emailError').textContent = '';
      document.getElementById('messageError').textContent = '';
      document.getElementById('successMessage').textContent = '';

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name === '') {
        document.getElementById('nameError').textContent = 'Name is required';
        isValid = false;
      }
      if (email === '' || !emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Valid email is required';
        isValid = false;
      }
      if (message === '') {
        document.getElementById('messageError').textContent = 'Feedback is required';
        isValid = false;
      }

      if (isValid) {
        document.getElementById('successMessage').textContent = 'Feedback submitted successfully!';
        document.getElementById('feedbackForm').reset();
      }
    });