import { cvData } from '../data/cvData';
import { Mail, Phone } from 'lucide-react';

export default function Contact() {
    const { identity } = cvData;

    return (
        <section className="py-32 bg-slate-900/20 text-center" id="contact">
            <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
                <h2 className="text-sm font-mono text-primary mb-4 tracking-wider">04. ¿Qué sigue?</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">Ponte en Contacto</h3>
                <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                    Si tienes alguna oportunidad laboral, pregunta, o simplemente deseas conectar, ¡mi bandeja de entrada está abierta!
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                    <a
                        href={`mailto:${identity.email}`}
                        className="flex items-center gap-2 px-8 py-4 rounded-md border-2 border-primary text-primary font-medium hover:bg-primary/10 transition-colors duration-300 text-lg"
                    >
                        <Mail size={20} />
                        Enviar Email
                    </a>
                    <a
                        href={`tel:${identity.phone}`}
                        className="flex items-center gap-2 px-8 py-4 rounded-md border-2 border-slate-600 text-slate-300 font-medium hover:border-slate-400 text-lg transition-colors duration-300"
                    >
                        <Phone size={20} />
                        Llamar
                    </a>
                </div>
            </div>

            <footer className="mt-32 pb-8">
                <p className="font-mono text-xs text-slate-500 hover:text-primary transition-colors cursor-default">
                    Diseñado y construido por {identity.name}
                </p>
            </footer>
        </section>
    );
}
