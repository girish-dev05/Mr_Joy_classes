import { Button } from "../components/Button";
import { Section } from "../components/Section";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          <div className="absolute inset-0 bg-[var(--deep-indigo)]/60 z-10 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--deep-indigo)] via-transparent to-transparent z-10 opacity-90"></div>

          {/* Replace 'poster' with the generated image. Users can replace 'src' with their video file. */}
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-bg.png"
            className="w-full h-full object-cover transform scale-105"
          >
            {/* Note to User: Place your video file (e.g., hero-video.mp4) in public/images/ and uncomment the line below */}
            {/* <source src="/images/hero-video.mp4" type="video/mp4" /> */}
          </video>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center pt-20">
          <div className="mb-6 inline-block animate-fade-in-up">
            <span className="bg-[var(--soft-lavender)]/20 text-white px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider uppercase backdrop-blur-sm border border-white/20">
              Elevate Your Life
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold font-serif mb-6 md:mb-8 leading-tight tracking-tight drop-shadow-lg">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--soft-lavender)] to-white">Joy</span> <br />
            Create Your Future
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-gray-100 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Welcome to <span className="font-bold text-white">Mr Joy Classes</span>. Professional coaching to help you clarify your purpose and achieve massive success.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md mx-auto sm:max-w-none">
            <Link href="/book-session" className="w-full sm:w-auto">
              <Button size="lg" variant="secondary" className="w-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all text-lg px-6 sm:px-10">Start Your Journey</Button>
            </Link>
            <Link href="/about" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full !text-white !border-white hover:!bg-white hover:!text-[var(--deep-indigo)] backdrop-blur-sm">Learn More</Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 md:mt-20 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-24 opacity-90">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">500+</p>
              <p className="text-xs md:text-sm text-gray-300 tracking-wide uppercase">Clients Coached</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">10+</p>
              <p className="text-xs md:text-sm text-gray-300 tracking-wide uppercase">Years Experience</p>
            </div>
            <div className="text-center col-span-2 md:col-span-1">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">100%</p>
              <p className="text-xs md:text-sm text-gray-300 tracking-wide uppercase">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <Section background="white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[var(--deep-indigo)] mb-4 font-serif">Why Choose Mr Joy Classes?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Coaching is a partnership that accelerates your learning, performance, and progress in your personal and professional life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Clarity & Focus", desc: "Gain a clear vision of what you want and a roadmap to get there.", icon: "🎯" },
            { title: "Overcome Obstacles", desc: "Identify and break through the limiting beliefs holding you back.", icon: "🚧" },
            { title: "Accountability", desc: "Stay committed to your goals with consistent support and check-ins.", icon: "🤝" },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-2xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group">
              <div className="text-5xl mb-6 bg-[var(--soft-lavender)]/10 w-20 h-20 flex items-center justify-center rounded-2xl text-[var(--deep-indigo)] group-hover:bg-[var(--deep-indigo)] group-hover:text-white transition-colors duration-300">{item.icon}</div>
              <h3 className="text-2xl font-bold text-[var(--deep-indigo)] mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* About Teaser */}
      <Section background="gray" className="relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative w-full">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <Image
                src="/images/coach-portrait.png"
                alt="Coach Portrait"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute top-10 -left-10 w-20 h-20 bg-[var(--soft-lavender)] rounded-full blur-2xl opacity-40"></div>
            <div className="absolute bottom-10 -right-10 w-32 h-32 bg-[var(--deep-indigo)] rounded-full blur-3xl opacity-30"></div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold text-[var(--soft-lavender)] uppercase tracking-wider mb-2">Meet Your Coach</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-[var(--deep-indigo)] mb-8 font-serif leading-tight">Guiding You Towards Success & Fulfillment</h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              With over a decade of experience in personal development and leadership coaching, I help individuals and organizations unlock their potential. My approach is holistic, practical, and tailored to your unique needs.
            </p>
            <ul className="space-y-4 mb-10">
              {["Certified Life Coach", "Business Strategy Expert", "Mindfulness Practitioner"].map((item) => (
                <li key={item} className="flex items-center text-[var(--deep-indigo)] font-medium text-lg">
                  <span className="w-8 h-8 bg-[var(--deep-indigo)] rounded-full flex items-center justify-center text-white text-sm mr-4 shadow-md">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about">
              <Button variant="primary" size="lg">Read My Story</Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Services Preview */}
      <Section background="white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--deep-indigo)] mb-4 font-serif">How Can I Help You?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose the coaching path that best fits your needs and goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "One-on-One Coaching", desc: "Personalized sessions tailored to your specific goals and challenges.", price: "Starting at $150", link: "/services" },
            { title: "Group Coaching", desc: "Learn and grow alongside a supportive community of like-minded individuals.", price: "Starting at $50", link: "/services" },
            { title: "Online Workshops", desc: "Intensive deep-dives into specific topics like leadership and productivity.", price: "See Schedule", link: "/programs" },
          ].map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-[var(--soft-lavender)] hover:shadow-lg transition-all duration-300 group flex flex-col">
              <h3 className="text-2xl font-bold text-[var(--deep-indigo)] mb-2 group-hover:text-[var(--soft-lavender)] transition-colors">{service.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{service.desc}</p>
              <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--muted-slate)]">{service.price}</span>
                <Link href={service.link} className="text-[var(--deep-indigo)] font-medium hover:underline">Learn More →</Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="brand" className="text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 font-serif">Ready to Transform Your Life?</h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Don't wait for change to happen. Take the first step towards a brighter, more fulfilling future today.
        </p>
        <Link href="/book-session">
          <Button size="lg" variant="white" className="border-none px-10 py-4 text-lg font-bold">
            Book Your Free Discovery Call
          </Button>
        </Link>
      </Section>
    </>
  );
}
