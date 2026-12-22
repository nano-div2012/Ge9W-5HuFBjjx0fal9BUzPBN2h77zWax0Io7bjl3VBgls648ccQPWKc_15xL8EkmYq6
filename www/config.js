// =====================================================================
//  config.js  —  SATU-SATUNYA tempat pengaturan server (Pterodactyl dll).
//  Edit file ini, simpan, lalu RESTART server. File ini TIDAK PERNAH
//  dikirim ke pengguna/aplikasi, jadi PTLA/PTLC aman di sini.
//  Nilai yang masih berawalan "ISI" / "GANTI" dianggap belum diisi.
// =====================================================================
module.exports = {
  // ---------- PTERODACTYL ----------
  DOMAIN: "ISI_https://panel.domainmu.com",
  PTLA: "ISI_ptla_application_key",
  PTLC: "ISI_ptlc_client_key",
  PTERO_NEST_ID: "5",
  PTERO_EGG_ID: "15",
  PTERO_LOCATION_ID: "1",
  PTERO_EMAIL_DOMAIN: "ISI_domainmu.com",
  // opsional (kosongkan "" bila tidak perlu)
  PTERO_ALLOCATION_ID: "",
  PTERO_DOCKER_IMAGE: "",
  PTERO_STARTUP: "",
  PTERO_ENV_JSON: {},

  // ---------- AKUN OWNER AWAL & PIN DEVELOPER ----------
  OWNER_USERNAME: "Azkasikecilxzz",
  OWNER_PASSWORD: "",
  DEV_PIN: "", // Isi DEV_PIN melalui Environment Variables hosting

  // ---------- MUSIK (pencarian lagu penuh via YouTube Data API v3) ----------
  YT_API_KEY: "",

  // ---------- SERVER ----------
  // PORT diisi otomatis oleh hosting (Pterodactyl: tab Network). Isi hanya jika menjalankan sendiri.
  PORT: "",
  // Alamat publik server (dipakai pada file unduhan agar langsung tersambung). Kosongkan = otomatis.
  PUBLIC_URL: "",
  CORS_ORIGINS: "",
};
