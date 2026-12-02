document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('chat-toggle');
    const chatBox = document.getElementById('chat-box');
    const sendBtn = document.getElementById('chat-send');
    const inputField = document.getElementById('chat-input');
    const messagesArea = document.getElementById('chat-messages');

    // Prevent errors if chatbot elements are missing on certain pages
    if (!toggleBtn || !chatBox || !sendBtn || !inputField || !messagesArea) return;

    toggleBtn.addEventListener('click', () => {
        chatBox.style.display = chatBox.style.display === 'flex' ? 'none' : 'flex';
    });

    function appendMessage(sender, text) {
        const msg = document.createElement('div');
        msg.style.margin = '5px 0';
        msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
        messagesArea.appendChild(msg);
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    appendMessage('AI', 'Hello! Welcome to InstruLife. How can I help you find your band instrument today?');

    sendBtn.addEventListener('click', handleUserMessage);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage();
    });

    function handleUserMessage() {
        const text = inputField.value.trim();
        if (!text) return;
        appendMessage('You', text);
        inputField.value = '';

        setTimeout(() => {
            let reply = "We offer 5 professional band instruments ranging from guitars to saxophones. You can pay via Xendit or GCash QR!";
            const lower = text.toLowerCase();
            if (lower.includes('shipping') || lower.includes('deliver')) {
                reply = "We ship nationwide across the Philippines within 3 to 5 business days.";
            } else if (lower.includes('payment') || lower.includes('gcash') || lower.includes('xendit')) {
                reply = "You can pay securely via Xendit checkout or by scanning our GCash QR code on the products page.";
            }
            appendMessage('AI', reply);
        }, 600);
    }
});
