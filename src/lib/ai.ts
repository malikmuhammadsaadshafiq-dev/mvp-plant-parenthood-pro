export async function askAI(prompt: string, systemPrompt?: string): Promise<string> {
  const res = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, systemPrompt }),
  })
  
  if (!res.ok) throw new Error('AI request failed')
  const data = await res.json()
  return data.result
}

export async function detectPlantSpecies(plantName: string, imageBase64?: string): Promise<{
  commonName: string
  scientificName: string
  careLevel: 'easy' | 'medium' | 'hard'
  waterFrequency: number
  sunlight: string
}> {
  const systemPrompt = `You are a botanical expert. Analyze the plant information provided and return a JSON object with exactly these fields:
- commonName: the most common name
- scientificName: the Latin binomial name
- careLevel: one of "easy", "medium", or "hard"
- waterFrequency: number of days between watering (average)
- sunlight: brief description of light needs (e.g., "Bright indirect light")

Return ONLY the JSON object, no markdown, no explanation.`

  const prompt = imageBase64 
    ? `Identify this plant from the image: ${imageBase64.substring(0, 100)}... and name: ${plantName}`
    : `Identify the plant species commonly known as: ${plantName}`

  const result = await askAI(prompt, systemPrompt)
  
  try {
    const parsed = JSON.parse(result)
    return {
      commonName: parsed.commonName || plantName,
      scientificName: parsed.scientificName || 'Unknown',
      careLevel: parsed.careLevel || 'medium',
      waterFrequency: parsed.waterFrequency || 7,
      sunlight: parsed.sunlight || 'Bright indirect light'
    }
  } catch {
    return {
      commonName: plantName,
      scientificName: 'Unknown species',
      careLevel: 'medium',
      waterFrequency: 7,
      sunlight: 'Bright indirect light'
    }
  }
}