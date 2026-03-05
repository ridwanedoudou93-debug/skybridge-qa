// =============================================
// SKYBRIDGE Q&A — SHARED UTILITY FUNCTIONS
// =============================================

// Show loading spinner
function showSpinner() {
  const el = document.getElementById('spinner');
  if (el) el.classList.add('active');
}

function hideSpinner() {
  const el = document.getElementById('spinner');
  if (el) el.classList.remove('active');
}

// Show alert message
function showAlert(containerId, message, type = 'error') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const icons = { error: '⚠️', success: '✅', info: 'ℹ️' };
  container.innerHTML = `
    <div class="alert alert-${type}">
      <span>${icons[type] || '⚠️'}</span>
      <span>${message}</span>
    </div>`;
  setTimeout(() => { container.innerHTML = ''; }, 5000);
}

// Format Firestore timestamp
function formatDate(timestamp) {
  if (!timestamp) return '—';
  const d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return d.toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

// Option labels
const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'];

// Logout
function logout() {
  auth.signOut().then(() => {
    window.location.href = 'login.html';
  });
}

// Auth guard — call on protected pages
function requireAuth(expectedRole) {
  return new Promise((resolve, reject) => {
    auth.onAuthStateChanged(async (user) => {
      if (!user) {
        window.location.href = 'login.html';
        return;
      }
      try {
        const doc = await db.collection('users').doc(user.uid).get();
        if (!doc.exists) {
          await auth.signOut();
          window.location.href = 'login.html';
          return;
        }
        const userData = { uid: user.uid, email: user.email, ...doc.data() };
        if (expectedRole && userData.role !== expectedRole) {
          window.location.href = userData.role === 'admin' ? 'admin.html' : 'user.html';
          return;
        }
        resolve(userData);
      } catch (e) {
        window.location.href = 'login.html';
      }
    });
  });
}