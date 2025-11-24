import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { CommentForm } from './components/CommentForm';
import { CommentList } from './components/CommentList';
import { AdminPanel } from './components/AdminPanel';
import { Comment } from './types';
import { Lock, Menu, ShieldCheck, Terminal } from 'lucide-react';

// Seed data for initial impression if empty
const INITIAL_COMMENTS: Comment[] = [
  {
    id: '1',
    author: 'Business Partner',
    content: 'Working with Mr. Qi is a masterclass in strategy. He sees around corners others don\'t even know exist.',
    status: 'approved',
    createdAt: Date.now() - 86400000,
    likes: 42
  },
  {
    id: '2',
    author: 'Anonymous',
    content: 'A true gentleman. Powerful, yet incredibly humble.',
    status: 'approved',
    createdAt: Date.now() - 172800000,
    likes: 28
  }
];

export default function App() {
  // State
  const [comments, setComments] = useState<Comment[]>(() => {
    const saved = localStorage.getItem('qi_chronicles_comments');
    return saved ? JSON.parse(saved) : INITIAL_COMMENTS;
  });
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminAuthInput, setAdminAuthInput] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loginError, setLoginError] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('qi_chronicles_comments', JSON.stringify(comments));
  }, [comments]);

  // Handlers
  const handleAddComment = (author: string, content: string) => {
    const newComment: Comment = {
      id: crypto.randomUUID(),
      author,
      content,
      status: 'pending', // Default to pending for moderation
      createdAt: Date.now(),
      likes: 0
    };
    setComments(prev => [newComment, ...prev]);
    // Optional: Alert user status
    alert("Your tribute has been submitted for approval by the High Council.");
  };

  const handleApprove = (id: string) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, status: 'approved' } : c));
  };

  const handleReject = (id: string) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, status: 'rejected' } : c));
  };

  const handleDelete = (id: string) => {
    setComments(prev => prev.filter(c => c.id !== id));
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // PASSWORD LOGIC
    // The code is "QI_LEGEND"
    if (adminAuthInput === 'QI_LEGEND') {
      setIsAdminOpen(true);
      setShowAuthModal(false);
      setAdminAuthInput('');
      setLoginError(false);
    } else {
      setLoginError(true);
      // Shake effect or visual feedback could be added here
      setTimeout(() => setLoginError(false), 2000);
    }
  };

  // Filter for public view
  const publicComments = comments.filter(c => c.status === 'approved');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-qi-gold selection:text-qi-dark flex flex-col">
      
      {/* Navbar */}
      <nav className="w-full border-b border-white/5 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="text-xl font-serif font-bold tracking-tighter text-qi-gold">
            QC
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowAuthModal(true)}
              className="text-xs text-slate-500 hover:text-qi-gold transition-colors flex items-center gap-1 uppercase tracking-widest"
            >
              <Lock size={12} />
              <span>Admin Access</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center">
        <Hero />
        
        <div className="w-full bg-gradient-to-b from-slate-950 to-slate-900 py-10 rounded-t-[3rem] border-t border-white/5 -mt-10 z-20 relative shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          <div className="flex justify-center mb-10">
             <h2 className="text-3xl font-serif text-center">
               <span className="border-b-2 border-qi-gold pb-2">The Public Record</span>
             </h2>
          </div>

          <CommentList comments={publicComments} />
          
          <div className="border-t border-slate-800/50 w-full max-w-4xl mx-auto my-10" />
          
          <CommentForm onSubmit={handleAddComment} />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 text-center text-slate-600 text-sm border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} The Qi Chronicles. All Rights Reserved.</p>
        <p className="text-xs mt-2 opacity-50">Maintained by the Inner Circle.</p>
      </footer>

      {/* Admin Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md px-4">
          <div className="bg-slate-900 border border-slate-700 p-8 rounded-none w-full max-w-md shadow-2xl relative overflow-hidden">
             {/* Terminal styling */}
             <div className="absolute top-0 left-0 w-full h-1 bg-qi-gold opacity-50"></div>
             
            <div className="flex justify-center mb-6 text-qi-gold animate-pulse">
              <Terminal size={48} />
            </div>
            
            <h3 className="text-center text-xl font-mono mb-2 text-white tracking-widest uppercase">
              Terminal Access
            </h3>
            <p className="text-center text-xs text-slate-500 font-mono mb-8">
              Mr. Qi's Private Network
            </p>

            <form onSubmit={handleAdminLogin}>
              <div className="relative group">
                <input 
                  type="password" 
                  value={adminAuthInput}
                  onChange={(e) => setAdminAuthInput(e.target.value)}
                  placeholder="ENTER COMMAND CODE" 
                  className={`
                    w-full bg-black border-2 rounded-none p-4 text-center text-emerald-500 tracking-[0.5em] mb-6 outline-none font-mono
                    ${loginError ? 'border-red-500 animate-shake' : 'border-slate-800 focus:border-qi-gold'}
                  `}
                  autoFocus
                />
              </div>
              
              {loginError && (
                 <p className="text-red-500 text-xs text-center font-mono mb-4">ACCESS DENIED. INCORRECT PROTOCOL.</p>
              )}

              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={() => { setShowAuthModal(false); setLoginError(false); }}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-400 font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  Abort
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-qi-gold hover:bg-amber-400 text-slate-900 font-bold font-mono text-xs uppercase tracking-wider transition-colors shadow-lg shadow-amber-900/20"
                >
                  Execute
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Dashboard */}
      {isAdminOpen && (
        <AdminPanel 
          comments={comments} 
          onApprove={handleApprove}
          onReject={handleReject}
          onDelete={handleDelete}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

    </div>
  );
}