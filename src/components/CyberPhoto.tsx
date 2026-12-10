import { useState } from 'react'

// ---------------------------------------------------------------
// Foto de Adrián con tratamiento cyber.
//
// Para usar tu foto real: guárdala como `public/adrian.jpg`
// (cuadrada o de cara centrada queda mejor) y aparece aquí sola.
// Mientras no exista, se muestra un avatar terminal de placeholder.
//
// El tratamiento cyber (anillo neón giratorio, scanlines, esquinas
// de retícula) se aplica igual sobre la foto real — convierte un
// selfie normal en algo con estilo propio.
// ---------------------------------------------------------------
export function CyberPhoto({ size = 148 }: { size?: number }) {
  const [fotoOk, setFotoOk] = useState(true)

  return (
    <div className="relative inline-block group" style={{ width: size, height: size }}>
      {/* Anillo de neón girando despacio */}
      <div
        className="absolute -inset-[5px] rounded-full animate-spin-slow"
        style={{
          background: 'conic-gradient(from 0deg, #ff7a1a, #ff2d78, #ff7a1a)',
        }}
      />
      <div className="absolute -inset-[5px] rounded-full blur-[10px] opacity-50 animate-pulse-glow bg-gradient-to-br from-ember to-neon" />

      {/* Esquinas de retícula cyber */}
      <div className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-ember rounded-tl-sm z-10" />
      <div className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-neon rounded-tr-sm z-10" />
      <div className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-neon rounded-bl-sm z-10" />
      <div className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-ember rounded-br-sm z-10" />

      {/* Contenedor circular de la foto */}
      <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-void bg-panel">
        {fotoOk ? (
          <img
            src="/adrian.jpg"
            alt="Adrián"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setFotoOk(false)}
          />
        ) : (
          // Placeholder terminal mientras no haya foto
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-panel to-void">
            <span className="font-mono font-bold text-gradient" style={{ fontSize: size / 3 }}>
              &gt;_
            </span>
          </div>
        )}

        {/* Scanlines encima — el tratamiento cyber */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-overlay"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(255,255,255,0.35) 3px, transparent 4px)',
          }}
        />
        {/* Brillo degradado sutil */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-ember/15 via-transparent to-neon/15" />
      </div>
    </div>
  )
}
