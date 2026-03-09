export interface Experience {
    id: string;
    title: string;
    company: string;
    location: string;
    period: string;
    description: string[];
}

export interface SkillCategory {
    category: string;
    items: string[];
}

export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
}

export interface CVData {
    identity: {
        name: string;
        role: string;
        location: string;
        bio: string;
        email: string;
        phone: string;
    };
    experience: Experience[];
    skills: SkillCategory[];
    projects: Project[];
}

export const cvData: CVData = {
    identity: {
        name: "Juan Fernando Garcia Supa",
        role: "Estudiante de Desarrollo de Aplicaciones Multiplataforma (DAM)",
        location: "Salamanca, España – Salesianos Pizarrales",
        bio: "Estudiante de Desarrollo de Aplicaciones Multiplataforma (DAM) con interés en el desarrollo de software y aplicaciones móviles. Me considero una persona responsable, con capacidad de aprendizaje rápido y orientada a la resolución de problemas. Tengo experiencia en atención al cliente y en el desarrollo de pequeñas soluciones tecnológicas para mejorar procesos en negocios.",
        email: "jsupa.software@gmail.com",
        phone: "+34641256504",
    },

    experience: [
        {
            id: "exp-1",
            title: "Ayudante de Mesero",
            company: "Restaurante",
            location: "Salamanca, España",
            period: "Febrero 2026 – Marzo 2026",
            description: [
                "Atención directa al cliente en sala.",
                "Apoyo en la gestión de pedidos y servicio de mesas.",
                "Coordinación con el equipo de cocina y camareros.",
                "Organización y limpieza de las áreas de trabajo.",
                "Desarrollo de un aplicativo simple para el restaurante donde los clientes escaneaban un código QR con el número de mesa para visualizar el menú, seleccionar productos y notificar al mesero cuando el pedido estaba listo para ser atendido."
            ]
        }
    ],

    skills: [
        {
            category: "Habilidades Personales",
            items: [
                "Atención al cliente",
                "Trabajo en equipo",
                "Responsabilidad",
                "Aprendizaje rápido",
                "Resolución de problemas"
            ]
        },
        {
            category: "Tecnología",
            items: [
                "Desarrollo de aplicaciones",
                "Interés en desarrollo móvil",
                "Bases de datos",
                "Programación"
            ]
        }
    ],

    projects: [
        {
            id: "proj-1",
            title: "Sistema QR para pedidos en restaurante",
            description: "Aplicación sencilla donde el cliente escanea un código QR asociado a una mesa, visualiza el menú del restaurante, selecciona productos y notifica al mesero cuando finaliza el pedido.",
            tags: ["QR", "Pedidos", "Restaurante"]
        }
    ]
};