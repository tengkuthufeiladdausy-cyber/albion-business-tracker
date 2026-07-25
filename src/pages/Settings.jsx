import { useEffect, useState } from "react";
import {
  getSettings,
  updateSettings,
  getExcelExportUrl,
  getBackupUrl
} from "../api";
import ThemePicker from "../components/ThemePicker";
import { useToast } from "../components/Toast";

export default function Settings() {
  const [form, setForm] = useState({
    starting_balance: "",
    goal_silver: "1000000000"
  });

  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    getSettings()
      .then((x) =>
        setForm({
          starting_balance: x.starting_balance,
          goal_silver: x.goal_silver
        })
      )
      .catch((error) => {
        console.error(error);
        toast.error("Gagal memuat Settings.");
      });
  }, []);

  async function save(e) {
    e.preventDefault();
    setSaving(true);

    try {
      const x = await updateSettings({
        starting_balance: Number(form.starting_balance || 0),
        goal_silver: Number(form.goal_silver || 1)
      });

      setForm(x);
      toast.success("Settings berhasil disimpan.");
    } catch (error) {
      console.error(error);
      toast.error("Settings gagal disimpan.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ALBION BUSINESS TRACKER</p>
          <h1>⚙️ Settings</h1>
          <p className="muted">
            Atur baseline silver, target tracker, dan tampilan aplikasi.
          </p>
        </div>
      </div>

      <section className="settings-grid">
        <div className="panel">
          <span className="panel-kicker">GOAL SETTINGS</span>
          <h2>Silver Goal</h2>

          <form className="settings-form" onSubmit={save}>
            <label>
              <span className="metric-label">Starting Balance</span>
              <input
                className="settings-input"
                type="number"
                value={form.starting_balance}
                onChange={(e) =>
                  setForm({
                    ...form,
                    starting_balance: e.target.value
                  })
                }
              />
            </label>

            <label>
              <span className="metric-label">Goal Silver</span>
              <input
                className="settings-input"
                type="number"
                value={form.goal_silver}
                onChange={(e) =>
                  setForm({
                    ...form,
                    goal_silver: e.target.value
                  })
                }
              />
            </label>

            <button className="button-primary" disabled={saving}>
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </form>
        </div>

        <div className="panel">
          <span className="panel-kicker">APPEARANCE</span>
          <h2>Accent Theme</h2>
          <p className="muted settings-description">
            Pilih warna utama aplikasi. Pilihan akan tersimpan otomatis.
          </p>

          <ThemePicker />
        </div>

        <div className="panel">
          <span className="panel-kicker">DATA TOOLS</span>
          <h2>Export & Backup</h2>

          <div className="settings-actions">
            <button
              className="button-secondary"
              onClick={() => {
                toast.info("Menyiapkan export Excel...");
                window.location.href = getExcelExportUrl();
              }}
            >
              📊 Export All to Excel
            </button>

            <button
              className="button-secondary"
              onClick={() => {
                toast.info("Menyiapkan backup database...");
                window.location.href = getBackupUrl();
              }}
            >
              💾 Backup SQLite Database
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
