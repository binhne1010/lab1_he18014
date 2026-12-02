function FriendItem({ friend }) {
  return (
    <li className="friend-item">
      <strong>{friend.name}</strong>
      <span className="friend-details">{friend.age} years old | {friend.address}</span>
    </li>
  );
}

export default FriendItem;
