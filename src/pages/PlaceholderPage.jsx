export default function PlaceholderPage({ title, emoji }) {
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ALBION BUSINESS TRACKER</p>
          <h1>{emoji} {title}</h1>
          <p className="muted">Modul ini akan diaktifkan pada part berikutnya.</p>
        </div>
      </div>

      <div className="panel placeholder">
        <div className="placeholder-icon">{emoji}</div>
        <h2>{title}</h2>
        <p>Fondasi navigasi sudah aktif. Data dan fitur interaktif menyusul.</p>
      </div>
    </div>
  );
}
