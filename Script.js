/**
 * =======================================================
 * 1. PWA Service Worker Registration
 * This section makes the site installable/registrable.
 * =======================================================
 */
// Check if the browser supports Service Workers
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Register the Service Worker script
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      })
      .catch(err => {
        console.log('ServiceWorker registration failed: ', err);
      });
  });
}

/**
 * =======================================================
 * 2. Optional: Add interactive functionality here
 * E.g., handling the WhatsApp chat link message
 * =======================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    const serviceSelect = document.getElementById('service');
    const platformInput = document.getElementById('platform');
    const usernameInput = document.getElementById('username');
    const ctaButton = document.querySelector('.cta-button');

    // Function to update the WhatsApp link based on form input
    function updateWhatsAppLink() {
        const selectedService = serviceSelect ? serviceSelect.value : '';
        const platform = platformInput ? platformInput.value.trim() : '';
        const username = usernameInput ? usernameInput.value.trim() : '';
        
        let message = `Hello! I'm interested in placing an order for a social boost.`;
        
        if (selectedService || platform || username) {
            message += `\n\nMy order details are:`;
            if (selectedService) message += `\n- Service: ${selectedService}`;
            if (platform) message += `\n- Platform: ${platform}`;
            if (username) message += `\n- Username/Link: ${username}`;
        }
        
        message += `\n\nI have checked the payment instructions and am ready to send proof of payment.`;

        // Encode the message for the URL
        const encodedMessage = encodeURIComponent(message);
        
        // Construct the full WhatsApp URL
        const whatsappUrl = `https://wa.me/2347076483717?text=${encodedMessage}`;

        // Update the button's href
        if (ctaButton) {
            ctaButton.href = whatsappUrl;
        }
    }

    // Attach event listeners to update the link whenever inputs change
    if (serviceSelect) serviceSelect.addEventListener('change', updateWhatsAppLink);
    if (platformInput) platformInput.addEventListener('input', updateWhatsAppLink);
    if (usernameInput) usernameInput.addEventListener('input', updateWhatsAppLink);

    // Initial link update on page load
    updateWhatsAppLink();
});
