//on crée une fonction qui récupère la chaine de caractères correspondant aux projets et la transforme en objet
export const getProjects = () => JSON.parse(localStorage.getItem('projects') || "[]");

// on crée une fonction qui enregistre les objets correspondants aux projets et jes transforme en chaine de caractères pour être stocker dans le localstorage
export const saveProjects = (projects) => localStorage.setItem('projects', JSON.stringify(projects));

//on remplace les caractères spéciaux par un vide
export const generateTechnicalName = (name) => name.toLowerCase().replace(/\s+/g, '');