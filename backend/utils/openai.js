// import "dotenv/config";

// const getOpenAIAPIResponse = async(message) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "gpt-4o-mini",
//             messages: [{
//                 role: "user",
//                 content: message
//             }]
//         })
//     };

//     try {
//         const response = await fetch("https://api.openai.com/v1/chat/completions", options);
//         const data = await response.json();
//         return data.choices[0].message.content; //reply
//     } catch(err) {
//         console.log(err);
//     }
// }

// export default getOpenAIAPIResponse;


import "dotenv/config";

const getOpenAIAPIResponse = async (message) => {
    console.log("API KEY:", process.env.OPENROUTER_API_KEY); // debug

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
            "HTTP-Referer": "http://localhost:5173", // required by OpenRouter
            "X-Title": "SigmaGPT"
        },
        body: JSON.stringify({
            model: "openai/gpt-3.5-turbo",
            messages: [
                {
                    role: "user",
                    content: message
                }
            ]
        })
    };

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", options);
        const data = await response.json();

        console.log("OpenRouter response:", data);

        if (!data.choices || !data.choices.length) {
            return "⚠️ No response from AI (check API key or limits)";
        }

        return data.choices[0].message.content;

    } catch (err) {
        console.log("OpenRouter Error:", err.message);
        return "⚠️ Error generating response. Please try again.";
    }
};

export default getOpenAIAPIResponse;