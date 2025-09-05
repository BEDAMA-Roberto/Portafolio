import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Calendar, MapPin } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      title: "Socio Fundador, Director de Innovación y Gamificación",
      company: "BEDAMA Management Systems Consultants SpA",
      period: "2020 - Actualidad",
      location: "Rancagua, Chile",
      description:
        "Prestación de servicios de asesoría y consultoría en sistemas de gestión estratégicos, gestión de la calidad, gobernanza institucional, control de proyectos (scrum master) y desarrollo de relatorías en excelencia operacional.",
      achievements: [
        "Fundación y dirección de empresa consultora",
        "Implementación de sistemas de gestión ISO",
        "Desarrollo de metodologías de gamificación",
        "Consultoría en excelencia operacional",
      ],
    },
    {
      title: "Académico a Tiempo Parcial",
      company: "Universidad Tecnológica INACAP",
      period: "2019 - 2020",
      location: "Rancagua, Chile",
      description:
        "Impartición de asignaturas de Calidad (norma ISO 9001:2015) y Mejora Continua basada en metodología Lean Management en el departamento de Ingeniería Industrial.",
      achievements: [
        "Docencia en ISO 9001:2015",
        "Enseñanza de metodologías Lean",
        "Formación de futuros ingenieros industriales",
      ],
    },
    {
      title: "Champion PIT Estratégico Divisional",
      company: "CODELCO División El Teniente",
      period: "2018 - 2019",
      location: "Rancagua, Chile",
      description:
        "Establecimiento de bases para sistema de gestión en seguridad buscando oportunidades de mejora en productividad, potenciando el rol de supervisores de primera línea y APR.",
      achievements: [
        "Diseño de sistema de gestión en seguridad",
        "Mejora de productividad operacional",
        "Certificación Codelco-McKinsey como Agente de Cambio",
      ],
    },
    {
      title: "Líder de Mejora Continua",
      company: "CODELCO División El Teniente",
      period: "2012 - 2018",
      location: "Rancagua, Chile",
      description:
        "Diseño e implementación de estrategias de intervención con línea operativa, programas de capacitación en sistema de gestión corporativo C+ y colaboración en implementación de metodología Lean.",
      achievements: [
        "Implementación de metodología Lean",
        "Diagnóstico de capacidades de extracción",
        "Capacitación en sistema C+",
        "Proyectos en Gerencia de Plantas y Minas",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Experiencia Profesional</h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl text-card-foreground mb-2">{exp.title}</CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <Building2 className="h-4 w-4" />
                        <span className="font-medium">{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-card-foreground">Logros Destacados:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.achievements.map((achievement, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {achievement}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
