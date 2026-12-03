# Podcaster

Podcaster is a small website to browse the episodes of **Black Mango**, a Spanish podcast about history, crime and adventure.

Project made by **Daniel Chaves Domínguez** (2nd year DAW) for the Web Interface Design course, using only **HTML5 and CSS3**, without JavaScript, frameworks or preprocessors.

**Live site:** https://daniel-chaves-dominguez.github.io/Podcaster/

## Views

- **Home (`index.html`):** 20 cards, one for each topic of the podcast. The search field is only visual, because the project has no JavaScript.
- **Podcast (`podcast.html`):** the details of the podcast and a table with its 138 episodes, grouped by topic. Each card on the home page takes you to its topic in the table.
- **Episode (`episode.html`):** the description of an episode, with links to YouTube, and an HTML5 audio player.

All the pages share the same header, with a menu to move between the three views, and the same footer.

All the animations and effects are made with CSS.

## Folder structure

```
Podcaster/
├── index.html      Home page with the topics
├── podcast.html    Podcast details and table of episodes
├── episode.html    Episode details and audio player
├── css/
│   └── styles.css  All the styles
└── README.md
```

The images and the audio are hosted on Cloudinary and linked by their URL.

## How to view it

Nothing needs to be installed. You can open `index.html` in Chrome or use the **Live Server** extension for VS Code (right click on `index.html` > *Open with Live Server*).

The fade between pages does not work if you open the files directly, so use Live Server or the live site to see it.

## Screenshots

### Home

![Home page](https://res.cloudinary.com/duzljw2pp/image/upload/f_auto,q_auto,w_1200/v1795784753/captura-index-nueva_zzhrcr.png)

### Podcast

![Podcast page](https://res.cloudinary.com/duzljw2pp/image/upload/f_auto,q_auto,w_1200/v1795784753/captura-podcast-nueva_jvowsd.png)

### Episode

![Episode page](https://res.cloudinary.com/duzljw2pp/image/upload/f_auto,q_auto,w_1200/v1795784753/captura-episode-nueva_rjimel.png)

## Next steps

This started as a class project, but I want to keep improving it once it has been marked:

- Rename the site from "Podcaster" to "Black Mango" and share it with the podcast's creators.
- Remove the parts the exercise asked for but that do not do anything yet: the "Author" text on the cards, the badge and the search field.
- Make every episode open its own page or its own video, instead of all of them opening the same example episode.
- Add a search that really filters the topics, using JavaScript, which was not allowed in this exercise.
- Translate the labels that had to stay in English (Episodes, Title, Date and Duration).
- Keep adding the new episodes as they come out.

## Credits

This is a class project with no official connection to Black Mango. The name, logo, images, audio and episode information belong to its creators. You can watch all the episodes on their [YouTube channel](https://www.youtube.com/@blackmangopodcast).
