import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/Toast";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  createCourierSession,
  deleteCourierSession,
  getCourierSessions,
  updateCourierSession
} from "../api";

import DataToolbar from "../components/DataToolbar";
import Pagination from "../components/Pagination";


const DEFAULT_DATE = "2026-01-01";
const pageSize = 10;


const blank = {
  date: DEFAULT_DATE,
  duration_hours: "",
  trips: "",
  order_cost: "",
  pie_cost: "",
  journal_cost: "",
  repair_cost: "",
  sales: "",
  pk_loss: "",
  notes: ""
};


const silver = (value) =>
  Number(value || 0).toLocaleString("id-ID");


export default function Courier() {
  const toast = useToast();
  const [form, setForm] = useState(blank);
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);

  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(null);
  const [elapsed, setElapsed] = useState(0);

  const timerRef = useRef(null);


  async function load() {
    setLoading(true);

    try {
      const sessions = await getCourierSessions();
      setData(Array.isArray(sessions) ? sessions : []);
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    load();
  }, []);


  useEffect(() => {
    if (!running || !started) {
      return;
    }

    timerRef.current = setInterval(() => {
      setElapsed(
        Math.floor(
          (Date.now() - started) / 1000
        )
      );
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
    };
  }, [running, started]);


  useEffect(() => {
    setPage(1);
  }, [search, dateFrom, dateTo]);


  const preview = useMemo(() => {
    const totalCost =
      Number(form.order_cost || 0)
      + Number(form.pie_cost || 0)
      + Number(form.journal_cost || 0)
      + Number(form.repair_cost || 0)
      + Number(form.pk_loss || 0);

    const profit =
      Number(form.sales || 0)
      - totalCost;

    const roi =
      totalCost > 0
        ? (profit / totalCost) * 100
        : 0;

    const duration =
      Number(form.duration_hours || 0);

    const silverPerHour =
      duration > 0
        ? profit / duration
        : 0;

    return {
      totalCost,
      profit,
      roi,
      silverPerHour
    };
  }, [form]);


  function change(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }


  function reset() {
    setEditId(null);

    setForm({
      ...blank,
      date: DEFAULT_DATE
    });
  }


  async function save(event) {
    event.preventDefault();

    const payload = {
      date: form.date,
      duration_hours:
        Number(form.duration_hours || 0),
      trips:
        Number(form.trips || 0),
      order_cost:
        Number(form.order_cost || 0),
      pie_cost:
        Number(form.pie_cost || 0),
      journal_cost:
        Number(form.journal_cost || 0),
      repair_cost:
        Number(form.repair_cost || 0),
      sales:
        Number(form.sales || 0),
      pk_loss:
        Number(form.pk_loss || 0),
      notes:
        form.notes || ""
    };

    if (editId) {
      await updateCourierSession(
        editId,
        payload
      );
    } else {
      await createCourierSession(
        payload
      );
    }

    reset();
    await load();
  }


  function edit(item) {
    setEditId(item.id);

    setForm({
      date: item.date,
      duration_hours: item.duration_hours,
      trips: item.trips,
      order_cost: item.order_cost,
      pie_cost: item.pie_cost,
      journal_cost: item.journal_cost,
      repair_cost: item.repair_cost,
      sales: item.sales,
      pk_loss: item.pk_loss,
      notes: item.notes || ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }


  async function remove(id) {
  try {
    await deleteCourierSession(id);

    await load();

    toast.success(
      "Courier session berhasil dihapus."
    );

  } catch (error) {
    console.error(error);

    toast.error(
      "Gagal menghapus Courier session."
    );
  }
}


  function start() {
    setStarted(Date.now());
    setElapsed(0);
    setRunning(true);
  }


  function finish() {
    const seconds =
      Math.max(
        elapsed,
        Math.floor(
          (Date.now() - started) / 1000
        )
      );

    setForm((prev) => ({
      ...prev,
      duration_hours:
        (seconds / 3600).toFixed(4)
    }));

    setRunning(false);
    setStarted(null);

    clearInterval(timerRef.current);
  }


  const filtered = data.filter((item) => {
    const matchesSearch =
      !search
      || JSON.stringify(item)
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );

    const matchesFrom =
      !dateFrom
      || item.date >= dateFrom;

    const matchesTo =
      !dateTo
      || item.date <= dateTo;

    return (
      matchesSearch
      && matchesFrom
      && matchesTo
    );
  });


  const shown = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );


  const timerText = [
    String(
      Math.floor(elapsed / 3600)
    ).padStart(2, "0"),

    String(
      Math.floor(
        (elapsed % 3600) / 60
      )
    ).padStart(2, "0"),

    String(
      elapsed % 60
    ).padStart(2, "0")
  ].join(":");


  return (
    <div className="page">

      <div className="page-heading">
        <div>
          <p className="eyebrow">
            ALBION BUSINESS TRACKER
          </p>

          <h1>
            🚚 Courier
          </h1>
          <p className="muted">Track delivery runs, costs & profits</p>
        </div>
      </div>


      <section
        className="panel"
        style={{
          marginBottom: 16
        }}
      >
        <div className="panel-title-row">
          <div>
            <span className="panel-kicker">
              SESSION TRACKER
            </span>

            <h2>
              {timerText}
            </h2>
          </div>

          {!running ? (
            <button
              style={primary}
              onClick={start}
            >
              ▶ Start Courier
            </button>
          ) : (
            <button
              style={green}
              onClick={finish}
            >
              ■ Finish
            </button>
          )}
        </div>
      </section>


      <section className="dashboard-grid">

        <div className="panel">

          <span className="panel-kicker">
            {editId
              ? "EDIT"
              : "NEW SESSION"}
          </span>

          <h2>
            Courier Input
          </h2>


          <form
            onSubmit={save}
            style={grid}
          >
            <Field
              label="Date"
              type="date"
              name="date"
              value={form.date}
              onChange={change}
            />

            <Field
              label="Duration Hours"
              type="number"
              step="0.01"
              name="duration_hours"
              value={form.duration_hours}
              onChange={change}
            />

            <Field
              label="Trips"
              type="number"
              step="1"
              name="trips"
              value={form.trips}
              onChange={change}
            />

            <Field
              label="Order Cost"
              type="number"
              step="0.01"
              name="order_cost"
              value={form.order_cost}
              onChange={change}
            />

            <Field
              label="Pie Cost"
              type="number"
              step="0.01"
              name="pie_cost"
              value={form.pie_cost}
              onChange={change}
            />

            <Field
              label="Journal Cost"
              type="number"
              step="0.01"
              name="journal_cost"
              value={form.journal_cost}
              onChange={change}
            />

            <Field
              label="Repair"
              type="number"
              step="0.01"
              name="repair_cost"
              value={form.repair_cost}
              onChange={change}
            />

            <Field
              label="Sales"
              type="number"
              step="0.01"
              name="sales"
              value={form.sales}
              onChange={change}
            />

            <Field
              label="PK Loss"
              type="number"
              step="0.01"
              name="pk_loss"
              value={form.pk_loss}
              onChange={change}
            />


            <label
              style={{
                gridColumn: "1 / -1"
              }}
            >
              <span className="metric-label">
                Notes
              </span>

              <textarea
                style={{
                  ...input,
                  resize: "vertical"
                }}
                rows={4}
                name="notes"
                value={form.notes}
                onChange={change}
              />
            </label>


            <button
              style={primary}
              type="submit"
            >
              {editId
                ? "Save Changes"
                : "Save Session"}
            </button>


            {editId && (
              <button
                type="button"
                style={secondary}
                onClick={reset}
              >
                Cancel
              </button>
            )}
          </form>
        </div>


        <div className="panel">

          <span className="panel-kicker">
            LIVE
          </span>

          <h2>
            Preview
          </h2>


          <div
            className="next-grid"
            style={{
              gridTemplateColumns:
                "repeat(2, 1fr)"
            }}
          >
            <Box
              title="Cost"
              value={
                `${silver(
                  preview.totalCost
                )} Silver`
              }
            />

            <Box
              title="Profit"
              value={
                `${silver(
                  preview.profit
                )} Silver`
              }
            />

            <Box
              title="ROI"
              value={
                `${preview.roi.toFixed(2)}%`
              }
            />

            <Box
              title="Silver/Jam"
              value={
                `${silver(
                  preview.silverPerHour
                )} Silver`
              }
            />
          </div>

        </div>
      </section>


      <section
        className="panel"
        style={{
          marginTop: 16
        }}
      >
        <div className="panel-title-row">
          <div>
            <span className="panel-kicker">
              HISTORY
            </span>

            <h2>
              Courier Sessions
            </h2>
          </div>

          <strong>
            {filtered.length} transaksi
          </strong>
        </div>


        <DataToolbar
          search={search}
          setSearch={setSearch}
          dateFrom={dateFrom}
          setDateFrom={setDateFrom}
          dateTo={dateTo}
          setDateTo={setDateTo}
          onRefresh={load}
        />


        {loading ? (
          <p className="muted">
            Loading...
          </p>
        ) : (
          <CourierTable
            rows={shown}
            edit={edit}
            remove={remove}
            requestDelete={setDeleteId}
          />
        )}


        <Pagination
          page={page}
          setPage={setPage}
          total={filtered.length}
          pageSize={pageSize}
        />
      </section>

      <ConfirmModal
        open={!!deleteId}
        title="Hapus Data?"
        message="Data yang sudah dihapus tidak bisa dikembalikan."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          remove(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}


function Field({
  label,
  ...props
}) {
  return (
    <label>
      <span className="metric-label">
        {label}
      </span>

      <input
        {...props}
        style={input}
      />
    </label>
  );
}


function Box({
  title,
  value
}) {
  return (
    <div>
      <strong>
        {title}
      </strong>

      <span>
        {value}
      </span>
    </div>
  );
}


function CourierTable({
  rows,
  edit,
  remove,
  requestDelete
}) {
  return (
    <div
      style={{
        overflowX: "auto"
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          minWidth: 1350
        }}
      >
        <thead>
          <tr>
            {[
              "Date",
              "Trips",
              "Hours",
              "Order Cost",
              "Pie",
              "Journal",
              "Repair",
              "PK Loss",
              "Total Cost",
              "Sales",
              "Profit",
              "ROI",
              "Silver/Jam",
              "Notes",
              "Actions"
            ].map((title) => (
              <th
                style={th}
                key={title}
              >
                {title}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((item) => (
            <tr key={item.id}>

              <td style={td}>
                {item.date}
              </td>

              <td style={td}>
                {item.trips}
              </td>

              <td style={td}>
                {Number(
                  item.duration_hours || 0
                ).toFixed(2)}
              </td>

              <td style={td}>
                {silver(
                  item.order_cost
                )}
              </td>

              <td style={td}>
                {silver(
                  item.pie_cost
                )}
              </td>

              <td style={td}>
                {silver(
                  item.journal_cost
                )}
              </td>

              <td style={td}>
                {silver(
                  item.repair_cost
                )}
              </td>

              <td style={td}>
                {silver(
                  item.pk_loss
                )}
              </td>

              <td style={td}>
                {silver(
                  item.total_cost
                )}
              </td>

              <td style={td}>
                {silver(
                  item.sales
                )}
              </td>

              <td style={td}>
                <strong>
                  {silver(
                    item.profit
                  )}
                </strong>
              </td>

              <td style={td}>
                {Number(
                  item.roi || 0
                ).toFixed(2)}%
              </td>

              <td style={td}>
                {silver(
                  item.silver_per_hour
                )}
              </td>

              <td style={td}>
                {item.notes || "-"}
              </td>

              <td style={td}>
                <button
                  style={editBtn}
                  onClick={() =>
                    edit(item)
                  }
                >
                  Edit
                </button>

                {" "}

                <button
                style={delBtn}
                onClick={() => requestDelete(item.id)}
              >
                Delete
              </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


const grid = {
  marginTop: 16,
  display: "grid",
  gridTemplateColumns:
    "repeat(2, minmax(0, 1fr))",
  gap: 12
};


const input = {
  width: "100%",
  marginTop: 6,
  padding: "10px",
  borderRadius: 8,
  border:
    "1px solid #2b3040",
  background:
    "#0d1016",
  color:
    "#eef0f6"
};


const primary = {
  padding: "11px 14px",
  borderRadius: 9,
  border:
    "1px solid rgba(139,92,246,.45)",
  background:
    "linear-gradient(135deg,#7c3aed,#4f46e5)",
  color: "white",
  fontWeight: 800,
  cursor: "pointer"
};


const green = {
  ...primary,
  background:
    "linear-gradient(135deg,#16a34a,#15803d)"
};


const secondary = {
  ...primary,
  background: "#151922",
  border:
    "1px solid #343948"
};


const th = {
  textAlign: "left",
  padding: 11,
  color: "#858d9e",
  fontSize: 11,
  borderBottom:
    "1px solid #242834",
  whiteSpace: "nowrap"
};


const td = {
  padding: 11,
  borderBottom:
    "1px solid #1d212b",
  fontSize: 12,
  whiteSpace: "nowrap"
};


const editBtn = {
  ...secondary,
  padding: "6px 9px",
  color: "#60a5fa"
};


const delBtn = {
  ...secondary,
  padding: "6px 9px",
  color: "#f87171"
};