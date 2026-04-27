// testing weather i can fetch content from instagram
// This is made with ai to speed up research, i will remake this later
// I get redirected to the login page, so i will need a real api, using test data for now

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function fetchInstagram() {
    const url = "https://www.instagram.com/explore/search/keyword/?q=%23tallshipraces";

    console.log("Starting fetch...");

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                // 2. YOU MUST USE A USER-AGENT
                // Without this, Instagram blocks you immediately
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,/ ;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5',
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.text();

        // 3. CHECK THE RESULT
        // If you see "login", Instagram blocked the fetch
        if (data.includes("login")) {
            console.log("⚠️ Instagram redirected to Login. They detected a bot.");
        } else {
            console.log("✅ Successfully fetched page content!");
            console.log(data.substring(0, 200)); // Show the first 200 characters
        }

    } catch (error) {
        console.error("❌ Error fetching Instagram data:", error);
    }
}

fetchInstagram();