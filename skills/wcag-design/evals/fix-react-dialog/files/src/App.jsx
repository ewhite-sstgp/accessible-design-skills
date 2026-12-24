import { useState } from 'react';
import { Dialog } from './Dialog';

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      <h1>Your next box</h1>
      <button type="button" onClick={() => setOpen(true)}>Skip this box</button>
      <a href="/orders">All orders</a>
      <Dialog open={open} onClose={() => setOpen(false)} title="Skip this box?">
        <p>Your next box will arrive on 14 March.</p>
        <button type="button" onClick={() => setOpen(false)}>Skip it</button>
      </Dialog>
    </main>
  );
}
