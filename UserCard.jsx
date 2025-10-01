export default function UserCard({ name, age, city }) {
  return (
    <div style={{
      border: "1px solid gray",
      borderRadius: "8px",
      padding: "10px",
      margin: "10px",
      width: "200px"
    }}>
      <h3>{name}</h3>
      <p>Возраст: {age}</p>
      <p>Город: {city}</p>
    </div>
  );
}