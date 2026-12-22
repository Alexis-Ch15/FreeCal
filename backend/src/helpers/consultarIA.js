const API_URL = "https://router.huggingface.co/nscale/v1/images/generations"
const API_KEY = import.meta.env.VITE_HUGGINGFACE_API_KEY

async function generateAvatar(promptFormUser) {
  if (!API_KEY) {
    throw new Error("Falta VITE_HUGGINGFACE_API_KEY en las variables de entorno")
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "stabilityai/stable-diffusion-xl-base-1.0",
      prompt: promptFormUser,
    }),
  })

  const data = await response.json()

  if (!response.ok || !data?.data?.[0]?.b64_json) {
    console.error("API ERROR:", data)
    throw new Error(data?.error?.message || "No se pudo generar la imagen")
  }

  const base64 = data.data[0].b64_json
  const byteCharacters = atob(base64)
  const byteArray = Uint8Array.from(byteCharacters, (c) => c.charCodeAt(0))

  return new Blob([byteArray], { type: "image/png" })
}

export default generateAvatar