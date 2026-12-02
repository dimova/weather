import {defineConfig} from "vite"

export default defineConfig({
	plugins: [],
	define: {
		__API_KEY__: JSON.stringify(process.env.VITE_API_KEY)
	}
})