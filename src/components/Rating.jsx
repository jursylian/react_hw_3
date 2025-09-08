import { useState } from "react";

const Rating = () => {
  const [ratingValue, setRatingValue] = useState(0);

  const ratingList = [
    "https://www.clipartmax.com/middle/m2i8H7A0A0Z5A0K9_5-star-rating-png",

    "https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png",

    "https://www.clipartmax.com/png/small/73-731815_stars-clipart-2-5-star-rating.png",

    "https://www.clipartmax.com/png/small/297-2970338_rating-2-out-of-5-gold-stars.png",
  ];
  const ratingLabels = ["Плохо", "Приемлемо", "Хорошо", "Отлично"];

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg flex flex-col items-center space-y-6">
      <img
        src={ratingList[ratingValue]}
        alt={`Рейтинг ${ratingValue + 1} из 4`}
        className="w-48 h-auto rounded-lg shadow-md"
      />
      <div className="flex justify-center gap-4 flex-nowrap">
        {ratingLabels.map((label, index) => (
          <button
            key={index}
            onClick={() => setRatingValue(index)}
            className={`
              px-6 py-2 rounded-full font-semibold transition-all duration-300 ease-in-out
              ${
                index === ratingValue
                  ? "bg-sky-500 text-white shadow-md"
                  : "bg-gray-200 text-gray-700 hover:bg-sky-100"
              }
            `}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
export default Rating;
