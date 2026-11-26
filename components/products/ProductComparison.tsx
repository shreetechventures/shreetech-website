import {
  CheckCircle2,
  CreditCard,
  Star,
  Users,
  Briefcase,
  MessageCircle,
} from "lucide-react";

const products = [
  {
    icon: CreditCard,
    name: "Smart Card",
    bestFor: "Professionals & Sales Teams",
    features: [
      true,
      true,
      false,
      false,
      false,
    ],
  },
  {
    icon: Star,
    name: "Smart Review",
    bestFor: "Businesses Wanting More Reviews",
    features: [
      false,
      true,
      false,
      false,
      false,
    ],
  },
  {
    icon: Users,
    name: "Sahyog HRMS",
    bestFor: "Employee Management",
    features: [
      false,
      false,
      true,
      false,
      false,
    ],
  },
  {
    icon: Briefcase,
    name: "360CRM",
    bestFor: "Sales & Customer Management",
    features: [
      false,
      false,
      false,
      true,
      true,
    ],
  },
  {
    icon: MessageCircle,
    name: "ChatLynk",
    bestFor: "Marketing & Customer Messaging",
    features: [
      false,
      false,
      false,
      false,
      true,
    ],
  },
];

const comparison = [
  "Digital Identity",
  "Online Reputation",
  "Employee Management",
  "Sales CRM",
  "WhatsApp Messaging",
];

export default function ProductComparison() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background */}

      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-blue-100/40 blur-[140px]" />

      <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-sky-100/40 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            PRODUCT COMPARISON
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            Which Product

            <span className="text-[#2563EB]"> Fits Your Business?</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Every business has different needs.
            Here&apos;s a quick comparison of our products
            to help you choose the right solution.

          </p>

        </div>

        {/* Desktop Table */}

        <div className="mt-20 hidden overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl lg:block">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-200 bg-slate-50">

                <th className="px-8 py-6 text-left text-lg font-bold">
                  Product
                </th>

                {comparison.map((item) => (
                  <th
                    key={item}
                    className="px-6 py-6 text-center text-sm font-semibold text-slate-700"
                  >
                    {item}
                  </th>
                ))}

              </tr>

            </thead>

            <tbody>

              {products.map((product) => {

                const Icon = product.icon;

                return (

                  <tr
                    key={product.name}
                    className="border-b last:border-0 hover:bg-blue-50/30"
                  >

                    <td className="px-8 py-8">

                      <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                          <Icon className="h-7 w-7 text-[#2563EB]" />

                        </div>

                        <div>

                          <h3 className="font-bold text-slate-900">
                            {product.name}
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            {product.bestFor}
                          </p>

                        </div>

                      </div>

                    </td>

                    {product.features.map((enabled, index) => (

                      <td
                        key={index}
                        className="text-center"
                      >

                        {enabled ? (
                          <CheckCircle2 className="mx-auto h-6 w-6 text-green-600" />
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}

                      </td>

                    ))}

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

        {/* Mobile Cards */}

        <div className="mt-16 space-y-6 lg:hidden">

          {products.map((product) => {

            const Icon = product.icon;

            return (

              <div
                key={product.name}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <Icon className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      {product.name}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {product.bestFor}
                    </p>

                  </div>

                </div>

                <div className="mt-6 space-y-3">

                  {comparison.map((label, index) => (

                    <div
                      key={label}
                      className="flex items-center justify-between"
                    >

                      <span className="text-sm text-slate-600">
                        {label}
                      </span>

                      {product.features[index] ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}

                    </div>

                  ))}

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}