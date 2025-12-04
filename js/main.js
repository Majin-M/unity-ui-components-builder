import { getProjects } from './helper.js';
const app = document.getElementById('app');
const btnModal = document.getElementById('createProjectBtn');
const form = document.getElementById('myForm');


const routes = {
    "/" : "dashboard.html",
    "/projects": "projects.html",
    "/project-builder": "project-builder.html",
    "/settings": "settings.html",
    "/help": "help.html"
}

//On rend la fonction asynchrone afin de pouvoir lancer la fonction navigation en parallèle du reste du code

const navigation = async (route) => {
    const page = routes[route] || routes["/"]
    
    /* 
     fetch prend le resultat de la promesse de la navigation qui donne 
     la page html liée à la route au format .txt
    */
    const rep = await fetch(`/pages/${page}`).then(res => res.text())
    app.innerHTML = rep

    //on ajoute la route choisi dans l'historique du navigateur

    window.history.pushState({}, '', route)

    initPageDashboardPage()
}
console.log(getProjects())

document.addEventListener('click',  (e) => {
    if(e.target.matches('[data-link]')) {
        e.preventDefault()
        navigation(e.target.href.replace(location.origin, ''))
    }
})

window.addEventListener('popstate', () => navigation(location.pathname))

navigation(location.pathname || "/")


//la fonction va permetre de charger les éléments de la page dashboard juste après que la logique de navigation ce soit terminé
function initPageDashboardPage() {
  const btnModal = document.getElementById('createProjectBtn');
  const form = document.getElementById('myForm');

  //ici si on a bien récupérer le bouton on ajoute un écouteur d'événement click qui va ajouter la classe open au formulaire pour l'afficher
  if (btnModal) {
    btnModal.addEventListener('click', () => {
      form.classList.add('open')
    });
  }

  //ici si on a bien récupérer le formulaire on ajoute un écouteur d'événement click sur le bouton annuler qui va retirer la classe open pour le masquer
  if(form) {
    form.children[3].addEventListener('click', () => {
      form.classList.remove('open')
    })

    form.addEventListener('submit', (e) => {
      e.preventDefault()
      
      const formdata = new FormData(form)
      if(!formdata.get('name')) {
        alert('Veuillez entrer un nom')
        return
      }

      const projetcs = getProjects()
      
      const exist = projetcs.some((p) => p.name === formdata.get('name'))
      if(exist) {
        alert('Ce projet existe déjà')
        return
      }
    })
  }
}
