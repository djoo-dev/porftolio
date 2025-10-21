"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ExternalLink,
  Code2,
  Briefcase,
  BookOpen,
  Award,
  Download,
} from "lucide-react"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setActiveSection(id)
    setIsMenuOpen(false)
  }

  const downloadCV = () => {
    const link = document.createElement("a")
    link.href = "/CV_Youssef_Boukassoula.pdf"
    link.download = "CV_Youssef_Boukassoula.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const navItems = ["about", "skills", "experience", "projects", "education", "contact"]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border/50 py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/60 rounded-lg flex items-center justify-center font-bold text-accent-foreground">
              YB
            </div>
            <span className="hidden sm:inline text-sm font-semibold tracking-tight">Youssef Boukassoula</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-1">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg capitalize ${
                  activeSection === item
                    ? "text-accent bg-accent/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border/50 animate-in fade-in slide-in-from-top-2">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-2 text-sm font-medium capitalize rounded-lg hover:bg-muted transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute top-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-sm font-semibold text-accent uppercase tracking-widest">
                  Développeur Full-Stack & IA
                </span>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold leading-tight text-balance">
                Youssef <span className="text-accent">Boukassoula</span>
              </h1>
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              Jeune diplômé en Génie Logiciel passionné par l'innovation technologique. Spécialisé en développement web
              et mobile avec Angular, Flutter, et solutions d'intégration logicielles. Intéressé par l'IA et le DevOps.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToSection("contact")}
                className="group px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 font-semibold flex items-center gap-2"
              >
                Me Contacter
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={downloadCV}
                className="group px-8 py-3 bg-accent/10 text-accent border border-accent/30 rounded-lg hover:bg-accent/20 hover:border-accent/50 transition-all duration-300 font-semibold flex items-center gap-2"
              >
                Télécharger CV
                <Download size={18} className="group-hover:scale-110 transition-transform" />
              </button>
              <a
                href="https://github.com/djoo-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-border rounded-lg hover:bg-muted/50 transition-all duration-300 font-semibold flex items-center gap-2"
              >
                GitHub
                <ExternalLink size={18} />
              </a>
            </div>

            <div className="flex gap-6 pt-8 border-t border-border/50">
              <div>
                <p className="text-2xl font-bold text-accent">3</p>
                <p className="text-sm text-muted-foreground">Stages Professionnels</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">10+</p>
                <p className="text-sm text-muted-foreground">Projets Réalisés</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">3</p>
                <p className="text-sm text-muted-foreground">Langues</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-accent/10 rounded-3xl blur-2xl"></div>
              <div className="relative w-80 h-80 rounded-3xl overflow-hidden border border-accent/30 shadow-2xl">
                <img
                  src="/professional-developer-portrait.png"
                  alt="Youssef Boukassoula - Développeur Full-Stack"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 sm:px-6 lg:px-8 bg-muted/30 relative">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">À Propos</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/30 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Qui suis-je ?</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Jeune diplômé en Licence Génie Logiciel et Systèmes d'Information (mention Bien) à la Faculté des
                  Sciences de Gabès. Je suis passionné par la création de solutions logicielles innovantes et
                  performantes.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Grâce à des projets académiques concrets et trois stages professionnels, j'ai acquis une solide
                  expérience en développement full-stack, DevOps, intégration de solutions d'entreprise et intelligence
                  artificielle. Rigoureux, curieux et motivé, je suis à la recherche d'un poste en alternance ou d'un
                  emploi me permettant de mettre en pratique mes compétences techniques et de contribuer à des projets
                  innovants.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-background/50 p-6 rounded-xl border border-border/50 hover:border-accent/50 transition-colors">
                  <h4 className="font-bold text-accent mb-2">Rigoureux & Organisé</h4>
                  <p className="text-sm text-muted-foreground">
                    Méthodologie Agile/Scrum pour une gestion efficace des projets
                  </p>
                </div>
                <div className="bg-background/50 p-6 rounded-xl border border-border/50 hover:border-accent/50 transition-colors">
                  <h4 className="font-bold text-accent mb-2">Créatif & Innovant</h4>
                  <p className="text-sm text-muted-foreground">
                    Solutions originales pour des défis techniques complexes
                  </p>
                </div>
                <div className="bg-background/50 p-6 rounded-xl border border-border/50 hover:border-accent/50 transition-colors">
                  <h4 className="font-bold text-accent mb-2">Communicatif</h4>
                  <p className="text-sm text-muted-foreground">
                    Collaboration efficace avec les équipes multidisciplinaires
                  </p>
                </div>
                <div className="bg-background/50 p-6 rounded-xl border border-border/50 hover:border-accent/50 transition-colors">
                  <h4 className="font-bold text-accent mb-2">Apprenant Continu</h4>
                  <p className="text-sm text-muted-foreground">
                    Passion pour l'apprentissage et l'évolution technologique
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-6 text-accent flex items-center gap-2">
                  <BookOpen size={20} />
                  Formation
                </h3>
                <div className="space-y-6">
                  <div className="border-l-2 border-accent pl-4">
                    <p className="font-bold">Cycle d'Ingénieur</p>
                    <p className="text-sm text-muted-foreground">Iteam University (Privée)</p>
                    <p className="text-sm text-accent font-medium">2025 - En cours</p>
                  </div>
                  <div className="border-l-2 border-accent pl-4">
                    <p className="font-bold">Licence Génie Logiciel</p>
                    <p className="text-sm text-muted-foreground">Faculté des Sciences de Gabès</p>
                    <p className="text-sm text-accent font-medium">2021-2025 • Mention: Bien</p>
                  </div>
                  <div className="border-l-2 border-accent pl-4">
                    <p className="font-bold">Baccalauréat Informatique</p>
                    <p className="text-sm text-muted-foreground">Lycée Ibn Mandhour</p>
                    <p className="text-sm text-accent font-medium">2020</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">Compétences Techniques</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/30 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            <SkillCard
              title="Langages"
              icon={<Code2 size={20} />}
              skills={["Java", "Python", "C/C++", "C#", "JavaScript", "PHP", "Dart", "XML"]}
            />
            <SkillCard
              title="Web & Mobile"
              icon={<Code2 size={20} />}
              skills={["Angular", "Flutter", "GetX", "React", "HTML/CSS", "Responsive Design"]}
            />
            <SkillCard
              title="Backend & DevOps"
              icon={<Briefcase size={20} />}
              skills={["Flask", "ASP.NET", "Docker", "Git", "Agile/Scrum", "Microsoft Dynamics 365"]}
            />
            <SkillCard
              title="Bases de Données"
              icon={<Code2 size={20} />}
              skills={["MongoDB", "PostgreSQL", "Oracle", "SQLite"]}
            />
            <SkillCard
              title="IA & ML"
              icon={<Award size={20} />}
              skills={["Machine Learning", "Google Colab", "Data Analysis", "Python ML Libraries"]}
            />
          </div>

          <div className="mt-12 bg-gradient-to-r from-accent/10 to-accent/5 p-8 rounded-xl border border-accent/20">
            <h3 className="text-xl font-bold mb-4">Outils & Environnements</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {["Visual Studio", "VS Code", "Google Colab", "Microsoft Office", "Windows", "Linux", "Git", "Scrum"].map(
                (tool) => (
                  <div key={tool} className="flex items-center gap-2 text-muted-foreground">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    {tool}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">Expérience Professionnelle</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/30 rounded-full"></div>
          </div>

          <div className="space-y-8">
            <ExperienceCard
              title="Stage de Fin d'Études"
              company="TICOP"
              period="02/2025 – 05/2025"
              description="Développement et implémentation d'un module de gestion d'entrepôt (WMS) intégré à Microsoft Dynamics 365"
              achievements={[
                "Optimisation des processus logistiques internes",
                "Amélioration de la traçabilité des stocks",
                "Digitalisation des tâches manuelles",
                "Intégration avec Microsoft Dynamics 365",
              ]}
            />
            <ExperienceCard
              title="Stage d'Été"
              company="XTENSUS"
              period="07/2024 – 08/2024"
              description="Développement d'une application web de gestion de projets avec Angular"
              achievements={[
                "Création de composants dynamiques et réutilisables",
                "Intégration d'une interface responsive et moderne",
                "Communication avec une API REST",
                "Gestion d'état avancée",
              ]}
            />
            <ExperienceCard
              title="Formation Web"
              company="OPUS LAB"
              period="26/08/2022 – 04/09/2022"
              description="Développement Web (HTML, CSS, PHP, JavaScript)"
              achievements={[
                "Maîtrise des fondamentaux du web",
                "Création de sites responsifs",
                "Intégration frontend-backend",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">Projets Académiques</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/30 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="Développement Web"
              projects={[
                "Application web de gestion de projet (Angular)",
                "Application web de gestion de parking",
                "Site web de gestion de restaurant",
                "Jeu Snake Game (JavaScript)",
              ]}
            />
            <ProjectCard
              title="Développement Mobile"
              projects={[
                "Application Calculatrice (Flutter)",
                "Application Température (Flutter)",
                "Autres applications académiques",
                "Interfaces mobiles responsives",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">Parcours Académique</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/30 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8">Formations</h3>
              <EducationCard
                title="Cycle d'Ingénieur en Informatique"
                institution="Iteam University (Privée)"
                year="2025 - En cours"
                description="1ère année du cycle d'ingénieur"
              />
              <EducationCard
                title="Licence Génie Logiciel et Systèmes d'Information"
                institution="Faculté des Sciences de Gabès"
                year="2021-2025"
                description="Mention: Bien • Spécialisation en développement et IA"
              />
              <EducationCard
                title="Baccalauréat en Science Informatique"
                institution="Lycée Ibn Mandhour, Ben Arous"
                year="2020"
                description="Fondamentaux en informatique et mathématiques"
              />
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8">Langues</h3>
              {[
                { lang: "Arabe", level: "Maternel", progress: 100 },
                { lang: "Français", level: "Intermédiaire", progress: 80 },
                { lang: "Anglais", level: "Intermédiaire", progress: 75 },
              ].map((item) => (
                <div
                  key={item.lang}
                  className="bg-background/50 p-6 rounded-xl border border-border/50 hover:border-accent/50 transition-colors"
                >
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-lg font-bold">{item.lang}</p>
                    <p className="text-sm text-accent font-medium">{item.level}</p>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-accent to-accent/60 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">Travaillons Ensemble</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/30 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <p className="text-xl text-muted-foreground leading-relaxed">
                Je suis toujours intéressé par de nouvelles opportunités, projets innovants et collaborations. N'hésitez
                pas à me contacter pour discuter de vos projets ou opportunités professionnelles.
              </p>

              <div className="space-y-4">
                <a
                  href="tel:+21628277629"
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Phone size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Téléphone</p>
                    <p className="font-semibold">+216 28 277 629</p>
                  </div>
                </a>

                <a
                  href="mailto:boukassoulaboukassoula@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Mail size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold">boukassoulaboukassoula@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <MapPin size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Localisation</p>
                    <p className="font-semibold">325 rue El Ala Yasminet, Ben Arous, Tunis</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Réseaux Sociaux & Liens</h3>
                <div className="flex gap-4 mb-8">
                  <a
                    href="https://github.com/djoo-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 group"
                  >
                    <Github size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/youssef-boukassoula-79958724a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 group"
                  >
                    <Linkedin size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
                  <a
                    href="mailto:boukassoulaboukassoula@gmail.com"
                    className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 group"
                  >
                    <Mail size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-8 rounded-xl border border-accent/20">
                <p className="text-sm text-muted-foreground mb-4 font-semibold">Disponible pour :</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    <span className="font-medium">Opportunités d'emploi CDI/CDD</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    <span className="font-medium">Projets en alternance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    <span className="font-medium">Collaborations freelance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    <span className="font-medium">Projets innovants en IA</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent/60 rounded-lg flex items-center justify-center font-bold text-accent-foreground text-sm">
                YB
              </div>
              <span className="font-semibold">Youssef Boukassoula</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 Tous droits réservés. Développeur Full-Stack & IA</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function SkillCard({ title, icon, skills }: { title: string; icon: React.ReactNode; skills: string[] }) {
  return (
    <div className="bg-background/50 p-6 rounded-xl border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
      <div className="flex items-center gap-2 mb-4">
        <div className="text-accent">{icon}</div>
        <h3 className="text-lg font-bold text-accent">{title}</h3>
      </div>
      <div className="space-y-3">
        {skills.map((skill) => (
          <div key={skill} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
            <span className="text-sm text-muted-foreground">{skill}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ExperienceCard({
  title,
  company,
  period,
  description,
  achievements,
}: {
  title: string
  company: string
  period: string
  description: string
  achievements: string[]
}) {
  return (
    <div className="bg-background/50 p-8 rounded-xl border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold">{title}</h3>
          <p className="text-accent font-semibold">{company}</p>
        </div>
        <span className="text-sm text-muted-foreground whitespace-nowrap">{period}</span>
      </div>
      <p className="text-muted-foreground mb-4">{description}</p>
      <ul className="space-y-2">
        {achievements.map((achievement) => (
          <li key={achievement} className="flex items-center gap-2 text-sm">
            <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
            {achievement}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProjectCard({ title, projects }: { title: string; projects: string[] }) {
  return (
    <div className="bg-background/50 p-8 rounded-xl border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
      <h3 className="text-2xl font-bold mb-6 text-accent">{title}</h3>
      <ul className="space-y-3">
        {projects.map((project) => (
          <li key={project} className="flex items-start gap-3">
            <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></span>
            <span className="text-muted-foreground">{project}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function EducationCard({
  title,
  institution,
  year,
  description,
}: {
  title: string
  institution: string
  year: string
  description: string
}) {
  return (
    <div className="bg-background/50 p-6 rounded-xl border border-border/50 hover:border-accent/50 transition-colors">
      <h4 className="font-bold text-lg mb-1">{title}</h4>
      <p className="text-accent font-semibold text-sm mb-2">{institution}</p>
      <p className="text-sm text-muted-foreground mb-2">{year}</p>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
