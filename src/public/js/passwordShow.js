//JavaScript for Show/Hide Password Toggle (Optimized: Uses DOMContentLoaded for fast loading) -->
  
         document.addEventListener('DOMContentLoaded', function() {
            const toggleButton = document.getElementById('togglePassword');
            const passwordInput = document.getElementById('password');
            const eyeIcon = document.getElementById('eyeIcon');
            
            // Define the SVG paths for the two icons
            const ICON_SHOW = '<path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.484-.83 1.12-1.465 1.755C11.879 12.016 10.118 13.5 8 13.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>';
            const ICON_HIDE = '<path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 5.5c2.12 0 3.879 1.168 5.168 2.457L13.359 11.238zm-4.797-3.565v.001h.001l.714.714a2.5 2.5 0 0 1-.714-.714z"/> <path d="M11.297 9.873a3.5 3.5 0 0 0-4.321-4.321l-1.341-1.34A9.981 9.981 0 0 0 0 8c.731 1.218 1.83 2.545 3.491 3.642l-1.34 1.34A12 12 0 0 1 8 14.5c1.789 0 3.468-.618 4.673-1.638l1.34 1.34c.184.184.444.276.703.276h.001c.259 0 .52-.092.704-.276.685-.685 1.196-1.503 1.579-2.285.346-.725.529-1.564.529-2.399 0-.259-.092-.52-.276-.704l-.704-.704zm-3.21-3.21l1.583 1.583.504.504a2.5 2.5 0 0 1-2.087-2.088l.504.504z"/>';


            toggleButton.addEventListener('click', function() {
                // Toggle the type attribute
                const isPassword = passwordInput.getAttribute('type') === 'password';
                const newType = isPassword ? 'text' : 'password';
                passwordInput.setAttribute('type', newType);

                // Toggle the icon and ARIA label using the defined constants
                if (isPassword) {
                    eyeIcon.innerHTML = ICON_HIDE;
                    toggleButton.setAttribute('aria-label', 'Hide password');
                } else {
                    eyeIcon.innerHTML = ICON_SHOW;
                    toggleButton.setAttribute('aria-label', 'Show password');
                }
                
                // Focus the input for better accessibility/UX
                passwordInput.focus();
            });
        });