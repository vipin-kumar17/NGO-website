import { motion } from "framer-motion";

const campaigns = [
  {
    title: "Food Donation",
    desc: "Providing meals and support to underprivileged families.",
  },
  {
    title: "Spiritual Events",
    desc: "Building positivity through spiritual gatherings and wellness.",
  },
  {
    title: "Education Support",
    desc: "Helping children access quality education resources.",
  },
];

function Campaigns() {
  return (
    <section
      id="campaigns"
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-orange-400 uppercase tracking-[5px] mb-4">
            Campaigns
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Our Initiatives
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">

          {campaigns.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white/5 border border-white/10 rounded-[35px] p-10 backdrop-blur-xl hover:-translate-y-3 transition duration-500"
            >

              <div className="w-20 h-20 rounded-full bg-orange-500/20 flex items-center justify-center text-3xl mb-8">
                ✨
              </div>

              <h3 className="text-3xl font-bold mb-6">
                {item.title}
              </h3>

              <p className="text-gray-300 leading-8">
                {item.desc}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Campaigns;