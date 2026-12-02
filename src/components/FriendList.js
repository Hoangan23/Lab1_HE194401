import { useState } from 'react';
import friendsData from '../data/friends';

function FriendList() {
  const [friends, setFriends] = useState(friendsData);

  function handleFollow(friendId) {
    const newFriends = friends.map((friend) => {
      if (friend.id === friendId) {
        return {
          ...friend,
          isFollowing: !friend.isFollowing,
        };
      }

      return friend;
    });

    setFriends(newFriends);
  }

  return (
    <section className="friends-section" aria-labelledby="friends-title">
      <h2 id="friends-title">My Friends</h2>
      <p className="friend-count">Total friends: {friends.length}</p>
      <ul className="friend-list">
        {friends.map((friend) => (
          <li className="friend-row" key={friend.id}>
            <span className="friend-info">
              <span className="friend-name">{friend.name}</span>
              {' - '}{friend.age}{' - '}{friend.address}
            </span>
            <button
              className="follow-button"
              type="button"
              aria-label={`${friend.isFollowing ? 'Unfollow' : 'Follow'} ${friend.name}`}
              aria-pressed={friend.isFollowing}
              onClick={() => handleFollow(friend.id)}>
              {friend.isFollowing ? 'Unfollow' : 'Follow'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default FriendList;
