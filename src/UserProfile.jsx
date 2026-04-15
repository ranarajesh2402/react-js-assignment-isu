const UserProfile = ({ username, age, isAdmin = false }) => {
  return (
    <div>
      <h3>{username}</h3>
      <p>Age: {age}</p>
      <p>Admin Status: {isAdmin ? "Yes" : "No"}</p>
    </div>
  );
};

export default UserProfile;
