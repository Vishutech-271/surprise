const startSurprise = document.getElementById("start-surprise");
const birthdayScreen = document.getElementById("birthday-screen");
const noteScreen = document.getElementById("note-screen");
const envelope = document.getElementById("envelope");

startSurprise.addEventListener("click", () => {

    startSurprise.disabled = true;

    startSurprise.innerHTML = `
        One moment...
        <span>♡</span>
    `;

    birthdayScreen.style.opacity = "0";
    birthdayScreen.style.transform = "scale(0.98)";

    setTimeout(() => {

        birthdayScreen.classList.add("hidden");
        noteScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 500);

});

envelope.addEventListener("click", () => {

    envelope.classList.toggle("open");

});

const continueFromNote = document.getElementById("continue-from-note");
const memoriesScreen = document.getElementById("memories-screen");

continueFromNote.addEventListener("click", () => {

    continueFromNote.disabled = true;

    continueFromNote.innerHTML = `
        Next memory...
        <span>♡</span>
    `;

    noteScreen.style.opacity = "0";
    noteScreen.style.transform = "scale(0.98)";

    setTimeout(() => {

        noteScreen.classList.add("hidden");
        memoriesScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 500);

});

const memoryCards = document.querySelectorAll(".memory-card");

memoryCards.forEach((card) => {

    card.addEventListener("click", () => {

        if (!card.classList.contains("front")) {
            return;
        }

        card.classList.add("memory-out");

        setTimeout(() => {

            card.classList.remove("front");
            card.classList.remove("memory-out");

            card.parentElement.prepend(card);

            const updatedCards =
                card.parentElement.querySelectorAll(".memory-card");

            updatedCards[updatedCards.length - 1].classList.add("front");

        }, 700);

    });

});


if (memoryCards.length > 0) {
    memoryCards[memoryCards.length - 1].classList.add("front");
}

const continueToTree = document.getElementById("continue-to-tree");
const treeScreen = document.getElementById("tree-screen");

continueToTree.addEventListener("click", () => {

    continueToTree.disabled = true;

    continueToTree.innerHTML = `
        Growing something...
        <span>🌱</span>
    `;

    memoriesScreen.style.opacity = "0";
    memoriesScreen.style.transform = "scale(0.98)";

    setTimeout(() => {

        memoriesScreen.classList.add("hidden");
        treeScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 600);

});

const treeHotspots = document.querySelectorAll(".tree-hotspot");
const treeMemory = document.getElementById("tree-memory");
const treeMemoryNumber = document.getElementById("tree-memory-number");
const treeMemoryText = document.getElementById("tree-memory-text");
const closeTreeMemory = document.getElementById("close-tree-memory");

const treeMemories = {
    1: {
        
        text: "Some moments don't need words, they simply stay with you. tere saath ghumna baithna alg hi feeling h♡"
    },
    2: {
        
        text: "tujhe yaad h,apni dosti kaise hui ki kaise class notes ke liye tune meri help kiya tha and class notes se hi mobile no. tk pahuche 😅"
    },
    3: {
        
        text: "mene kuch waden kiye h tujhse and i hope ki m use full fill kr pau pr is vakt mere bs m nhi h iske liye afsos hota h 🙂 ♡"
    },
    4: {
        
        text: "anyways tere saath har ek memory special h jisko ginana to mushkil h bhale hi hm log amne samne km mile ho lekin fir bhi hmne bahut si yaadein banaya h.  ab zyada khush mt ho bandariyaa 🐒🎀"
    }
};

treeHotspots.forEach((hotspot) => {

    hotspot.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        const memoryId = this.dataset.memory;
        const memory = treeMemories[memoryId];

        if (!memory) return;

        treeMemoryNumber.textContent = memory.number;
        treeMemoryText.textContent = memory.text;

        // Bloom
        hotspot.classList.remove("bloomed");
        void hotspot.offsetWidth;
        hotspot.classList.add("bloomed");

        // Show first so dimensions are available
        treeMemory.classList.remove("hidden");

        const art = document.querySelector(".tree-art");

        const artRect = art.getBoundingClientRect();
        const hotspotRect = hotspot.getBoundingClientRect();

        const cardWidth = treeMemory.offsetWidth;
        const cardHeight = treeMemory.offsetHeight;

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        const gap = 16;
        const padding = 12;

        let x = 0;
        let y = 0;

        if (viewportWidth <= 600) {

            const screenPadding = 12;

            x =
                hotspotRect.left +
                (hotspotRect.width / 2) -
                (cardWidth / 2);

            y =
                hotspotRect.bottom +
                gap;

            x = Math.max(
                screenPadding,
                Math.min(
                    x,
                    viewportWidth -
                    cardWidth -
                    screenPadding
                )
            );

            if (
                y + cardHeight >
                viewportHeight - screenPadding
            ) {

                y =
                    hotspotRect.top -
                    cardHeight -
                    gap;
            }

            if (y < screenPadding) {

                y = screenPadding;
            }

            treeMemory.style.position = "fixed";

            treeMemory.style.left = `${x}px`;
            treeMemory.style.top = `${y}px`;

            treeMemory.style.transform = "none";

            return;
        }

        else {

            treeMemory.style.position = "absolute";

            const spaceRight =
                viewportWidth -
                hotspotRect.right;

            const spaceLeft =
                hotspotRect.left;


            if (
                spaceRight >=
                cardWidth + gap
            ) {

                x =
                    hotspotRect.right -
                    artRect.left +
                    gap;

            }

            else if (
                spaceLeft >=
                cardWidth + gap
            ) {

                x =
                    hotspotRect.left -
                    artRect.left -
                    cardWidth -
                    gap;

            }

            else {

                x =
                    hotspotRect.left -
                    artRect.left +
                    (
                        hotspotRect.width / 2
                    ) -
                    (
                        cardWidth / 2
                    );
            }

            y =
                hotspotRect.top -
                artRect.top +
                (
                    hotspotRect.height / 2
                ) -
                (
                    cardHeight / 2
                );

            if (
                artRect.left + x + cardWidth
                > viewportWidth - padding
            ) {

                x =
                    viewportWidth -
                    artRect.left -
                    cardWidth -
                    padding;
            }

            if (
                artRect.left + x
                < padding
            ) {

                x =
                    padding -
                    artRect.left;
            }

            if (
                artRect.top + y
                < padding
            ) {

                y =
                    padding -
                    artRect.top;
            }

            if (
                artRect.top + y + cardHeight
                > viewportHeight - padding
            ) {

                y =
                    viewportHeight -
                    artRect.top -
                    cardHeight -
                    padding;
            }

        }

        treeMemory.style.left = `${x}px`;
        treeMemory.style.top = `${y}px`;
        treeMemory.style.transform = "none";

    });

});

if (closeTreeMemory) {

    closeTreeMemory.addEventListener("click", () => {

        treeMemory.classList.add("hidden");

    });

}

const continueToWishes =
    document.getElementById("continue-to-wishes");

const wishesScreen =
    document.getElementById("wishes-screen");

continueToWishes.addEventListener("click", () => {

    continueToWishes.disabled = true;

    continueToWishes.innerHTML = `
        One last little surprise...
        <span>♡</span>
    `;

    treeScreen.style.opacity = "0";
    treeScreen.style.transform = "scale(0.98)";

    setTimeout(() => {

        treeScreen.classList.add("hidden");
        wishesScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 600);

});

const wishCard = document.getElementById("wish-card");

wishCard.addEventListener("click", () => {

    wishCard.classList.toggle("open");

});

const chocolateGift =
    document.getElementById("chocolate-gift");

const giftScreen =
    document.getElementById("gift-screen");

const continueFromWish = document.createElement("button");

continueFromWish.type = "button";
continueFromWish.className = "continue-wish";
continueFromWish.innerHTML = `
    One more thing...
    <span>→</span>
`;

wishCard.parentElement.appendChild(continueFromWish);


continueFromWish.addEventListener("click", () => {

    wishesScreen.style.opacity = "0";
    wishesScreen.style.transform = "scale(0.98)";

    setTimeout(() => {

        wishesScreen.classList.add("hidden");

        giftScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 600);

});

const chocolateMessage =
    document.getElementById("chocolate-message");


chocolateGift.addEventListener("click", () => {

    chocolateGift.style.transform =
        "scale(0.94) rotate(-2deg)";

    setTimeout(() => {

        chocolateGift.style.display = "none";

        chocolateMessage.classList.remove("hidden");

    }, 350);

});

const finishSurprise =
    document.getElementById("finish-surprise");

const finalScreen =
    document.getElementById("final-screen");


finishSurprise.addEventListener("click", () => {

    finishSurprise.disabled = true;

    finishSurprise.innerHTML = `
        Happy Birthday ♡
    `;

    giftScreen.style.opacity = "0";
    giftScreen.style.transform = "scale(0.98)";

    setTimeout(() => {

        giftScreen.classList.add("hidden");

        finalScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 600);

});