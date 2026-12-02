import {defineConfig} from "vite"

export default defineConfig({
	base: '/weather/',
	plugins: [],
	define: {
		__API_KEY__: JSON.stringify(process.env.VITE_API_KEY)
	}
})