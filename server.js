const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('Missing MONGO_URI environment variable. Set it in Railway -> Variables.');
  process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());

// Mongoose Schema & Model
const scholarshipSchema = new mongoose.Schema(
  {
    applicationNo: { type: String, required: true, unique: true, trim: true },
    applicantName: { type: String, required: true, trim: true },
    program: { type: String, required: true, trim: true },
    marksPercentage: { type: Number, required: true, min: 0, max: 100 },
    city: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Under Review'],
      default: 'Pending'
    }
  },
  { timestamps: true }
);

const Scholarship = mongoose.model('Scholarship', scholarshipSchema);

// 20 Sample Student Records (auto-seeded if DB is empty)
const sampleRecords = [
  { applicationNo: 'SCH-2026-001', applicantName: 'Zaeem Abid', program: 'BS Computer Science', marksPercentage: 89.5, city: 'Gujranwala', status: 'Approved' },
  { applicationNo: 'SCH-2026-002', applicantName: 'Ayesha Khan', program: 'BS Software Engineering', marksPercentage: 92.0, city: 'Lahore', status: 'Approved' },
  { applicationNo: 'SCH-2026-003', applicantName: 'Bilal Ahmed', program: 'BBA (Hons)', marksPercentage: 76.4, city: 'Gujranwala', status: 'Pending' },
  { applicationNo: 'SCH-2026-004', applicantName: 'Fatima Noor', program: 'BS Data Science', marksPercentage: 84.2, city: 'Islamabad', status: 'Under Review' },
  { applicationNo: 'SCH-2026-005', applicantName: 'Usman Tariq', program: 'BS Accounting & Finance', marksPercentage: 63.8, city: 'Faisalabad', status: 'Rejected' },
  { applicationNo: 'SCH-2026-006', applicantName: 'Hamza Raza', program: 'BS Artificial Intelligence', marksPercentage: 91.3, city: 'Lahore', status: 'Approved' },
  { applicationNo: 'SCH-2026-007', applicantName: 'Hira Malik', program: 'BS Information Technology', marksPercentage: 87.6, city: 'Rawalpindi', status: 'Approved' },
  { applicationNo: 'SCH-2026-008', applicantName: 'Saad Mahmood', program: 'BS Electrical Engineering', marksPercentage: 74.0, city: 'Sialkot', status: 'Pending' },
  { applicationNo: 'SCH-2026-009', applicantName: 'Marium Siddiqui', program: 'BS Psychology', marksPercentage: 82.9, city: 'Karachi', status: 'Under Review' },
  { applicationNo: 'SCH-2026-010', applicantName: 'Hassan Ali', program: 'BS Cyber Security', marksPercentage: 88.1, city: 'Gujranwala', status: 'Approved' },
  { applicationNo: 'SCH-2026-011', applicantName: 'Zainab Farooq', program: 'BS Biotechnology', marksPercentage: 79.5, city: 'Multan', status: 'Pending' },
  { applicationNo: 'SCH-2026-012', applicantName: 'Omar Sheikh', program: 'BS Computer Science', marksPercentage: 68.2, city: 'Lahore', status: 'Rejected' },
  { applicationNo: 'SCH-2026-013', applicantName: 'Amina Qureshi', program: 'BS Economics', marksPercentage: 85.4, city: 'Islamabad', status: 'Approved' },
  { applicationNo: 'SCH-2026-014', applicantName: 'Talha Javed', program: 'BS Mechanical Engineering', marksPercentage: 72.7, city: 'Faisalabad', status: 'Under Review' },
  { applicationNo: 'SCH-2026-015', applicantName: 'Sana Iqbal', program: 'BS Media Studies', marksPercentage: 81.0, city: 'Karachi', status: 'Pending' },
  { applicationNo: 'SCH-2026-016', applicantName: 'Danish Butt', program: 'BS Software Engineering', marksPercentage: 90.4, city: 'Gujranwala', status: 'Approved' },
  { applicationNo: 'SCH-2026-017', applicantName: 'Maham Zahid', program: 'BS Accounting & Finance', marksPercentage: 61.5, city: 'Sialkot', status: 'Rejected' },
  { applicationNo: 'SCH-2026-018', applicantName: 'Fahad Aslam', program: 'BS Data Science', marksPercentage: 86.8, city: 'Peshawar', status: 'Approved' },
  { applicationNo: 'SCH-2026-019', applicantName: 'Noor-ul-Ain', program: 'BS Mathematics', marksPercentage: 83.3, city: 'Rawalpindi', status: 'Under Review' },
  { applicationNo: 'SCH-2026-020', applicantName: 'Kashif Nawaz', program: 'BBA (Hons)', marksPercentage: 75.9, city: 'Multan', status: 'Pending' }
];

async function seedDatabase(force = false) {
  if (force) {
    await Scholarship.deleteMany({});
    await Scholarship.insertMany(sampleRecords);
    return;
  }
  const count = await Scholarship.countDocuments();
  if (count === 0) {
    await Scholarship.insertMany(sampleRecords);
    console.log('Seeded 20 sample scholarship application records.');
  }
}

// Inline Frontend HTML
const FRONTEND_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Scholarship Application Records | Zaeem Abid</title>
  <style>
    :root {
      --bg: #0f172a;
      --card: rgba(30, 41, 59, 0.78);
      --border: rgba(148, 163, 184, 0.2);
      --text: #f8fafc;
      --muted: #94a3b8;
      --primary: #38bdf8;
      --primary-hover: #0ea5e9;
      --danger: #ef4444;
      --success: #22c55e;
      --warning: #f59e0b;
      --info: #818cf8;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', system-ui, sans-serif; }

    body {
      background: radial-gradient(circle at top right, #1e293b, #0f172a 60%);
      color: var(--text);
      min-height: 100vh;
      padding: 2rem 1rem;
    }

    .container { max-width: 1180px; margin: 0 auto; }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    header h1 { font-size: 1.75rem; font-weight: 700; }
    header p { color: var(--muted); font-size: 0.9rem; margin-top: 0.2rem; }

    .badge-student {
      background: rgba(56, 189, 248, 0.15);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: var(--primary);
      padding: 0.45rem 0.9rem;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .card {
      background: var(--card);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 1.25rem;
      margin-bottom: 1.5rem;
    }

    .card h2 { font-size: 1.1rem; margin-bottom: 1rem; color: var(--primary); }

    form {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
      gap: 0.85rem;
      align-items: end;
    }

    label { display: block; font-size: 0.8rem; color: var(--muted); margin-bottom: 0.3rem; }

    input, select {
      width: 100%;
      padding: 0.55rem 0.7rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: rgba(15, 23, 42, 0.7);
      color: var(--text);
      font-size: 0.9rem;
      outline: none;
    }

    input:focus, select:focus { border-color: var(--primary); }

    .btn-row { display: flex; gap: 0.5rem; }

    button {
      padding: 0.58rem 1rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.88rem;
      cursor: pointer;
      transition: 0.2s;
    }

    .btn-primary { background: var(--primary); color: #0f172a; flex: 1; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-secondary { background: rgba(148, 163, 184, 0.2); color: var(--text); }
    .btn-secondary:hover { background: rgba(148, 163, 184, 0.3); }
    .btn-edit { background: rgba(129, 140, 248, 0.2); color: var(--info); padding: 0.35rem 0.65rem; font-size: 0.8rem; }
    .btn-delete { background: rgba(239, 68, 68, 0.2); color: var(--danger); padding: 0.35rem 0.65rem; font-size: 0.8rem; }

    .toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
      margin-bottom: 1rem;
    }

    .toolbar-left { display: flex; gap: 0.75rem; flex-wrap: wrap; flex: 1; }
    .toolbar input { max-width: 280px; }
    .toolbar select { max-width: 180px; }

    .count-badge { color: var(--muted); font-size: 0.85rem; margin-right: 0.5rem; }

    .table-wrap { overflow-x: auto; }

    table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }

    th, td {
      text-align: left;
      padding: 0.75rem 0.85rem;
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
    }

    th { color: var(--muted); font-weight: 600; font-size: 0.8rem; text-transform: uppercase; }
    tbody tr:hover { background: rgba(148, 163, 184, 0.06); }

    .db-id { font-family: monospace; font-size: 0.78rem; color: var(--muted); }

    .status {
      padding: 0.25rem 0.6rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
    }

    .status-Approved { background: rgba(34, 197, 94, 0.18); color: var(--success); }
    .status-Pending { background: rgba(245, 158, 11, 0.18); color: var(--warning); }
    .status-Rejected { background: rgba(239, 68, 68, 0.18); color: var(--danger); }
    .status-UnderReview { background: rgba(129, 140, 248, 0.18); color: var(--info); }

    .toast {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      background: #1e293b;
      border: 1px solid var(--primary);
      padding: 0.75rem 1.15rem;
      border-radius: 10px;
      font-size: 0.88rem;
      display: none;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
      z-index: 100;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div>
        <h1>Scholarship Application Records</h1>
        <p>Backend Development Midterm Project &bull; Node.js, Express, MongoDB &amp; Railway</p>
      </div>
      <div class="badge-student">Zaeem Abid | ID: 102967</div>
    </header>

    <div class="card">
      <h2 id="formTitle">Add New Application</h2>
      <form id="appForm">
        <input type="hidden" id="recordId" />
        <div>
          <label for="applicationNo">Application No</label>
          <input type="text" id="applicationNo" placeholder="SCH-2026-021" required />
        </div>
        <div>
          <label for="applicantName">Applicant Name</label>
          <input type="text" id="applicantName" placeholder="Ali Raza" required />
        </div>
        <div>
          <label for="program">Program</label>
          <input type="text" id="program" placeholder="BS Computer Science" required />
        </div>
        <div>
          <label for="marksPercentage">Marks %</label>
          <input type="number" id="marksPercentage" min="0" max="100" step="0.1" placeholder="85.5" required />
        </div>
        <div>
          <label for="city">City</label>
          <input type="text" id="city" placeholder="Gujranwala" required />
        </div>
        <div>
          <label for="status">Status</label>
          <select id="status">
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        <div class="btn-row">
          <button type="submit" class="btn-primary" id="submitBtn">Save</button>
          <button type="button" class="btn-secondary" id="cancelBtn" style="display:none;">Cancel</button>
        </div>
      </form>
    </div>

    <div class="card">
      <div class="toolbar">
        <div class="toolbar-left">
          <input type="text" id="searchInput" placeholder="Search by App No, Name, Program, City..." />
          <select id="statusFilter">
            <option value="All">All Statuses</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        <div>
          <span class="count-badge" id="recordCount">0 records</span>
          <button type="button" class="btn-secondary" id="resetSeedBtn">Reset 20 Sample Records</button>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Database ID</th>
              <th>Application No</th>
              <th>Name</th>
              <th>Program</th>
              <th>Marks %</th>
              <th>City</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="tableBody">
            <tr><td colspan="8" style="text-align:center;color:#94a3b8;">Loading records from MongoDB...</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="toast" id="toast"></div>

  <script>
    const API_URL = '/api/applications';
    const form = document.getElementById('appForm');
    const tableBody = document.getElementById('tableBody');
    const searchInput = document.getElementById('searchInput');
    const statusFilter = document.getElementById('statusFilter');
    const recordCount = document.getElementById('recordCount');
    const formTitle = document.getElementById('formTitle');
    const submitBtn = document.getElementById('submitBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const resetSeedBtn = document.getElementById('resetSeedBtn');
    const toast = document.getElementById('toast');

    let currentRecords = [];

    function showToast(msg) {
      toast.textContent = msg;
      toast.style.display = 'block';
      setTimeout(() => (toast.style.display = 'none'), 2800);
    }

    async function loadApplications() {
      try {
        const params = new URLSearchParams();
        if (searchInput.value.trim()) params.append('search', searchInput.value.trim());
        if (statusFilter.value !== 'All') params.append('status', statusFilter.value);

        const res = await fetch(\`\${API_URL}?\${params}\`);
        if (!res.ok) throw new Error('Failed to fetch records');
        currentRecords = await res.json();
        recordCount.textContent = \`\${currentRecords.length} record\${currentRecords.length === 1 ? '' : 's'}\`;

        if (!currentRecords.length) {
          tableBody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#94a3b8;">No records found.</td></tr>';
          return;
        }

        tableBody.innerHTML = currentRecords
          .map((r) => {
            const statusClass = 'status-' + r.status.replace(/\\s+/g, '');
            return \`
              <tr>
                <td class="db-id">\${r._id}</td>
                <td><strong>\${r.applicationNo}</strong></td>
                <td>\${r.applicantName}</td>
                <td>\${r.program}</td>
                <td>\${r.marksPercentage}%</td>
                <td>\${r.city}</td>
                <td><span class="status \${statusClass}">\${r.status}</span></td>
                <td>
                  <button class="btn-edit" onclick="editRecord('\${r._id}')">Edit</button>
                  <button class="btn-delete" onclick="deleteRecord('\${r._id}')">Delete</button>
                </td>
              </tr>
            \`;
          })
          .join('');
      } catch (err) {
        tableBody.innerHTML = \`<tr><td colspan="8" style="text-align:center;color:#ef4444;">Error loading data: \${err.message}</td></tr>\`;
      }
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('recordId').value;
      const payload = {
        applicationNo: document.getElementById('applicationNo').value.trim(),
        applicantName: document.getElementById('applicantName').value.trim(),
        program: document.getElementById('program').value.trim(),
        marksPercentage: Number(document.getElementById('marksPercentage').value),
        city: document.getElementById('city').value.trim(),
        status: document.getElementById('status').value
      };

      const res = await fetch(id ? \`\${API_URL}/\${id}\` : API_URL, {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await res.json();
      if (!res.ok) return showToast('Error: ' + result.error);

      showToast(id ? 'Application updated!' : 'Application added!');
      resetForm();
      loadApplications();
    });

    function editRecord(id) {
      const r = currentRecords.find((item) => item._id === id);
      if (!r) return;
      document.getElementById('recordId').value = r._id;
      document.getElementById('applicationNo').value = r.applicationNo;
      document.getElementById('applicantName').value = r.applicantName;
      document.getElementById('program').value = r.program;
      document.getElementById('marksPercentage').value = r.marksPercentage;
      document.getElementById('city').value = r.city;
      document.getElementById('status').value = r.status;
      formTitle.textContent = 'Edit Application';
      submitBtn.textContent = 'Update';
      cancelBtn.style.display = 'inline-block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function deleteRecord(id) {
      if (!confirm('Delete this scholarship application record?')) return;
      const res = await fetch(\`\${API_URL}/\${id}\`, { method: 'DELETE' });
      if (res.ok) {
        showToast('Application deleted.');
        loadApplications();
      }
    }

    function resetForm() {
      form.reset();
      document.getElementById('recordId').value = '';
      formTitle.textContent = 'Add New Application';
      submitBtn.textContent = 'Save';
      cancelBtn.style.display = 'none';
    }

    resetSeedBtn.addEventListener('click', async () => {
      if (!confirm('Reset MongoDB back to the 20 default sample records?')) return;
      const res = await fetch('/api/seed', { method: 'POST' });
      if (res.ok) {
        resetForm();
        loadApplications();
        showToast('20 sample records restored.');
      }
    });

    cancelBtn.addEventListener('click', resetForm);
    searchInput.addEventListener('input', loadApplications);
    statusFilter.addEventListener('change', loadApplications);

    loadApplications();
  </script>
</body>
</html>`;

// Serve Frontend
app.get('/', (req, res) => {
  res.type('html').send(FRONTEND_HTML);
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// GET all applications
app.get('/api/applications', async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (search) {
      filter.$or = [
        { applicationNo: { $regex: search, $options: 'i' } },
        { applicantName: { $regex: search, $options: 'i' } },
        { program: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } }
      ];
    }
    const records = await Scholarship.find(filter).sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single application by Database ID
app.get('/api/applications/:id', async (req, res) => {
  try {
    const record = await Scholarship.findById(req.params.id);
    if (!record) return res.status(404).json({ error: 'Application not found' });
    res.json(record);
  } catch (err) {
    res.status(400).json({ error: 'Invalid Database ID' });
  }
});

// POST create new application
app.post('/api/applications', async (req, res) => {
  try {
    const newRecord = await Scholarship.create(req.body);
    res.status(201).json(newRecord);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Application No already exists.' });
    }
    res.status(400).json({ error: err.message });
  }
});

// POST reset database to 20 sample records
app.post('/api/seed', async (req, res) => {
  try {
    await seedDatabase(true);
    res.json({ message: 'Database reset to 20 sample records.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update application
app.put('/api/applications/:id', async (req, res) => {
  try {
    const updated = await Scholarship.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ error: 'Application not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE application
app.delete('/api/applications/:id', async (req, res) => {
  try {
    const deleted = await Scholarship.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Application not found' });
    res.json({ message: 'Application deleted successfully', deleted });
  } catch (err) {
    res.status(400).json({ error: 'Invalid Database ID' });
  }
});

// Connect to MongoDB & Start Server
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedDatabase();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });