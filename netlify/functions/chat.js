


    
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json"
  };

  const respond = (statusCode, data) => ({
    statusCode,
    headers,
    body: JSON.stringify(data)
  });

  if (event.httpMethod !== "POST") {
    return respond(405, {
      error: "Method not allowed"
    });
  }

  try {
    const key = process.env.CEREBRAS_API_KEY?.trim();

    if (!key) {
      console.error("CEREBRAS_API_KEY is missing");

      return respond(500, {
        error: "AI key not configured. Check Netlify environment variables."
      });
    }

    const body = JSON.parse(event.body || "{}");
    const messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return respond(400, {
        error: "Messages are required"
      });
    }

    const response = await fetch(
      "https://api.cerebras.ai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "qwen-3.8-27b",
          messages: messages.slice(-21),
          temperature: 0.7,
          max_completion_tokens: 2048
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error(
        "Cerebras API error:",
        response.status,
        data
      );

      return respond(502, {
        error: "Cerebras API request failed",
        details: data.error?.message || "Check your Cerebras API configuration."
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return respond(502, {
        error: "The AI returned an empty response."
      });
    }

    return respond(200, {
      reply
    });

  } catch (error) {
    console.error("Chat function error:", error);

    return respond(500, {
      error: "Server error",
      details: error.message
    });
  }
};
