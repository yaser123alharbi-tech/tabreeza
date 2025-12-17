// Login and Signup functionality
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to current tab and content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Password toggle functionality
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const passwordInput = this.closest('.password-toggle').previousElementSibling;
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Change button text/icon
            this.textContent = type === 'password' ? '👁️' : '🔒';
        });
    });
    
    // Password strength indicator
    const passwordInput = document.getElementById('signupPassword');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (passwordInput && strengthBar && strengthText) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            let width = 0;
            let color = '#ff4444';
            let text = 'Weak';
            
            // Check password strength
            if (password.length >= 8) strength++;
            if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
            if (password.match(/\d/)) strength++;
            if (password.match(/[^a-zA-Z\d]/)) strength++;
            
            // Update strength indicator
            switch(strength) {
                case 1:
                    width = 25;
                    color = '#ff4444';
                    text = 'Weak';
                    break;
                case 2:
                    width = 50;
                    color = '#ff8800';
                    text = 'Fair';
                    break;
                case 3:
                    width = 75;
                    color = '#ffbb33';
                    text = 'Good';
                    break;
                case 4:
                    width = 100;
                    color = '#00C851';
                    text = 'Strong';
                    break;
                default:
                    width = 0;
                    color = '#ff4444';
                    text = 'Weak';
            }
            
            strengthBar.style.setProperty('--strength-width', width + '%');
            strengthBar.style.setProperty('--strength-color', color);
            strengthBar.firstElementChild.style.width = width + '%';
            strengthBar.firstElementChild.style.backgroundColor = color;
            strengthText.textContent = text;
            strengthText.style.color = color;
        });
    }
    
    // Form validation and submission
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    // Login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Basic validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // In a real application, you would send this to your backend
            console.log('Login attempt:', { email, password });
            
            // Simulate successful login
            alert('Login successful! Redirecting...');
            // window.location.href = 'index.html'; // Redirect to home page
        });
    }
    
    // Signup form submission
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const userType = document.getElementById('userType').value;
            const terms = document.querySelector('input[name="terms"]').checked;
            
            // Validation
            if (!firstName || !lastName || !email || !password || !confirmPassword || !userType) {
                alert('Please fill in all required fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            if (!terms) {
                alert('Please agree to the Terms of Service and Privacy Policy');
                return;
            }
            
            // In a real application, you would send this to your backend
            console.log('Signup attempt:', {
                firstName,
                lastName,
                email,
                password,
                userType,
                terms
            });
            
            // Simulate successful signup
            alert('Account created successfully! Please check your email for verification.');
            
            // Redirect based on user type
            if (userType === 'seller' || userType === 'both') {
                window.location.href = 'seller.html';
            } else {
                window.location.href = 'customer.html';
            }
        });
    }
    
    // Social login buttons
    const socialButtons = document.querySelectorAll('.btn-social');
    
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.textContent.includes('Google') ? 'google' : 'facebook';
            alert(`Redirecting to ${provider} authentication...`);
            // In real application: window.location.href = `/auth/${provider}`;
        });
    });
});