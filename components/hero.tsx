import { Button } from "@/components/ui/button"
import { ArrowDown, Download } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-12 section-pattern relative">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-6 fade-in">
          <div className="space-y-4">
            <p className="text-primary font-medium tracking-wide uppercase text-sm">Hello, I'm</p>
            <h1 className="text-5xl lg:text-7xl font-bold text-gradient leading-tight">Ravi Ranjan</h1>
            <h2 className="text-2xl lg:text-3xl text-muted-foreground font-light">Data Analyst & Scientist</h2>
          </div>

          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            I build intelligent data-driven solutions using machine learning, deep learning, and generative AI to solve
            real-world problems and extract meaningful insights from complex datasets.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in stagger-2">
          <Button size="lg" asChild className="hover-lift">
            <a href="#projects">View My Work</a>
          </Button>
          <Button variant="outline" size="lg" asChild className="hover-lift bg-transparent">
            <a href="#contact">
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in stagger-3">
          <Button variant="ghost" size="sm" asChild>
            <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground">
              <span className="text-xs uppercase tracking-wider">Scroll Down</span>
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
