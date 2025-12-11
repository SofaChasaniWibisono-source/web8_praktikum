export function ProjectCard({ title, tag, description, link }) {
  return (
    <div className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition w-full">
      <span className="bg-blue-200 text-blue-700 px-3 py-1 rounded-full text-sm">
        {tag}
      </span>
      <h3 className="text-xl font-semibold mt-4">{title}</h3>
      <p className="mt-2 text-gray-700 leading-relaxed">{description}</p>
      <a href={link} className="text-blue-700 mt-4 inline-block font-semibold">
        Lihat Project →
      </a>
    </div>
  );
}
