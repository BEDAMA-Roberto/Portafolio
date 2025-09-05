import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Sobre Mí</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-80 h-80 mx-auto bg-muted rounded-full flex items-center justify-center">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/imagen%20de%20perfil.jpg-Yk1viHVi7er0edjQyS9UNMqdLrWOWn.jpeg"
                  alt="Roberto Reinier Yáñez Fica"
                  className="w-72 h-72 rounded-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Soy Ingeniero Civil Metalúrgico con más de 10 años de experiencia en consultoría empresarial,
                especializado en Gestión de Calidad, Excelencia Operacional y sistemas ISO 9001/27001. Actualmente me
                encuentro estudiando ciberseguridad, enfocándome en la gestión y estandarización de procesos.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Mi trayectoria profesional incluye roles de liderazgo en CODELCO División El Teniente, donde implementé
                metodologías Lean y dirigí proyectos de mejora continua. Como socio fundador de BEDAMA Management
                Systems Consultants, ayudo a empresas a optimizar sus procesos y alcanzar la excelencia operacional.
              </p>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-card-foreground mb-4">Experiencia Destacada</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• 10+ años en consultoría y gestión empresarial</li>
                    <li>• Especialista certificado en ISO 9001/27001</li>
                    <li>• Ex-líder de Excelencia Operacional en CODELCO</li>
                    <li>• Docente en Universidad Tecnológica INACAP</li>
                    <li>• Socio fundador de BEDAMA Consultants</li>
                    <li>• Scrum Master certificado</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
