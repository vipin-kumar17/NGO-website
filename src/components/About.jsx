import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="py-32 px-6 bg-[#111827]"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-centers">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1974&auto=format&fit=crop"
            alt="about"
            className="rounded-[40px] w-full h-[600px] object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-orange-400 uppercase tracking-[5px] mb-4">
            About Us
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-snug md:leading-tight">
            Transforming Society Through Service
          </h2>

          <p className="mt-8 text-gray-300 text-lg leading-9">
            We believe spirituality and humanity go hand in hand. Our mission is to create meaningful impact through compassion-driven campaigns and social initiatives.
          </p>

          <div className="mt-10 flex gap-10">

            <div>
              <h3 className="text-4xl font-bold text-orange-400">
                50K+
              </h3>

              <p className="text-gray-400 mt-2">
                Lives Impacted
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-orange-400">
                120+
              </h3>

              <p className="text-gray-400 mt-2">
                Campaigns
              </p>
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default About;