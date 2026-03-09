import { cvData } from '../data/cvData';
import { FolderGit2 } from 'lucide-react';

export default function Projects() {
    const { projects } = cvData;

    return (
        <section className="py-24" id="projects">
            <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
                <div className="flex items-center gap-4 mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-100 relative">
                        <span className="text-primary font-mono text-xl md:text-2xl mr-2">03.</span>
                        Proyectos
                    </h2>
                    <div className="h-px bg-slate-700 flex-grow max-w-md ml-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-slate-900 p-8 rounded-xl border border-slate-800 hover:border-primary/50 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full group"
                        >
                            <div className="flex justify-between items-center mb-8">
                                <FolderGit2 className="text-primary" size={40} strokeWidth={1.5} />
                            </div>

                            <h3 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-primary transition-colors cursor-pointer">
                                {project.title}
                            </h3>

                            <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                                {project.description}
                            </p>

                            <ul className="flex flex-wrap gap-x-4 gap-y-2 mt-auto font-mono text-xs text-slate-500">
                                {project.tags.map((tag, idx) => (
                                    <li key={idx} className="bg-slate-950 py-1 px-2 rounded-md">{tag}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
