import { useState } from 'react';
import studentProfile from '../data/student';
import FriendList from './FriendList';

function StudentProfile() {
  const [isStudentOnline, setIsStudentOnline] = useState(studentProfile.isOnline);

  function toggleStudentStatus() {
    setIsStudentOnline((previousOnlineStatus) => !previousOnlineStatus);
  }

  return (
    <article className="profile-card" aria-labelledby="student-name">
      <header className="profile-header">
        <img className="avatar" src={studentProfile.avatar}
          alt={`${studentProfile.fullName.trim()}'s avatar`} />
        <div>
          <h1 id="student-name">{studentProfile.fullName}</h1>
          <h3 className="student-id"> {studentProfile.profileType}</h3>
          <p className="student-id">
            <strong>Student ID:</strong> {studentProfile.studentId}
          </p>
        </div>
      </header>

      <section className="profile-section" aria-labelledby="subject-title">
        <h2>Class Information</h2>
        <p>{studentProfile.fullName} ({studentProfile.studentId}) - class {studentProfile.className} -subject {studentProfile.subject} </p>
        <p className="class-name">Class: {studentProfile.className}</p>
        <p className="class-name">Subject: {studentProfile.subject}</p>
        
      </section>

      <section className="profile-section" aria-labelledby="hobbies-title">
        <h2 id="hobbies-title">Hobbies</h2>
        <ul className="hobby-list">
          {studentProfile.hobbies.map((hobbyName) => (
            <li key={hobbyName}>{hobbyName}</li>
          ))}
        </ul>
      </section>

      <section className="profile-section" aria-labelledby="status-title">
        <h2 id="status-title">Current Student Status</h2>
        <p className="student-status" role="status">
          {isStudentOnline ? 'Online -Student is available now' : 'Offline-Student is not available now'}
        </p>
        <button className="status-button" type="button"
          onClick={toggleStudentStatus}>
          Switch to {isStudentOnline ? 'Offline' : 'Online '}
        </button>
      </section>

      <FriendList />
    </article>
  );
}

export default StudentProfile;
