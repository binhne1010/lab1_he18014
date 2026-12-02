import FriendItem from './FriendItem';

function FriendList({ friends }) {
  return (
    <section className="friends-section" aria-label="Friends">
      <div className="section-heading friends-heading">
        <div>
          <h3>My friends</h3>
        </div>
        <span className="friends-count">{friends.length} FRIENDS</span>
      </div>
      <ul className="friends-list">
        {friends.map((friend) => <FriendItem friend={friend} key={friend.id} />)}
      </ul>
    </section>
  );
}

export default FriendList;
