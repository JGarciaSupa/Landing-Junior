import { cvData } from '../data/cvData';
import { User, Terminal } from 'lucide-react';

export default function Skills() {
    const { skills } = cvData;

    const getIcon = (category: string) => {
        if (category.includes('Personales')) return <User className="text-primary mb-4" size={32} />;
        return <Terminal className="text-primary mb-4" size={32} />;
    };

    return (
        <section className="py-24 bg-slate-900/30" id="skills">
            <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
                <div className="flex items-center gap-4 mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-100 relative">
                        <span className="text-primary font-mono text-xl md:text-2xl mr-2">02.</span>
                        Habilidades
                    </h2>
                    <div className="h-px bg-slate-700 flex-grow max-w-xs ml-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skills.map((skillGroup, idx) => (
                        <div
                            key={idx}
                            className="bg-slate-900 border border-slate-800 rounded-xl p-8 hover:border-primary/50 transition-colors duration-300 flex flex-col items-center text-center group"
                        >
                            <div className="transform group-hover:-translate-y-2 transition-transform duration-300">
                                {getIcon(skillGroup.category)}
                            </div>
                            <h3 className="text-2xl font-semibold text-slate-200 mb-6">{skillGroup.category}</h3>
                            <ul className="flex flex-wrap justify-center gap-3 w-full">
                                {skillGroup.items.map((item, i) => (
                                    <li key={i} className="text-sm font-medium text-slate-300 bg-slate-950/50 py-2.5 px-4 rounded-full border border-slate-800 hover:border-primary/30 hover:text-primary transition-colors">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
