import { useState } from "react";

const List = () => {
  const initialPeople = [
    { id: 1, name: "Иван", age: 20 },
    { id: 2, name: "Мария", age: 22 },
    { id: 3, name: "Алексей", age: 21 },
    { id: 4, name: "Марина", age: 19 },
    { id: 5, name: "Даша", age: 23 },
    { id: 6, name: "Глеб", age: 24 },
    { id: 7, name: "Дима", age: 18 },
    { id: 8, name: "Гриша", age: 20 },
    { id: 9, name: "Серафим", age: 21 },
  ];

  const [people, setPeople] = useState(initialPeople);

  const handleDelete = (id) => {
    setPeople(people.filter((person) => person.id !== id));
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Список приглашенных
      </h2>
      <ul className="space-y-4">
        {people.length > 0 ? (
          people.map((person) => (
            <li
              key={person.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg shadow-sm"
            >
              <span className="text-lg text-gray-700">
                <span className="font-semibold">{person.name}</span>,{" "}
                {person.age} лет
              </span>
              <button
                onClick={() => handleDelete(person.id)}
                className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold hover:bg-blue-600 transition-colors duration-200 ease-in-out"
              >
                Удалить
              </button>
            </li>
          ))
        ) : (
          <p className="text-gray-500 text-center italic">Список пуст.</p>
        )}
      </ul>
    </div>
  );
};

export default List;
