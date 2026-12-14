import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

import { UI_COPY } from '../../copy/uiDictionary';
import { useToast } from '../ToastStack';
import { Button } from '../ui/Button';

interface CopyFormulaBoxProps {
  title: string;
  formula: string;
}

export function CopyFormulaBox({ title, formula }: CopyFormulaBoxProps) {
  const [copied, setCopied] = useState(false);
  const { notify } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formula);
      setCopied(true);
      notify({
        severity: 'SUCCESS',
        title: 'Fórmula copiada al portapapeles',
        body: title,
      });
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      notify({
        severity: 'WARNING',
        title: 'No se pudo copiar automáticamente',
        body: 'Selecciona el texto de la fórmula y cópialo manualmente.',
      });
    }
  };

  return (
    <div className="cv-formula-box">
      <div className="cv-formula-box-head">
        <span>{title}</span>
        <Button
          size="sm"
          variant={copied ? 'primary' : 'secondary'}
          icon={copied ? Check : Copy}
          onClick={() => void handleCopy()}
        >
          {copied ? UI_COPY.actions.copied : UI_COPY.actions.copyFormula}
        </Button>
      </div>
      <code className="cv-formula-box-code font-mono">{formula}</code>
    </div>
  );
}
