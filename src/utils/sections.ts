export const SECTION_ORDER = [
    "Era de Triunfo",
    "Los Señores de Hierro",
    "El Rey de los Poseídos",
    "El Rey de los Poseídos II",
    "La Casa de los Lobos",
    "La Profunda Oscuridad",
    "Facciones",
    "Actividades",
    "Crisol",
    "Las Pruebas de Osiris",
    "SRL",
    "Incursiones",
    "Incursiones II",
    "Inicio de clase",
    "Clase",
    "Comerciante",
    "Comerciante II",
    "Comerciante V",
    "Comunidad",
    "Promocional",
    "Evento",
    "Eververso",
    "Desconocido",
];

export const SECTION_ID_BY_NAME: Record<string, number> = Object.fromEntries(
    SECTION_ORDER.map((name, index) => [name, index + 1]),
);

export const NO_SECTION = "Otros";
export const NO_SECTION_ID = 0;
