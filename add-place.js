/* ─── HiddenHive — Add Place Feature ───────────────────────────────────
   This now connects to the Node.js API (MySQL) instead of localStorage.
──────────────────────────────────────────────────────────────────────── */

/* ── Modal ────────────────────────────────────────────────────────── */
const overlay = document.getElementById("ap-overlay");
const openBtn = document.getElementById("open-add-place");
const closeBtn = document.getElementById("ap-close");
const submitBtn = document.getElementById("ap-submit");
const formWrap = document.getElementById("ap-form-wrap");
const successWrap = document.getElementById("ap-success-wrap");
const errorDiv = document.getElementById("ap-error");

function openModal() {
  overlay.classList.add("is-open");
  document.body.style.overflow = "hidden";
  formWrap.style.display = "";
  successWrap.style.display = "none";
  clearForm();
  document.getElementById("ap-name").focus();
}

function closeModal() {
  overlay.classList.remove("is-open");
  document.body.style.overflow = "";
}

function clearForm() {
  ["ap-name", "ap-city", "ap-category", "ap-desc", "ap-submitter"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  showError("");
}

function showError(msg) {
  if (!errorDiv) return;
  errorDiv.textContent = msg;
  errorDiv.style.display = msg ? "block" : "none";
}

if (openBtn) openBtn.addEventListener("click", openModal);
if (closeBtn) closeBtn.addEventListener("click", closeModal);
if (overlay) {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && overlay && overlay.classList.contains("is-open")) {
    closeModal();
  }
});

if (submitBtn) {
  submitBtn.addEventListener("click", async () => {
    const name = (document.getElementById("ap-name")?.value || "").trim();
    const city = document.getElementById("ap-city")?.value || "";
    const category = document.getElementById("ap-category")?.value || "";
    const description = (document.getElementById("ap-desc")?.value || "").trim();
    const submitter = (document.getElementById("ap-submitter")?.value || "").trim();

    if (!name) { showError("Please enter a place name."); return; }
    if (!city) { showError("Please select a city or region."); return; }
    if (!category) { showError("Please select a category."); return; }
    if (description.length < 20) { showError("Please add a brief description (at least 20 characters)."); return; }

    showError("");
    
    // Disable button to prevent double clicks
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    try {
      const response = await fetch('http://localhost:3000/api/places', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, city, category, description, submitter })
      });
      
      if (!response.ok) throw new Error("Failed to submit place");
      const result = await response.json();

      // Store in pending places for notifications
      let pending = JSON.parse(localStorage.getItem('hh_pending_places') || '[]');
      pending.push(result.id);
      localStorage.setItem('hh_pending_places', JSON.stringify(pending));

      formWrap.style.display = "none";
      successWrap.style.display = "";
      const catEl = document.getElementById("ap-success-category");
      if (catEl) catEl.textContent = category;

      setTimeout(closeModal, 3200);
    } catch (err) {
      showError("Server error. Please ensure the backend is running.");
      console.error(err);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit for Review";
    }
  });
}

/* ── Community Gems Section ───────────────────────────────────────── */
async function renderCommunityGems() {
  const grid = document.getElementById("ug-grid");
  const badge = document.getElementById("ug-count-badge");
  if (!grid) return;

  try {
    const response = await fetch('http://localhost:3000/api/places');
    if (!response.ok) throw new Error("Failed to load community places");
    
    const approved = await response.json();

    if (badge) badge.textContent = approved.length;

    if (approved.length === 0) {
      grid.innerHTML = '<p class="user-gems-empty">No community places yet — be the first to add one!</p>';
      return;
    }

    grid.innerHTML = approved
      .map(
        (r) => `
      <article class="user-gem-card">
        <div class="user-gem-card-meta">
          <span class="user-gem-category">${escHtml(r.category)}</span>
          <span class="user-gem-city">${escHtml(r.city)}</span>
        </div>
        <h3>${escHtml(r.name)}</h3>
        <p>${escHtml(r.description)}</p>
        <p class="user-gem-card-footer">
          Added by ${escHtml(r.submitter)} · ${formatDate(r.created_at)}
        </p>
      </article>`
      )
      .join("");
  } catch (err) {
    grid.innerHTML = '<p class="user-gems-empty" style="color: red;">Error connecting to the database server. Ensure node server is running.</p>';
  }
}

function escHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

// Initial load
renderCommunityGems();

/* ── Notifications Polling ────────────────────────────────────────── */
function initNotifications() {
  if (!document.getElementById('hh-toast-container')) {
    const container = document.createElement('div');
    container.id = 'hh-toast-container';
    container.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 10px; pointer-events: none;';
    document.body.appendChild(container);
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('hh-toast-container');
    const toast = document.createElement('div');
    const bgColor = type === 'success' ? '#2d5016' : (type === 'rejected' ? '#c03030' : '#1a1208');
    toast.style.cssText = `background: ${bgColor}; color: white; padding: 1rem 1.5rem; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.2); font-family: "Manrope", sans-serif; font-size: 0.9rem; font-weight: 600; opacity: 0; transform: translateY(20px); transition: all 0.3s ease; pointer-events: auto; max-width: 320px;`;
    toast.innerHTML = `<div style="padding-right:15px;line-height:1.4;">${message}</div><button style="background:none;border:none;color:white;position:absolute;top:5px;right:8px;cursor:pointer;font-size:1.2rem;opacity:0.8;padding:0;" onclick="this.parentElement.remove()">×</button>`;
    
    container.appendChild(toast);
    
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => toast.remove(), 300);
    }, 6000);
  }

  async function checkPendingPlaces() {
    let pending = JSON.parse(localStorage.getItem('hh_pending_places') || '[]');
    if (pending.length === 0) return;

    try {
      const res = await fetch('http://localhost:3000/api/places/check-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: pending })
      });
      if (!res.ok) return;
      const data = await res.json();
      
      let updatedPending = [...pending];
      
      data.forEach(place => {
        if (place.status === 'approved') {
          showToast(`🎉 Your submission "<b>${place.name}</b>" has been approved and is now on the map!`, 'success');
          updatedPending = updatedPending.filter(id => id !== place.id);
        } else if (place.status === 'rejected') {
          showToast(`❌ Your submission "<b>${place.name}</b>" was declined by the admins.`, 'rejected');
          updatedPending = updatedPending.filter(id => id !== place.id);
        }
      });
      
      localStorage.setItem('hh_pending_places', JSON.stringify(updatedPending));
    } catch(err) {
      console.error("Notification check failed", err);
    }
  }

  checkPendingPlaces();
  setInterval(checkPendingPlaces, 10000); // Check every 10 seconds
}

initNotifications();
