"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
]

export function Navigation() {
  const [activeSection, setActiveSection] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.5 },
    )

    navItems.forEach((item) => {
      const element = document.querySelector(item.href)
      if (element) observer.observe(element)
    })

    window.addEventListener("scroll", handleScroll)
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <>
      <nav className="fixed left-0 top-0 h-full w-20 lg:w-64 bg-card/95 backdrop-blur-sm border-r border-border z-50 flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="lg:block hidden">
            <h1 className="text-2xl font-bold text-gradient">Ravi Ranjan</h1>
            <p className="text-sm text-muted-foreground mt-1">Data Analyst & Scientist</p>
          </div>
          <div className="lg:hidden block">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">RR</span>
            </div>
          </div>
        </div>

        <div className="flex-1 py-8">
          <div className="space-y-2 px-3 lg:px-6">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className={`
                  block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover-lift
                  ${
                    activeSection === item.href.slice(1)
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }
                  fade-in stagger-${index + 1}
                `}
              >
                <span className="lg:inline hidden">{item.name}</span>
                  <span className="lg:hidden block w-2 h-2 bg-current rounded-full mx-auto"></span>
              </a>
            ))}
          </div>
        </div>

        <div className="p-3 lg:p-6 border-t border-border">
          <div className="mb-4">
            <ThemeToggle />
          </div>
          <div className="flex lg:flex-row flex-col lg:gap-2 gap-3 lg:justify-start items-center">
            <Button variant="ghost" size="sm" asChild className="lg:w-auto w-8 h-8 p-0">
              <a href="https://github.com/raviranjanpkr" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                <span className="lg:ml-2 lg:inline hidden">GitHub</span>
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild className="lg:w-auto w-8 h-8 p-0">
              <a href="https://www.linkedin.com/in/ravi-ranjanpkr/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4" />
                <span className="lg:ml-2 lg:inline hidden">LinkedIn</span>
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild className="lg:w-auto w-8 h-8 p-0">
              <a href="mailto:raviranjanpkr7978@gmail.com">
                <Mail className="h-4 w-4" />
                <span className="lg:ml-2 lg:inline hidden">Email</span>
              </a>
            </Button>
          </div>
        </div>
      </nav>

      <nav
        className={`
        lg:hidden fixed top-0 right-0 left-20 z-40 transition-all duration-300
        ${isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"}
      `}
      >
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-gradient">Ravi Ranjan</h1>
              <p className="text-xs text-muted-foreground">Data Scientist & AI Engineer</p>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
