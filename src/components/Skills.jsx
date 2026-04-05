export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React.js", "Vue.js", "JavaScript (ES6+)", "TypeScript", "TailwindCSS", "Styled Components", "HTML5", "CSS3"]
    },
    {
      category: "Backend",
      skills: ["PHP", "Laravel", "Node.js", "Express.js", "API REST", "GraphQL"]
    },
    {
      category: "Banco de Dados & DevOps",
      skills: ["MySQL", "MongoDB", "Git", "Docker", "Vercel"]
    },
    {
      category: "Ferramentas & Plataformas",
      skills: ["Adobe Experience Manager (AEM)", "Figma", "Jira", "Cypress", "ESLint", "Vite"]
    },
    {
      category: "Mobile",
      skills: ["React Native"]
    },
    {
      category: "Soft Skills",
      skills: ["Problem solving", "Trabalho em equipe", "Comunicação", "Adaptabilidade", "Aprendizado contínuo"]
    }
  ]

  return (
    <section id="habilidades" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-100">
            Habilidades & Tecnologias
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 hover:border-blue-500 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-blue-400 mb-6">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="group relative"
                  >
                    <span className="px-4 py-2 bg-gradient-to-r from-slate-700 to-slate-600 text-slate-100 rounded-lg text-sm font-medium hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 inline-block cursor-default">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-500/10 to-indigo-600/10 border border-blue-500/20 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-slate-100 mb-4">Resumo Profissional</h3>
          <p className="text-slate-300 leading-relaxed">
            Com mais de <span className="text-blue-400 font-semibold">4 anos de experiência</span> em desenvolvimento web, 
            tenho expertise em construir aplicações <span className="text-blue-400 font-semibold">escaláveis e performáticas</span> 
            utilizando tecnologias modernas. Minha jornada inclui desde o desenvolvimento frontend com 
            <span className="text-blue-400 font-semibold"> React e Vue</span>, até backend robusto com  
            <span className="text-blue-400 font-semibold"> PHP/Laravel e Node.js</span>. 
            Sou apaixonado por <span className="text-blue-400 font-semibold">código limpo</span>, 
            <span className="text-blue-400 font-semibold"> boas práticas</span> e 
            <span className="text-blue-400 font-semibold"> aprendizado contínuo</span>.
          </p>
        </div>
      </div>
    </section>
  )
}
