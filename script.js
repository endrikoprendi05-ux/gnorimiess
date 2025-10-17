// Demo users
const users = [
    {username: "Μαρία", age: 29, about: "Λατρεύω τη μουσική και τα ταξίδια."},
    {username: "Γιώργος", age: 34, about: "Μου αρέσει το τρέξιμο και οι ταινίες."},
    {username: "Έλενα", age: 27, about: "Ψάχνω για νέες φιλίες και εμπειρίες."}
];

// Simple local "database"
let registeredUsers = {};
let currentUser = null;
let likedUsers = {};
let chatWith = null;

function showMessage(msg, error=false) {
    const div = document.getElementById('auth-message');
    div.textContent = msg;
    div.style.color = error ? "#e75480" : "green";
}

function login() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if (!username || !password) {
        showMessage("Συμπλήρωσε όλα τα πεδία!", true);
        return;
    }
    if (registeredUsers[username] && registeredUsers[username] === password) {
        currentUser = username;
        showProfiles();
        showMessage("Επιτυχής σύνδεση!");
    } else {
        showMessage("Λάθος στοιχεία ή δεν έχεις εγγραφεί!", true);
    }
}

function register() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if (!username || !password) {
        showMessage("Συμπλήρωσε όλα τα πεδία!", true);
        return;
    }
    if (registeredUsers[username]) {
        showMessage("Το όνομα χρήστη υπάρχει ήδη!", true);
        return;
    }
    registeredUsers[username] = password;
    showMessage("Εγγραφή επιτυχής! Μπορείς να συνδεθείς.");
}

function showProfiles() {
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('profiles-section').classList.remove('hidden');
    const profilesDiv = document.getElementById('profiles-list');
    profilesDiv.innerHTML = "";
    users.forEach(user => {
        if (user.username === currentUser) return; // Don't show own profile
        const card = document.createElement('div');
        card.className = "profile-card";
        card.innerHTML = `
            <div class="profile-info">
                <strong>${user.username}</strong>, ${user.age}<br>
                <small>${user.about}</small>
            </div>
            <div>
                <button class="like-btn ${likedUsers[user.username] ? 'liked' : ''}" onclick="likeUser('${user.username}')">
                    ${likedUsers[user.username] ? "♥" : "♡"}
                </button>
                <button class="chat-btn" onclick="openChat('${user.username}')">Chat</button>
            </div>
        `;
        profilesDiv.appendChild(card);
    });
}

function likeUser(username) {
    likedUsers[username] = !likedUsers[username];
    showProfiles();
}

function openChat(username) {
    chatWith = username;
    document.getElementById('chat-popup').classList.remove('hidden');
    document.getElementById('chat-user').textContent = username;
    document.getElementById('chat-messages').innerHTML = `<em>Ξεκίνησε η συνομιλία με ${username}</em>`;
}

function closeChat() {
    document.getElementById('chat-popup').classList.add('hidden');
    document.getElementById('chat-input').value = "";
    document.getElementById('chat-messages').innerHTML = "";
    chatWith = null;
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;
    const messagesDiv = document.getElementById('chat-messages');
    const newMsg = document.createElement('div');
    newMsg.textContent = `Εσύ: ${msg}`;
    messagesDiv.appendChild(newMsg);
    input.value = "";
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function logout() {
    currentUser = null;
    likedUsers = {};
    document.getElementById('profiles-section').classList.add('hidden');
    document.getElementById('auth-section').classList.remove('hidden');
    showMessage("Αποσυνδέθηκες.");
}