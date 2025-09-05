import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Shield, Lock, Eye, AlertTriangle } from "lucide-react"

const skillCategories = [
  {
    title: "Gestión de Calidad",
    skills: [
      { name: "ISO 9001:2015", level: 95 },
      { name: "ISO 27001", level: 90 },
      { name: "Auditorías Internas", level: 92 },
      { name: "Sistemas de Gestión", level: 95 },
    ],
  },
  {
    title: "Excelencia Operacional",
    skills: [
      { name: "Metodología Lean", level: 95 },
      { name: "Mejora Continua", level: 92 },
      { name: "Metodología A3", level: 88 },
      { name: "5S", level: 90 },
    ],
  },
  {
    title: "Gestión de Proyectos",
    skills: [
      { name: "Scrum Master", level: 85 },
      { name: "Metodologías Ágiles", level: 82 },
      { name: "Administración de Contratos", level: 88 },
      { name: "Control de Proyectos", level: 90 },
    ],
  },
  {
    title: "Liderazgo y Coaching",
    skills: [
      { name: "Coaching Empresarial", level: 88 },
      { name: "PNL", level: 85 },
      { name: "Liderazgo de Equipos", level: 92 },
      { name: "Capacitación", level: 90 },
    ],
  },
]

const cybersecuritySkills = [
  {
    icon: Shield,
    title: "Gestión de Seguridad",
    skills: [
      "Hacking Ético",
      "Seguridad en Cloud",
      "Seguridad en Redes",
      "Seguridad en Sistemas Operativos",
      "Seguridad de la Información",
      "Tecnología Cloud",
      "Redes de Datos",
      "Sistema Operativo Linux",
      "Sistema Operativo Windows Server",
    ],
  },
  {
    icon: Lock,
    title: "Seguridad de Procesos",
    skills: [
      "Estandarización de procesos seguros",
      "Controles de acceso y autenticación",
      "Gestión de identidades digitales",
      "Auditorías de seguridad operacional",
    ],
  },
  {
    icon: Eye,
    title: "Monitoreo y Análisis",
    skills: [
      "Análisis de vulnerabilidades",
      "Monitoreo continuo de sistemas",
      "Detección de amenazas",
      "Respuesta a incidentes de seguridad",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Gestión de Riesgos",
    skills: [
      "Evaluación de riesgos cibernéticos",
      "Planes de continuidad del negocio",
      "Gestión de crisis de seguridad",
      "Recuperación ante desastres",
    ],
  },
]

const technicalSkills = [
  "Microsoft Office Avanzado",
  "MiniTab (Análisis Estadístico)",
  "PI System",
  "MATLAB",
  "Mindmanager",
  "Metodologías Web",
  "Ruby (Básico)",
  "Design Thinking",
]

const certifications = [
  "Agente de Cambio Certificado CODELCO-McKinsey",
  "Scrum Master Certificado",
  "Auditor Interno ISO 9001",
  "Especialista en Transformación Lean",
  "Coach Ontológico Certificado",
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Competencias Profesionales</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {skillCategories.map((category, index) => (
              <Card key={index} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground text-center">{category.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-card-foreground">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-primary">
              Especialización en Ciberseguridad
            </h3>
            <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
              Enfoque especializado en la gestión y estandarización de procesos de ciberseguridad, aplicando
              metodologías de excelencia operacional al ámbito de la seguridad digital.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {cybersecuritySkills.map((category, index) => {
                const IconComponent = category.icon
                return (
                  <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto mb-3 p-3 bg-primary/10 rounded-full w-fit">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-card-foreground text-sm font-semibold">{category.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {category.skills.map((skill, skillIndex) => (
                          <li key={skillIndex} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0"></div>
                            <span className="leading-relaxed">{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Competencias Técnicas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {technicalSkills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Certificaciones Destacadas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{cert}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
