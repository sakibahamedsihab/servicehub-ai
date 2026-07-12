export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200 dark:bg-zinc-950 dark:border-zinc-800 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center text-zinc-500 text-sm">
        <p>&copy; {new Date().getFullYear()} ServiceHub. All rights reserved.</p>
      </div>
    </footer>
  );
}
