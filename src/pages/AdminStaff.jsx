import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Users, Trash2, Mail, Phone, UserPlus } from 'lucide-react';

const AdminStaff = () => {
  const { staff, addStaff, deleteStaff } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', department: '' });
  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setAlert({ type: 'error', message: 'Name and Email are required.' });
      return;
    }
    const result = await addStaff(formData);
    if (result.success) {
      setAlert({ type: 'success', message: 'Staff member added successfully.' });
      setFormData({ name: '', email: '', phone: '', department: '' });
      setShowAddForm(false);
    } else {
      setAlert({ type: 'error', message: result.message });
    }
    setTimeout(() => setAlert(null), 4000);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this staff member?')) {
      await deleteStaff(id);
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#1e293b', margin: 0 }}>Staff Management</h1>
          <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: '0.9rem' }}>Manage teachers and administrative staff</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 20px', borderRadius: '10px', border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff',
            fontWeight: 600, fontSize: '0.9rem'
          }}
        >
          <UserPlus size={16} /> Add Staff
        </button>
      </div>

      {alert && (
        <div style={{ padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontSize: '0.9rem', fontWeight: 500, ...(alert.type === 'success' ? { background: '#d1fae5', color: '#065f46', border: '1px solid #a7f3d0' } : { background: '#fee2e2', color: '#b91c1c', border: '1px solid #fca5a5' }) }}>
          {alert.message}
        </div>
      )}

      {showAddForm && (
        <div style={{ background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: '28px', border: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <UserPlus size={18} color="#6366f1" /> New Staff Member
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} style={inputStyle} placeholder="John Doe" />
            </div>
            <div>
              <label style={labelStyle}>Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} style={inputStyle} placeholder="john@school.edu" />
            </div>
            <div>
              <label style={labelStyle}>Phone Number</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} style={inputStyle} placeholder="+1 234 567 8900" />
            </div>
            <div>
              <label style={labelStyle}>Department</label>
              <input type="text" name="department" value={formData.department} onChange={handleChange} style={inputStyle} placeholder="Mathematics" />
            </div>
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px', marginTop: '10px' }}>
              <button type="submit" style={{ padding: '10px 24px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>
                Save Staff Member
              </button>
              <button type="button" onClick={() => setShowAddForm(false)} style={{ padding: '10px 20px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#64748b', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {staff.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', padding: '60px', textAlign: 'center', background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', color: '#94a3b8' }}>
            <Users size={48} style={{ opacity: 0.3, marginBottom: '16px' }} />
            <h3 style={{ margin: '0 0 8px', color: '#475569' }}>No staff members found</h3>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>Click "Add Staff" to create your first staff member.</p>
          </div>
        ) : (
          staff.map((s) => (
            <div key={s._id || s.id} style={{ background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', border: '1px solid #e2e8f0', position: 'relative' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'linear-gradient(135deg, #e0e7ff, #c7d2fe)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5', fontWeight: 700, fontSize: '1.2rem' }}>
                  {s.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem', color: '#1e293b' }}>{s.name}</h3>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6366f1', background: '#e0e7ff', padding: '3px 10px', borderRadius: '12px' }}>
                    {s.department || 'Faculty'}
                  </span>
                </div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: '#475569' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={16} color="#94a3b8" /> {s.email}
                </div>
                {s.phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={16} color="#94a3b8" /> {s.phone}
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => handleDelete(s._id || s.id)}
                style={{ position: 'absolute', top: '24px', right: '24px', background: '#fee2e2', border: 'none', color: '#ef4444', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                title="Remove Staff"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const labelStyle = { display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 600, color: '#374151' };
const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: '10px', fontSize: '0.9rem', border: '1px solid #e2e8f0', outline: 'none', boxSizing: 'border-box', background: '#f8fafc', color: '#1e293b' };

export default AdminStaff;
