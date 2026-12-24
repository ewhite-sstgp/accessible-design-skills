# Copy-paste patterns: React

Read this when the project uses React. These are the React versions of the trickiest patterns in `patterns-html-css.md`. They're plain React with hooks, no libraries, and TypeScript-friendly.

## Contents
1. Field with a persistent label, hint and kind error
2. useAutosave with a polite status
3. Undo toast (replacing confirm dialogs)
4. useReducedMotion
5. useResume ("pick up where you left off")

## 1. Field — P6, P10, P11
```tsx
import { useId, useState } from 'react';

export function Field({ label, hint, validate, id: idProp, onBlur, ...input }: {
  label: string; hint?: string; validate?: (v: string) => string | null;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && <p id={`${id}-hint`} className="hint">{hint}</p>}
      {/* Spread first, so callers can't switch off the label link or validation by accident */}
      <input
        {...input}
        id={id}
        aria-describedby={[hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error}
        onBlur={e => { setError(validate?.(e.currentTarget.value) ?? null); onBlur?.(e); }}
      />
      {error && <p id={`${id}-error`} className="error">{error}</p>}
    </div>
  );
}
// validate returns what to type, never blame:
// v => /^\d{5}$/.test(v) ? null : 'Enter a 5-digit ZIP code, for example 65201.'
```

## 2. useAutosave — P6, P9
```tsx
import { useEffect, useRef, useState } from 'react';

export function useAutosave<T>(key: string, value: T, delay = 600) {
  const [status, setStatus] = useState<'idle' | 'saved'>('idle');
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = setTimeout(() => {
      localStorage.setItem(key, JSON.stringify(value));
      setStatus('saved');
    }, delay);
    return () => clearTimeout(t);
  }, [key, value, delay]);
  return status;
}

export function loadDraft<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? '') as T; } catch { return fallback; }
}

// <p role="status" aria-live="polite" className="save-status">{status === 'saved' ? 'Saved' : ''}</p>
// Never autosave passwords or payment details: this hook stores everything in `value`, so leave them out of it.
```

## 3. Undo toast — P11
```tsx
import { createContext, useCallback, useContext, useRef, useState } from 'react';

type Toast = { message: string; undo?: () => void } | null;
const ToastCtx = createContext<(t: NonNullable<Toast>) => void>(() => {});
export const useUndoToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<Toast>(null);
  const timer = useRef<number | undefined>(undefined);
  const region = useRef<HTMLDivElement>(null);
  const show = useCallback((t: NonNullable<Toast>) => {
    setToast(t);
    window.clearTimeout(timer.current);
    // Stay open while someone is pointing at the toast or has focus in it
    const hideWhenIdle = () => {
      if (region.current?.querySelector('.toast')?.matches(':hover, :focus-within')) {
        timer.current = window.setTimeout(hideWhenIdle, 2000);
      } else setToast(null);
    };
    timer.current = window.setTimeout(hideWhenIdle, 8000);
  }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div ref={region} role="status" aria-live="polite" className="toast-region">
        {toast && (
          <div className="toast">
            {toast.message}
            {toast.undo && <button type="button" onClick={() => { toast.undo!(); setToast(null); }}>Undo</button>}
          </div>
        )}
      </div>
    </ToastCtx.Provider>
  );
}

// Usage: act immediately, offer reversal
// const showToast = useUndoToast();
// remove(task.id); showToast({ message: `Deleted “${task.title}”`, undo: () => restore(task) });
```

## 4. useReducedMotion — P5
```tsx
import { useEffect, useState } from 'react';

export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && matchMedia(query).matches);
  useEffect(() => {
    const mql = matchMedia(query);
    const onChange = () => setReduced(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return reduced;
}
// const reduced = useReducedMotion(); <Confetti enabled={!reduced} />
```

## 5. useResume — P6, P9
```tsx
import { useEffect } from 'react';

type Resume = { path: string; title: string; at: number };
const KEY = 'resume';

export function useRememberPlace(path: string, title: string) {
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ path, title, at: Date.now() } satisfies Resume));
  }, [path, title]);
}

export function readResume(maxAgeDays = 7): Resume | null {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) ?? '') as Resume;
    return Date.now() - r.at < maxAgeDays * 864e5 ? r : null;
  } catch { return null; }
}
// On the home screen: const r = readResume(); r && <Card>Pick up where you left off: <Link to={r.path}>{r.title}</Link></Card>
```
