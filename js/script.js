// JavaScript file
let numButtonClicks = 0;
function buttonClicked() {
    numButtonClicks = numButtonClicks + 1;
    document.getElementById("mainDiv").textContent =
        "Button Clicked times: " + numButtonClicks;
}

function GhostFleetHover() {
    document.getElementById("mainDiv").textContent = "Ghost Fleet is the space exploration division of Ghost Industries. The following novels explore the origins and evolution of Ghost Fleet, beginning with its sister organization, Planetary Defense. Together, these stories chronicle humanity's first steps into a larger galactic community and the challenges faced by those tasked with defending and exploring the stars.";
}

function BookZerobuttonClicked() {
    document.getElementById("mainDiv").textContent =
        "The Last Guardians of Paradine tells the tragic origin of humanity's first civilization, Paradine, a world created to uphold the balance between Light and Darkness. For thousands of years, three sacred Orders protected their people while advancing science to unimaginable heights, mastering warp travel, slipspace, and travel between realities. But as the Prince of Darkness slowly corrupted their society from within, the civilization collapsed. Before the final fall, Keeper Athenis entrusted four legendary sets of Bracelets to her greatest Guardians, sending them through passageways to preserve humanity's future. Scattered across distant worlds, Salayia, Econ, and Jatovi each begin new lives. While Salayia dedicates himself to teaching and guiding a primitive people, Econ unknowingly falls under the influence of a corrupted artifact that twists him toward Darkness. Years later, the two friends reunite in a heartbreaking confrontation that ends in sacrifice, forgiveness, and redemption. Their descendants secretly preserve the legacy of the Guardians for thousands of years, laying the foundation for the events of Planetary Defense and the beginning of the Ghost Fleet saga.";
}

function BookOnebuttonClicked() {
    document.getElementById("mainDiv").textContent =
        "Planetary Defense kicks off an explosive new science fiction military thriller series that follows scientist Ken Johnson after a catastrophic accident leaves his body comatose but frees his consciousness within a hospital’s digital network. Alongside fellow prodigy Dr. Cindy Donaldson, Ken unlocks groundbreaking genetic capabilities and a revolutionary clean energy source—discoveries that instantly draw the crosshairs of global terrorists and rogue factions as geopolitical tensions reach a breaking point. To counter these rising threats, Ken uses his newfound abilities and resources to forge Planetary Defense, an elite, off-the-books division of Ghost Fleet. Blending hard sci-fi, digital consciousness, and high-stakes covert action, this gripping opening volume pits advanced human potential against the dark realities of modern warfare.";
}

function BookTwobuttonClicked() {
  document.getElementById("mainDiv").textContent =
    "The Loretta follows Fleet Admiral Ken Johnson (Commander Graveyard Ghost) and Dr. Sam Connors after an experimental flight accident strands them hundreds of light-years from Earth. Rescued by the alien starship Loretta, they discover that its people believe Ghost Fleet is responsible for a war that has plagued their civilizations for generations. While repairing their shuttle, the two humans build friendships with the ship's diverse crew, uncover political and social tensions within Loren society, and become entangled in a mystery involving time travel, ancient artifacts, and forces that blur the line between advanced science and magic. As they work to prevent a devastating future conflict, Ghost and Sam must decide whether changing history is worth the risks it may unleash.";
}

function BookthreebuttonClicked() {
  document.getElementById("mainDiv").textContent =
    "Beta Prime follows Ghost and Sam Connors after they become stranded on an alien world ruled by invading Assyrians. Joining forces with the Catizoids, they must help liberate the planet while uncovering ancient secrets and finding a way home.";
}

function BookfourbuttonClicked() {
    document.getElementById("mainDiv").textContent =
        "Return to Beta Prime follows Ghost and Sam after their long-awaited return to Earth with several Catizoid companions. While introducing their alien friends to humanity, they must also deal with growing tensions on Beta Prime, new discoveries, and the challenges of uniting two very different worlds.";
}

function BookfivebuttonClicked() {
    document.getElementById("mainDiv").textContent =
        "Assyria uncovers some of the greatest mysteries in the Ghost Fleet universe. As Emperor Hoshea struggles to prevent civil war, the truth behind Beta Prime's destruction, the Guardians, the Bracelets of Power, and the rise of sentient artificial intelligence begins to emerge.";
}

function ExtrabuttonClicked() {
    document.getElementById("mainDiv").textContent =
        "Short stories";
}

function MouseClear() {
    document.getElementById("mainDiv").textContent =
        "";
}

function downloadPDF1() {
    //ert("Download button clicked");
    const a = document.createElement('a');
    a.href = 'pdf/short-stories/The-Marine-and-the-Silent-Ship.pdf';
    a.download = 'The-Marine-and-the-Silent-Ship.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
}

function downloadPDFChapter1() {
    //ert("Download button clicked");
    const a = document.createElement('a');
    a.href = 'pdf/excerpts/The_Awakening_-_a_sample_from_Planetary_Defense_by_KC_Smith.pdf';
    a.download = 'The_Awakening_-_a_sample_from_Planetary_Defense_by_KC_Smith.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
}

function downloadPDFChapter2() {
    //ert("Download button clicked");
    const a = document.createElement('a');
    a.href = 'pdf/excerpts/The_Awakening_of_a_Guardian_-_a_sample_from_Planetary_Defense_by_KC_Smith.pdf';
    a.download = 'The_Awakening_of_a_Guardian_-_a_sample_from_Planetary_Defense_by_KC_Smith.pdf';
    a.download = 'The_Awakening_of_a_Guardian_-_a_sample_from_Planetary_Defense_by_KC_Smith.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
}
