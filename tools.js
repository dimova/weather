export async function getCurrentWeather({ location }) {
    try {
        const weatherUrl = new URL(
            "https://apis.scrimba.com/openweathermap/data/2.5/weather"
        )

        weatherUrl.searchParams.set("q", location)
        weatherUrl.searchParams.set("units", "metric")

        const res = await fetch(weatherUrl)

        if (!res.ok) {
            throw new Error(`Weather API error: ${res.status}`)
        }

        const data = await res.json()

        console.log("Weather API response:", data)

        return JSON.stringify(data)

    } catch (err) {
        console.error(err.message)

        return JSON.stringify({
            error: err.message
        })
    }
}

export async function getLocation() {
    try {
        const response = await fetch('https://ipapi.co/json/')
        const text = await response.json()
        return JSON.stringify(text)
    } catch (err) {
        console.error(err.message)
    }
}

export const functions = [
    {
        function: getCurrentWeather,
        parse: JSON.parse,
        parameters: {
            type: "object",
            description: "Get weather information for a location",
            properties: {
                location: {
                    type: "string",
                    description: "The name of the city from where to get the weather"
                }
            },
            required: ["location"]
        }
    },
    {
        function: getLocation,
        parameters: {
            type: "object",
            description: "Get the user's current location based on their IP address",
            properties: {},
            required: []
        }
    },
]