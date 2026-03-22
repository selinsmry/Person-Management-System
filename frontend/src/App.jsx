import { useState, useEffect } from 'react';

function App() {
  const [people, setPeople] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const API = "http://localhost:5001/api/people";

  const fetchPeople = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setPeople(data);
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  // EMAIL VALIDATION
  const isValidEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  // ADD or UPDATE
  const handleSubmit = async () => {
    if (!name || !email) {
      setMessage("❌ All fields required");
      return;
    }

    if (!isValidEmail(email)) {
      setMessage("❌ Invalid email format");
      return;
    }

    try {
      if (editingId) {
        // UPDATE
        await fetch(`${API}/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ full_name: name, email })
        });
        setMessage("✅ Updated successfully");
        setEditingId(null);
      } else {
        // CREATE
        await fetch(API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ full_name: name, email })
        });
        setMessage("✅ Added successfully");
      }

      setName('');
      setEmail('');
      fetchPeople();

    } catch (err) {
      setMessage("❌ Error occurred");
    }
  };

  // DELETE
  const deletePerson = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    setMessage("🗑 Deleted");
    fetchPeople();
  };

  // EDIT
  const editPerson = (p) => {
    setName(p.full_name);
    setEmail(p.email);
    setEditingId(p.id);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>👤 Person Management</h1>
        <p style={styles.subtitle}>Manage your contacts efficiently</p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>{editingId ? "Edit Person" : "Add New Person"}</h2>
        
        <input
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
        />

        <input
          style={styles.input}
          placeholder="Email Address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
        />

        <button style={styles.button} onClick={handleSubmit}>
          {editingId ? "💾 Update Person" : "➕ Add Person"}
        </button>

        {message && <p style={styles.message}>{message}</p>}
      </div>

      <div style={styles.listContainer}>
        <h2 style={styles.listTitle}>People List ({people.length})</h2>
        {people.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyText}>No contacts yet. Add your first person above! 🤝</p>
          </div>
        ) : (
          <div style={styles.list}>
            {people.map(p => (
              <div key={p.id} style={styles.item}>
                <div style={styles.itemContent}>
                  <h3 style={styles.itemName}>{p.full_name}</h3>
                  <p style={styles.itemEmail}>{p.email}</p>
                </div>

                <div style={styles.itemActions}>
                  <button style={styles.editBtn} onClick={() => editPerson(p)} title="Edit person">
                    ✏️ Edit
                  </button>

                  <button style={styles.deleteBtn} onClick={() => deletePerson(p.id)} title="Delete person">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// 🎨 MODERN STYLES
const styles = {
  container: {
    maxWidth: "700px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh"
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
    animation: "slideDown 0.6s ease-out"
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "#2c3e50",
    margin: "0 0 10px 0",
    letterSpacing: "-0.5px"
  },
  subtitle: {
    fontSize: "1rem",
    color: "#7f8c8d",
    margin: "0",
    fontWeight: "400"
  },
  card: {
    background: "linear-gradient(135deg, #ffffff 0%, #f5f7ff 100%)",
    padding: "30px",
    borderRadius: "15px",
    marginBottom: "30px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
    border: "1px solid #e8eef7",
    transition: "all 0.3s ease"
  },
  cardTitle: {
    fontSize: "1.3rem",
    fontWeight: "600",
    color: "#2c3e50",
    marginTop: "0",
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    marginBottom: "15px",
    border: "2px solid #e8eef7",
    borderRadius: "10px",
    fontSize: "1rem",
    fontFamily: "inherit",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
    outline: "none",
    backgroundColor: "#fff",
    color: "#2c3e50"
  },
  button: {
    width: "100%",
    padding: "14px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  message: {
    marginTop: "15px",
    padding: "12px 15px",
    borderRadius: "8px",
    fontSize: "0.95rem",
    textAlign: "center",
    backgroundColor: "#e8f5e9",
    color: "#2e7d32",
    border: "1px solid #c8e6c9",
    fontWeight: "500"
  },
  listContainer: {
    marginTop: "40px"
  },
  listTitle: {
    fontSize: "1.3rem",
    fontWeight: "600",
    color: "#2c3e50",
    marginTop: "0",
    marginBottom: "20px"
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "white",
    padding: "18px 20px",
    borderRadius: "12px",
    border: "1px solid #e8eef7",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)",
    transition: "all 0.3s ease",
    animation: "slideUp 0.4s ease-out"
  },
  itemContent: {
    flex: 1,
    marginRight: "20px"
  },
  itemName: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#2c3e50",
    margin: "0 0 5px 0"
  },
  itemEmail: {
    fontSize: "0.9rem",
    color: "#7f8c8d",
    margin: "0",
    wordBreak: "break-all"
  },
  itemActions: {
    display: "flex",
    gap: "10px",
    flexShrink: 0
  },
  editBtn: {
    padding: "8px 14px",
    background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontSize: "0.85rem",
    whiteSpace: "nowrap",
    boxShadow: "0 2px 8px rgba(245, 87, 108, 0.3)"
  },
  deleteBtn: {
    padding: "8px 14px",
    background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontSize: "0.85rem",
    whiteSpace: "nowrap",
    boxShadow: "0 2px 8px rgba(250, 112, 154, 0.3)"
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    backgroundColor: "white",
    borderRadius: "12px",
    border: "2px dashed #e8eef7"
  },
  emptyText: {
    fontSize: "1.1rem",
    color: "#7f8c8d",
    margin: "0"
  }
};

export default App;