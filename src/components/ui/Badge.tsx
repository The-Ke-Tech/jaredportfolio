export default function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block cursor-default rounded-full bg-indigo-300/70 px-3 py-1 text-xs font-medium text-indigo-900 transition duration-200 hover:-translate-y-1 hover:rotate-2 hover:scale-110 hover:bg-fuchsia-600 hover:text-white hover:shadow-lg dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white">
      {children}
    </span>
  );
}