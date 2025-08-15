import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import Header from "../adminComponents/Header";

const EditBillPage = ({ bill, members }) => {
    const navigate = useNavigate()
  const [columns, setColumns] = useState([{ id: 1, name: "Item 1" }]);
  const [tableData, setTableData] = useState(
    members.reduce((acc, member) => {
      acc[member] = { "Item 1": "" };
      return acc;
    }, {})
  );

  const handleInputChange = (member, columnName, value) => {
    setTableData((prev) => ({
      ...prev,
      [member]: {
        ...prev[member],
        [columnName]: value,
      },
    }));
  };

  const handleAddColumn = () => {
    const newName = `Item ${columns.length + 1}`;
    const newCol = { id: Date.now(), name: newName };
    setColumns([...columns, newCol]);
    setTableData((prev) => {
      const updated = {};
      for (const member of members) {
        updated[member] = { ...prev[member], [newName]: "" };
      }
      return updated;
    });
  };

  const handleRemoveColumn = (id) => {
    const colToRemove = columns.find((c) => c.id === id);
    if (!colToRemove) return;
    const newCols = columns.filter((col) => col.id !== id);
    setColumns(newCols);

    setTableData((prev) => {
      const updated = {};
      for (const member of members) {
        const { [colToRemove.name]: _, ...rest } = prev[member];
        updated[member] = rest;
      }
      return updated;
    });
  };

  const handleColumnNameChange = (id, newName) => {
    setColumns((prevColumns) => {
      const column = prevColumns.find((col) => col.id === id);
      if (!column || column.name === newName) return prevColumns;

      const oldName = column.name;

      // Update columns
      const updatedColumns = prevColumns.map((col) =>
        col.id === id ? { ...col, name: newName } : col
      );

      // Update tableData keys for each member
      setTableData((prevTableData) => {
        const updatedData = {};
        for (const member of members) {
          const memberData = { ...prevTableData[member] };

          if (oldName in memberData) {
            memberData[newName] = memberData[oldName];
            delete memberData[oldName];
          }

          updatedData[member] = memberData;
        }
        return updatedData;
      });

      return updatedColumns;
    });
  };

  const calculateRowTotal = (member) =>
    Object.values(tableData[member])
      .reduce((sum, val) => sum + (parseFloat(val) || 0), 0)
      .toFixed(2);

  const calculateColumnTotal = (colName) =>
    members
      .map((m) => parseFloat(tableData[m][colName]) || 0)
      .reduce((sum, val) => sum + val, 0)
      .toFixed(2);

  const handleSave = () => {
    console.log({
      bill: bill.title,
      members,
      columns,
      tableData,
    });
    alert("Saved");
    window.location.reload();
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const head = [["Members", ...columns.map((c) => c.name), "Total"]];
    const body = members.map((member) => [
      member,
      ...columns.map((col) => tableData[member][col.name] || ""),
      calculateRowTotal(member),
    ]);
    const totals = [
      "Total",
      ...columns.map((col) => calculateColumnTotal(col.name)),
      "",
    ];
    body.push(totals);

    autoTable(doc, {
      head,
      body,
    });
    doc.save(`${bill.title}.pdf`);
  };

  const handleExportExcel = () => {
    const wsData = [
      ["Members", ...columns.map((c) => c.name), "Total"],
      ...members.map((member) => [
        member,
        ...columns.map((col) => tableData[member][col.name] || ""),
        calculateRowTotal(member),
      ]),
      ["Total", ...columns.map((col) => calculateColumnTotal(col.name)), ""],
    ];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    XLSX.utils.book_append_sheet(wb, ws, "Bill Data");
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    saveAs(
      new Blob([wbout], { type: "application/octet-stream" }),
      `${bill.title}.xlsx`
    );
  };

  return (
    <div className="h-screen">
      <Header />
      <main className="w-full text-white h-[100vh] px-2 py-2 bg-gray-900">
        <h2 className="text-xl font-bold mb-4">Edit Bill: {bill.title}</h2>

        <div className="overflow-auto">
          <table className="min-w-full border text-sm">
            <thead>
              <tr className="bg-gray-900">
                <th className="border px-2 py-1 text-left">Members</th>
                {columns.map((col) => (
                  <th key={col.id} className="border px-2 py-1 text-left">
                    <div className="flex w-max  items-center gap-2">
                      <input
                        value={col.name}
                        onChange={(e) =>
                          handleColumnNameChange(col.id, e.target.value)
                        }
                        className="w-full border text-center text-lg border-none px-1 py-0.5 rounded"
                      />
                      <button
                        onClick={() => handleRemoveColumn(col.id)}
                        className="text-red-500 text-xs"
                        title="Remove column"
                      >
                        ✕
                      </button>
                    </div>
                  </th>
                ))}
                <th className="border px-2 py-1 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member}>
                  <td className="border px-2 py-1 font-semibold">{member}</td>
                  {columns.map((col) => (
                    <td key={col.id} className="border px-2 py-1">
                      <input
                        type="number"
                        value={tableData[member][col.name]}
                        onChange={(e) =>
                          handleInputChange(member, col.name, e.target.value)
                        }
                        className="w-full border-none px-1 py-0.5 rounded"
                      />
                    </td>
                  ))}
                  <td className="border px-2 py-1 text-right font-semibold">
                    {calculateRowTotal(member)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gray-900 font-semibold">
                <td className="border px-2 py-1 text-right">Total</td>
                {columns.map((col) => (
                  <td key={col.id} className="border px-2 py-1 text-right">
                    {calculateColumnTotal(col.name)}
                  </td>
                ))}
                <td className="border px-2 py-1" />
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="mt-4 flex gap-4 flex-wrap">
          <button
            onClick={handleAddColumn}
            className="bg-blue-600 text-white px-4 py-1 rounded"
          >
            + Add Column
          </button>
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-4 py-1 rounded"
          >
            💾 Save Bill
          </button>
          <button
            onClick={handleExportPDF}
            className="bg-red-500 text-white px-4 py-1 rounded"
          >
            📄 Export to PDF
          </button>
          <button
            onClick={handleExportExcel}
            className="bg-yellow-500 text-black px-4 py-1 rounded"
          >
            📊 Export to Excel
          </button>
        </div>
      </main>
    </div>
  );
};

export default EditBillPage;
