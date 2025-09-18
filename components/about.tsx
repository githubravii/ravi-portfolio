export function About() {
  return (
    <section id="about" className="py-20 px-6 section-bg relative">
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10"></div>
      </div>
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-foreground mb-8">About Me</h2>
          </div>
          <div className="lg:col-span-2 space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Aspiring Data Analyst / Data Scientist with a strong foundation in data analytics, machine learning, deep
              learning, and Generative AI. Knowledge of Python, SQL, Power BI, and Excel, with hands-on experience using
              Hugging Face models, OpenAI APIs, to develop intelligent data-driven solutions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Skilled in performing data cleaning, exploratory data analysis (EDA), data visualization and LLMs for
              real-world problem-solving. Passionate about leveraging data to extract insights, optimize
              decision-making, and build scalable AI-driven products.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently pursuing my Bachelor's in Computer Science Engineering and actively seeking opportunities to
              apply my skills in data science and artificial intelligence to solve complex business challenges.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
