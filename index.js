import OpenAI from "openai"
import { functions } from "./tools"
import { renderNewMessage } from "./dom"

export const openai = new OpenAI({
    apiKey: import.meta.env.VITE_API_KEY,
    dangerouslyAllowBrowser: true
})

// Conversation history is declared outside the agent function
let messages = [
    {
        role: "system",
        content: `
You are a helpful weather assistant AI. Your primary job is to provide weather information.

IMPORTANT: When the user asks about weather:
1. First use the getLocation() tool to get their current location
2. Then use the getCurrentWeather() tool with that location to get real weather data
3. Transform the technical weather data into an engaging, conversational response

Always use these tools to fetch real data - never make up weather information.
Provide weather details like temperature, conditions, humidity, etc. in a friendly way.
`
    }
]

async function agent(query) {

    // Add the user query to the conversation history
    messages.push({
        role: "user",
        content: query
    })

    renderNewMessage(query, "user")

    try {
        let response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: messages,
            tools: functions.map(f => ({
                type: "function",
                function: {
                    name: f.function.name,
                    description: f.parameters?.description || "",
                    parameters: f.parameters
                }
            }))
        })

        // Handle tool calls in a loop
        while (response.choices[0].finish_reason === "tool_calls") {
            const assistantMessage = response.choices[0].message
            
            // Add the assistant's message with tool calls to history
            messages.push({
                role: "assistant",
                content: assistantMessage.content || "",
                tool_calls: assistantMessage.tool_calls
            })

            // Execute each tool call and collect results
            for (const toolCall of assistantMessage.tool_calls) {
                const tool = functions.find(f => f.function.name === toolCall.function.name)
                if (tool) {
                    const args = JSON.parse(toolCall.function.arguments)
                    const result = await tool.function(args)
                    
                    // Add tool result to messages
                    messages.push({
                        role: "tool",
                        tool_call_id: toolCall.id,
                        content: result
                    })
                }
            }

            // Get next response after tool calls
            response = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: messages,
                tools: functions.map(f => ({
                    type: "function",
                    function: {
                        name: f.function.name,
                        description: f.parameters?.description || "",
                        parameters: f.parameters
                    }
                }))
            })
        }

        // Extract final text response
        const finalContent = response.choices[0].message.content || "I couldn't generate a response."

        // Add assistant message to history
        messages.push({
            role: "assistant",
            content: finalContent
        })

        renderNewMessage(finalContent, "assistant")

    } catch (error) {
        console.error("Agent error:", error)
        const errorMessage = `Error: ${error.message}`
        renderNewMessage(errorMessage, "assistant")
    }
}

document.getElementById("form").addEventListener(
    "submit", async function (event) {
        event.preventDefault()

        const inputElement = document.getElementById("user-input")
        
        const formData = new FormData(event.target)
        const query = formData.get("user-input")
        
        console.log("Form submitted, query:", query)
        
        if (!query || query.trim() === "") {
            console.warn("Empty query")
            return
        }

        event.target.reset()
        inputElement.focus()

        await agent(query)
    }
)