import React from "react";
import Header from "../adminComponents/Header";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
function Members() {
  const members = [
    { Id: 1, name: "Tin", Pin: "1234" },
    { Id: 2, name: "King", Pin: "1233" },
    { Id: 3, name: "Bj", Pin: "1236" },
    { Id: 4, name: "Ton", Pin: "1239" },
  ];
  return (
    <div className="h-screen">
      <Header />
      <main className="w-full h-[100vh] px-2 py-2 bg-gray-900">
        <table className="w-full text-white">
          <thead className="bg-gray-700 h-15">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Pin</th>
              <th colSpan={2}>Action</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {members.map((member, index) => (
              <tr className="">
                <td className="py-2">{member.Id}</td>
                <td>{member.name}</td>
                <td>{member.Pin}</td>
                <td><FaEdit size={25} className="text-green-400 flex w-full"/></td>
                <td><MdDelete size={25} className="text-red-400 w-full"/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default Members;
