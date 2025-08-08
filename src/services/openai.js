import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateMaterialCandidates(targetProperties, count = 5) {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a materials science expert. Generate realistic material candidates with properties, structures, and compositions. Return JSON only."
        },
        {
          role: "user",
          content: `Generate ${count} material candidates optimized for these target properties: ${targetProperties.join(', ')}. 
          
          Return a JSON array where each material has:
          - id: unique identifier
          - composition: chemical formula
          - structure: crystal structure type
          - targetProperties: array of target properties
          - predictions: array of {property, value, uncertainty} objects
          - confidence: overall confidence score (0-1)
          
          Focus on realistic materials like alloys, ceramics, polymers, or composites.`
        }
      ],
      temperature: 0.7,
    })

    const content = response.choices[0]?.message?.content
    if (!content) throw new Error('No response from AI')

    return JSON.parse(content)
  } catch (error) {
    console.error('Error generating materials:', error)
    // Fallback to mock data
    return generateMockMaterials(targetProperties, count)
  }
}

export async function explainMaterial(material) {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a materials science expert. Explain materials in a clear, technical but accessible way."
        },
        {
          role: "user",
          content: `Explain this material candidate:
          Composition: ${material.composition}
          Structure: ${material.structure}
          Properties: ${material.predictions.map((p) => `${p.property}: ${p.value}`).join(', ')}
          
          Include: synthesis challenges, applications, and key advantages/limitations.`
        }
      ],
      temperature: 0.3,
    })

    return response.choices[0]?.message?.content || 'Unable to generate explanation'
  } catch (error) {
    console.error('Error explaining material:', error)
    return 'Unable to generate explanation at this time.'
  }
}

function generateMockMaterials(targetProperties, count) {
  const compositions = [
    'Li₁.₂Ni₀.₁₃Mn₀.₅₄Co₀.₁₃O₂',
    'Ti₆Al₄V',
    'CuZnAl-SMA',
    'Graphene-CNT composite',
    'Si₀.₇Ge₀.₃',
    'InGaN/GaN',
    'PZT-5H',
    'YBa₂Cu₃O₇'
  ]
  
  const structures = [
    'Layered oxide',
    'Hexagonal close-packed',
    'Shape memory alloy',
    '2D nanocomposite',
    'Diamond cubic',
    'Wurtzite',
    'Perovskite',
    'Superconductor'
  ]

  const properties = [
    'Energy density', 'Young\'s modulus', 'Thermal conductivity', 
    'Bandgap', 'Piezoelectric coefficient', 'Critical temperature'
  ]

  return Array.from({ length: count }, (_, i) => ({
    id: `mat_${i + 1}`,
    composition: compositions[i % compositions.length],
    structure: structures[i % structures.length],
    targetProperties,
    predictions: properties.slice(0, 3).map(prop => ({
      property: prop,
      value: Math.random() * 100 + 10,
      uncertainty: Math.random() * 5 + 1
    })),
    confidence: 0.6 + Math.random() * 0.4
  }))
}