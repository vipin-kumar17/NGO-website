function Contact() {
    return (
      <section
        id="contact"
        className="py-32 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
  
          <p className="text-orange-400 uppercase tracking-[5px] mb-4">
            Contact Us
          </p>
  
          <h2 className="text-5xl md:text-6xl font-bold mb-16">
            Join Our Mission
          </h2>
  
          <form className="space-y-8">
  
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none mt-2"
            />
  
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none mt-2"
            />
  
            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none mt-2"
            ></textarea>
  
            <button className="px-10 py-5 mt-2 bg-orange-500 hover:bg-orange-600 rounded-full text-lg font-semibold transition">
              Send Message
            </button>
  
          </form>
  
        </div>
      </section>
    );
  }
  
  export default Contact;