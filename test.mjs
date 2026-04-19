import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

async function test() {
  const url = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
  console.log("Testing URL:", url);
  
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GEMINI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gemini-1.5-flash",
      messages: [{ role: "user", content: "hi" }]
    })
  });
  
  console.log("Status:", response.status);
  const text = await response.text();
  console.log("Body:", text);
}
test();
