import { cvData } from '../data/cvData';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Hero() {
    const { identity } = cvData;

    return (
        <section className="min-h-screen flex items-center pt-20 pb-10" id="hero">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="max-w-4xl">
                    <p className="text-primary font-mono mb-4 text-sm md:text-base">
                        Hola, mi nombre es
                    </p>
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-6 tracking-tight">
                        {identity.name}.
                    </h1>
                    <h2 className="text-4xl md:text-6xl font-bold text-slate-400 mb-8">
                        {identity.role}.
                    </h2>
                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
                        {identity.bio}
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 mb-12">
                        <div className="flex items-center text-slate-300 gap-2">
                            <MapPin size={20} className="text-primary" />
                            <span>{identity.location}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-6 items-center">
                        <a
                            href="#projects"
                            className="px-8 py-3 rounded-md bg-transparent border border-primary text-primary font-medium hover:bg-primary/10 transition-colors duration-300"
                        >
                            Ver Proyectos
                        </a>
                        <div className="flex gap-4 items-center pl-4 border-l border-slate-700">
                            <a href={`mailto:${identity.email}`} className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors duration-300">
                                <Mail size={20} />
                                <span className="text-sm hidden md:inline">{identity.email}</span>
                            </a>
                            <a href={`tel:${identity.phone}`} className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors duration-300 ml-4">
                                <Phone size={20} />
                                <span className="text-sm hidden md:inline">{identity.phone}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
