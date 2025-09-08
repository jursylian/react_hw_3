import Rating from "./components/Rating";
import List from "./components/List";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 font-sans">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-12">React-APP</h1>
      <Rating />
      <List />
    </div>
  );
};

export default App;
