import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar, MapPin } from "lucide-react"

export function EducationSection() {
  const education = [
    {
      degree: "Ingeniería Civil Metalúrgica",
      specialization: "Mención en Metalurgia Extractiva",
      institution: "Universidad de Concepción (UdeC)",
      period: "2003 - 2010",
      location: "Concepción, Chile",
      type: "Pregrado",
    },
    {
      degree: "Diplomado en Estrategia y Transformación Lean",
      institution: "Pontificia Universidad Católica de Chile",
      period: "2017",
      location: "Santiago, Chile",
      type: "Diplomado",
    },
    {
      degree: "Diplomado en Gestión de Operaciones",
      institution: "Pontificia Universidad Católica de Chile",
      period: "2014",
      location: "Santiago, Chile",
      type: "Diplomado",
    },
    {
      degree: "Diplomado en Coaching, PNL y Liderazgo de Equipo",
      institution: "Escuela de Negocios Europea de Barcelona (ENEB)",
      period: "2019",
      location: "Barcelona, España",
      type: "Diplomado",
    },
    {
      degree: "Diplomado en Emprendimiento Digital",
      institution: "Universidad de los Andes",
      period: "2020",
      location: "Santiago, Chile",
      type: "Diplomado",
    },
    {
      degree: "Emprendimiento Digital con Tecnología WEB",
      institution: "Universidad Santo Tomás - Beca CHILE País Digital",
      period: "2021",
      location: "Santiago, Chile",
      type: "Certificación",
    },
    {
      degree: "Innovación y Desarrollo, Pensamiento de Diseño (Design Thinking)",
      institution: "Pontificia Universidad Católica de Chile",
      period: "2023",
      location: "Santiago, Chile",
      type: "Certificación",
    },
  ]

  const certifications = [
    "Scrum Master - Fundación Carlos Slim (2023)",
    "Agente de Cambio Certificado - CODELCO-McKinsey",
    "Administración de Contratos - CODELCO (2018)",
    "Coaching y Ontología del Lenguaje (2017)",
    "Transformación CODELCO C+ Lean Management (2016)",
    "Liderazgo de Proyectos Metodología A3 - PUC (2016)",
  ]

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Formación Académica</h2>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-primary">Educación Formal</h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <Card key={index} className="bg-card border-border">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg text-card-foreground mb-1">{edu.degree}</CardTitle>
                          {edu.specialization && (
                            <p className="text-sm text-muted-foreground mb-2">{edu.specialization}</p>
                          )}
                          <div className="flex items-center gap-2 text-muted-foreground mb-1">
                            <GraduationCap className="h-4 w-4" />
                            <span className="text-sm font-medium">{edu.institution}</span>
                          </div>
                        </div>
                        <Badge variant="outline" className="ml-2">
                          {edu.type}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3" />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6 text-primary">Certificaciones y Cursos</h3>
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {certifications.map((cert, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-muted-foreground leading-relaxed">{cert}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-muted/50 border-border mt-6">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-card-foreground mb-3">Competencias Idiomáticas</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Español</span>
                      <Badge variant="secondary">Nativo</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Inglés</span>
                      <Badge variant="secondary">Intermedio Laboral</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
