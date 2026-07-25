const API_BASE = "http://127.0.0.1:8000";

export async function getDashboardSummary() {
  const response = await fetch(`${API_BASE}/api/dashboard/summary`);

  if (!response.ok) {
    throw new Error("Gagal mengambil dashboard summary");
  }

  return response.json();
}

export async function getCourierSessions() {
  const response = await fetch(`${API_BASE}/api/courier`);

  if (!response.ok) {
    throw new Error("Gagal mengambil courier sessions");
  }

  return response.json();
}

export async function createCourierSession(data) {
  const response = await fetch(
    `${API_BASE}/api/courier`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    }
  );

  if (!response.ok) {
    throw new Error(
      "Gagal menyimpan Courier session"
    );
  }

  return response.json();
}


export async function deleteCourierSession(id) {
  const response = await fetch(
    `${API_BASE}/api/courier/${id}`,
    {
      method: "DELETE"
    }
  );

  if (!response.ok) {
    throw new Error(
      "Gagal menghapus Courier session"
    );
  }

  return response.json();
}

export async function updateCourierSession(id, data) {
  const response = await fetch(
    `${API_BASE}/api/courier/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    }
  );

  if (!response.ok) {
    throw new Error(
      "Gagal mengupdate Courier session"
    );
  }

  return response.json();
}

export async function getFishingSessions() {
  const response = await fetch(`${API_BASE}/api/fishing`);
  if (!response.ok) throw new Error("Gagal mengambil Fishing sessions");
  return response.json();
}

export async function createFishingSession(data) {
  const response = await fetch(`${API_BASE}/api/fishing`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error("Gagal menyimpan Fishing session");
  return response.json();
}

export async function updateFishingSession(id, data) {
  const response = await fetch(`${API_BASE}/api/fishing/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error("Gagal mengupdate Fishing session");
  return response.json();
}

export async function deleteFishingSession(id) {
  const response = await fetch(`${API_BASE}/api/fishing/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) throw new Error("Gagal menghapus Fishing session");
  return response.json();
}

export async function getRefiningSessions() {
  const response = await fetch(`${API_BASE}/api/refining`);
  if (!response.ok) throw new Error("Gagal mengambil Refining sessions");
  return response.json();
}

export async function createRefiningSession(data) {
  const response = await fetch(`${API_BASE}/api/refining`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error("Gagal menyimpan Refining session");
  return response.json();
}

export async function updateRefiningSession(id, data) {
  const response = await fetch(`${API_BASE}/api/refining/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error("Gagal mengupdate Refining session");
  return response.json();
}

export async function deleteRefiningSession(id) {
  const response = await fetch(`${API_BASE}/api/refining/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) throw new Error("Gagal menghapus Refining session");
  return response.json();
}

export async function getMarketTrades() {
  const response = await fetch(`${API_BASE}/api/market`);
  if (!response.ok) throw new Error("Gagal mengambil Market trades");
  return response.json();
}

export async function createMarketTrade(data) {
  const response = await fetch(`${API_BASE}/api/market`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error("Gagal menyimpan Market trade");
  return response.json();
}

export async function updateMarketTrade(id, data) {
  const response = await fetch(`${API_BASE}/api/market/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error("Gagal mengupdate Market trade");
  return response.json();
}

export async function deleteMarketTrade(id) {
  const response = await fetch(`${API_BASE}/api/market/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) throw new Error("Gagal menghapus Market trade");
  return response.json();
}

export function getBackupUrl() {
  return `${API_BASE}/api/backup/database`;
}

export async function getSettings() {
  const response = await fetch(`${API_BASE}/api/settings`);
  if (!response.ok) throw new Error("Gagal mengambil Settings");
  return response.json();
}

export async function updateSettings(data) {
  const response = await fetch(`${API_BASE}/api/settings`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error("Gagal menyimpan Settings");
  return response.json();
}

export function getExportUrl(kind) {
  return `${API_BASE}/api/export/${kind}.csv`;
}

export function getActivityExcelUrl(kind) {
  return `${API_BASE}/api/export/activity/${kind}.xlsx`;
}

export function getExcelExportUrl() {
  return `${API_BASE}/api/export/all.xlsx`;
}
