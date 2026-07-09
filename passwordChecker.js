const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Expanded weak passwords list
const weakPasswords = [
    "password", "12345678", "qwerty", "admin", "password123",
    "letmein", "welcome", "123456789", "abc123", "password1",
    "12345", "111111", "iloveyou", "monkey", "dragon"
];

console.log("====================================");
console.log("     PASSWORD STRENGTH CHECKER");
console.log("====================================");

rl.question("Enter your password: ", (password) => {
    // Early validation for empty input
    if (!password || password.trim().length === 0) {
        console.log("\n❌ Error: Password cannot be empty.");
        rl.close();
        return;
    }

    // Trim password
    password = password.trim();

    let score = 0;
    let hasUpper = false;
    let hasLower = false;
    let hasDigit = false;
    let hasSpecial = false;
    let lengthScore = 0;

    // Check weak passwords (case insensitive)
    if (weakPasswords.some(weak => password.toLowerCase() === weak.toLowerCase())) {
        console.log("\n❌ This is a commonly used password.");
        console.log("Password Strength: WEAK");
        console.log("Security Score: 0/5");
        rl.close();
        return;
    }

    // Length check with graduated scoring
    if (password.length >= 8) {
        lengthScore = 1;
        score++;
    }
    if (password.length >= 12) {
        lengthScore = 2;
        score++;
    }

    // Character checks
    for (let i = 0; i < password.length; i++) {
        const ch = password.charAt(i);
        if (ch >= "A" && ch <= "Z") hasUpper = true;
        else if (ch >= "a" && ch <= "z") hasLower = true;
        else if (ch >= "0" && ch <= "9") hasDigit = true;
        else hasSpecial = true;
    }

    // Count character types
    if (hasUpper) score++;
    if (hasLower) score++;
    if (hasDigit) score++;
    if (hasSpecial) score++;

    // Bonus: Check for repeated characters
    const repeated = /(.)\1{2,}/.test(password);
    if (repeated) {
        console.log("\n⚠️  Warning: Contains repeated characters (e.g., 'aaa')");
    }

    // Bonus: Check for keyboard patterns
    const patterns = ["qwerty", "asdf", "zxcv", "1234", "abcd"];
    if (patterns.some(p => password.toLowerCase().includes(p))) {
        console.log("⚠️  Warning: Contains common keyboard patterns");
    }

    console.log("\n----- Password Analysis -----");

    // Detailed feedback
    if (password.length < 8) {
        console.log("❌ Password should be at least 8 characters.");
    } else if (password.length >= 12) {
        console.log("✅ Great length! 12+ characters is excellent.");
    } else {
        console.log("✅ Length is adequate (8+ characters).");
    }

    if (!hasUpper) console.log("❌ Add at least one uppercase letter.");
    else console.log("✅ Contains uppercase letter.");
    
    if (!hasLower) console.log("❌ Add at least one lowercase letter.");
    else console.log("✅ Contains lowercase letter.");
    
    if (!hasDigit) console.log("❌ Add at least one number.");
    else console.log("✅ Contains number.");
    
    if (!hasSpecial) console.log("❌ Add at least one special character.");
    else console.log("✅ Contains special character.");

    console.log();

    // Determine strength with more nuance
    let strength, emoji;
    const maxScore = 5; // Base score max

    if (score <= 2) {
        strength = "WEAK";
        emoji = "🔴";
    } else if (score <= 3) {
        strength = "WEAK";
        emoji = "🔴";
    } else if (score <= 4) {
        strength = "MEDIUM";
        emoji = "🟡";
    } else if (score === 5) {
        strength = "STRONG";
        emoji = "🟢";
    } else {
        strength = "VERY STRONG";
        emoji = "🟣";
    }

    console.log(`${emoji} Password Strength: ${strength}`);
    console.log(`Security Score: ${score}/${maxScore + (password.length >= 12 ? 1 : 0)}`);

    // Additional security tips
    if (score < 5) {
        console.log("\n💡 Tips for stronger password:");
        console.log("   • Use at least 12 characters");
        console.log("   • Include all 4 character types");
        console.log("   • Avoid common words or patterns");
        console.log("   • Consider using a passphrase");
    }

    rl.close();
});