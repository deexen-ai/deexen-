import fs from 'fs';

async function go() {
    const headers = { "X-Goog-Api-Key": process.env.GCP_API_KEY || "YOUR_API_KEY_HERE" };
    const url = "https://stitch.googleapis.com/v1/projects/2413862273033494809/screens/5508ddad79014e398a1ee04f5784983c?view=FULL";
    
    try {
        const res = await fetch(url, { headers });
        const data = await res.json();
        fs.writeFileSync('stitch_screen_full.json', JSON.stringify(data, null, 2));
        
        // Also download the image
        if (data.screenshot && data.screenshot.downloadUrl) {
           const imgRes = await fetch(data.screenshot.downloadUrl);
           const buffer = await imgRes.arrayBuffer();
           fs.writeFileSync('stitch_image.png', Buffer.from(buffer));
           console.log("Saved stitch_image.png");
        }
        
        console.log("Saved JSON with keys:", Object.keys(data));
        
        // Let's also check if there's a code endpoint
        const codeUrl = url + "/code";
        const codeRes = await fetch("https://stitch.googleapis.com/v1/projects/2413862273033494809/screens/5508ddad79014e398a1ee04f5784983c:exportCode", { method: 'POST', headers });
        if (codeRes.ok) {
            const codeData = await codeRes.json();
            fs.writeFileSync('stitch_code.json', JSON.stringify(codeData, null, 2));
            console.log("Saved code via :exportCode");
        } else {
             const getRes = await fetch("https://stitch.googleapis.com/v1/projects/2413862273033494809/screens/5508ddad79014e398a1ee04f5784983c/code", { headers });
             if (getRes.ok) {
                const getCodeData = await getRes.json();
                fs.writeFileSync('stitch_code.json', JSON.stringify(getCodeData, null, 2));
                console.log("Saved code via /code");
             }
        }
    } catch(e) {
        console.error("Error:", e);
    }
}
go();
