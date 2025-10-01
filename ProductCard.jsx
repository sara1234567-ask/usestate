export default function ProductCard({ title, price, imgUrl }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "10px",
      margin: "10px",
      width: "220px",
      textAlign: "center"
    }}>
      <img src={imgUrl} alt={title} style={{ width: "200px", borderRadius: "8px" }} />
      <h3>{title}</h3>
      <p>Цена: ${price}</p>
    </div>
  );
}