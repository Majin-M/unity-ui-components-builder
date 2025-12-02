export const getProjects = () => JSON.parse(localStorage.getItem('projects') || "[]");

export const saveProjects = (projects) => localStorage.setItem('projects', JSON.stringify(projects));

export const generateTechnicalName = (name) => name.toLowerCase().replace(/\s+/g, '') + Date.now();