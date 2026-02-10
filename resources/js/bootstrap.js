import axios from "axios";
import Echo from "laravel-echo";
import Pusher from 'pusher-js';
window.axios = axios;

window.axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";


// Make Pusher available globally
window.Pusher = Pusher;

// Configure Echo to use Reverb
window.Echo = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY, // from .env
    wsHost: import.meta.env.VITE_REVERB_HOST || window.location.hostname,
    wsPort: import.meta.env.VITE_REVERB_PORT || 8080,
    wssPort: import.meta.env.VITE_REVERB_PORT || 8080,
    forceTLS: false, // true if using HTTPS/WSS
    enabledTransports: ['ws', 'wss'],
});

