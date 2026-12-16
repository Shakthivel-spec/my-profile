import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { html } from '../lib/html.js';
import { FALLBACK_REPOS, OWNER } from '../data/repos.js';
import { toast } from '../lib/store.js';
import { Button } from './Button.js';
import { Icon } from './Icons.js';
import { LottiePlayer } from './LottiePlayer.js';
import { LoadingDots, OrbitLoader } from './OrbitLoader.js';
import { RepoSkeleton } from './Skeleton.js';

const API = 'https://api.github.com/users/' + OWNER + '/repos?per_page=30&sort=updated';

function Repo({ r, i }) {
  return html`<${motion.a} className="repo" href=${r.url} target="_blank" rel="noopener noreferrer"
    initial=${{ opacity: 0, y: 16 }} animate=${{ opacity: 1, y: 0 }} transition=${{ delay: i * 0.05, duration: 0.35 }}>
    <span className="repo-ic"><${Icon} name="folder" /></span>
    <b>${r.name}</b>
    <span className="repo-meta"><i className="ldot"></i>${r.language || 'Repository'}</span>
    <span className="repo-go">View repo →</span>
  <//>`;
}

/** Live repository list: orbit loader + skeleton cards while fetching, saved list + retry when GitHub cannot be reached. */
export function GithubPanel() {
  const [state, setState] = useState('loading'); // loading | ready | error
  const [repos, setRepos] = useState(FALLBACK_REPOS);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setState('loading');
    fetch(API, { signal: ctrl.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => { if (!r.ok) throw new Error(r.status === 403 ? 'GitHub rate limit reached' : 'GitHub answered ' + r.status); return r.json(); })
      .then((list) => {
        const own = list.filter((r) => !r.fork).slice(0, 8).map((r) => ({ name: r.name, language: r.language, url: r.html_url }));
        if (!own.length) throw new Error('No public repositories returned');
        setRepos(own); setState('ready');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setRepos(FALLBACK_REPOS); setState('error');
        toast.error('GitHub unavailable', 'Showing the saved repository list.');
      });
    return () => ctrl.abort();
  }, [attempt]);

  const meta = state === 'loading' ? 'Fetching repositories…' : state === 'ready' ? repos.length + ' public repositories' : 'Saved list';
  return html`<div className="gh glass">
    <div className="gh-head">
      <div className="gh-id"><i><${Icon} name="github" /></i><div><b>@${OWNER}</b><small>${meta}</small></div></div>
      <${Button} href=${'https://github.com/' + OWNER} target="_blank" rel="noopener noreferrer">View GitHub profile<//>
    </div>
    <div className="gh-body" aria-live="polite" aria-busy=${state === 'loading' ? 'true' : 'false'}>
      ${state === 'error' && html`<div className="gh-state" role="status">
        <${LottiePlayer} name="error" /><span>Could not reach GitHub, so this is a saved list.</span>
        <${Button} variant="glass" size="sm" icon="retry" onClick=${() => setAttempt((n) => n + 1)}>Retry<//>
      </div>`}
      ${state === 'loading' ? html`<div className="gh-load">
        <div className="orbit-wrap">
          <${OrbitLoader} size="md"><${LottiePlayer} name="loading" loop className="orbit-lottie" /><//>
        </div>
        <span className="splash-label"><span>Fetching repositories</span><${LoadingDots} /></span>
        <div className="gh-grid" style=${{ width: '100%' }}>${[0, 1, 2, 3].map((n) => html`<${RepoSkeleton} key=${n} />`)}</div>
      </div>` : html`<div className="gh-grid">${repos.map((r, i) => html`<${Repo} key=${r.name} r=${r} i=${i} />`)}</div>`}
    </div>
  </div>`;
}
