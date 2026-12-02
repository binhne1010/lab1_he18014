import studentProfile from '../datas/student';
import friends from '../datas/friends';
import FriendList from './FriendList';

function StudentsProfile() {
  const { avatar, fullName, studentId, className, subject, hobbies } = studentProfile;

  return (
    <article className="profile-card">
      <header className="profile-header">
        <img className="profile-avatar" src={avatar} alt={`${fullName}'s avatar`} />
        <div className="profile-identity">
          <h1>{fullName}</h1>
          <span className="student-id">Student id: {studentId}</span>
        </div>
      </header>

      <section className="information" aria-labelledby="information-title">
        <h2 id="information-title">Information</h2>
        <dl className="information-list">
          <div className="information-row">
            <dt>Class</dt>
            <dd>{className}</dd>
          </div>
          <div className="information-row">
            <dt>Subject</dt>
            <dd>{subject}</dd>
          </div>
          <div className="information-row information-row--hobbies">
            <dt>Hobbies</dt>
            <dd className="hobby-list">
              {hobbies.map((hobby) => <span className="hobby" key={hobby}>{hobby},</span>)}
            </dd>
          </div>
        </dl>
      </section>

      <FriendList friends={friends} />
    </article>
  );
}

export default StudentsProfile;
