export function renderNewMessage(text, role) {
    console.log("renderNewMessage called:", { text, role })
    
    const conversationContainer = document.getElementById("conversation")
    if (!conversationContainer) {
        console.error("Conversation container not found!")
        return
    }
    
    const newArticle = document.createElement("article")
    newArticle.classList.add(role === "assistant" ? "ai-message" : "user-message")
    const newParagraph = document.createElement("p")
    newParagraph.textContent = text
    newArticle.append(newParagraph)
    conversationContainer.append(newArticle)
    
    console.log("Message rendered, container now has", conversationContainer.children.length, "children")
    scrollToBottom()
}

function scrollToBottom() {
    requestAnimationFrame(() => {
        document.body.scrollIntoView({ behavior: "smooth", block: "end" })
    });
}