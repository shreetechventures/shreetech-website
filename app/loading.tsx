export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="text-center">
        <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-blue-100 border-t-[#2563EB]" />

        <h2 className="mt-8 text-2xl font-bold text-slate-900">
          Shree Tech Softwares Pvt. Ltd.
        </h2>

        <p className="mt-2 text-slate-600">
          Loading...
        </p>
      </div>
    </div>
  );
}