import UserProfile from "./UserProfile";

const Dashboard = () => {
  return (
    <div>
      <h2>1. Dashboard</h2>
      <UserProfile username="Rajesh" age={26} isAdmin={true} />
      <UserProfile username="Subhransu" age={30} isAdmin={false} />
      <UserProfile username="Aanish" age={23} />
    </div>
  );
};

export default Dashboard;
