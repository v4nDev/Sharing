import React from "react";
import Header from "../adminComponents/Header";

function Home() {
  const cards = [
    { name: "Members", value: 4, color: "bg-blue-300" },
    { name: "Active Bills", value: 2, color: "bg-amber-300" },
  ];

  const activeBills = [
    {
      name: "Bills for August",
      splitTo: ["Tin", "King", "Bj", "Ton"],
      total: 13000,
    },
    {
      name: "Padala ni Mama",
      splitTo: ["Tin", "King", "Bj", "Ton"],
      total: 500,
    },
  ];
  return (
    <div className="h-screen">
      <Header />
      <main className="w-full h-[100vh] px-2 py-2 bg-gray-900">
        <div className="w-full flex flex-row gap-2">
          {cards.map((card, index) => (
            <div key={index} className={`w-full ${card.color} h-30 p-3`}>
              <h1 className="text-xl ">{card.name}</h1>
              <div className="w-full flex justify-center items-center">
                <span className="text-5xl">{card.value}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="w-full py-4 px-2">
          <h1 className="text-white border-b-2 border-white text-2xl mb-2">
            Active Bills
          </h1>
          <div className="w-full flex flex-col justify-center items-center gap-2">
            {activeBills.map((bills, index) => (
              <div
                key={index}
                className="w-full bg-gray-500 p-3 flex flex-col items-center"
              >
                <div className="mb-2 flex flex-col">
                  <h1 className="text-3xl mb-2 font-semibold text-white">
                    {bills.name}
                  </h1>
                  <span className="text-red-300">
                    Bill Total: {Number(bills.total).toLocaleString()}
                  </span>
                  <span className="text-white">
                    Split to: {bills.splitTo.join(", ")}
                  </span>
                </div>

                {/* <button className="w-full py-1 bg-blue-200 rounded-sm">
                  Tap to Edit
                </button> */}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
