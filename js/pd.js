
    const characterData = {
        ken: {
    title: "Fleet Admiral Ken Johnson",
    desc: "Protagonist and founder of Ghost Industries, Planetary Defense, and Ghost Fleet (known by his code name Commander Graveyard Ghost). In his early 60s at the start, a physicist with expertise in quantum mechanics and nuclear physics. After a near-fatal accident he is rejuvenated to appear in his mid-20s; a visionary and spiritual leader of Planetary Defense.",
    image: "images/Ken Johnson.jpeg"
  },
        cindy: {
            title: "Dr. Cindy Donaldson",
            desc: "Co-protagonist: medical doctor and scientist with multiple doctorates (medicine, bioengineering, genetics). Young, highly intelligent, long dirty-blonde hair and blue eyes. A key figure in the virtual world and in medical advancements.",
            image: "images/Dr. Cindy Donaldson.png"
        },
        david: {
            title: "David Johnson",
            desc: "Ken's grandson and computer prodigy. At 23 he holds a master's in computer programming and is working on a PhD. Creator of the Virtual Labs program; described as handsome with sandy brown hair and soft brown eyes.",
            image: "images/David Johnson.png"
        },
        julie: {
            title: "Julie Smith",
            desc: "Cindy's best friend, a doctor and neurosciences resident at Foothill Presbyterian Hospital. 21–23 years old with black hair cut in a bob and hazel eyes; David's girlfriend.",
            image: "images/Dr. Julie Smith.png"
        },
        leon: {
            title: "Leon MacLeod",
            desc: "System administrator at UCLA and friend of David; later recruited for advanced signal analysis. Scottish, wild red hair, deep blue eyes, with multiple degrees in computing, quantum engineering, physics, electrical engineering, and communications.",
            image: "images/leon-macleod-name-card.jpg"
        },
        sam: {
            title: "Sam Connors",
            desc: "Ken's top scientist and close friend. About 28 years old, 5'10, short reddish-brown hair, PhD in quantum physics and chemistry, and a black belt in martial arts.",
            image: "images/Sam Conners.jpeg"
        },
        isaac: {
            title: "Isaac Econovich",
            desc: "Russian anti-terrorism expert and later leader of Zashchitniki Zemli (Defenders of the Earth). Born 1963, athletic and intelligent; appears youthful after a near-death experience and DNA reset. Has a family legacy involving a magical box (Econ's box).",
            image: "images/Isaac Econovich 2.png"
        },
        regina: {
            title: "Regina Econovich",
            desc: "Isaac's wife, a geologist and environmental scientist. Charcoal brown hair, mahogany eyes, described as beautiful and intelligent; works in geology and environmental research.",
            image: "images/Regina 2.png"
        },
        greta: {
            title: "Greta Faust",
            desc: "Isaac's close friend and scientist. Stout, about 160cm, ash-brown hair, hazel eyes, PhD in quantum mechanics; twin sister of Eric Fritz.",
            image: "images/Greta Faust.jpeg"
        },
        eric: {
            title: "Eric Fritz",
            desc: "Scientist and engineer, twin brother of Greta. Holds multiple PhDs and is key in developing new energy systems and engines; known as 'The Professor'.",
            image: "images/Eric_Fritz.jpg"
        },
        peter: {
            title: "Peter Hall",
            desc: "Retired US Marine Corps Brigadier General who becomes head of security and anti-terrorism at Ghost Industries/Planetary Defense. 6'2, African-American, short gray hair, direct and efficient.",
            image: "images/Peter Hall.jpeg"
        },
        roy: {
            title: "Colonel Roy Dickerson",
            desc: "Head of counter-terrorism training and later security chief. 5'11, muscular, sandy brown hair, brown eyes, a decorated combat veteran with a difficult history concerning behavior toward women under his command.",
            image: "images/Roy_Dicerson.jpg"
        },
        lori: {
            title: "Lori Rutherford",
            desc: "Weapons expert and head of advanced weapons at Planetary Defense. PhD in quantum mechanics, Masters in physics, previously worked at JPL designing advanced weapon systems.",
            image: "images/Lora_Rutherford.jpg"
        },
        mary: {
            title: "Mary Chambers (The Marine)",
            desc: "Elite Marine and Guardian; 5'4, petite, highly skilled, black belt in martial arts. Overcomes adversity including a wrongful court-martial and near-death experiences and becomes a symbol of heroism.",
            image: "images/The Marine-Mary Chambers.png"
        }
    };

    //function showCharacter(key) {
    //    document.getElementById('modalTitle').innerText = characterData[key].title;
    //    document.getElementById('modalDesc').innerText = characterData[key].desc;
    //    document.getElementById('characterModal').style.display = 'block';
    //}

    function showCharacter(key) {
        if (characterData[key]) {
            document.getElementById('modalTitle').innerText = characterData[key].title;
            document.getElementById('modalDesc').innerText = characterData[key].desc;

            // Set the image source
            const modalImage = document.getElementById('modalImage');
            modalImage.src = characterData[key].image; // Set the image source
            modalImage.alt = characterData[key].title; // Set alt text

            document.getElementById('characterModal').style.display = 'block';
        } else {
            console.error('Character not found:', key);
        }
    }


    function closeModal() {
        document.getElementById('characterModal').style.display = 'none';
    }

    // Optional: Close modal when clicking outside of it
    window.onclick = function(event) {
        const modal = document.getElementById('characterModal');
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
     
    

    // Optional: Close modal when pressing the Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === "Escape") {
            closeModal();
        }
    }); 


