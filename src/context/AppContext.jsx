import { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

// ─── Axios instance pointing to the Express backend ──────────────────────────
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Request interceptor: automatically attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('sms_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── AppProvider ──────────────────────────────────────────────────────────────
export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loggedInStudent, setLoggedInStudent] = useState(null);
  const [loginError, setLoginError] = useState('');

  const [students, setStudents] = useState([]);
  const [staff, setStaff] = useState([]);
  const [courses, setCourses] = useState([]);
  const [studentSubjects, setStudentSubjects] = useState([]);
  const [leaveApplications, setLeaveApplications] = useState([]);
  const [myLeaves, setMyLeaves] = useState([]);

  // On mount: restore session from localStorage
  useEffect(() => {
    const token = localStorage.getItem('sms_token');
    const savedUser = localStorage.getItem('sms_user');
    if (token && savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      if (user.role === 'student') {
        const savedStudent = localStorage.getItem('sms_student');
        if (savedStudent) setLoggedInStudent(JSON.parse(savedStudent));
      }
    }
  }, []);

  // Fetch data whenever currentUser changes (i.e., after login)
  useEffect(() => {
    if (currentUser) {
      fetchData();
    }
  }, [currentUser]);

  const fetchData = async () => {
    try {
      const [studentsRes, staffRes, coursesRes, subjectsRes] = await Promise.all([
        api.get('/students'),
        api.get('/staff'),
        api.get('/courses'),
        api.get('/subjects'),
      ]);
      setStudents(studentsRes.data);
      setStaff(staffRes.data);
      setCourses(coursesRes.data);
      setStudentSubjects(subjectsRes.data);
    } catch (err) {
      // If 401, token is invalid/expired — auto logout
      if (err.response?.status === 401) {
        logoutUser();
      } else {
        console.error('Error fetching initial data from backend:', err);
      }
    }
  };

  // ─── Auth Actions ───────────────────────────────────────────────────────────

  // Admin Login: hit /api/auth/admin-login and store JWT
  const loginUser = async (email, password) => {
    try {
      setLoginError('');
      const res = await axios.post('http://localhost:5000/api/auth/admin-login', { email, password });
      const { token, user } = res.data;
      localStorage.setItem('sms_token', token);
      localStorage.setItem('sms_user', JSON.stringify(user));
      setCurrentUser(user);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Admin login failed.';
      setLoginError(msg);
      return { success: false, message: msg };
    }
  };

  // Admin Register: hit /api/auth/admin-register, auto-login on success
  const registerAdmin = async (name, email, password) => {
    try {
      setLoginError('');
      const res = await axios.post('http://localhost:5000/api/auth/admin-register', { name, email, password });
      const { token, user } = res.data;
      localStorage.setItem('sms_token', token);
      localStorage.setItem('sms_user', JSON.stringify(user));
      setCurrentUser(user);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      setLoginError(msg);
      return { success: false, message: msg };
    }
  };


  // Student Login: hit /api/students/login and store JWT
  const loginStudent = async (email, password) => {
    try {
      setLoginError('');
      const res = await api.post('/students/login', { email, password });
      const { token, student } = res.data;
      localStorage.setItem('sms_token', token);
      const userObj = { role: 'student', name: student.name };
      localStorage.setItem('sms_user', JSON.stringify(userObj));
      localStorage.setItem('sms_student', JSON.stringify(student));
      setLoggedInStudent(student);
      setCurrentUser(userObj);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      setLoginError(msg);
      return { success: false, message: msg };
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('sms_token');
    localStorage.removeItem('sms_user');
    localStorage.removeItem('sms_student');
    setCurrentUser(null);
    setLoggedInStudent(null);
    setLoginError('');
    setStudents([]);
    setStaff([]);
    setCourses([]);
    setStudentSubjects([]);
    setLeaveApplications([]);
    setMyLeaves([]);
  };

  // ─── Student CRUD ───────────────────────────────────────────────────────────
  const addStudent = async (student) => {
    try {
      const res = await api.post('/students', student);
      setStudents([...students, res.data]);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add student. Please try again.';
      console.error('addStudent error:', err);
      return { success: false, message: msg };
    }
  };

  const updateStudent = async (id, updatedData) => {
    try {
      const res = await api.put(`/students/${id}`, updatedData);
      setStudents(students.map(s => s._id === id || s.id === id ? res.data : s));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await api.delete(`/students/${id}`);
      setStudents(students.filter(s => s._id !== id && s.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ─── Staff CRUD ─────────────────────────────────────────────────────────────
  const addStaff = async (staffMember) => {
    try {
      const res = await api.post('/staff', staffMember);
      setStaff([...staff, res.data]);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add staff member. Please try again.';
      console.error('addStaff error:', err);
      return { success: false, message: msg };
    }
  };

  const deleteStaff = async (id) => {
    try {
      await api.delete(`/staff/${id}`);
      setStaff(staff.filter(s => s._id !== id && s.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ─── Course CRUD ────────────────────────────────────────────────────────────
  const addCourse = async (course) => {
    try {
      const res = await api.post('/courses', course);
      setCourses([...courses, res.data]);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteCourse = async (id) => {
    try {
      await api.delete(`/courses/${id}`);
      setCourses(courses.filter(c => c._id !== id && c.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ─── Subject CRUD ───────────────────────────────────────────────────────────
  const addSubject = async (subject) => {
    try {
      const res = await api.post('/subjects', subject);
      setStudentSubjects([...studentSubjects, res.data]);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteSubject = async (id) => {
    try {
      await api.delete(`/subjects/${id}`);
      setStudentSubjects(studentSubjects.filter(s => s._id !== id && s.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ─── Leave Applications ─────────────────────────────────────────────────────
  const applyLeave = async (data) => {
    try {
      const res = await api.post('/leaves', data);
      setMyLeaves(prev => [res.data, ...prev]);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit leave application.';
      return { success: false, message: msg };
    }
  };

  const fetchMyLeaves = async () => {
    try {
      const res = await api.get('/leaves/my');
      setMyLeaves(res.data);
    } catch (err) {
      console.error('fetchMyLeaves error:', err);
    }
  };

  const fetchAllLeaves = async () => {
    try {
      const res = await api.get('/leaves');
      setLeaveApplications(res.data);
    } catch (err) {
      console.error('fetchAllLeaves error:', err);
    }
  };

  const updateLeaveStatus = async (id, status) => {
    try {
      const res = await api.put(`/leaves/${id}/status`, { status });
      setLeaveApplications(prev =>
        prev.map(l => (l._id === id ? res.data : l))
      );
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update leave status.';
      return { success: false, message: msg };
    }
  };

  const deleteLeave = async (id) => {
    try {
      await api.delete(`/leaves/${id}`);
      setLeaveApplications(prev => prev.filter(l => l._id !== id));
    } catch (err) {
      console.error('deleteLeave error:', err);
    }
  };

  const value = {
    currentUser,
    loggedInStudent,
    loginError,
    loginUser,
    registerAdmin,
    loginStudent,
    logoutUser,
    students,
    staff,
    courses,
    studentSubjects,
    addStudent,
    updateStudent,
    deleteStudent,
    addStaff,
    deleteStaff,
    addCourse,
    deleteCourse,
    addSubject,
    deleteSubject,
    leaveApplications,
    myLeaves,
    applyLeave,
    fetchMyLeaves,
    fetchAllLeaves,
    updateLeaveStatus,
    deleteLeave,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
