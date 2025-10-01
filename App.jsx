import UserCard from "./components/UserCard";
import ProductCard from "./components/ProductCard";
import CustomButton from "./components/CustomButton";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React Homework</h1>

      <h2>Уровень 1 — UserCard</h2>
      <UserCard name="Ali" age={20} city="Almaty" />
      <UserCard name="Madina" age={22} city="Astana" />
      <UserCard name="Sara" age={25} city="Shymkent" />

      <h2>Уровень 2 — ProductCard</h2>
      <ProductCard title="iPhone 15" price="999" imgUrl="https://picsum.photos/200/200?1" />
      <ProductCard title="Samsung S24" price="899" imgUrl="https://picsum.photos/200/200?2" />
      <ProductCard title="MacBook Pro" price="1999" imgUrl="https://picsum.photos/200/200?3" />

      <h2>Уровень 3 — CustomButton</h2>
      <CustomButton text="Save" color="green" textColor="white" />
      <CustomButton text="Delete" color="red" textColor="white" />
      <CustomButton text="Edit" color="blue" textColor="yellow" />
    </div>
  );
}

export default App;