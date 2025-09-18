import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Emergency Detection and Alert System (ResQAlert)",
    description:
      "Real-time accident detection system using YOLO-based CNN model with 93% accuracy. Built a comprehensive web application with React, Next.js, and FastAPI for monitoring and visualizing incident alerts.",
    period: "July 2025",
    type: "Final Year Project",
    technologies: [
      "YOLO",
      "CNN",
      "React",
      "Next.js",
      "FastAPI",
      "WebSocket",
      "AWS S3",
      "PostgreSQL",
      "NextAuth.js",
      "Google OAuth",
    ],
    features: [
      "Real-time accident detection with 93% accuracy using YOLO-based CNN model",
      "Web app with React, Next.js, FastAPI, and WebSocket for live monitoring",
      "AWS S3 and PostgreSQL integration for secure video storage and event logging",
      "NextAuth.js with Google OAuth for secure authentication",
      "SMS and email alert mechanism with GPS-based location data",
      "Responsive dashboard for live detection and event traceability",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "AI-Powered Quiz Application",
    description:
      "Dynamic quiz generation system using Generative AI models to create engaging and contextually relevant questions with improved accuracy.",
    period: "June - August 2024",
    type: "Internship Project",
    technologies: ["Python", "Generative AI", "OpenAI APIs", "Hugging Face", "Machine Learning"],
    features: [
      "Dynamic question generation using fine-tuned AI models",
      "10% improvement in question accuracy and relevance",
      "Optimized performance for seamless user experience",
      "Integration with multiple AI model providers",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "Customer Segmentation Analysis",
    description:
      "Comprehensive customer segmentation project using k-means clustering on customer data with interactive visualizations for business insights.",
    period: "June - July 2023",
    type: "Internship Project",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "K-means"],
    features: [
      "Customer segmentation using k-means clustering on 200+ records",
      "Comprehensive EDA to uncover patterns and correlations",
      "Interactive visualizations for non-technical stakeholders",
      "Data preprocessing and cleaning pipeline",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "Data Analytics Dashboard",
    description:
      "Interactive dashboard for data visualization and analysis using Power BI and Python, enabling real-time insights and decision-making.",
    period: "2024",
    type: "Personal Project",
    technologies: ["Power BI", "Python", "SQL", "Excel", "Data Visualization"],
    features: [
      "Real-time data visualization and analytics",
      "Integration with multiple data sources",
      "Interactive charts and KPI tracking",
      "Automated reporting capabilities",
    ],
    github: "#",
    demo: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 projects-bg"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95"></div>
      <div className="absolute inset-0 grid-bg opacity-20"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-foreground mb-8">Projects</h2>
            <p className="text-muted-foreground">
              A showcase of my work in data science, machine learning, and AI development.
            </p>
          </div>
          <div className="lg:col-span-2 space-y-8">
            {projects.map((project, index) => (
              <Card key={index} className="border-border backdrop-blur-sm bg-card/80">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {project.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{project.period}</span>
                  </div>
                  <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-1">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-sm text-muted-foreground">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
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
