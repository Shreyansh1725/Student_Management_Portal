import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Check, X } from 'lucide-react';

const AdminAttendance = () => {
  const { students, updateStudent } = useAppContext();
  const [selectedCourse, setSelectedCourse] = useState('Computer Engineering');

  const filteredStudents = students.filter(s => s.course.trim().toLowerCase() === selectedCourse.trim().toLowerCase());

  const markAttendance = (id, present) => {
    // In a real app, attendance would be an array of records or calculated differently based on total classes.
    // For this simple example, we'll increment attendance by 2% if present (max 100).
    const student = students.find(s => s._id === id || s.id === id);
    if (!student) return;

    let newAttendance = student.attendance;
    if (present) {
      newAttendance = Math.min(100, student.attendance + 2);
    } else {
      newAttendance = Math.max(0, student.attendance - 2);
    }
    
    updateStudent(id, { attendance: newAttendance });
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Take Attendance</h1>
          <p className="welcome-text">Mark daily attendance for students by course.</p>
        </div>
      </div>

      <div className="widget-card" style={{ marginBottom: '20px' }}>
        <div className="widget-body">
          <label style={{ marginRight: '10px', fontWeight: '500' }}>Select Course:</label>
          <select 
            value={selectedCourse} 
            onChange={(e) => setSelectedCourse(e.target.value)}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
          >
            <option value="Computer Engineering">Computer Engineering</option>
            <option value="BTECH">BTECH</option>
            <option value="MCA">MCA</option>
          </select>
        </div>
      </div>

      <div className="widget-card">
        <div className="widget-body p-0">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Current %</th>
                <th>Mark Today</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student._id || student.id}>
                  <td>{(student._id || student.id).toString().substring(0, 5)}</td>
                  <td><strong>{student.name}</strong></td>
                  <td>{student.course}</td>
                  <td>
                    <div className="progress-bar-container" style={{ width: '80px', display: 'inline-block', marginRight: '10px' }}>
                      <div className={`progress-bar ${student.attendance >= 75 ? 'bg-green' : 'bg-orange'}`} style={{ width: `${student.attendance}%` }}></div>
                    </div>
                    <span>{student.attendance}%</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button 
                        onClick={() => markAttendance(student._id || student.id, true)}
                        style={{ padding: '6px 12px', borderRadius: '4px', border: 'none', backgroundColor: '#e0ffe4', color: '#16a34a', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                        title="Mark Present"
                      >
                        <Check size={16} /> Present
                      </button>
                      <button 
                        onClick={() => markAttendance(student._id || student.id, false)}
                        style={{ padding: '6px 12px', borderRadius: '4px', border: 'none', backgroundColor: '#fee2e2', color: '#dc2626', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                        title="Mark Absent"
                      >
                        <X size={16} /> Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>No students found in this course.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAttendance;
