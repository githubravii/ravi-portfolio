import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-foreground mb-8">Contact</h2>
            <p className="text-muted-foreground">Let's discuss opportunities in data science and AI development.</p>
          </div>
          <div className="lg:col-span-2">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Get In Touch</CardTitle>
                <CardDescription>
                  I'm always interested in discussing new opportunities, collaborations, or just connecting with fellow
                  data enthusiasts.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="justify-start h-auto p-4 bg-transparent" asChild>
                    <a href="mailto:raviranjanpkr7978@gmail.com" className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <div className="text-left">
                        <div className="font-medium">Email</div>
                        <div className="text-sm text-muted-foreground">raviranjanpkr7978@gmail.com</div>
                      </div>
                    </a>
                  </Button>

                  <Button variant="outline" className="justify-start h-auto p-4 bg-transparent" asChild>
                    <a href="tel:+917970427978" className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <div className="text-left">
                        <div className="font-medium">Phone</div>
                        <div className="text-sm text-muted-foreground">+91 7970427978</div>
                      </div>
                    </a>
                  </Button>

                  <Button variant="outline" className="justify-start h-auto p-4 bg-transparent" asChild>
                    <a
                      href="https://www.linkedin.com/in/ravi-ranjanpkr/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3"
                    >
                      <Linkedin className="h-5 w-5 text-primary" />
                      <div className="text-left">
                        <div className="font-medium">LinkedIn</div>
                        <div className="text-sm text-muted-foreground">ravi-ranjanpkr7978</div>
                      </div>
                    </a>
                  </Button>

                  <Button variant="outline" className="justify-start h-auto p-4 bg-transparent" asChild>
                    <a
                      href="https://github.com/githubravii"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3"
                    >
                      <Github className="h-5 w-5 text-primary" />
                      <div className="text-left">
                        <div className="font-medium">GitHub</div>
                        <div className="text-sm text-muted-foreground">githubravii</div>
                      </div>
                    </a>
                  </Button>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Gurugram, Haryana, India</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
