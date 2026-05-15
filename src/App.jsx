import { useState } from "react"
import { miColeccion } from "./miColeccion"
export default function App() {
  
  const textoEjemplo = `ESCRIBIR ACÁ EL TEXTO QUE TE PASARON POR WHATSAPP`

const [texto, setTexto] = useState(textoEjemplo)
function compararColecciones(miColeccion, otraColeccion) {

  const lePuedoDar = {}
  const meSirven = {}

  for (const codigo in miColeccion.repetidas) {

    const misRepetidas = miColeccion.repetidas[codigo] || []
    const faltantesOtro = otraColeccion.faltantes[codigo] || []

   const matches = [...new Set(

  misRepetidas.filter(n =>
    faltantesOtro.includes(n)
  )

)]

    if (matches.length > 0) {
      lePuedoDar[codigo] = matches
    }
  }

  for (const codigo in miColeccion.faltantes) {

    const misFaltantes = miColeccion.faltantes[codigo] || []
    const repetidasOtro = otraColeccion.repetidas[codigo] || []

    const matches = [...new Set(

  misFaltantes.filter(n =>
    repetidasOtro.includes(n)
  )

)]

    if (matches.length > 0) {
      meSirven[codigo] = matches
    }
  }

  return {
    lePuedoDar,
    meSirven
  }
}

function generarMensajeWhatsApp(trade) {

  let mensaje = "Hola! 👋\n\n"

  mensaje += "✅ Tengo para darte:\n"

  if (Object.keys(trade.lePuedoDar).length === 0) {
    mensaje += "Nada por ahora\n"
  } else {

    for (const [codigo, nums] of Object.entries(trade.lePuedoDar)) {
      mensaje += `- ${codigo}: ${nums.join(", ")}\n`
    }
  }

  mensaje += "\n🎯 Y me sirven:\n"

  if (Object.keys(trade.meSirven).length === 0) {
    mensaje += "Nada por ahora\n"
  } else {

    for (const [codigo, nums] of Object.entries(trade.meSirven)) {
      mensaje += `- ${codigo}: ${nums.join(", ")}\n`
    }
  }

  return mensaje
}

  function parseLista(texto) {
    const lineas = texto.split("\n")

    const faltantes = {}
    const repetidas = {}

    let seccionActual = ""

    for (const lineaOriginal of lineas) {
      const linea = lineaOriginal.trim()

      if (!linea) continue

      if (linea.toLowerCase().includes("me faltan")) {
        seccionActual = "faltantes"
        continue
      }

      if (linea.toLowerCase().includes("repetidas")) {
        seccionActual = "repetidas"
        continue
      }

      const match = linea.match(/^([A-Z]{3}|FWC|CC).*?:\s*(.+)$/)

      if (!match) continue

      const codigo = match[1]

   const numeros = [...new Set(
  match[2]
    .replace(/\(.*?\)/g, "")
    .split(",")
    .map(n => parseInt(n.trim()))
    .filter(n => !isNaN(n))

)]

      if (seccionActual === "faltantes") {
        faltantes[codigo] = numeros
      }

      if (seccionActual === "repetidas") {
        repetidas[codigo] = numeros
      }
    }

    return {
      faltantes,
      repetidas
    }
  }
  
const resultado = parseLista(texto) 

   const trade = compararColecciones(
  miColeccion,
  resultado
)

const mensajeWhatsApp = generarMensajeWhatsApp(trade)
  return (
    <div className="min-h-screen bg-zinc-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        <div>
          <h1 className="text-3xl font-bold mb-2">
            Parser de Figuritas WhatsApp
          </h1>

          <p className="text-zinc-600">
            Primer paso de la app de intercambio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h2 className="font-semibold text-lg mb-3">
              Texto original
            </h2>

         <textarea
  className="w-full h-[500px] border rounded-xl p-3 font-mono text-sm"
  value={texto}
  onChange={(e) => setTexto(e.target.value)}
/>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h2 className="font-semibold text-lg mb-3">
              Resultado parseado
            </h2>

            <pre className="bg-zinc-900 text-green-400 rounded-xl p-4 overflow-auto text-sm h-[500px]">
              {JSON.stringify(resultado, null, 2)}
            </pre>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <button
  onClick={() => {
    navigator.clipboard.writeText(mensajeWhatsApp)

    alert("Mensaje copiado 🚀")
  }}
  className="bg-black text-white px-4 py-2 rounded-xl mb-4"
>
  Copiar WhatsApp
</button>
  <h2 className="font-semibold text-lg mb-3">
    Trade posible
  </h2>

  <div className="grid md:grid-cols-2 gap-6">

  <div className="bg-green-100 border border-green-300 rounded-2xl p-4">
    <h2 className="text-xl font-bold mb-4">
      ✅ Le podés dar
    </h2>

    {Object.keys(trade.lePuedoDar).length === 0 && (
      <p>No tenés coincidencias.</p>
    )}

    {Object.entries(trade.lePuedoDar).map(([codigo, nums]) => (
      <div
        key={codigo}
        className="mb-3 bg-white rounded-xl p-3"
      >
        <div className="font-bold">
          {codigo}
        </div>

        <div>
          {nums.join(", ")}
        </div>
      </div>
    ))}
  </div>

  <div className="bg-blue-100 border border-blue-300 rounded-2xl p-4">
    <h2 className="text-xl font-bold mb-4">
      🎯 Te sirven
    </h2>

    {Object.keys(trade.meSirven).length === 0 && (
      <p>No encontraste figuritas.</p>
    )}

    {Object.entries(trade.meSirven).map(([codigo, nums]) => (
      <div
        key={codigo}
        className="mb-3 bg-white rounded-xl p-3"
      >
        <div className="font-bold">
          {codigo}
        </div>

        <div>
          {nums.join(", ")}
        </div>
      </div>
    ))}
  </div>

</div>
</div>
    </div>
  )
}
