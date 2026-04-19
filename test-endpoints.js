async function test() {
  const urlParamsArr = [
    "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    "https://generativelanguage.googleapis.com/v1beta/openai/v1/chat/completions",
    "https://generativelanguage.googleapis.com/v1/openai/chat/completions",
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent"
  ];
  
  for (const url of urlParamsArr) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemini-1.5-flash",
        messages: [{ role: "user", content: "hi" }]
      })
    });
    console.log(url, "--> Status:", response.status);
  }
}
test();
