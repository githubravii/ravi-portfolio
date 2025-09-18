import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "GenAI Intern",
    company: "Lawazia Tech Pvt Ltd",
    period: "June - August 2024",
    description: [
      "Developed an AI-powered quiz app that dynamically generates questions, enhancing user engagement.",
      "Implemented a fine-tuned Generative AI model, improving question accuracy and relevance by 10%.",
      "Optimized app performance, reducing response time ensuring a seamless user experience.",
    ],
    technologies: ["Python", "Generative AI", "OpenAI APIs", "Machine Learning"],
  },
  {
    title: "Data Science Intern",
    company: "NIT Patna",
    period: "June – July 2023",
    description: [
      "Gathered and cleaned customer data to ensure accuracy and reliability for analysis.",
      "Performed EDA to uncover patterns, correlations, and insights within the data, using visualization.",
      "Performed customer segmentation using k-means clustering on a dataset of 200 records.",
      "Built interactive visualizations using Matplotlib and Seaborn to showcase customer segments.",
      "Utilized Python, Pandas, Seaborn, NumPy, and Matplotlib to preprocess data and apply clustering.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "K-means Clustering"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-foreground mb-8">Experience</h2>
          </div>
          <div className="lg:col-span-2 space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="border-border">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-foreground">{exp.title}</CardTitle>
                      <CardDescription className="text-primary font-medium">{exp.company}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {exp.period}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted-foreground text-sm leading-relaxed">
                        • {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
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
