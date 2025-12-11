import foto from "../assets/fotobaru.jpg";

export default function Home() {
  return (
    <div className="pt-32 pb-20 w-full px-10 flex flex-col lg:flex-row justify-center items-center gap-20">
      <img
        src={foto}
        className="w-60 h-60 rounded-full border-4 border-blue-700 object-cover"
      />

      <div className="max-w-xl">
        <h1 className="text-4xl font-bold text-blue-900">
          Halo, Saya Sofa Chasani Wibisono
        </h1>
        <p className="mt-4 text-gray-700 text-lg leading-relaxed">
          Saya mahasiswa Sistem Informasi yang tertarik pada Data Analytics
          seperti pengolahan data, visualisasi data, dan pemanfaatan data untuk
          insight keputusan.
        </p>

        <br/>
        <h3 className="text-2xl font-bold text-black">
          Keahlian & Hobi
        </h3>
        <ul className="mt-4 list-disc ml-6 text-gray-800">
          <li>Visualisasi Data (Power BI, Excel, SQL)</li>
          <li>Analisis Data dengan Python</li>
          <li>Basket & Kuliner</li>
        </ul>

      </div>
    </div>
  );
}
