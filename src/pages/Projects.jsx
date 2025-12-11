import { ProjectCard } from "../components/ProjectCard";

export default function Projects() {
  const data = [
    {
      title: "Go Tourist V1",
      tag: "Apps pariwisata",
      description:
        "Inovasi pariwisata untuk meningkatkan kenyamanan wisatawan asing.",
      link: "https://www.linkedin.com/in/sofa-chasani-wibisono-006352369/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      img : "#",
    },
    {
      title: "Go Tourist V2",
      tag: "Redesain Apps pariwisata",
      description:
        "Redesain tampilan, logo, dan fitur untuk kompetisi ICT Gemastik.",
      link: "https://www.linkedin.com/posts/sofa-chasani-wibisono-006352369_sedikit-menceritakan-pengalaman-dalam-melakukan-activity-7372651035305156608-Ix1M?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAFtaloYBBlsuLN9QfXBQivL0uvYBNP6zWS4&utm_campaign=copy_link",
    },
    {
      title: "Slicing APOLLO Web",
      tag: "HTML + Tailwind CSS",
      description: "Slicing UI ke HTML dan Tailwind CSS.",
      link: "https://sofachasaniwibisono-source.github.io/Sofawibson_001_P5_slicing-web-/webp5.html",
    },
  ];

  return (
    <div className="pt-32 px-10 pb-20">
      <h2 className="text-3xl font-bold text-center text-blue-900">
        Project Saya
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
        {data.map((item, index) => (
          <ProjectCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
}
