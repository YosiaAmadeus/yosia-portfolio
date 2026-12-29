import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from '../../../components/Footer';
import ProjectVideo from '../../../components/ProjectVideo';
import { daftarKarya } from "@/data/projects";


// Fungsi Utama Halaman Dinamis
export default async function ProjectDetail({ params }) {
  const resolvedParams = await params;
  const project = daftarKarya.find((karya) => karya.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 pt-20 pb-10 px-6 md:px-20">
      <div className="max-w-4xl mx-auto">
        
        {/* Tombol Kembali (Tetap sama) */}
        <div className="mb-12 animate-fade-in-up">
          <Link href="/#portofolio" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 font-medium transition-colors group">
            <span className="group-hover:-translate-x-1 transition-transform">&lt;-</span> 
            Back to Portfolio
          </Link>
        </div>

        {/* Header Halaman Detail */}
        <header className="mb-12 animate-fade-in-up delay-100">
          <span className="inline-block px-4 py-1.5 text-sm font-bold text-blue-700 bg-blue-100 rounded-full mb-6">
            {project.kategori}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
            {project.judul}
          </h1>

          {/* Container Tombol & Tech Stack */}
          <div className="flex flex-col md:flex-row gap-6 items-start">
            
            {/* Tombol Visit Site - HANYA MUNCUL JIKA ADA LINK */}
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-all hover:shadow-lg hover:-translate-y-1 inline-flex items-center gap-2 shrink-0">
                Visit Live Site <span>&#x2197;</span>
              </a>
            )}

            {/* Tombol GitHub Source Code */}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-full font-semibold hover:border-gray-900 hover:bg-gray-50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 inline-flex items-center gap-2">
                  Source Code <span>&lt;/&gt;</span>
                </a>
              )}

            <div className="p-5 bg-white border border-gray-200 rounded-2xl shadow-sm flex-grow">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">TOOLS & TECH STACK</h3>
              <p className="text-gray-800 font-medium">{project.tech}</p>
            </div>
          </div>
        </header>

        {/* 2. Featured Media (Mendukung Video dan Foto Sekaligus) */}
        <div className="mb-16 flex flex-col gap-8 animate-fade-in-up delay-200">
          
          {/* Render Video Pertama (Jika Ada) */}
          {project.video && (
            // Efek loading + tinggi mengikuti rasio asli video (lihat components/ProjectVideo.jsx)
            <ProjectVideo src={project.video} title={`${project.judul} demo video`} />
          )}

          {/* Render Foto (Bisa 1 atau banyak) */}
          {project.gambar && project.gambar.map((imgSrc, index) => (
            <div key={index} className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-gray-200 relative">
              <img 
                src={imgSrc} 
                alt={`${project.judul} screenshot ${index + 1}`} 
                className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-700" 
              />
            </div>
          ))}

          {/* Jika tidak ada gambar maupun video sama sekali */}
          {!project.gambar && !project.video && (
            <div className="rounded-3xl overflow-hidden shadow-sm border-4 border-dashed border-gray-200 aspect-video relative flex items-center justify-center bg-gray-50">
              <span className="text-gray-400 font-medium tracking-widest uppercase">Media Coming Soon</span>
            </div>
          )}

        </div>

        {/* Konten Utama (Overview & Challenges) */}
        <article className="prose prose-lg max-w-none text-gray-600 animate-fade-in-up delay-300">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
          <p className="mb-10 leading-relaxed text-xl whitespace-pre-line">
            {project.deskripsi}
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Challenges & Solutions</h2>
          <p className="leading-relaxed text-lg bg-gray-100 p-8 rounded-3xl whitespace-pre-line">
            {project.tantangan}
          </p>
        </article>
          
        {/* --- FOOTER --- */}
        <Footer />
                
      </div>
    </main>
  );
}