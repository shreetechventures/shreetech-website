import {
  FileText,
  Phone,
  Code2,
  Users,
  BadgeCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Apply",
    icon: FileText,
    description:
      "Submit your application with your resume, portfolio or relevant project experience.",
  },
  {
    number: "02",
    title: "Initial Discussion",
    icon: Phone,
    description:
      "Our HR team connects with you to understand your background, interests and career goals.",
  },
  {
    number: "03",
    title: "Technical Evaluation",
    icon: Code2,
    description:
      "Depending on the role, we'll assess your technical skills through discussions or practical assignments.",
  },
  {
    number: "04",
    title: "Final Interview",
    icon: Users,
    description:
      "Meet with our leadership team to discuss your experience, aspirations and role expectations.",
  },
  {
    number: "05",
    title: "Welcome Aboard",
    icon: BadgeCheck,
    description:
      "Once selected, you'll begin your journey with onboarding, mentorship and exciting projects.",
  },
];

export default function HiringProcess() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background */}

      <div className="absolute -left-56 top-0 h-[520px] w-[520px] rounded-full bg-blue-100/40 blur-[180px]" />

      <div className="absolute -right-56 bottom-0 h-[520px] w-[520px] rounded-full bg-sky-100/40 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            HIRING PROCESS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            A Simple &
            <span className="text-[#2563EB]"> Transparent Process</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We believe hiring should be straightforward, respectful and
            focused on finding the right fit for both you and our team.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-20">

          <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 rounded-full bg-blue-100 xl:block" />

          <div className="space-y-12">

            {steps.map((step, index) => {

              const Icon = step.icon;

              const reverse = index % 2 === 1;

              return (

                <div
                  key={step.number}
                  className={`grid items-center gap-10 xl:grid-cols-2 ${
                    reverse ? "xl:[&>*:first-child]:order-2" : ""
                  }`}
                >

                  {/* Card */}

                  <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-lg">

                    <span className="text-sm font-bold tracking-[0.3em] text-[#2563EB]">
                      STEP {step.number}
                    </span>

                    <h3 className="mt-3 text-3xl font-black text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-5 leading-8 text-slate-600">
                      {step.description}
                    </p>

                  </div>

                  {/* Icon */}

                  <div className="flex justify-center">

                    <div className="relative">

                      <div className="absolute inset-0 rounded-full bg-blue-300/30 blur-2xl" />

                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0D1B5E] shadow-2xl">

                        <Icon className="h-12 w-12 text-white" />

                      </div>

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

        {/* Bottom Card */}

        <div className="mt-24 rounded-[36px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-12 text-center text-white shadow-2xl">

          <h3 className="text-2xl sm:text-4xl font-black">
            We Hire For Potential, Not Just Experience
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            We value curiosity, problem-solving and a willingness to learn.
            If you&apos;re passionate about technology and eager to grow,
            we&apos;d love to hear from you.
          </p>

        </div>

      </div>

    </section>
  );
}