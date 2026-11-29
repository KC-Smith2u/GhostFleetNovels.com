const characterData = {
ghost: {
    title: "Fleet Admiral Ken Johnson (Graveyard Ghost)",
    desc: "Protagonist and founder of Ghost Industries, Planetary Defense, and Ghost Fleet (known by his code name Commander Graveyard Ghost). A scientist who along with Sam Connors, after accidentally discovering faster-than-light travel during an engine test aboard Shuttle Two, finds themselves lost and stranded aboard an alien starship.<br /> &bull; Role: Protagonist, scientist, owner of Ghost Industries, Fleet Admiral.",
    image: "images/Ghost-1.png"
  },
  sam: {
    title: "Sam Connors",
    desc: "Ken's top scientist and close friend. About 28 years old, 5'10, short reddish-brown hair, PhD in quantum physics and chemistry, and a black belt in martial arts. After accidentally discovering faster-than-light travel during an engine test aboard Shuttle Two, he finds himself lost and stranded aboard an alien starship.",
    image: "images/Sam-1.png"
  },
    sam: {
        title: "Sam Connors",
        desc: "Ken's top scientist and close friend. About 28 years old, 5'10, short reddish-brown hair, PhD in quantum physics and chemistry, and a black belt in martial arts. After accidentally discovering faster-than-light travel during an engine test aboard Shuttle Two, he finds himself lost and stranded aboard an alien starship.",
        image: "images/sam-1.png"
    },
    krazt: {
        title: "Admiral Elect C’rzel Krazt",
        desc: "Commander of the Loretta.",
        image: "images/krazt-1.png"
    },
    batez: {
        title: "Zh’rty Batez",
        desc: "Resource Officer aboard the Loretta.",
        image: "images/batez.png"
    },
    lonzy: {
        title: "Commander Lonzy Xyzot",
        desc: "Cartography and Astrophysics Commander, fourth in command onboard the Loretta.",
        image: "images/lonzy.png"
    },
    zenna: {
        title: "Lieutenant Zeena Xyzot",
        desc: "Assistant Chief Engineer onboard the Loretta.",
        image: "images/zeena.png"
    },
    boltz: {
        title: "Master Sergeant Boltz",
        desc: "Role: Boren security Chief, assigned as Ghost's personal escort.",
        image: "images/boltz.png"
    },
    zeek: {
        title: "Sergeant Zeekm’ze Nzorgat",
        desc: "Boren security assigned as Sam's personal escort.",
        image: "images/zeek.png"
    },
    ptzil: {
        title: "P'Tzil Krazt",
        desc: "Civilian silver-skinned Loren. Admiral Elect Krazt's wife. Runs the largest shopping center aboard the Loretta, and previously worked at JPL designing advanced weapon systems.",
        image: "images/krazt-2.png"
    }
};

function showCharacter(key) {
    if (characterData[key]) {
        document.getElementById('modalTitle').innerText = characterData[key].title;
        document.getElementById('modalDesc').innerHTML = characterData[key].desc;

        const modalImage = document.getElementById('modalImage');
        modalImage.src = characterData[key].image;
        modalImage.alt = characterData[key].title;

        document.getElementById('characterModal').style.display = 'block';
    } else {
        console.error('Character not found:', key);
    }
}

function closeModal() {
    document.getElementById('characterModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('characterModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});