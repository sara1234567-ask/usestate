export default function CustomButton({ text, color, textColor }) {
  return (
    <button style={{
      backgroundColor: color,
      color: textColor,
      padding: "10px 20px",
      margin: "5px",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer"
    }}>
      {text}
    </button>
  );
}