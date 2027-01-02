import React, { useState, useEffect } from 'react';
import axios from 'axios';

import {
  FaBook,
  FaBoxes,
  FaBars,
  FaThLarge,
  FaExchangeAlt,
  FaBookOpen,
  FaGraduationCap,
  FaIdCard,
  FaFileAlt,
  FaUserCircle,
  FaPlus,
  FaWallet,
  FaTrash,
  FaPrint
} from 'react-icons/fa';

function App() {

  // =====================================================
  // STATES
  // =====================================================

  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [showEditStudentForm, setShowEditStudentForm] = useState(false);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [studentName, setStudentName] = useState('');
  const [studentCourse, setStudentCourse] = useState('');
  const [studentYear, setStudentYear] = useState('');

  const [selectedBookId, setSelectedBookId] = useState('');

  const [activeMenu, setActiveMenu] = useState('Dashboard');

  const [searchTerm, setSearchTerm] = useState('');

  const [editingStudentId, setEditingStudentId] = useState(null);
const [selectedCardStudent, setSelectedCardStudent] = useState('');
const [showCard, setShowCard] = useState(false);

  // =====================================================
  // BACKEND API
  // =====================================================

const API_URL = "https://library-management-system-mls1.onrender.com/api/books";
  const STUDENT_API_URL = "https://library-management-system-mls1.onrender.com/api/students";


  // =====================================================
  // GET BOOKS
  // =====================================================

  const fetchBooks = async () => {

    try {

      const response = await axios.get(API_URL);

      setBooks(response.data);

    } catch (error) {

      console.error(
        "Backend connect hot nahiye! Check if Java App is running.",
        error
      );

    }

  };


  // =====================================================
  // GET STUDENTS
  // =====================================================

  const fetchStudents = async () => {

    try {

      const response = await axios.get(STUDENT_API_URL);

      setStudents(response.data);

    } catch (error) {

      console.error(
        "Students fetch kartana problem ala.",
        error
      );

    }

  };


  // =====================================================
  // LOAD DATA
  // =====================================================

  useEffect(() => {

    fetchBooks();
    fetchStudents();

  }, []);


  // =====================================================
  // ADD STUDENT
  // =====================================================

  const handleAddStudent = async (e) => {

    e.preventDefault();

    if (!studentName || !studentCourse || !studentYear) {

      alert("Student Name, Course ani Year bhara!");

      return;

    }

    const newStudent = {

      studentName: studentName,
      course: studentCourse,
      year: studentYear

    };

    try {

      await axios.post(
        STUDENT_API_URL,
        newStudent
      );

      alert(
        "Student successfully database madhe save zala! 🎓"
      );

      setStudentName('');
      setStudentCourse('');
      setStudentYear('');
      setShowStudentForm(false);

      fetchStudents();

    } catch (error) {

      console.error(
        "Student save error:",
        error
      );

      alert(
        "Student save kartana problem ala. Backend check kara."
      );

    }

  };


  // =====================================================
  // EDIT STUDENT
  // =====================================================

  const handleEditStudent = (student) => {

    setEditingStudentId(student.id);

    setStudentName(student.studentName);
    setStudentCourse(student.course);
    setStudentYear(student.year);

    setShowStudentForm(false);
    setShowEditStudentForm(true);

  };


  // =====================================================
  // UPDATE STUDENT
  // =====================================================

  const handleUpdateStudent = async (e) => {

    e.preventDefault();

    if (!studentName || !studentCourse || !studentYear) {

      alert("Student Name, Course ani Year bhara!");

      return;

    }

    const updatedStudent = {

      studentName: studentName,
      course: studentCourse,
      year: studentYear

    };

    try {

      await axios.put(
        `https://library-management-system-mls1.onrender.com/api/students/${editingStudentId}`,
        updatedStudent
      );

      alert(
        "Student successfully update zala! 🎓"
      );

      setStudentName('');
      setStudentCourse('');
      setStudentYear('');

      setEditingStudentId(null);
      setShowEditStudentForm(false);

      fetchStudents();

    } catch (error) {

      console.error(
        "Student update error:",
        error
      );

      alert(
        "Student update kartana problem ala."
      );

    }

  };


  // =====================================================
  // CANCEL EDIT
  // =====================================================

  const handleCancelEdit = () => {

    setStudentName('');
    setStudentCourse('');
    setStudentYear('');

    setEditingStudentId(null);
    setShowEditStudentForm(false);

  };


  // =====================================================
  // DELETE STUDENT
  // =====================================================

  const handleDeleteStudent = async (id) => {

    const confirmDelete = window.confirm(
      "Ha student delete karaycha aahe ka?"
    );

    if (!confirmDelete) {

      return;

    }

    try {

      await axios.delete(
        `https://library-management-system-mls1.onrender.com/api/students/${id}`
      );

      alert(
        "Student successfully delete zala! 🗑️"
      );

      fetchStudents();

    } catch (error) {

      console.error(
        "Student delete error:",
        error
      );

      alert(
        "Student delete kartana problem ala."
      );

    }

  };


  // =====================================================
  // ADD BOOK
  // =====================================================

  const handleAddBook = async (e) => {

    e.preventDefault();

    if (!title || !author || !isbn) {

      alert(
        "Krupa karun sarv mahiti bhara!"
      );

      return;

    }

    const newBook = {

      title: title,
      author: author,
      isbn: isbn,
      quantity: parseInt(quantity)

    };

    try {

      await axios.post(
        API_URL,
        newBook
      );

      alert(
        "Pustak successfully database madhe save jhale! 📚"
      );

      setTitle('');
      setAuthor('');
      setIsbn('');
      setQuantity(1);

      setShowForm(false);

      fetchBooks();

    } catch (error) {

      console.error(
        "Book save error:",
        error
      );

      alert(
        "Book save kartana problem ala. Backend check kara."
      );

    }

  };


  // =====================================================
  // DELETE BOOK
  // =====================================================

  const handleDeleteBook = async (id) => {

    const book = books.find(
      (item) => item.id === id
    );

    if (!book) {

      alert("Book sapadla nahi!");

      return;

    }

    const confirmDelete = window.confirm(
      `"${book.title}" book delete karaycha aahe ka?`
    );

    if (!confirmDelete) {

      return;

    }

    try {

      await axios.delete(
        `${API_URL}/${id}`
      );

      alert(
        "Book successfully delete zala! 🗑️"
      );

      fetchBooks();

    } catch (error) {

      console.error(
        "Book delete error:",
        error
      );

      alert(
        "Book delete kartana problem ala. Backend check kara."
      );

    }

  };


  // =====================================================
  // ISSUE BOOK
  // =====================================================

  const handleIssueBook = async () => {

    if (!studentName || !selectedBookId) {

      alert(
        "Student name ani book select kara!"
      );

      return;

    }

    const selectedBook = books.find(
      (book) =>
        book.id === Number(selectedBookId)
    );

    if (!selectedBook) {

      alert(
        "Book sapadla nahi!"
      );

      return;

    }

    const issueData = {

      studentName: studentName,
      bookId: selectedBook.id,
      bookTitle: selectedBook.title

    };

    try {

      await axios.post(
        "https://library-management-system-mls1.onrender.com/api/issues",
        issueData
      );

      alert(
        "Book successfully issue jhale! 📚"
      );

      fetchBooks();

      setStudentName('');
      setSelectedBookId('');

    } catch (error) {

      console.error(
        "Issue error:",
        error
      );

      if (error.response) {

        alert(
          "Issue Error: " +
          (
            error.response.data?.message ||
            error.response.data ||
            "Backend error"
          )
        );

      } else {

        alert(
          "Backend connect hot nahiye."
        );

      }

    }

  };


  // =====================================================
  // RETURN BOOK
  // =====================================================

  const handleReturnBook = async () => {

    if (!studentName || !selectedBookId) {

      alert(
        "Student name ani book select kara!"
      );

      return;

    }

    try {

      await axios.put(
        `https://library-management-system-mls1.onrender.com
/api/issues/return?studentName=${encodeURIComponent(studentName)}&bookId=${selectedBookId}`
      );

      alert(
        "Book successfully return jhale! 📚"
      );

      fetchBooks();

      setStudentName('');
      setSelectedBookId('');

    } catch (error) {

      console.error(
        "Return error:",
        error
      );

      if (error.response) {

        alert(
          "Return Error: " +
          (
            error.response.data?.message ||
            error.response.data ||
            "Backend error"
          )
        );

      } else {

        alert(
          "Backend connect hot nahiye."
        );

      }

    }

  };


  // =====================================================
  // COUNTS
  // =====================================================

  const totalBooksCount = books.length;

  const totalCopiesCount = books.reduce(
    (sum, book) =>
      sum + Number(book.quantity || 0),
    0
  );

  const totalStudentsCount = students.length;


  // =====================================================
  // MENU CLICK
  // =====================================================

  const handleMenuClick = (menuName) => {

    setActiveMenu(menuName);

  };


  // =====================================================
  // UI
  // =====================================================

  return (

    <div
      className="container-fluid p-0 d-flex flex-column vh-100 bg-light"
      style={{ fontFamily: 'sans-serif' }}
    >

      {/* HEADER */}

      <nav
        className="navbar navbar-expand-lg bg-white shadow-sm px-3 border-bottom py-2"
        style={{ minHeight: '76px' }}
      >

        <div className="d-flex align-items-center w-100 justify-content-between">

          <div className="d-flex align-items-center">

            <button
              className="btn text-secondary me-3 fs-5"
              type="button"
            >

              <FaBars />

            </button>

            <span
              className="navbar-brand text-primary fw-bold fs-4 d-flex align-items-center mb-0"
            >

              <FaBookOpen className="me-2 text-info" />

              LibraryDesk

            </span>

          </div>


          <div className="text-secondary fw-semibold d-flex align-items-center">

            <FaUserCircle
              className="me-2 fs-4 text-primary"
            />

            Demo

            <span className="ms-1 fs-6">
              ▼
            </span>

          </div>

        </div>

      </nav>


      {/* MAIN AREA */}

      <div className="d-flex flex-grow-1 overflow-hidden">


        {/* SIDEBAR */}

        <div
          className="bg-white border-end d-flex flex-column"
          style={{
            width: '240px',
            minWidth: '240px',
            height: '100%',
            overflowY: 'auto'
          }}
        >

          <div className="py-3 px-2">

            <div className="nav flex-column">

              <span
                className="text-muted small fw-bold px-3 mb-3"
              >
                LIBRARY
              </span>


              {/* Dashboard */}

              <button
                type="button"
                onClick={() =>
                  handleMenuClick('Dashboard')
                }
                className={`nav-link text-start px-3 py-2 mb-2 d-flex align-items-center border-0 w-100 ${
                  activeMenu === 'Dashboard'
                    ? 'text-primary fw-semibold bg-light rounded'
                    : 'text-secondary bg-transparent'
                }`}
              >

                <FaThLarge className="me-3" />

                Dashboard

              </button>


              {/* Circulation */}

              <button
                type="button"
                onClick={() =>
                  handleMenuClick('Circulation')
                }
                className={`nav-link text-start px-3 py-2 mb-2 d-flex align-items-center border-0 w-100 ${
                  activeMenu === 'Circulation'
                    ? 'text-primary fw-semibold bg-light rounded'
                    : 'text-secondary bg-transparent'
                }`}
              >

                <FaExchangeAlt className="me-3" />

                Circulation

              </button>


              {/* Inventory */}

              <button
                type="button"
                onClick={() =>
                  handleMenuClick('Inventory')
                }
                className={`nav-link text-start px-3 py-2 mb-2 d-flex align-items-center border-0 w-100 ${
                  activeMenu === 'Inventory'
                    ? 'text-primary fw-semibold bg-light rounded'
                    : 'text-secondary bg-transparent'
                }`}
              >

                <FaBoxes className="me-3" />

                Inventory

              </button>


              {/* Catalog */}

              <button
                type="button"
                onClick={() =>
                  handleMenuClick('Catalog')
                }
                className={`nav-link text-start px-3 py-2 mb-2 d-flex align-items-center border-0 w-100 ${
                  activeMenu === 'Catalog'
                    ? 'text-primary fw-semibold bg-light rounded'
                    : 'text-secondary bg-transparent'
                }`}
              >

                <FaBook className="me-3" />

                Catalog

              </button>


              {/* Academics */}

              <button
                type="button"
                onClick={() =>
                  handleMenuClick('Academics')
                }
                className={`nav-link text-start px-3 py-2 mb-2 d-flex align-items-center border-0 w-100 ${
                  activeMenu === 'Academics'
                    ? 'text-primary fw-semibold bg-light rounded'
                    : 'text-secondary bg-transparent'
                }`}
              >

                <FaGraduationCap className="me-3" />

                Academics

              </button>


              {/* Cards & Designs */}

              <button
                type="button"
                onClick={() =>
                  handleMenuClick('Cards & Designs')
                }
                className={`nav-link text-start px-3 py-2 mb-2 d-flex align-items-center border-0 w-100 ${
                  activeMenu === 'Cards & Designs'
                    ? 'text-primary fw-semibold bg-light rounded'
                    : 'text-secondary bg-transparent'
                }`}
              >

                <FaIdCard className="me-3" />

                Cards & Designs

              </button>


              {/* Reports */}

              <button
                type="button"
                onClick={() =>
                  handleMenuClick('Reports')
                }
                className={`nav-link text-start px-3 py-2 mb-2 d-flex align-items-center border-0 w-100 ${
                  activeMenu === 'Reports'
                    ? 'text-primary fw-semibold bg-light rounded'
                    : 'text-secondary bg-transparent'
                }`}
              >

                <FaFileAlt className="me-3" />

                Reports

              </button>


              {/* Subscription */}

              <button
                type="button"
                onClick={() =>
                  handleMenuClick('Subscription')
                }
                className={`nav-link text-start px-3 py-2 mb-2 d-flex align-items-center border-0 w-100 ${
                  activeMenu === 'Subscription'
                    ? 'text-primary fw-semibold bg-light rounded'
                    : 'text-secondary bg-transparent'
                }`}
              >

                <FaWallet className="me-3" />

                Subscription

              </button>

            </div>

          </div>


          <div
            className="mt-auto px-3 py-3 border-top text-muted small text-center"
          >

            Subscription Active

          </div>

        </div>


        {/* MAIN CONTENT */}

        <div className="flex-grow-1 p-4 overflow-auto">


          {/* PAGE HEADING */}

          <div className="mb-4">

            <h4 className="fw-bold text-dark mb-1">
              {activeMenu}
            </h4>

            <p className="text-muted mb-0">
              Manage your library easily.
            </p>

          </div>


          {/* =====================================================
              DASHBOARD
          ===================================================== */}

          {activeMenu === 'Dashboard' && (

            <>

              <div className="row g-3 mb-4">

                <div className="col-md-3">

                  <button
                    type="button"
                    className="btn btn-primary w-100 py-2 fw-semibold d-flex align-items-center justify-content-center"
                    onClick={() =>
                      setShowForm(!showForm)
                    }
                  >

                    <FaPlus className="me-2" />

                    {showForm
                      ? "Close Form"
                      : "Add New Book"
                    }

                  </button>

                </div>

              </div>


              {/* ADD BOOK FORM */}

              {showForm && (

                <div
                  className="card border-0 shadow-sm p-4 mb-4 bg-white rounded"
                >

                  <h5 className="fw-bold text-secondary mb-3">

                    📚 Add New Book to Library Database

                  </h5>

                  <form onSubmit={handleAddBook}>

                    <div className="row g-3">

                      <div className="col-md-4">

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Book Title"
                          value={title}
                          onChange={(e) =>
                            setTitle(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-md-3">

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Author"
                          value={author}
                          onChange={(e) =>
                            setAuthor(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-md-3">

                        <input
                          type="text"
                          className="form-control"
                          placeholder="ISBN Number"
                          value={isbn}
                          onChange={(e) =>
                            setIsbn(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-md-2">

                        <input
                          type="number"
                          className="form-control"
                          min="1"
                          value={quantity}
                          onChange={(e) =>
                            setQuantity(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-12 mt-3 text-end">

                        <button
                          type="submit"
                          className="btn btn-success px-4 py-2 fw-semibold"
                        >

                          Save Book to Database

                        </button>

                      </div>

                    </div>

                  </form>

                </div>

              )}


              {/* SYSTEM OVERVIEW */}

              <h5
                className="text-secondary mb-3 d-flex align-items-center fw-semibold"
              >

                <FaThLarge className="me-2 text-primary" />

                System Overview

              </h5>


              <div className="row g-3 mb-4">

                <div className="col-md-3">

                  <div
                    className="card border-0 shadow-sm p-3 border-start border-primary border-4 rounded d-flex flex-row align-items-center justify-content-between"
                  >

                    <div>

                      <h3 className="fw-bold m-0 text-dark">
                        {totalBooksCount}
                      </h3>

                      <span className="text-muted small fw-semibold">
                        BOOKS
                      </span>

                    </div>

                    <div className="fs-3 text-primary">
                      <FaBook />
                    </div>

                  </div>

                </div>


                <div className="col-md-3">

                  <div
                    className="card border-0 shadow-sm p-3 border-start border-info border-4 rounded d-flex flex-row align-items-center justify-content-between"
                  >

                    <div>

                      <h3 className="fw-bold m-0 text-dark">
                        {totalCopiesCount}
                      </h3>

                      <span className="text-muted small fw-semibold">
                        COPIES
                      </span>

                    </div>

                    <div className="fs-3 text-info">
                      <FaBoxes />
                    </div>

                  </div>

                </div>


                <div className="col-md-3">

                  <div
                    className="card border-0 shadow-sm p-3 border-start border-success border-4 rounded d-flex flex-row align-items-center justify-content-between"
                  >

                    <div>

                      <h3 className="fw-bold m-0 text-dark">
                        {totalStudentsCount}
                      </h3>

                      <span className="text-muted small fw-semibold">
                        STUDENTS
                      </span>

                    </div>

                    <div className="fs-3 text-success">
                      <FaGraduationCap />
                    </div>

                  </div>

                </div>

              </div>


              {/* INVENTORY */}

              <div
                className="card border-0 shadow-sm p-4 bg-white rounded mt-4"
              >

                <h5 className="fw-bold text-secondary mb-3">

                  📋 Current Inventory Catalog

                </h5>


                {books.length === 0 ? (

                  <p className="text-muted m-0">

                    Library madhe ajun ekhi pustak nahiye.

                  </p>

                ) : (

                  <div className="table-responsive">

                    <table
                      className="table table-hover align-middle m-0"
                    >

                      <thead className="table-light">

                        <tr>

                          <th>ID</th>
                          <th>Title</th>
                          <th>Author</th>
                          <th>ISBN</th>
                          <th>Available Copies</th>
                          <th>Actions</th>

                        </tr>

                      </thead>

                      <tbody>

                        {books.map((book) => (

                          <tr key={book.id}>

                            <td>
                              {book.id}
                            </td>

                            <td className="fw-semibold text-primary">
                              {book.title}
                            </td>

                            <td>
                              {book.author}
                            </td>

                            <td>

                              <code className="text-muted">
                                {book.isbn}
                              </code>

                            </td>

                            <td>

                              <span className="badge bg-secondary px-2 py-2">
                                {book.quantity}
                              </span>

                            </td>

                            <td>

                              <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                onClick={() =>
                                  handleDeleteBook(book.id)
                                }
                              >

                                <FaTrash className="me-1" />

                                Delete

                              </button>

                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>

                )}

              </div>

            </>

          )}


          {/* =====================================================
              CATALOG
          ===================================================== */}

          {activeMenu === 'Catalog' && (

            <div className="card border-0 shadow-sm bg-white p-4">

              <div className="mb-4">

                <h4 className="fw-bold text-dark mb-1">
                  Book Catalog
                </h4>

                <p className="text-muted mb-0">
                  Search and view all books in the library.
                </p>

              </div>


              <div className="mb-4">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search book by title, author or ISBN..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                />

              </div>


              {books.length === 0 ? (

                <p className="text-muted">
                  No books available.
                </p>

              ) : (

                <div className="table-responsive">

                  <table
                    className="table table-hover align-middle"
                  >

                    <thead className="table-light">

                      <tr>

                        <th>ID</th>
                        <th>Book Title</th>
                        <th>Author</th>
                        <th>ISBN</th>
                        <th>Available Copies</th>
                        <th>Actions</th>

                      </tr>

                    </thead>


                    <tbody>

                      {books
                        .filter((book) =>
                          String(book.title)
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()) ||

                          String(book.author)
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()) ||

                          String(book.isbn)
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase())
                        )
                        .map((book) => (

                          <tr key={book.id}>

                            <td>
                              {book.id}
                            </td>

                            <td className="fw-semibold text-primary">
                              {book.title}
                            </td>

                            <td>
                              {book.author}
                            </td>

                            <td>

                              <code className="text-muted">
                                {book.isbn}
                              </code>

                            </td>

                            <td>

                              <span className="badge bg-secondary">
                                {book.quantity}
                              </span>

                            </td>

                            <td>

                              <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                onClick={() =>
                                  handleDeleteBook(book.id)
                                }
                              >

                                <FaTrash className="me-1" />

                                Delete

                              </button>

                            </td>

                          </tr>

                        ))}

                    </tbody>

                  </table>

                </div>

              )}

            </div>

          )}


          {/* =====================================================
              ACADEMICS
          ===================================================== */}

          {activeMenu === 'Academics' && (

            <div className="card border-0 shadow-sm bg-white p-4">

              <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                  <h4 className="fw-bold text-dark mb-1">
                    Academic Records
                  </h4>

                  <p className="text-muted mb-0">
                    Manage student academic information easily.
                  </p>

                </div>


                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {

                    setShowStudentForm(!showStudentForm);

                    setShowEditStudentForm(false);

                    setStudentName('');
                    setStudentCourse('');
                    setStudentYear('');

                  }}
                >

                  <FaPlus className="me-2" />

                  {showStudentForm
                    ? "Close Form"
                    : "Add Student"
                  }

                </button>

              </div>


              {/* ADD STUDENT FORM */}

              {showStudentForm && (

                <div
                  className="card border-0 shadow-sm p-4 mb-4 bg-light"
                >

                  <h5 className="fw-bold text-secondary mb-3">

                    🎓 Add New Student

                  </h5>


                  <form onSubmit={handleAddStudent}>

                    <div className="row g-3">

                      <div className="col-md-4">

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Student Name"
                          value={studentName}
                          onChange={(e) =>
                            setStudentName(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-md-4">

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Course"
                          value={studentCourse}
                          onChange={(e) =>
                            setStudentCourse(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-md-4">

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Year"
                          value={studentYear}
                          onChange={(e) =>
                            setStudentYear(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-12 text-end">

                        <button
                          type="submit"
                          className="btn btn-success px-4"
                        >

                          Save Student

                        </button>

                      </div>

                    </div>

                  </form>

                </div>

              )}


              {/* EDIT STUDENT FORM */}

              {showEditStudentForm && (

                <div
                  className="card border-0 shadow-sm p-4 mb-4"
                  style={{
                    backgroundColor: '#fff8e1'
                  }}
                >

                  <div className="d-flex justify-content-between align-items-center mb-3">

                    <h5 className="fw-bold text-dark mb-0">

                      ✏️ Edit Student

                    </h5>

                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={handleCancelEdit}
                    >

                      Cancel

                    </button>

                  </div>


                  <form onSubmit={handleUpdateStudent}>

                    <div className="row g-3">

                      <div className="col-md-4">

                        <label className="form-label fw-semibold">
                          Student Name
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          value={studentName}
                          onChange={(e) =>
                            setStudentName(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-md-4">

                        <label className="form-label fw-semibold">
                          Course
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          value={studentCourse}
                          onChange={(e) =>
                            setStudentCourse(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-md-4">

                        <label className="form-label fw-semibold">
                          Year
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          value={studentYear}
                          onChange={(e) =>
                            setStudentYear(e.target.value)
                          }
                          required
                        />

                      </div>


                      <div className="col-12 text-end">

                        <button
                          type="submit"
                          className="btn btn-warning px-4 fw-semibold"
                        >

                          Update Student

                        </button>

                      </div>

                    </div>

                  </form>

                </div>

              )}


              {/* STUDENT SUMMARY */}

              <div className="row g-3 mb-4">

                <div className="col-md-4">

                  <div className="border rounded p-3">

                    <h6 className="text-muted">
                      Total Students
                    </h6>

                    <h3 className="fw-bold text-primary">
                      {totalStudentsCount}
                    </h3>

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="border rounded p-3">

                    <h6 className="text-muted">
                      Active Students
                    </h6>

                    <h3 className="fw-bold text-success">
                      {totalStudentsCount}
                    </h3>

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="border rounded p-3">

                    <h6 className="text-muted">
                      Academic Records
                    </h6>

                    <h3 className="fw-bold text-info">
                      {totalStudentsCount}
                    </h3>

                  </div>

                </div>

              </div>


              {/* STUDENT TABLE */}

              <div className="table-responsive">

                <table
                  className="table table-hover align-middle"
                >

                  <thead className="table-light">

                    <tr>

                      <th>Student ID</th>
                      <th>Student Name</th>
                      <th>Course</th>
                      <th>Year</th>
                      <th>Status</th>
                      <th>Actions</th>

                    </tr>

                  </thead>


                  <tbody>

                    {students.length === 0 ? (

                      <tr>

                        <td
                          colSpan="6"
                          className="text-center text-muted py-4"
                        >

                          No academic records available.

                        </td>

                      </tr>

                    ) : (

                      students.map((student) => (

                        <tr key={student.id}>

                          <td>
                            {student.id}
                          </td>

                          <td className="fw-semibold text-primary">
                            {student.studentName}
                          </td>

                          <td>
                            {student.course}
                          </td>

                          <td>
                            {student.year}
                          </td>

                          <td>

                            <span className="badge bg-success">
                              Active
                            </span>

                          </td>

                          <td>

                            <button
                              type="button"
                              className="btn btn-sm btn-warning me-2"
                              onClick={() =>
                                handleEditStudent(student)
                              }
                            >

                              Edit

                            </button>


                            <button
                              type="button"
                              className="btn btn-sm btn-danger"
                              onClick={() =>
                                handleDeleteStudent(student.id)
                              }
                            >

                              Delete

                            </button>

                          </td>

                        </tr>

                      ))

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}


          {/* =====================================================
              INVENTORY
          ===================================================== */}

          {activeMenu === 'Inventory' && (

            <div className="card border-0 shadow-sm bg-white p-4">

              <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                  <h4 className="fw-bold text-dark mb-1">
                    Inventory
                  </h4>

                  <p className="text-muted mb-0">
                    Manage all books in your library.
                  </p>

                </div>


                <button
                  className="btn btn-primary"
                  onClick={() => {

                    setActiveMenu('Dashboard');
                    setShowForm(true);

                  }}
                >

                  <FaPlus className="me-2" />

                  Add New Book

                </button>

              </div>


              <div className="mb-4">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search books..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                />

              </div>


              {books.length === 0 ? (

                <p className="text-muted">
                  No books available.
                </p>

              ) : (

                <div className="table-responsive">

                  <table
                    className="table table-hover align-middle"
                  >

                    <thead className="table-light">

                      <tr>

                        <th>ID</th>
                        <th>Book Title</th>
                        <th>Author</th>
                        <th>ISBN</th>
                        <th>Available Copies</th>
                        <th>Actions</th>

                      </tr>

                    </thead>


                    <tbody>

                      {books
                        .filter((book) =>
                          String(book.title)
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()) ||

                          String(book.author)
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()) ||

                          String(book.isbn)
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase())
                        )
                        .map((book) => (

                          <tr key={book.id}>

                            <td>
                              {book.id}
                            </td>

                            <td className="fw-semibold text-primary">
                              {book.title}
                            </td>

                            <td>
                              {book.author}
                            </td>

                            <td>
                              {book.isbn}
                            </td>

                            <td>

                              <span className="badge bg-secondary">
                                {book.quantity}
                              </span>

                            </td>

                            <td>

                              <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                onClick={() =>
                                  handleDeleteBook(book.id)
                                }
                              >

                                <FaTrash className="me-1" />

                                Delete

                              </button>

                            </td>

                          </tr>

                        ))}

                    </tbody>

                  </table>

                </div>

              )}

            </div>

          )}


          {/* =====================================================
              CIRCULATION
          ===================================================== */}

          {activeMenu === 'Circulation' && (

            <div className="card border-0 shadow-sm bg-white p-4">

              <div className="mb-4">

                <h4 className="fw-bold text-dark mb-1">
                  Circulation
                </h4>

                <p className="text-muted mb-0">
                  Issue and return books.
                </p>

              </div>


              <div className="row g-4">


                {/* ISSUE BOOK */}

                <div className="col-md-6">

                  <div className="card border shadow-sm h-100">

                    <div className="card-body p-4">

                      <h5 className="fw-bold mb-3">
                        Issue Book
                      </h5>


                      <label className="form-label">
                        Student Name
                      </label>

                      <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Enter student name"
                        value={studentName}
                        onChange={(e) =>
                          setStudentName(e.target.value)
                        }
                      />


                      <label className="form-label">
                        Book Title
                      </label>


                      <select
                        className="form-select mb-3"
                        value={selectedBookId}
                        onChange={(e) =>
                          setSelectedBookId(e.target.value)
                        }
                      >

                        <option value="">
                          Select book
                        </option>

                        {books.map((book) => (

                          <option
                            key={book.id}
                            value={book.id}
                            disabled={Number(book.quantity) <= 0}
                          >

                            {book.title}
                            {" "}
                            ({book.quantity} available)

                          </option>

                        ))}

                      </select>


                      <button
                        className="btn btn-primary"
                        onClick={handleIssueBook}
                      >

                        Issue Book

                      </button>

                    </div>

                  </div>

                </div>


                {/* RETURN BOOK */}

                <div className="col-md-6">

                  <div className="card border shadow-sm h-100">

                    <div className="card-body p-4">

                      <h5 className="fw-bold mb-3">
                        Return Book
                      </h5>


                      <label className="form-label">
                        Student Name
                      </label>


                      <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Enter student name"
                        value={studentName}
                        onChange={(e) =>
                          setStudentName(e.target.value)
                        }
                      />


                      <label className="form-label">
                        Book Title
                      </label>


                      <select
                        className="form-select mb-3"
                        value={selectedBookId}
                        onChange={(e) =>
                          setSelectedBookId(e.target.value)
                        }
                      >

                        <option value="">
                          Select book
                        </option>

                        {books.map((book) => (

                          <option
                            key={book.id}
                            value={book.id}
                          >

                            {book.title}

                          </option>

                        ))}

                      </select>


                      <button
                        className="btn btn-success"
                        onClick={handleReturnBook}
                      >

                        Return Book

                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          )}


          {/* =====================================================
              CARDS & DESIGNS
          ===================================================== */}

          {activeMenu === 'Cards & Designs' && (

  <div>

    <div className="mb-4">
      <h4 className="fw-bold text-dark mb-1">
        Cards & Designs
      </h4>

      <p className="text-muted mb-0">
        Create and print student library ID cards.
      </p>
    </div>

    <div className="card border-0 shadow-sm bg-white p-4 mb-4">

      <div className="d-flex align-items-center mb-4">

        <div className="bg-primary text-white rounded p-3 me-3">
          <FaIdCard className="fs-4" />
        </div>

        <div>
          <h5 className="fw-bold mb-1">
            Student ID Card Generator
          </h5>

          <p className="text-muted mb-0">
            Select a student to generate their library card.
          </p>
        </div>

      </div>

      <div className="row g-3 align-items-end">

        <div className="col-md-8">

          <label className="form-label fw-semibold">
            Select Student
          </label>

          <select
            className="form-select"
            value={selectedCardStudent}
            onChange={(e) => {
              setSelectedCardStudent(e.target.value);
              setShowCard(false);
            }}
          >

            <option value="">
              Select student
            </option>

            {students.map((student) => (

              <option
                key={student.id}
                value={student.id}
              >
                {student.studentName}
                {" - "}
                {student.course}
                {" - Year "}
                {student.year}
              </option>

            ))}

          </select>

        </div>

        <div className="col-md-4">

          <button
            type="button"
            className="btn btn-primary w-100"
            disabled={!selectedCardStudent}
            onClick={() => setShowCard(true)}
          >
            <FaIdCard className="me-2" />
            Generate ID Card
          </button>

        </div>

      </div>

    </div>

    {students.length === 0 && (

      <div className="alert alert-warning">
        No students available. Please add a student from
        <strong> Academics </strong>
        first.
      </div>

    )}

    {showCard && selectedCardStudent && (

      <div className="card border-0 shadow-sm bg-white p-4">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>
            <h5 className="fw-bold mb-1">
              Generated Library Card
            </h5>

            <p className="text-muted mb-0">
              Student library identification card
            </p>
          </div>

          <button
            type="button"
            className="btn btn-success"
            onClick={() => window.print()}
          >
            <FaPrint className="me-2" />
            Print Card
          </button>

        </div>

        {students
          .filter(
            (student) =>
              String(student.id) ===
              String(selectedCardStudent)
          )
          .map((student) => (

            <div
              key={student.id}
              className="d-flex justify-content-center"
            >

              <div
                className="border rounded-4 shadow"
                style={{
                  width: '430px',
                  minHeight: '270px',
                  background:
                    'linear-gradient(135deg, #0d6efd, #0dcaf0)',
                  color: 'white',
                  padding: '25px',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >

                <div
                  className="text-center border-bottom pb-3 mb-3"
                  style={{
                    borderColor:
                      'rgba(255,255,255,0.5)'
                  }}
                >

                  <div className="fs-3 fw-bold">

                    <FaBookOpen className="me-2" />

                    LibraryDesk

                  </div>

                  <div className="small">
                    LIBRARY MEMBERSHIP CARD
                  </div>

                </div>

                <div className="d-flex align-items-center">

                  <div
                    className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center me-4"
                    style={{
                      width: '75px',
                      height: '75px',
                      flexShrink: 0
                    }}
                  >

                    <FaUserCircle
                      style={{
                        fontSize: '55px'
                      }}
                    />

                  </div>

                  <div>

                    <h5 className="fw-bold mb-2">
                      {student.studentName}
                    </h5>

                    <div className="small mb-1">
                      <strong>Student ID:</strong>{" "}
                      {student.id}
                    </div>

                    <div className="small mb-1">
                      <strong>Course:</strong>{" "}
                      {student.course}
                    </div>

                    <div className="small">
                      <strong>Year:</strong>{" "}
                      {student.year}
                    </div>

                  </div>

                </div>

                <div
                  className="position-absolute bottom-0 start-0 end-0 px-4 py-2"
                  style={{
                    background:
                      'rgba(0,0,0,0.18)'
                  }}
                >

                  <div className="d-flex justify-content-between small">

                    <span>
                      Valid Library Member
                    </span>

                    <span>
                      LibraryDesk v1.0
                    </span>

                  </div>

                </div>

              </div>

            </div>

          ))}

      </div>

    )}

  </div>

)}


          {/* =====================================================
              REPORTS
          ===================================================== */}

          {activeMenu === 'Reports' && (

            <div>

              <div className="mb-4">

                <h4 className="fw-bold text-dark mb-1">
                  Library Reports
                </h4>

                <p className="text-muted mb-0">
                  View library statistics, inventory status and student information.
                </p>

              </div>


              {/* STATISTICS */}

              <div className="row g-3 mb-4">

                <div className="col-md-4">

                  <div className="card border-0 shadow-sm p-4 bg-white h-100">

                    <div className="d-flex justify-content-between align-items-center">

                      <div>

                        <p className="text-muted mb-1">
                          Total Books
                        </p>

                        <h2 className="fw-bold text-primary mb-0">
                          {totalBooksCount}
                        </h2>

                        <small className="text-muted">
                          Different book titles
                        </small>

                      </div>

                      <div className="fs-1 text-primary">
                        <FaBook />
                      </div>

                    </div>

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="card border-0 shadow-sm p-4 bg-white h-100">

                    <div className="d-flex justify-content-between align-items-center">

                      <div>

                        <p className="text-muted mb-1">
                          Total Available Copies
                        </p>

                        <h2 className="fw-bold text-info mb-0">
                          {totalCopiesCount}
                        </h2>

                        <small className="text-muted">
                          Currently available
                        </small>

                      </div>

                      <div className="fs-1 text-info">
                        <FaBoxes />
                      </div>

                    </div>

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="card border-0 shadow-sm p-4 bg-white h-100">

                    <div className="d-flex justify-content-between align-items-center">

                      <div>

                        <p className="text-muted mb-1">
                          Total Students
                        </p>

                        <h2 className="fw-bold text-success mb-0">
                          {totalStudentsCount}
                        </h2>

                        <small className="text-muted">
                          Registered students
                        </small>

                      </div>

                      <div className="fs-1 text-success">
                        <FaGraduationCap />
                      </div>

                    </div>

                  </div>

                </div>

              </div>


              {/* LIBRARY OVERVIEW */}

              <div className="card border-0 shadow-sm bg-white p-4 mb-4">

                <h5 className="fw-bold text-dark mb-4">
                  📊 Library Overview
                </h5>


                <div className="row g-4">

                  <div className="col-md-4">

                    <div className="border rounded p-3">

                      <div className="d-flex justify-content-between mb-2">

                        <span className="text-muted">
                          Book Collection
                        </span>

                        <strong className="text-primary">
                          {totalBooksCount}
                        </strong>

                      </div>

                      <div
                        className="progress"
                        style={{ height: '8px' }}
                      >

                        <div
                          className="progress-bar bg-primary"
                          style={{
                            width: `${Math.min(totalBooksCount * 10, 100)}%`
                          }}
                        ></div>

                      </div>

                    </div>

                  </div>


                  <div className="col-md-4">

                    <div className="border rounded p-3">

                      <div className="d-flex justify-content-between mb-2">

                        <span className="text-muted">
                          Available Copies
                        </span>

                        <strong className="text-info">
                          {totalCopiesCount}
                        </strong>

                      </div>

                      <div
                        className="progress"
                        style={{ height: '8px' }}
                      >

                        <div
                          className="progress-bar bg-info"
                          style={{
                            width: `${Math.min(totalCopiesCount * 5, 100)}%`
                          }}
                        ></div>

                      </div>

                    </div>

                  </div>


                  <div className="col-md-4">

                    <div className="border rounded p-3">

                      <div className="d-flex justify-content-between mb-2">

                        <span className="text-muted">
                          Student Records
                        </span>

                        <strong className="text-success">
                          {totalStudentsCount}
                        </strong>

                      </div>

                      <div
                        className="progress"
                        style={{ height: '8px' }}
                      >

                        <div
                          className="progress-bar bg-success"
                          style={{
                            width: `${Math.min(totalStudentsCount * 10, 100)}%`
                          }}
                        ></div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>


              {/* INVENTORY REPORT */}

              <div className="card border-0 shadow-sm bg-white p-4 mb-4">

                <div className="d-flex justify-content-between align-items-center mb-3">

                  <div>

                    <h5 className="fw-bold text-dark mb-1">
                      📚 Inventory Report
                    </h5>

                    <p className="text-muted mb-0">
                      Current availability of books in the library.
                    </p>

                  </div>

                  <span className="badge bg-primary px-3 py-2">
                    {totalBooksCount} Books
                  </span>

                </div>


                <div className="table-responsive">

                  <table className="table table-hover align-middle mb-0">

                    <thead className="table-light">

                      <tr>

                        <th>ID</th>
                        <th>Book Title</th>
                        <th>Author</th>
                        <th>ISBN</th>
                        <th>Copies</th>
                        <th>Status</th>

                      </tr>

                    </thead>


                    <tbody>

                      {books.length === 0 ? (

                        <tr>

                          <td
                            colSpan="6"
                            className="text-center text-muted py-4"
                          >

                            No books available.

                          </td>

                        </tr>

                      ) : (

                        books.map((book) => (

                          <tr key={book.id}>

                            <td>
                              {book.id}
                            </td>

                            <td className="fw-semibold text-primary">
                              {book.title}
                            </td>

                            <td>
                              {book.author}
                            </td>

                            <td>

                              <code>
                                {book.isbn}
                              </code>

                            </td>

                            <td>

                              <span className="badge bg-secondary">
                                {book.quantity}
                              </span>

                            </td>

                            <td>

                              {Number(book.quantity) > 0 ? (

                                <span className="badge bg-success">
                                  Available
                                </span>

                              ) : (

                                <span className="badge bg-danger">
                                  Out of Stock
                                </span>

                              )}

                            </td>

                          </tr>

                        ))

                      )}

                    </tbody>

                  </table>

                </div>

              </div>


              {/* STUDENT REPORT */}

              <div className="card border-0 shadow-sm bg-white p-4">

                <h5 className="fw-bold text-dark mb-3">
                  🎓 Student Report
                </h5>


                <div className="table-responsive">

                  <table className="table table-hover align-middle mb-0">

                    <thead className="table-light">

                      <tr>

                        <th>Student ID</th>
                        <th>Student Name</th>
                        <th>Course</th>
                        <th>Year</th>
                        <th>Status</th>

                      </tr>

                    </thead>


                    <tbody>

                      {students.length === 0 ? (

                        <tr>

                          <td
                            colSpan="5"
                            className="text-center text-muted py-4"
                          >

                            No student records available.

                          </td>

                        </tr>

                      ) : (

                        students.map((student) => (

                          <tr key={student.id}>

                            <td>
                              {student.id}
                            </td>

                            <td className="fw-semibold text-primary">
                              {student.studentName}
                            </td>

                            <td>
                              {student.course}
                            </td>

                            <td>
                              {student.year}
                            </td>

                            <td>

                              <span className="badge bg-success">
                                Active
                              </span>

                            </td>

                          </tr>

                        ))

                      )}

                    </tbody>

                  </table>

                </div>

              </div>

            </div>

          )}


          {/* =====================================================
              SUBSCRIPTION
          ===================================================== */}

          {activeMenu === 'Subscription' && (

            <div>

              <div className="mb-4">

                <h4 className="fw-bold text-dark mb-1">
                  Subscription
                </h4>

                <p className="text-muted mb-0">
                  Manage your LibraryDesk subscription and plan details.
                </p>

              </div>


              {/* CURRENT PLAN */}

              <div className="card border-0 shadow-sm bg-white p-4 mb-4">

                <div className="row align-items-center">

                  <div className="col-md-8">

                    <div className="d-flex align-items-center mb-2">

                      <h4 className="fw-bold mb-0 me-3">
                        LibraryDesk Professional
                      </h4>

                      <span className="badge bg-success px-3 py-2">
                        Active
                      </span>

                    </div>

                    <p className="text-muted mb-0">
                      Your library management system is currently active and ready to use.
                    </p>

                  </div>


                  <div className="col-md-4 text-md-end mt-3 mt-md-0">

                    <h3 className="fw-bold text-primary mb-1">
                      PRO
                    </h3>

                    <small className="text-muted">
                      Library Management Plan
                    </small>

                  </div>

                </div>

              </div>


              {/* SUBSCRIPTION DETAILS */}

              <div className="row g-4 mb-4">


                <div className="col-md-4">

                  <div className="card border-0 shadow-sm bg-white p-4 h-100">

                    <div className="d-flex align-items-center mb-3">

                      <div className="bg-success-subtle rounded p-2 me-3">
                        ✓
                      </div>

                      <h6 className="fw-bold mb-0">
                        Plan Status
                      </h6>

                    </div>

                    <h4 className="fw-bold text-success">
                      Active
                    </h4>

                    <p className="text-muted small mb-0">
                      Your subscription is currently active.
                    </p>

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="card border-0 shadow-sm bg-white p-4 h-100">

                    <div className="d-flex align-items-center mb-3">

                      <div className="bg-primary-subtle rounded p-2 me-3">
                        📚
                      </div>

                      <h6 className="fw-bold mb-0">
                        Library Capacity
                      </h6>

                    </div>

                    <h4 className="fw-bold text-primary">
                      {totalBooksCount} Books
                    </h4>

                    <p className="text-muted small mb-0">
                      {totalCopiesCount} available copies
                    </p>

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="card border-0 shadow-sm bg-white p-4 h-100">

                    <div className="d-flex align-items-center mb-3">

                      <div className="bg-info-subtle rounded p-2 me-3">
                        🎓
                      </div>

                      <h6 className="fw-bold mb-0">
                        Student Management
                      </h6>

                    </div>

                    <h4 className="fw-bold text-info">
                      {totalStudentsCount} Students
                    </h4>

                    <p className="text-muted small mb-0">
                      Registered in your library system
                    </p>

                  </div>

                </div>

              </div>


              {/* INCLUDED FEATURES */}

              <div className="card border-0 shadow-sm bg-white p-4 mb-4">

                <h5 className="fw-bold text-dark mb-4">
                  ✨ Included Features
                </h5>


                <div className="row g-3">


                  <div className="col-md-6">

                    <div className="border rounded p-3">

                      <span className="text-success fw-bold me-2">
                        ✓
                      </span>

                      Book Management

                    </div>

                  </div>


                  <div className="col-md-6">

                    <div className="border rounded p-3">

                      <span className="text-success fw-bold me-2">
                        ✓
                      </span>

                      Student Management

                    </div>

                  </div>


                  <div className="col-md-6">

                    <div className="border rounded p-3">

                      <span className="text-success fw-bold me-2">
                        ✓
                      </span>

                      Issue & Return Books

                    </div>

                  </div>


                  <div className="col-md-6">

                    <div className="border rounded p-3">

                      <span className="text-success fw-bold me-2">
                        ✓
                      </span>

                      Inventory Management

                    </div>

                  </div>


                  <div className="col-md-6">

                    <div className="border rounded p-3">

                      <span className="text-success fw-bold me-2">
                        ✓
                      </span>

                      Academic Records

                    </div>

                  </div>


                  <div className="col-md-6">

                    <div className="border rounded p-3">

                      <span className="text-success fw-bold me-2">
                        ✓
                      </span>

                      Library Reports

                    </div>

                  </div>

                </div>

              </div>


              {/* SUBSCRIPTION INFORMATION */}

              <div className="card border-0 shadow-sm bg-white p-4">

                <h5 className="fw-bold text-dark mb-3">
                  📋 Subscription Information
                </h5>


                <div className="row g-3">

                  <div className="col-md-6">

                    <p className="mb-2">
                      <strong>Plan:</strong> LibraryDesk Professional
                    </p>

                    <p className="mb-2">

                      <strong>Status:</strong>{' '}

                      <span className="text-success fw-semibold">
                        Active
                      </span>

                    </p>

                    <p className="mb-0">
                      <strong>Version:</strong> LibraryDesk v1.0
                    </p>

                  </div>


                  <div className="col-md-6">

                    <p className="mb-2">
                      <strong>Books:</strong> {totalBooksCount}
                    </p>

                    <p className="mb-2">
                      <strong>Copies:</strong> {totalCopiesCount}
                    </p>

                    <p className="mb-0">
                      <strong>Students:</strong> {totalStudentsCount}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          )}


          {/* FOOTER */}

          <footer
            className="text-center text-muted small mt-5 pt-3 border-top"
          >

            © 2026 LibraryDesk - A Product of Bandhu Connect India.
            All rights reserved. | LibraryDesk v1.0

          </footer>


        </div>

      </div>

    </div>

  );

}

export default App;