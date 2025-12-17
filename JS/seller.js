// Seller form handling
document.addEventListener('DOMContentLoaded', function() {
    const sellerForm = document.getElementById('sellerApplicationForm');
    const successMessage = document.getElementById('successMessage');
    
    sellerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic form validation
        const businessName = document.getElementById('businessName').value;
        const businessType = document.getElementById('businessType').value;
        const categories = document.querySelectorAll('input[name="categories"]:checked');
        const description = document.getElementById('description').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const terms = document.querySelector('input[name="terms"]').checked;
        
        // Validate categories
        if (categories.length === 0) {
            alert('Please select at least one product category.');
            return;
        }
        
        // Validate terms
        if (!terms) {
            alert('Please agree to the Terms of Service and Seller Agreement.');
            return;
        }
        
        // In a real application, you would send the form data to a server here
        // For this example, we'll just show a success message
        
        // Hide the form
        sellerForm.style.display = 'none';
        
        // Show success message
        successMessage.style.display = 'block';
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth' });
        
        console.log('Seller application submitted:', {
            businessName,
            businessType,
            categories: Array.from(categories).map(c => c.value),
            description,
            email,
            phone
        });
    });
});