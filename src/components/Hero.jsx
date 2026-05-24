import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-0">

      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1974&auto=format&fit=crop"
          alt="hero"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-black/70"></div>

      <div className="absolute w-[500px] h-[500px] bg-orange-500/20 blur-[120px] rounded-full top-10 left-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6 max-w-5xl"
      >

        <p className="text-orange-400 uppercase tracking-[6px] mb-6">
          Spiritual • Humanity • Hope
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Building A Better
          <span className="text-orange-400"> Spiritual Future</span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-8">
          Empowering humanity through compassion, service, and impactful social initiatives.
        </p>

        <div className="mt-10 flex flex-col md:flex-row gap-6 justify-center">

          <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 rounded-full font-semibold transition">
            Join Mission
          </button>

          <button className="px-8 py-4 border border-white/20 hover:bg-white/10 rounded-full transition">
            Explore Campaigns
          </button>

        </div>

      </motion.div>
    </section>
  );
}

export default Hero;