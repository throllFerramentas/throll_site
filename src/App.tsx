import { useEffect, useState } from 'react'
import { Wrench, Hammer, Settings, Drill, ArrowRight } from 'lucide-react'
import './App.css'

function App() {
  const [dots, setDots] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.')
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-blue-50 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#0F50D2] opacity-5 rounded-full blur-3xl -top-20 -left-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#0F50D2] opacity-5 rounded-full blur-3xl -bottom-20 -right-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute w-64 h-64 bg-[#0F50D2] opacity-5 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Conteúdo principal */}
      <div className="relative z-10 max-w-4xl w-full">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-16 border border-gray-200/50">
          {/* Logo */}
          <div className="flex justify-center mb-8 animate-[fadeIn_1s_ease-out]">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#0F50D2] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity rounded-full"></div>
              <img 
                src="/throll-ferramentas-logo.PNG" 
                alt="Throll Ferramentas" 
                className="relative h-24 md:h-32 w-auto drop-shadow-xl transform group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Título principal */}
          <h1 className="text-4xl md:text-6xl font-bold text-center mb-4 animate-[fadeIn_1s_ease-out_0.2s_both]">
            <span className="bg-gradient-to-r from-[#000000] via-[#0F50D2] to-[#000000] bg-clip-text text-transparent">
              Throll Ferramentas
            </span>
          </h1>

          {/* Linha decorativa */}
          <div className="flex justify-center mb-8 animate-[fadeIn_1s_ease-out_0.4s_both]">
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-[#0F50D2] to-transparent rounded-full"></div>
          </div>

          {/* Mensagem principal */}
          <div className="text-center space-y-4 mb-8 animate-[fadeIn_1s_ease-out_0.6s_both]">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
              Em Breve
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Estamos preparando algo incrível para você. Nossa loja está sendo construída com muito cuidado para oferecer a melhor experiência.
            </p>
          </div>

          {/* Ícones de ferramentas decorativos */}
          <div className="flex justify-center gap-6 mb-8 animate-[fadeIn_1s_ease-out_0.8s_both]">
            {[
              { icon: Wrench, color: '#0F50D2' },
              { icon: Hammer, color: '#000000' },
              { icon: Settings, color: '#0F50D2' },
              { icon: Drill, color: '#000000' }
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div 
                  key={idx}
                  className="transform hover:scale-125 hover:rotate-12 transition-all duration-300 cursor-default"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <Icon 
                    size={36} 
                    color={item.color}
                    strokeWidth={2}
                    className="md:w-10 md:h-10"
                  />
                </div>
              )
            })}
          </div>

          {/* Loading indicator */}
          <div className="animate-[fadeIn_1s_ease-out_1s_both]">
            <div className="flex justify-center items-center space-x-2 mb-6">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-[#0F50D2] rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-[#0F50D2] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-[#0F50D2] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
              <span className="text-[#0F50D2] font-semibold text-lg">Carregando{dots}</span>
            </div>

            {/* Barra de progresso decorativa */}
            <div className="max-w-md mx-auto">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#0F50D2] to-[#000000] rounded-full animate-[loading_2s_ease-in-out_infinite]"></div>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="text-center mt-8 animate-[fadeIn_1s_ease-out_1.2s_both]">
            <p className="text-gray-600 mb-4">Fique ligado! Em breve você terá acesso às melhores ferramentas.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="#" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F50D2] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:bg-[#0d42b5] transform hover:-translate-y-1 transition-all duration-300"
              >
                <span>Cadastre-se para novidades</span>
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 animate-[fadeIn_1s_ease-out_1.4s_both]">
          <p className="text-sm">
            © 2026 Throll Ferramentas. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
