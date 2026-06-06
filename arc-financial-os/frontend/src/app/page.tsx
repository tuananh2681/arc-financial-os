import { Dashboard } from '@/components/Dashboard';
import { Navbar } from '@/components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-arc-dark bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-arc-primary/20 via-arc-dark to-arc-dark text-white font-sans">
      <Navbar />
      <main className="container mx-auto p-4 sm:p-8">
        <Dashboard />
      </main>
    </div>
  );
}
