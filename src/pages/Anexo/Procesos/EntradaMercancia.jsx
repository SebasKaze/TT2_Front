import { useState } from "react";
import { FaEye } from "react-icons/fa6";

export default function Pedimento() {

    // ---------------------------
    // 🔹 DATOS DE EJEMPLO
    // ---------------------------
    const mockPedimentos = [
        {
            no_pedimento: "23  16  3456  0001234",
            clave_ped: "A1",
            fecha_en: "2026-02-15"
        },
        {
            no_pedimento: "23  16  3456  0005678",
            clave_ped: "V1",
            fecha_en: "2026-02-20"
        }
    ];

    const mockFracciones = {
        "23  16  3456  0001234": [
            { fraccion: "8471.30.01", cantidad_umt: 100 },
            { fraccion: "8504.40.99", cantidad_umt: 50 }
        ],
        "23  16  3456  0005678": [
            { fraccion: "3926.90.99", cantidad_umt: 200 }
        ]
    };

    // ---------------------------
    // 🔹 ESTADOS
    // ---------------------------
    const [data] = useState(mockPedimentos);
    const [isModalOpen, setModalOpen] = useState(false);
    const [modalOjo, setIsModalOjo] = useState(false);
    const [modalData, setModalData] = useState([]);
    const [fechaInicio, setFechaInicio] = useState("");
    const [fechaFin, setFechaFin] = useState("");

    // ---------------------------
    // 🔹 SIMULACIÓN DE FRACCIONES
    // ---------------------------
    const fetchFracciones = (pedimento) => {
        const fracciones = mockFracciones[pedimento] || [];
        setModalData(fracciones);
        setIsModalOjo(true);
    };

    // ---------------------------
    // 🔹 SIMULACIÓN DE REPORTES
    // ---------------------------
    const descargarExcel = () => {
        if (!fechaInicio || !fechaFin) {
            alert("Por favor, selecciona un rango de fechas.");
            return;
        }
        alert("Aquí se descargaría el Excel 📊");
    };

    const descargarPDF = () => {
        if (!fechaInicio || !fechaFin) {
            alert("Por favor, selecciona un rango de fechas.");
            return;
        }
        alert("Aquí se descargaría el PDF 📄");
    };

    return (
        <div className="max-w-6xl mx-auto bg-gray-100 p-5 rounded-xl">

            <div className="w-full max-w-5xl p-4">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 p-6">
                    Entrada de Mercancías
                </h2>

                <div className="flex gap-4 mb-4">
                    <button 
                        onClick={() => setModalOpen(true)} 
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 transition"
                    >
                        Generar Reporte
                    </button>
                </div>

                <table className="w-full border border-gray-200 shadow-lg bg-white">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="border p-2">Pedimento</th>
                            <th className="border p-2">Clave</th>
                            <th className="border p-2">Fecha</th>
                            <th className="border p-2"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={row.no_pedimento} className="text-center">
                                <td className="border p-2">{row.no_pedimento}</td>
                                <td className="border p-2">{row.clave_ped}</td>
                                <td className="border p-2">{row.fecha_en}</td>
                                <td className="border p-2 flex justify-center">
                                    <button 
                                        className="text-blue-500 hover:text-blue-800"
                                        onClick={() => fetchFracciones(row.no_pedimento)}
                                    >
                                        <FaEye />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {modalOjo && (
                    <Modal 
                        data={modalData} 
                        onClose={() => setIsModalOjo(false)} 
                    />
                )}
            </div>

            {/* MODAL REPORTE */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <h2 className="text-xl font-semibold mb-4">
                            Generar Reporte
                        </h2>

                        <label>Fecha Inicio:</label>
                        <input 
                            type="date"
                            className="border p-2 w-full mt-2 rounded"
                            value={fechaInicio}
                            onChange={(e) => setFechaInicio(e.target.value)}
                        />

                        <label className="block mt-3">Fecha Fin:</label>
                        <input 
                            type="date"
                            className="border p-2 w-full mt-2 rounded"
                            value={fechaFin}
                            onChange={(e) => setFechaFin(e.target.value)}
                        />

                        <div className="flex gap-4 mt-4">
                            <button 
                                onClick={descargarExcel}
                                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700"
                            >
                                Exportar Excel
                            </button>
                            <button 
                                onClick={descargarPDF}
                                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700"
                            >
                                Exportar PDF
                            </button>
                        </div>

                        <button 
                            onClick={() => setModalOpen(false)}
                            className="mt-4 px-4 py-2 bg-gray-500 text-white rounded w-full"
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}


// 🔹 MODAL FRACCIONES
function Modal({ data, onClose }) {
    return (
        <div className="fixed inset-0 bg-gray-900/70 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-xl font-bold mb-4">
                    Fracciones del Pedimento
                </h2>

                <table className="w-full border border-gray-300">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="border p-2">Fracción</th>
                            <th className="border p-2">Cantidad</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.length > 0 ? (
                            data.map((item, index) => (
                                <tr key={index} className="text-center">
                                    <td className="border p-2">{item.fraccion}</td>
                                    <td className="border p-2">{item.cantidad_umt}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="2" className="border p-2 text-center">
                                    No hay partidas
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <button 
                    className="mt-4 px-4 py-2 bg-gray-500 text-white rounded w-full"
                    onClick={onClose}
                >
                    Cerrar
                </button>
            </div>
        </div>
    );
}