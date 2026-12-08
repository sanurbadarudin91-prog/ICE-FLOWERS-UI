import Link from 'next/link';

export const Sidebar = () => (
  <nav className="w-64 bg-slate-900 text-white p-6 h-screen">
    <h1 className="text-2xl font-bold mb-8 text-cyan-400">ICE-FLOWERS</h1>
    <ul className="space-y-4">
      <li><Link href="/chat" className="hover:text-cyan-300">Workspace Chat</Link></li>
      <li><Link href="/monitor" className="hover:text-cyan-300">Agent & GPU Monitor</Link></li>
      <li><Link href="/analysis" className="hover:text-cyan-300">Finance Workspace</Link></li>
    </ul>
  </nav>
);
