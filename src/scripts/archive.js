
const correctHash = "7ae410ba957c79d1650a1cbcbb9acfa1e6d23944dc91d1676e70dba7c6551b76";

const loginForm = document.getElementById("login-form");

async function sha256(text) {
    const data = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const enteredCode = document.getElementById("passcode").value;
    const errorMessage = document.getElementById("error-message");

    const enteredHash = await sha256(enteredCode);

    if (enteredHash === correctHash) {
        window.location.href = "secret.html";
    }
    else {
        errorMessage.textContent = "ACCESS DENIED. INVALID CODE.";
    }

});
