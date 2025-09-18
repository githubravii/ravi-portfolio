import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "SQL"],
  },
  {
    title: "Machine Learning & AI",
    skills: [
      "Linear Regression",
      "Logistic Regression",
      "Decision Trees",
      "Support Vector Machines (SVM)",
      "K-Means Clustering",
      "Principal Component Analysis (PCA)",
      "Neural Networks",
    ],
  },
  {
    title: "Deep Learning & AI Architectures",
    skills: [
      "Convolutional Neural Networks (CNN)",
      "Recurrent Neural Networks (RNN)",
      "Transformers",
      "Large Language Models (LLMs)",
    ],
  },
  {
    title: "Libraries & Frameworks",
    skills: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Scikit-Learn",
      "TensorFlow",
      "PyTorch",
      "Keras",
      "OpenAI APIs",
      "Hugging Face",
      "FastAPI",
    ],
  },
  {
    title: "Techniques & Domains",
    skills: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Feature Engineering",
      "Statistical Analysis",
      "Prompt Engineering",
      "Data Preprocessing",
      "Data Visualization",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: ["Flask", "Git", "Power BI", "Excel", "Anaconda", "Visual Studio Code", "Google Colab", "AWS S3 Bucket"],
  },
  {
    title: "Cloud & Infrastructure",
    skills: ["Amazon Web Services (AWS)"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-card/30 relative">
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)
          `,
          }}
        ></div>
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-foreground mb-8">Skills</h2>
            <p className="text-muted-foreground">
              Technical expertise across data science, machine learning, and AI development.
            </p>
          </div>
          <div className="lg:col-span-2 space-y-6">
            {skillCategories.map((category, index) => (
              <Card key={index} className="border-border backdrop-blur-sm bg-card/90">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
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
