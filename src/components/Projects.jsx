export default function Projects() {
  const projects = [
    {
      title: "CHATIFY",
      description: "Aplicação full-stack de chat em tempo real com autenticação JWT, MongoDB, Socket.io e muito mais.",
      details: [
        "Chat em tempo real com mensagens instantâneas",
        "Autenticação com JWT",
        "Status online/offline de usuários",
        "Sistema de convite de amigos via e-mail",
        "Lista de contatos e mensagens pré-definidas",
        "Upload de mídia com Cloudinary",
        "Rate-limiting e proteção contra bots com Arcjet"
      ],
      technologies: ["React.js", "Express", "JWT", "MongoDB", "TailwindCSS", "DaisyUI", "Cloudinary", "Socket.io", "Zustand", "Arcjet"],
      repo: "https://github.com/gustavocsouza/chatify",
      demo: "https://chatify-xexsz.sevalla.app/"
    },
    {
      title: "MYCONTACTS",
      description: "Aplicação completa de gerenciamento de contatos com React, Styled Components e React Router.",
      details: [
        "CRUD completo de contatos",
        "Navegação entre páginas com React Router",
        "Modais com React Portals",
        "Validação estruturada de dados",
        "Tratamento robusto de erros",
        "Otimização com useMemo e useCallback",
        "Comunicação com servidor via Fetch API"
      ],
      technologies: ["React.js", "Styled Components", "React Router", "Fetch API", "Controlled Components", "React Portals", "Custom Hooks", "Express"],
      repo: "https://github.com/gustavocsouza/mycontacts",
      demo: "https://mycontacts-delta.vercel.app/"
    }
  ]

  return (
    <section id="projetos" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-100">
            Projetos em Destaque
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-100 mb-2">{project.title}</h3>
                <p className="text-slate-400 mb-6">{project.description}</p>

                <div className="space-y-3 mb-6">
                  <p className="text-sm font-semibold text-blue-400">Funcionalidades:</p>
                  <ul className="space-y-2">
                    {project.details.slice(0, 3).map((detail, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-indigo-400 mr-2">✓</span>
                        <span className="text-slate-300 text-sm">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-slate-400 mb-3">Stack Técnico:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 5).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-slate-700/50 text-blue-300 text-xs rounded-full border border-slate-600 hover:border-blue-500 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-1 text-blue-300 text-xs">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-100 font-semibold rounded-lg transition-colors"
                  >
                    Repositório
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-lg transition-all"
                  >
                    Ver Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
