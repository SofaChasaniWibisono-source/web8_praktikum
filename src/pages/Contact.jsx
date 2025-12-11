export default function Contact() {
  return (
    <div className="pt-32 px-10 pb-20">
      <h2 className="text-3xl font-bold text-center text-blue-900">
        Hubungi Saya
      </h2>

      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          
          {/* Email */}
          <div className="bg-blue-50 shadow p-6 rounded-xl text-center">
            <p className="font-semibold text-blue-900">Email</p>
            <a
              className="text-blue-700 hover:underline"
              href="mailto:sofachasaniwibisono@gmail.com"
            >
              sofachasaniwibisono@gmail.com
            </a>
          </div>

          {/* Whatsapp */}
          <div className="bg-blue-50 shadow p-6 rounded-xl text-center">
            <p className="font-semibold text-blue-900">Whatsapp</p>
            <a
              className="text-blue-700 hover:underline"
              href="https://wa.me/+689629168442"
            >
              +62 896-2916-8442
            </a>
          </div>

          {/* Lokasi */}
          <div className="bg-blue-50 shadow p-6 rounded-xl text-center">
            <p className="font-semibold text-blue-900">Lokasi</p>
            <p>Yogyakarta, Indonesia</p>
          </div>

        </div>
      </div>
    </div>
  );
}

