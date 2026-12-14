import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/outfit';
import 'katex/dist/katex.min.css';
import './index.css';

import { AppShell } from './shared/components/AppShell';
import { ToastProvider } from './shared/components/ToastStack';
import { TooltipProvider } from './shared/components/ui/Tooltip';

export function App() {
  return (
    <TooltipProvider delayDuration={400}>
      <ToastProvider>
        <AppShell />
      </ToastProvider>
    </TooltipProvider>
  );
}
