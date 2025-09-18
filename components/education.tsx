import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award } from "lucide-react"

const education = [
  {
    degree: "Bachelor of Technology in Computer Science Engineering",
    institution: "Jharkhand University of Technology",
    period: "2021-2025",
    type: "degree",
  },
  {
    degree: "Higher Secondary in Science",
    institution: "Pakur Raj +2 High School, Jharkhand",
    period: "2021",
    type: "degree",
  },
]

const certifications = [
  {
    title: "Generative AI Learning Plan for Developers",
    issuer: "AWS Training and Certification",
    type: "certification",
  },
  {
    title: "Google Data Analytics Certified",
    issuer: "Coursera",
    type: "certification",
  },
  {
    title: "Data Science Certification",
    issuer: "Great Learning",
    type: "certification",
  },
]

export function Education() {
  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-foreground mb-8">Education & Certifications</h2>
          </div>
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Education</h3>
              </div>
              {education.map((edu, index) => (
                <Card key={index} className="border-border">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg text-foreground">{edu.degree}</CardTitle>
                        <CardDescription className="text-primary font-medium">{edu.institution}</CardDescription>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {edu.period}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Certifications</h3>
              </div>
              {certifications.map((cert, index) => (
                <Card key={index} className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">{cert.title}</CardTitle>
                    <CardDescription className="text-primary font-medium">{cert.issuer}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
