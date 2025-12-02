const app = document.getElementById('app');

const routes = {
    "/" : "dashboard.html",
    "/projects": "projects.html",
    "/project-builder": "project-builder.html",
    "/settings": "settings.html",
    "/help": "help.html"
}

const navigation = async (route) => {
    const page = routes[route] || routes["/"]
    const rep = await fetch(`/pages/${page}`).then(res => res.text())
    app.innerHTML = rep

    window.history.pushState({}, '', route)
}

document.addEventListener('click',  (e) => {
    e.preventDefault()
    navigation(e.target.href.replace(location.origin, ''))
})

window.addEventListener('popstate', () => navigation(location.pathname))

navigation(location.pathname || "/")


