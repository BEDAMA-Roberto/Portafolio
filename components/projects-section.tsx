import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "E-commerce Moderno",
    description:
      "Plataforma de comercio electrónico completa con carrito de compras, pagos integrados y panel de administración.",
    image: "/modern-ecommerce-website.png",
    technologies: ["Next.js", "TypeScript", "Stripe", "Prisma"],
    liveUrl: "https://ejemplo.com",
    githubUrl: "https://github.com/ejemplo",
  },
  {
    title: "Dashboard Analytics",
    description:
      "Dashboard interactivo para visualización de datos con gráficos en tiempo real y reportes personalizables.",
    image: "/analytics-dashboard.png",
    technologies: ["React", "D3.js", "Node.js", "MongoDB"],
    liveUrl: "https://ejemplo.com",
    githubUrl: "https://github.com/ejemplo",
  },
  {
    title: "App de Gestión de Tareas",
    description: "Aplicación colaborativa para gestión de proyectos con funciones de tiempo real y notificaciones.",
    image: "/task-management-app.png",
    technologies: ["Vue.js", "Socket.io", "Express", "PostgreSQL"],
    liveUrl: "https://ejemplo.com",
    githubUrl: "https://github.com/ejemplo",
  },
  {
    title: "API RESTful Escalable",
    description: "API robusta con autenticación JWT, documentación automática y arquitectura de microservicios.",
    image: "/api-documentation-interface.jpg",
    technologies: ["Node.js", "Express", "JWT", "Swagger"],
    liveUrl: "https://ejemplo.com",
    githubUrl: "https://github.com/ejemplo",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Proyectos Destacados</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-card-foreground mb-3">{project.title}</CardTitle>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="bg-secondary text-secondary-foreground">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Ver Demo
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-border text-foreground hover:bg-muted bg-transparent"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Código
                      </a>
                    </Button>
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
