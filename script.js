function redeemCode() {
    const input = document.getElementById("codeInput").value.trim();
    const message = document.getElementById("message");

    // Expanded code → reward mapping
    const codeRewards = {
        "1wqsd": "🎉 Reward unlocked: New Year",
        "2sjkm": "🏎️ Reward unlocked: Asphalt Pro",
        "gjbfgh112": "👋 Reward unlocked: Bye 2025",
        "a1b2c3": "🍀 Reward unlocked: Lucky Spin",
        "x9y8z7": "⚡ Reward unlocked: Super Speed Boost",
        "qwerty123": "🎫 Reward unlocked: Golden Ticket",
        "abcdef456": "❤️ Reward unlocked: Extra Life",
        "zxcvbn789": "🕹️ Reward unlocked: Secret Skin",
        "pass2026": "💰 Reward unlocked: Bonus Coins",
        "winbig2026": "🎉 Reward unlocked: Jackpot Reward"
    };

    if (codeRewards[input]) {
        message.textContent = codeRewards[input];
        message.className = "message success";
    } else {
        message.textContent = "❌ Invalid or already used code.";
        message.className = "message error";
    }
}
