function UserProfileCard({ employee }) {
  const handleClick = () => {
    alert(`Viewing ${employee.name}'s Profile`);
  };

  return (
    <div className="card">
      <img src={employee.image} alt={employee.name} />

      <h2>{employee.name}</h2>

      <h3>{employee.role}</h3>

      <p><strong>Department:</strong> {employee.department}</p>

      <p><strong>Email:</strong> {employee.email}</p>

      <p><strong>Phone:</strong> {employee.phone}</p>

      <p><strong>Location:</strong> {employee.location}</p>

      <p><strong>Experience:</strong> {employee.experience}</p>

      <p><strong>Salary:</strong> {employee.salary}</p>

      <p><strong>Skills:</strong> {employee.skills}</p>

      <button onClick={handleClick}>View Profile</button>
    </div>
  );
}

export default UserProfileCard;