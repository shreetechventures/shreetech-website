import {
  CheckCircle2,
  BrainCircuit,
  ShieldCheck,
  Users,
  Rocket,
  Headset,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Business-First Approach",
    description:
      "We understand your business before recommending any technology.",
  },
  {
    icon: Rocket,
    title: "Modern Technology",
    description:
      "Web, Mobile, Cloud, AI and Automation built using modern technologies.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Delivery",
    description:
      "Quality development, testing and deployment with long-term stability.",
  },
  {
    icon: Users,
    title: "Dedicated Partnership",
    description:
      "We work like your technology partner—not just another software vendor.",
  },
  {
    icon: Headset,
    title: "Ongoing Support",
    description:
      "Continuous improvements, maintenance and technical assistance after launch.",
  },
  {
    icon: CheckCircle2,
    title: "Transparent Communication",
    description:
      "Clear planning, regular updates and complete visibility throughout the project.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-[-200px] top-[-100px] h-[500px] w-[500px] rounded-full bg-blue-50 blur-[160px]" />

        <div className="absolute right-[-200px] bottom-[-100px] h-[450px] w-[450px] rounded-full bg-sky-50 blur-[160px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            WHY BUSINESSES CHOOSE US
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            More Than A Software Company
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We don&apos;t just develop software—we build technology that helps
            businesses grow, improve efficiency and create long-term value.
          </p>

        </div>

        {/* Grid */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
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
                    transition
                    duration-300
                    group-hover:bg-[#2563EB]
                  "
                >

                  <Icon
                    className="
                      h-8
                      w-8
                      text-[#2563EB]
                      transition
                      duration-300
                      group-hover:text-white
                    "
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {item.description}
                </p>

              </div>

            );

          })}

        </div>

        {/* Bottom Stats */}

        <div className="mt-20 rounded-[32px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-10 text-white shadow-2xl">

          <div className="grid gap-10 text-center md:grid-cols-4">

            <div>

              <h3 className="text-3xl sm:text-5xl font-black">
                50+
              </h3>

              <p className="mt-3 text-blue-100">
                Projects Delivered
              </p>

            </div>

            <div>

              <h3 className="text-3xl sm:text-5xl font-black">
                15+
              </h3>

              <p className="mt-3 text-blue-100">
                Business Solutions
              </p>

            </div>

            <div>

              <h3 className="text-3xl sm:text-5xl font-black">
                100%
              </h3>

              <p className="mt-3 text-blue-100">
                Client Focus
              </p>

            </div>

            <div>

              <h3 className="text-3xl sm:text-5xl font-black">
                24×7
              </h3>

              <p className="mt-3 text-blue-100">
                Technical Support
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}