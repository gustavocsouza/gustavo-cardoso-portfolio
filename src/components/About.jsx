export default function About() {
  return (
    <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-100">
            Sobre Mim
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Sou um programador <span className="text-blue-400 font-semibold">Full-stack</span> com experiência 
              em <span className="text-blue-400 font-semibold">PHP/Laravel</span> e 
              <span className="text-blue-400 font-semibold"> Vue.js</span>, atuando 
              na área desde <span className="text-blue-400 font-semibold">abril de 2022</span>.
            </p>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Iniciei minha jornada acadêmica em 2015, cursando <span className="font-semibold">Análise e 
              Desenvolvimento de Sistemas</span>, o que me proporcionou uma base sólida em conceitos 
              de programação e desenvolvimento de sistemas.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Atualmente trabalho como <span className="text-indigo-400 font-semibold">AEM Publisher</span> na 
              <span className="text-indigo-400 font-semibold"> Cheil Brasil</span>, desenvolvendo soluções 
              modernas para grandes marcas como Samsung e MG Motor Brasil.
            </p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-slate-100">Stack Técnico</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-blue-400 mb-2">Frontend</p>
                <p className="text-slate-300">React.js, Vue.js, JavaScript, TailwindCSS, Styled Components</p>
              </div>
              <div className="border-t border-slate-600 pt-4">
                <p className="text-sm font-semibold text-blue-400 mb-2">Backend</p>
                <p className="text-slate-300">PHP, Laravel, Node.js, Express.js</p>
              </div>
              <div className="border-t border-slate-600 pt-4">
                <p className="text-sm font-semibold text-blue-400 mb-2">Banco de Dados & APIs</p>
                <p className="text-slate-300">MySQL, MongoDB, REST API, GraphQL</p>
              </div>
              <div className="border-t border-slate-600 pt-4">
                <p className="text-sm font-semibold text-blue-400 mb-2">Ferramentas & Plataformas</p>
                <p className="text-slate-300">Git, Figma, Jira, Docker, AEM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
