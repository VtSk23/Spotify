document.addEventListener('DOMContentLoaded', () => {
    const artistsData = [
    { name: "Boney M.", Image: "./img/bm.jpg" },
    { name: "Gigi D'Agostino", Image: "./img/gg.jpg" },
    { name: "Laura Branigan", Image: "./img/lb.jpg" },
    { name: "La Bouche", Image: "./img/lbo.jpg" },
    { name: "Michael Jackson", Image: "./img/mj.jpg" },
    { name: "Roxette", Image: "./img/rxt.jpg" },
    { name: "SNAP!", Image: "./img/sp.jpg" }
    ];

    const albumsData = [
        { name: "Dreams", artist: "2 Brothers on 4th Floor", image: "./img/2b.jpg" },
        { name: "Ready for Romance", artist: "Modern Talking", image: "./img/3a.jpg" },
        { name: "Forever Young", artist: "Alphaville", image: "./img/bj.jpg" },
        { name: "François", artist: "Desireless", image: "./img/fr.jpg" },
        { name: "Noel", artist: "Noel", image: "./img/nl.jpg" },
        { name: "Self Control", artist: "Laura Branigan", image: "./img/sc.jpg" },
        { name: "Trinere's in the House!", artist: "Trinere", image: "./img/tn.jpg" }
    ];

    const artistsGrid = document.querySelector('.artists-grid')
    const albumsGrid = document.querySelector('.albums-grid')
  
    artistsData.forEach( artists => {
        const artistsCard = document.createElement('div')
        artistsCard.classList.add('artist-card')

        artistsCard.innerHTML = `
            <img src="${artists.Image}" alt=imagem do "${artists.name}">
            <h3>${artists.name}</h3>
            <p>Artista</p>
        `
        artistsGrid.appendChild(artistsCard)
    })

    albumsData.forEach( albums => {
        const albumsCard = document.createElement('div')
        albumsCard.classList.add('albums-card')

        albumsCard.innerHTML = `
            <img src="${albums.image}" alt=imagem do "${albums.name}">
            <h3>${albums.name}</h3>
            <p>${albums.artist}</p>

        `

        albumsGrid.appendChild(albumsCard)
    })
})


