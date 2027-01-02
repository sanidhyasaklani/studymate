import Hero from '../components/Hero'
import Card from '../components/Card'

function Home() {
  return (
    <>
      <Hero />

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Everything You Need to Study Better
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card title="Study Tasks" description="Organize your daily study goals." icon="📝" action="Explore" />
          <Card title="Study Resources" description="Keep your learning materials organized." icon="📚" action="Explore" />
          <Card title="AI Study Assistant" description="Get help with your studies." icon="🤖" action="Explore" />
        </div>
      </section>
    </>
  )
}

export default Home