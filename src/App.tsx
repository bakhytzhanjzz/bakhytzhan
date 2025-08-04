import HeroDiagram from './components/HeroDiagram';

function App() {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-white text-gray-800 min-h-screen font-sans">
      {/* Sidebar Nav */}
      <nav className="fixed left-0 top-0 h-full w-16 bg-white/80 backdrop-blur-sm border-r border-gray-200 flex flex-col items-center py-8 space-y-6 shadow-sm z-10">
        {/* Profile/Logo */}
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg flex items-center justify-center">
          <div className="w-6 h-6 bg-white rounded opacity-90"></div>
        </div>
        
        {/* Navigation dots */}
        <div className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors cursor-pointer flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
        </div>
        <div className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors cursor-pointer flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
        </div>
        <div className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors cursor-pointer flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
        </div>
        <div className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors cursor-pointer flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
        </div>
      </nav>

      <main className="ml-16">
        {/* Hero Section */}
        <section className="px-12 py-12 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-50 to-transparent rounded-full opacity-50 -translate-y-48 translate-x-48"></div>
          
          <div className="relative z-10">
            {/* Header */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-sm text-blue-600 font-medium mb-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                Available for new opportunities
              </div>
              
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Bakhytzhan Abdilmazhit
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl leading-relaxed mb-2">
                Nah fam I ain't no frontend dev so don't judge the design of this stuff.
              </p>
              
              <p className="text-lg text-gray-500 max-w-3xl">
                <span className="text-blue-600 font-semibold">Java Spring</span>, 
                <span className="text-green-600 font-semibold"> Microservices Architecture</span>, and 
                <span className="text-purple-600 font-semibold"> Distributed Systems</span>.
              </p>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-3 mb-12">
              {[
                { name: 'Spring Boot', color: 'bg-green-100 text-green-800' },
                { name: 'Java', color: 'bg-orange-100 text-orange-800' },
                { name: 'PostgreSQL', color: 'bg-blue-100 text-blue-800' },
                { name: 'Apache Kafka', color: 'bg-gray-100 text-gray-800' },
                { name: 'Redis', color: 'bg-red-100 text-red-800' },
                { name: 'Docker', color: 'bg-blue-100 text-blue-800' },
                { name: 'Kubernetes', color: 'bg-purple-100 text-purple-800' },
              ].map((tech) => (
                <span
                  key={tech.name}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium ${tech.color} transition-transform hover:scale-105`}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>

          {/* Architecture Diagram */}
          <div className="relative">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                System Architecture
              </h2>
              <p className="text-gray-600">
                Live visualization of microservices communication patterns
              </p>
            </div>
            <HeroDiagram />
          </div>
        </section>

        {/* Key Metrics Section */}
        <section className="px-12 py-8 bg-white/50 backdrop-blur-sm">
          <div className="grid grid-cols-4 gap-8 max-w-4xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">1+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">10+</div>
              <div className="text-sm text-gray-600">Microservices Built</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">99.9%</div>
              <div className="text-sm text-gray-600">System Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">100,000+</div>
              <div className="text-sm text-gray-600">Requests/Day</div>
            </div>
          </div>
        </section>

        {/* Placeholder sections with better styling */}
        <section className="px-12 py-16">
          <div className="space-y-12">
            {/* Projects Section Placeholder */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">Featured Projects</h2>
              <p className="text-gray-500">Showcase of backend systems and APIs</p>
            </div>

            {/* About Section Placeholder */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">About & Experience</h2>
              <p className="text-gray-500">Professional background and expertise</p>
            </div>

            {/* Contact Section Placeholder */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">Get In Touch</h2>
              <p className="text-gray-500">Let's discuss your next backend project</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;