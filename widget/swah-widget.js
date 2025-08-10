// SWAH AI Assistant Widget
// Creates a chat interface that can be embedded on any website

const SWAHWidget = (function() {
    let config = {};
    let userId = '';
    let isOpen = false;
    let chatContainer = null;
    let messagesContainer = null;
    let inputField = null;
    let sendButton = null;

    // Generate unique user ID or get from localStorage
    function generateUserId() {
        let id = localStorage.getItem('swah_user_id');
        if (!id) {
            id = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('swah_user_id', id);
        }
        return id;
    }

    // Create widget HTML
    function createWidgetHTML() {
        return `
            <div id="swah-chat-widget" style="position: fixed; bottom: 20px; right: 20px; z-index: 1000; font-family: Arial, sans-serif;">
                <!-- Chat Toggle Button -->
                <div id="swah-toggle" style="width: 60px; height: 60px; background: #0066cc; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
                    <span style="color: white; font-size: 24px;">💬</span>
                </div>
                
                <!-- Chat Window -->
                <div id="swah-chat-window" style="display: none; width: 350px; height: 500px; background: white; border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.3); position: absolute; bottom: 80px; right: 0; overflow: hidden;">
                    <!-- Header -->
                    <div style="background: #0066cc; color: white; padding: 15px; text-align: center; font-weight: bold;">
                        SWAH AI Sales Assistant
                    </div>
                    
                    <!-- Messages Area -->
                    <div id="swah-messages" style="height: 380px; overflow-y: auto; padding: 15px; background: #f8f9fa;">
                        <div style="text-align: center; color: #666; font-size: 14px; margin-top: 20px;">
                            👋 Hi! I'm your SWAH AI Sales Assistant. I'm here to help you find the perfect rice products and guide you through your purchase. What can I help you with today?
                        </div>
                    </div>
                    
                    <!-- Input Area -->
                    <div style="padding: 15px; border-top: 1px solid #eee; background: white;">
                        <div style="display: flex; gap: 10px;">
                            <input type="text" id="swah-input" placeholder="Type your message..." 
                                   style="flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 5px; outline: none;">
                            <button id="swah-send" style="padding: 10px 15px; background: #0066cc; color: white; border: none; border-radius: 5px; cursor: pointer;">
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Add message to chat
    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            margin: 10px 0;
            padding: 10px 15px;
            border-radius: 15px;
            max-width: 80%;
            word-wrap: break-word;
            line-height: 1.4;
        `;

        if (isUser) {
            messageDiv.style.cssText += `
                background: #0066cc;
                color: white;
                margin-left: auto;
                text-align: right;
            `;
        } else {
            messageDiv.style.cssText += `
                background: white;
                color: #333;
                border: 1px solid #ddd;
            `;
        }

        messageDiv.textContent = message;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Send message to API
    async function sendMessage(message) {
        try {
            const response = await fetch(config.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId: userId,
                    message: message,
                    pageUrl: window.location.href,
                    productId: getProductIdFromPage()
                })
            });

            const data = await response.json();
            
            if (data.success) {
                addMessage(data.response);
            } else {
                addMessage('Sorry, I encountered an error. Please try again.');
            }
        } catch (error) {
            console.error('Error sending message:', error);
            addMessage('Sorry, I\'m having trouble connecting. Please check your internet connection.');
        }
    }

    // Extract product ID from page (placeholder)
    function getProductIdFromPage() {
        // This would be customized based on the website structure
        // For now, return null
        return null;
    }

    // Handle send button click
    function handleSend() {
        const message = inputField.value.trim();
        if (message) {
            addMessage(message, true);
            inputField.value = '';
            sendMessage(message);
        }
    }

    // Handle enter key press
    function handleKeyPress(event) {
        if (event.key === 'Enter') {
            handleSend();
        }
    }

    // Toggle chat window
    function toggleChat() {
        isOpen = !isOpen;
        const chatWindow = document.getElementById('swah-chat-window');
        chatWindow.style.display = isOpen ? 'block' : 'none';
        
        if (isOpen) {
            inputField.focus();
        }
    }

    // Initialize widget
    function init(options) {
        config = { ...options };
        userId = generateUserId();

        // Create and append widget HTML
        const widgetHTML = createWidgetHTML();
        const container = document.getElementById(config.containerId);
        container.innerHTML = widgetHTML;

        // Get references to elements
        chatContainer = document.getElementById('swah-chat-widget');
        messagesContainer = document.getElementById('swah-messages');
        inputField = document.getElementById('swah-input');
        sendButton = document.getElementById('swah-send');

        // Add event listeners
        document.getElementById('swah-toggle').addEventListener('click', toggleChat);
        sendButton.addEventListener('click', handleSend);
        inputField.addEventListener('keypress', handleKeyPress);

        console.log('SWAH AI Widget initialized');
    }

    // Public API
    return {
        init: init,
        sendMessage: sendMessage,
        toggleChat: toggleChat
    };
})();
