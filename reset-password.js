import {
    auth,
    sendPasswordResetEmail,
    verifyPasswordResetCode,
    confirmPasswordReset
} from "./firebase.js";

const urlParams = new URLSearchParams(window.location.search);

const mode = urlParams.get("mode");
const oobCode = urlParams.get("oobCode");

const requestBox = document.getElementById("requestBox");
const updateBox = document.getElementById("updateBox");

// Show correct form
if (mode === "resetPassword" && oobCode) {
    requestBox.style.display = "none";
    updateBox.style.display = "block";
} else {
    requestBox.style.display = "block";
    updateBox.style.display = "none";
}

// SEND RESET EMAIL
window.resetPassword = async function () {

    const email = document.getElementById("resetEmail").value.trim();

    if (!email) {
        alert("Please enter your email.");
        return;
    }

    try {

        await sendPasswordResetEmail(auth, email, {
        url: "http://127.0.0.1:5501/AI-Chatbot-main/Frontend/reset-password.html",
        handleCodeInApp: false
});

        alert("Password reset link sent successfully. Check your Inbox, Spam and Promotions.");

    } catch (error) {

        alert(error.message);

        console.error(error);
    }
};

// UPDATE PASSWORD
window.updateNewPassword = async function () {

    const newPassword =
        document.getElementById("newPassword").value.trim();

    const confirmPassword =
        document.getElementById("confirmPassword").value.trim();

    if (!newPassword || !confirmPassword) {
        alert("Please fill all fields.");
        return;
    }

    if (newPassword !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    if (newPassword.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    try {

        await verifyPasswordResetCode(auth, oobCode);

        await confirmPasswordReset(
            auth,
            oobCode,
            newPassword
        );

        alert("Password updated successfully.");

        window.location.href = "login.html";

    } catch (error) {

        alert("Invalid or expired reset link.");

        console.error(error);
    }
};