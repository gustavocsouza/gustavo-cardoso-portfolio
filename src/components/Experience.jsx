export default function Experience() {
  const experiences = [
    {
      company: "Cheil Brasil",
      position: "AEM Publisher",
      period: "Outubro/2023 - Atual",
      description: "Responsável pela atualização e manutenção de conteúdo nos sites da Samsung e MG Motor Brasil.",
      details: [
        "Publicação e edição de conteúdo em Adobe Experience Manager (AEM)",
        "Atualizações em HTML, CSS e JavaScript para samsung.com",
        "Desenvolvimento e manutenção do site da MG Motor Brasil em Laravel",
        "Correções visuais e funcionais com HTML5, CSS3 e JavaScript"
      ],
      technologies: ["AEM", "HTML5", "CSS3", "JavaScript", "PHP (Laravel)", "Git", "Jira", "Figma"]
    },
    {
      company: "Agência Maciel",
      position: "Desenvolvedor Full-stack",
      period: "Abril/2022 - Abril/2023",
      description: "Manutenção e implementação de projeto americano de doações para igrejas.",
      details: [
        "Desenvolvimento de features com Vue.js e TailwindCSS no frontend",
        "Implementação de rotas e APIs com PHP/Laravel",
        "Desenvolvimento de APIs REST e GraphQL",
        "Testes automatizados com Cypress",
        "Controle de versão e colaboração via Git"
      ],
      technologies: ["Vue.js", "TailwindCSS", "PHP", "Laravel", "REST API", "GraphQL", "Cypress", "Git"]
    }
  ]

  return (
    <section id="experiencia" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-100">
            Experiência Profissional
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-100 mb-1">{exp.position}</h3>
                  <p className="text-lg text-blue-400 font-semibold">{exp.company}</p>
                </div>
                <span className="text-slate-400 text-sm md:text-base mt-2 md:mt-0">
                  {exp.period}
                </span>
              </div>

              <p className="text-slate-300 mb-6">{exp.description}</p>

              <ul className="space-y-2 mb-6">
                {exp.details.map((detail, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-blue-400 mr-3 mt-1.5">•</span>
                    <span className="text-slate-300">{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-slate-700/50 text-blue-300 text-sm rounded-full border border-slate-600 hover:border-blue-500 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
