import { createContext, useContext } from 'react';

/**
 * Curso del panel docente (T-47). En /docente vale el curso del docente: las pantallas de clases,
 * material, notas y asistencia se limitan a ese curso. En /admin es null (todos los cursos).
 */
export const CursoFijoContext = createContext<string | null>(null);

export const useCursoFijo = () => useContext(CursoFijoContext);
