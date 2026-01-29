function redeemCode() {
    const input = document.getElementById("codeInput").value.trim();
    const message = document.getElementById("message");

    const codeRewards = {
        "1wqsd": "🎉 Reward unlocked: New Year",
        "2sjkm": "🏎️ Reward unlocked: Asphalt Pro",
        "gjbfgh112": "👋 Reward unlocked: Bye 2025"
    };

    if (codeRewards[input]) {
        message.textContent = codeRewards[input];
        message.className = "message success";
    } else {
        message.textContent = "❌ Invalid or already used code.";
        message.className = "message error";
    }
}
