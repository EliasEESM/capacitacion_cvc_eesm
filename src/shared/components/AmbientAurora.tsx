const BLOBS = ['1', '2', '3', '4'] as const;

export function AmbientAurora() {
  return (
    <div className="cv-aurora" aria-hidden="true">
      {BLOBS.map((blob) => (
        <span key={blob} className="cv-aurora-blob" data-blob={blob} />
      ))}
    </div>
  );
}
