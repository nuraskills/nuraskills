import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabase';

type ProgressRow = {
  id: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'needs_revision';
  progress_percent: number;
  updated_at: string;
  curriculum_nodes: { title: string; source_key: string; node_type: string } | null;
};

export function AuthPage() {
  const { user, loading, signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (loading) return <main className="page container account-page"><p>Loading your account…</p></main>;
  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'signup') {
        const needsConfirmation = await signUp(email.trim(), password, name.trim());
        setMessage(needsConfirmation ? 'Account created. Check your email to confirm your address, then sign in.' : 'Your account is ready. Welcome to NuraSkills.');
      } else {
        await signIn(email.trim(), password);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally { setBusy(false); }
  }

  return <main className="page container account-page">
    <div className="account-shell">
      <div className="account-intro">
        <span className="account-kicker"><Sparkles size={14}/> YOUR LEARNING, IN SYNC</span>
        <h1>{mode === 'signin' ? <>Welcome<br/><span className="gradient-text">back.</span></> : <>Start your<br/><span className="gradient-text">next chapter.</span></>}</h1>
        <p>Sign in to keep your Roadmaps, Learning Paths and progress connected across your devices.</p>
        <div className="account-points"><span><CheckCircle2/> One shared progress record</span><span><CheckCircle2/> Resume where you stopped</span><span><CheckCircle2/> Your learning follows you</span></div>
      </div>
      <form className="account-form" onSubmit={submit}>
        <span className="account-form-label">{mode === 'signin' ? 'STUDENT SIGN IN' : 'CREATE STUDENT ACCOUNT'}</span>
        <h2>{mode === 'signin' ? 'Continue learning' : 'Create your account'}</h2>
        {mode === 'signup' && <label>Display name<input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} required placeholder="How should we address you?"/></label>}
        <label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
        <label>Password<input type="password" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} minLength={8} value={password} onChange={e=>setPassword(e.target.value)} required placeholder="At least 8 characters"/></label>
        {error && <p className="account-error" role="alert">{error}</p>}
        {message && <p className="account-success" role="status">{message}</p>}
        <button className="button account-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowRight size={16}/></button>
        <p className="account-switch">{mode === 'signin' ? 'New to NuraSkills?' : 'Already have an account?'} <button type="button" onClick={()=>{setMode(mode==='signin'?'signup':'signin');setError('');setMessage('')}}>{mode === 'signin' ? 'Create an account' : 'Sign in'}</button></p>
      </form>
    </div>
  </main>;
}

export function DashboardPage() {
  const { user, loading, signOut } = useAuth();
  const [rows, setRows] = useState<ProgressRow[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!user) { setBusy(false); return; }
    supabase.from('user_learning_progress')
      .select('id,status,progress_percent,updated_at,curriculum_nodes(title,source_key,node_type)')
      .eq('user_id', user.id).order('updated_at', { ascending: false })
      .then(({ data, error: queryError }) => {
        if (queryError) setError(queryError.message);
        setRows((data ?? []) as unknown as ProgressRow[]);
        setBusy(false);
      });
  }, [user]);
  if (loading) return <main className="page container account-page"><p>Loading your account…</p></main>;
  if (!user) return <Navigate to="/account" replace />;
  const completed = rows.filter(x=>x.status==='completed').length;
  const active = rows.filter(x=>x.status==='in_progress').length;
  const average = rows.length ? Math.round(rows.reduce((n,x)=>n+x.progress_percent,0)/rows.length) : 0;
  return <main className="page container dashboard-page">
    <div className="dashboard-heading"><div><span className="account-kicker">STUDENT WORKSPACE</span><h1>Your learning<br/><span className="gradient-text">universe.</span></h1><p>Signed in as {user.email}</p></div><button className="button button-ghost" onClick={()=>void signOut()}><LogOut size={15}/> Sign out</button></div>
    <div className="dashboard-stats"><article><span>OVERALL PROGRESS</span><b>{average}%</b><small>Across tracked learning items</small></article><article><span>IN PROGRESS</span><b>{active}</b><small>Items you have started</small></article><article><span>COMPLETED</span><b>{completed}</b><small>Learning milestones finished</small></article></div>
    <div className="dashboard-section-head"><div><span className="account-kicker">PICK UP WHERE YOU LEFT OFF</span><h2>Recent learning activity</h2></div><Link className="text-link" to="/roadmaps">Explore roadmaps <ArrowRight size={15}/></Link></div>
    {error && <p className="account-error">{error}</p>}
    {busy ? <p className="muted">Loading your progress…</p> : rows.length ? <div className="dashboard-progress-list">{rows.slice(0,12).map(row=><Link to={row.curriculum_nodes?.source_key?.startsWith('topic:') ? '/roadmaps' : '/learning-paths'} key={row.id} className="dashboard-progress-item"><span className="dashboard-progress-icon"><BookOpen size={17}/></span><span><b>{row.curriculum_nodes?.title ?? 'Learning item'}</b><small>{row.status.replace('_',' ')} · {row.progress_percent}%</small></span><span className="dashboard-progress-bar"><i style={{width:row.progress_percent+'%'}}/></span></Link>)}</div> : <div className="dashboard-empty"><BookOpen size={28}/><h3>Your learning journey starts here.</h3><p>Open a roadmap topic and mark your first learning milestone to see it here.</p><Link className="button" to="/roadmaps">Explore roadmaps <ArrowRight size={15}/></Link></div>}
  </main>;
}
