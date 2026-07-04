

// Get references to the DOM elements
const showCount = document.getElementById('showCount');
const textarea = document.getElementById('textarea');

// Listen for input events on the textarea and update the character count
textarea.addEventListener('input', function() {
    showCount.innerHTML = textarea.value.length;
});
      
      
