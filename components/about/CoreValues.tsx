import {
  Lightbulb,
  ShieldCheck,
  HeartHandshake,
  Rocket,
  Users,
  GraduationCap,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We embrace new technologies to create smarter and more efficient business solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "Trust, transparency and honesty are the foundation of every relationship we build.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Success",
    description:
      "Your success is our success. Every solution is designed around your business goals.",
  },
  {
    icon: Rocket,
    title: "Excellence",
    description:
      "We focus on delivering high-quality software with performance, reliability and scalability.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Great ideas come from working together. We treat every client as a long-term partner.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Technology evolves rapidly, and we constantly learn to deliver better solutions.",
  },
];

export default function CoreValues() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-50 blur-[140px]" />

        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-sky-50 blur-[140px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            OUR CORE VALUES
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            The Principles That
            <span className="text-[#2563EB]"> Guide Us</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Everything we build is driven by values that help us create
            meaningful technology and long-lasting client relationships.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {values.map((value) => {

            const Icon = value.icon;

            return (

              <div
                key={value.title}
                className="
                  group
                  rounded-[28px]
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-2xl
                "
              >

                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-blue-50
                    transition-all
                    duration-300
                    group-hover:bg-[#2563EB]
                  "
                >

                  <Icon
                    className="
                      h-8
                      w-8
                      text-[#2563EB]
                      transition-all
                      duration-300
                      group-hover:text-white
                    "
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {value.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {value.description}
                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}