export default function BusinessGoalsHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
        BUSINESS FIRST
      </span>

      <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
        What Do You Want
        <br />
        To Achieve?
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Every business has different goals. Explore the areas where technology
        can make the biggest impact on your growth.
      </p>
    </div>
  );
}