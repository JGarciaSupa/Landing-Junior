import { cvData } from '../data/cvData';
import { Briefcase } from 'lucide-react';

export default function Experience() {
    const { experience } = cvData;

    return (
        <section className="py-24" id="experience">
            <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
                <div className="flex items-center gap-4 mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-100 relative">
                        <span className="text-primary font-mono text-xl md:text-2xl mr-2">01.</span>
                        Experiencia Laboral
                    </h2>
                    <div className="h-px bg-slate-700 flex-grow max-w-md ml-4"></div>
                </div>

                <div className="space-y-12">
                    {experience.map((exp) => (
                        <div key={exp.id} className="relative pl-8 md:pl-0">
                            <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                                <div className="hidden md:flex justify-end pt-1">
                                    <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                                        <Briefcase className="text-primary" size={24} />
                                    </div>
                                </div>
                                <div className="md:col-span-3">
                                    <div className="absolute left-[-5px] top-1.5 md:hidden w-3 h-3 rounded-full bg-primary ring-4 ring-slate-950"></div>
                                    <div className="hidden md:block absolute left-[calc(25%-1.5rem)] top-12 bottom-0 w-px bg-slate-800 -z-10"></div>

                                    <h3 className="text-2xl font-bold text-slate-200 mb-1">{exp.title}</h3>
                                    <div className="text-primary font-mono text-sm mb-4">
                                        {exp.company} • {exp.location} | <span className="text-slate-500">{exp.period}</span>
                                    </div>

                                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-lg shadow-lg mb-6">
                                        <ul className="list-disc pl-5 space-y-2 text-slate-400">
                                            {exp.description.map((item, idx) => {
                                                // Destacar el último punto que es el del aplicativo
                                                const isTechContrib = item.toLowerCase().includes("desarrollo de un aplicativo");
                                                return (
                                                    <li key={idx} className={`leading-relaxed ${isTechContrib ? 'text-slate-300 mt-4 font-medium' : ''}`}>
                                                        {isTechContrib && <span className="text-primary mr-1">⚡</span>}
                                                        {item}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
