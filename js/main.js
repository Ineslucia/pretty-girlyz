// ============================================================
// Pretty GirlyZ shared website interactions
// This file is loaded by every page. Each section below controls
// one feature, so you can find things without changing other parts.
// ============================================================

// Shortcuts: $ finds one element; $$ finds every matching element.
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// A short loading moment for the Pretty GirlyZ world.
const loadingMessages = [
    'Twinklebun is looking for Moonkitty...',
    'Moonkitty is waiting for Twinklebun...',
    'Collecting sparkles...'
];
const loadingMessage = loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
document.body.insertAdjacentHTML('afterbegin', `<div class="loading-screen" role="status" aria-live="polite"><div class="loading-mascots">🐰 <span>✦</span> 🌙</div><p>${loadingMessage}</p><strong>Loading...</strong></div>`);
window.addEventListener('load', () => {
    const screen = $('.loading-screen');
    setTimeout(() => {
        screen?.classList.add('loading-complete');
        setTimeout(() => screen?.remove(), 450);
    }, 650);
});

// Gentle decorations that drift behind every page.
const backgroundSymbols = ['✦', '♡', '☾', '✧', '♥'];
const backgroundDecorations = Array.from({ length: 18 }, (_, index) => {
    const symbol = backgroundSymbols[index % backgroundSymbols.length];
    const x = (index * 37 + 8) % 96;
    const y = (index * 53 + 6) % 92;
    const size = 15 + (index % 4) * 6;
    const duration = 7 + (index % 5) * 1.4;
    const delay = -(index % 6) * 1.1;
    return `<span class="background-symbol" style="--x:${x}%;--y:${y}%;--size:${size}px;--duration:${duration}s;--delay:${delay}s">${symbol}</span>`;
}).join('');
document.body.insertAdjacentHTML('afterbegin', `<div class="background-decor" aria-hidden="true">${backgroundDecorations}</div>`);

// Shared header logo (the filename contains a space, so it is URL-encoded here).
$$('.brand').forEach(brand => {
    brand.setAttribute('aria-label', 'Pretty GirlyZ home');
    brand.innerHTML = '<img src="assets/Logo%20PrettyGirlyZ.png" alt="Pretty GirlyZ">';
});

$$('.site-footer strong').forEach(footerLogo => {
    footerLogo.innerHTML = '<img src="assets/Logo%20PrettyGirlyZ.png" alt="Pretty GirlyZ">';
    footerLogo.insertAdjacentHTML('afterend', '<img class="footer-heart-sticker" src="assets/TwinklebunMoonkitty%20heart.png" alt="Twinklebun and Moonkitty in a heart">');
});

// Ruby mode: a darker version of the Pretty GirlyZ colour world.
const themeKey = 'pretty-girlyz-theme';
const applyTheme = theme => {
    document.documentElement.dataset.theme = theme;
    $$('.theme-toggle').forEach(button => {
        const isRuby = theme === 'ruby';
        button.setAttribute('aria-pressed', String(isRuby));
        button.innerHTML = isRuby ? '☀ Pink mode' : '☾ Ruby mode';
    });
};
$$('.nav').forEach(nav => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.setAttribute('aria-label', 'Switch colour theme');
    nav.querySelector('.nav-toggle')?.before(button);
    button.addEventListener('click', () => {
        const nextTheme = document.documentElement.dataset.theme === 'ruby' ? 'pink' : 'ruby';
        localStorage.setItem(themeKey, nextTheme);
        applyTheme(nextTheme);
    });
});
applyTheme(localStorage.getItem(themeKey) || 'pink');

// Active nav link
const page = location.pathname.split('/').pop() || 'index.html';
$$('.nav-links').forEach(nav => {
    if (nav.querySelector('a[href="photobook.html"]')) return;
    const link = document.createElement('a');
    link.href = 'photobook.html';
    link.textContent = 'Photobook';
    const album = nav.querySelector('a[href="album.html"]');
    album ? album.after(link) : nav.append(link);
});
$$('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) {
        a.classList.add('active');
    }
});

// Mobile nav toggle
$('.nav-toggle')?.addEventListener('click', () =>
    $('.nav-links').classList.toggle('open')
);

// Toast message
const toast = (message) => {
    const t = $('.toast');
    if (!t) return;
    t.textContent = message;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2600);
};

// Sparkles on click
document.addEventListener('click', e => {
    if (e.target.closest('[data-spark]')) {
        for (let i = 0; i < 10; i++) {
            const s = document.createElement('span');
            s.className = 'spark';
            s.textContent = i % 2 ? '✦' : '♡';
            s.style.left = e.clientX + 'px';
            s.style.top = e.clientY + 'px';
            s.style.setProperty('--x', `${(Math.random() - .5) * 180}px`);
            s.style.setProperty('--y', `${(Math.random() - .5) * 160}px`);
            document.body.append(s);
            setTimeout(() => s.remove(), 800);
        }
    }
});

// Hidden keepsakes
const finds = new Set(JSON.parse(localStorage.getItem('pgz-finds') || '[]'));

$$('[data-find]').forEach(el => {
    const item = el.dataset.find;
    if (finds.has(item)) {
        el.style.opacity = '.35';
    }
    el.addEventListener('click', event => {
        event.stopPropagation();
        const alreadyFound = finds.has(item);
        finds.add(item);
        localStorage.setItem('pgz-finds', JSON.stringify([...finds]));
        el.style.opacity = '.35';
        if (alreadyFound) {
            toast(`${item} is already in your keepsake collection! (${finds.size}/3)`);
        } else {
            toast(`${item} found! ${finds.size}/3 keepsakes collected`);
        }
        const prog = $('#find-progress');
        if (prog) {
            prog.style.width = `${(finds.size / 3) * 100}%`;
            $('#find-count').textContent = `${finds.size} / 3`;
            if (finds.size === 3) {
                $('#unlock-btn').disabled = false;
                $('#unlock-note').textContent = 'All keepsakes found — your letter is ready.';
            }
        }
    });
});

// Progress bar initialization
const progress = $('#find-progress');
if (progress) {
    progress.style.width = `${(finds.size / 3) * 100}%`;
    $('#find-count').textContent = `${finds.size} / 3`;

    if (finds.size === 3) {
        $('#unlock-btn').disabled = false;
        $('#unlock-note').textContent = 'All keepsakes found — your letter is ready.';
    }
}

$('#unlock-btn')?.addEventListener('click', () =>
    $('.secret-letter').classList.add('open')
);

// Mascot interactions
$$('[data-mascot]').forEach(el =>
    el.addEventListener('click', () => {
        const bunny = el.dataset.mascot === 'bunny';
        $('#mascot-speech').textContent = bunny
            ? '✦ “Let’s make today sparkle!”'
            : '☾ “Rest here for a while.”';

        el.animate(
            [
                { transform: 'scale(1)' },
                { transform: 'scale(1.12) rotate(5deg)' },
                { transform: 'scale(1)' }
            ],
            { duration: 500 }
        );

        const r = el.getBoundingClientRect();
        for (let i = 0; i < 9; i++) {
            const s = document.createElement('span');
            s.className = 'spark';
            s.textContent = bunny ? '✦' : '☾';
            s.style.left = (r.left + r.width / 2) + 'px';
            s.style.top = (r.top + r.height / 2) + 'px';
            s.style.setProperty('--x', `${(Math.random() - .5) * 190}px`);
            s.style.setProperty('--y', `${(Math.random() - .5) * 150}px`);
            document.body.append(s);
            setTimeout(() => s.remove(), 800);
        }
    })
);

// Album lyrics
const lyrics = {
    "10": "Verse 1 (energetic, bouncy)\nDifferent provinces, same vibe\nTexts keep blowing up, always alive\nI tell you my wins, you tell me yours\nSharing our days, endless tours\nLaser eyes now, no glasses in sight\nWe cheer each other through the night\n\nPre-Chorus (short, punchy)\nWhen life gets heavy, we don’t fold\nSide by side, we’re brave and bold\nDistance can’t touch this flair\nYou’re my person — always there\n\nRap Chorus (fast, hype)\nFar but near, we run this game\nSharing our lives, yeah, we’re not the same\nLaugh, cry, hype each other up\nMessages fly, we fill the cup\nStories we tell, secrets we spill\nWe lift each other — that’s the thrill\nFar but near, we don’t care\nBest friends forever, always there\n\nVerse 2 (playful, confident)\nSchool drama? I got the scoop\nYou cheer me up, I boost your mood\nLittle troubles, big wins too\nWe celebrate life, me and you\nScreens can’t break what we feel\nEven far away, our bond is real\n\nPre-Chorus 2 (short build)\nDistance is small when hearts collide\nSide by side, ride or die\nNo matter the place, no matter the air\nWe shine together, always there\n\nRap Chorus (repeat + hype)\nFar but near, we run this game\nSharing our lives, yeah, we’re not the same\nLaugh, cry, hype each other up\nMessages fly, we fill the cup\nStories we tell, secrets we spill\nWe lift each other — that’s the thrill\nFar but near, we don’t care\nBest friends forever, always there\n\nBridge (call & response / chant style)\nHey! I see you smiling on my screen — yeah!\nHey! You lift me up when life gets mean — hey!\nDistance don’t matter, heart to heart\nBest friends forever, never apart\n\nFinal Chorus / Drop (full energy)\nFar but near, we run this game\nSharing our lives, yeah, we’re not the same\nLaugh, cry, hype each other up\nMessages fly, we fill the cup\nStories we tell, secrets we spill\nWe lift each other — that’s the thrill\nFar but near, we don’t care\nBest friends forever — we’re always there!",
    "11": "(Soft fingerpicked guitar. Slow. Emotional.)\n\nVerse 1\n\nNot just a friend…\nMore than a name\nA quiet fire\nThat doesn’t fade\n\nWhen I get lost…\nYou’re the way\nYou’re the way\n\nPre-Chorus\n\nYou don’t rush\nYou don’t run\nYou just stay…\nWhen I fade away\n\nChorus\n\nFound family\nMy safe place\nA gentle hand\nIn crowded days\n\nMiles apart\nBut I still feel\nYou right here\nYou’re always real\n\nYou’re my calm\nWhen the world won’t slow\nYou’re my home\nEven when I go\n\nVerse 2\n\nMessy mornings\nTears I hide\nYou see through\nAnd stay by my side\n\nNo pretending\nNo disguise\nYou know me\nYou know my mind\n\nBridge (Soft → Emotional Build)\n\nDistance is only miles on a screen\nDoesn’t touch what we’ve always been\nThread by thread\nHeart to heart\nEven silence\nKeeps us close\n\n\nFinal Chorus (Bigger but still soft)\n\nFound family\nMy safe place\nA quiet light\nIn every phase\n\nMiles apart\nBut never gone\nYou’re my steady\nWhen I’m not strong\n\nYou’re my calm\nWhen the world won’t slow\nYou’re my home\nAnd you always know",
    "12": "SAME SKY\nIntro – Soft & Intimate\n\nDifferent streets, different views\nDifferent mornings, different moons\nBut I know when I look up high\nYou’re somewhere under the same sky\n\nVerse 1 \n\nDifferent province, different trains\nDifferent classrooms, different days\nYou tell me everything that’s new\nI send you pictures out of the blue\n\nFrom school stress to healing scars\nFrom bad days to wishing on stars\nYou knew me then, you know me now\nNo distance could break this down\n\nPre-Chorus\n\nWhen I feel small, you make it light\nWhen I lose hope, you remind me why\nEven miles can’t change what’s true\nHalf of my heart lives with you\n\nChorus \n\nWe’re under the same sky\nDifferent towns, same light\nNo matter how far we go\nYou’re still my home\n\nThrough every high and low\nYou’re the one who knows\nEven oceans in between\nDon’t change what we mean\n\nWe’re under the same sky\n\nVerse 2 \n\nYou saw me through the glow-up phase\nThrough laser eyes and better days\nWhen I felt lost, you held the line\nTold me, “Girl, you’re gonna shine.”\n\nFrom voice notes to random laughs\nFrom “you okay?” to “don’t look back”\nNo matter where this life may go\nWe’re closer than we even know\n\nPre-Chorus \n\nIf you’re crying, I feel it too\nIf you’re smiling, I’m smiling with you\nDifferent cities, same heartbeat\nEvery goodbye just feels like “see you soon.”\n\nChorus  – Bigger\n\nWe’re under the same sky\nDifferent towns, same light\nNo matter how far we roam\nYou’re still my home\n\nThrough every rise and fall\nYou’re my after-all\nEven miles apart\nYou’re stitched into my heart\n\nWe’re under the same sky\n\nBridge – Soft Drop Moment\n\nAnd when the nights feel long\nI remember we’re strong\nNot a single road too wide\nWith you right by my side\n\nOne day we’ll laugh at this\nAll the distance we survived\nBut until that day comes\nWe look up and feel alive\n\nFinal Chorus  – Concert Moment\n\nWe’re under the same sky\nDifferent worlds, same light\nNothing can pull us apart\nYou’re my forever heart\n\nThrough every twist of fate\nThrough every mile we wait\nNo matter where we fly\nWe’re under the same sky\n\nOutro \n\nDifferent streets…\nSame sky.",
    "13": "[Verse]\n\nShe calls me in the middle of the night\nWhen she's got something on her mind\nShe knows I'm down to hear the story\nLike she listens to mine\nI show up when she needs a friend\n'Cause I know she'll do the same\n\n \n\n[Prechorus]\n\nEven if you just wanna share stories\nEven if you just need a laugh\nEven if you just need to share tears\nIf you just need me\nI'm there\n\nChorus]\n\nIf you need someone to listen to\nIf you need someone to talk to\nIf you need someone to walk you\nThrough your ups and your downs\nYour highs and your lows\nI'll be around\n\nIf you need someone to talk to\nIf you need someone to listen to\nIf you need someone to walk you\nThrough your highs and your lows\nYour ups and your downs\nYou should know\nI'll stand by you\n\n\n\n  \n\n[Bridge]\n\nEven if it’s just to talk at midnight\nOr sit in silence till it feels right\nWe’re a pair of stars in the same sky\n\n\n\n[Verse 2]\n\nWhen you're worried\nI can tell\nYou know I know you so well\nWhen you're feeling down and out\nLet me know what it's about\nEven if you just want to share\nAll your stories\nI'll be there\n\n[Prechorus]\n\nEven if you just wanna share stories\nEven if you just need a laugh\nEven if you just need to share tears\nIf you just need me\nI'm there\n\n\nChorus]\n\nIf you need someone to listen to\nIf you need someone to talk to\nIf you need someone to walk you\nThrough your ups and your downs\nYour highs and your lows\nI'll be around\n\nIf you need someone to talk to\nIf you need someone to listen to\nIf you need someone to walk you\nThrough your highs and your lows\nYour ups and your downs\nYou should know\nI'll stand by you",
    "14": "Verse 1\nLately I’ve been thinking how lucky I am\nTo have your heart so close to my own\nIn all the quiet moments, the loud ones too\nI’ve always found a safe place in you\n\nYou make the smallest things feel gold\nJust being near feels like home\nAnd I don’t always say it clear\nBut I hope you feel it when I’m here\n\nPre-Chorus\nThrough every version I’ve outgrown\nYou never let me stand alone\n\nChorus\nI can be myself, every part\nEvery crack, every scar\nYou bring calm when my world’s unclear\nTurn simple days into something dear\nYou’re more than a friend, you’re home to me\nYou’re chosen family\nAnd I don’t wanna do life without you\nNo, I don’t wanna do life without you\n\nVerse 2\nI still remember the lights that night\nMusic shaking, city alive\nBut what stayed with me after the sound\nWas you right there when I looked around\n\nit’s not just moments everyone sees\nIt’s late-night talks and honesty\nThe inside jokes, the healing, too\nAll the ways I’ve grown with you\n\npre-chorus 2\nWhen everything feels heavy or new\nYou stay, you listen, you pull me through\n\nChorus\nI can be myself, every part\nEvery crack, every scar\nYou bring calm when my world’s unclear\nTurn simple days into something dear\nYou’re more than a friend, you’re home to me\nYou're my safe space endlessly\nAnd I don’t wanna do life without you\nNo, I don’t wanna do life without you\n\nBridge\nHey girly, if you ever forget\nWhat you mean to me\nEvery laugh, every tear we’ve met\nYou’re my constant, honestly\n\nThank you for being where I can land\nFor open arms and holding my hand\nFrom empty days to skies of blue\nEverything feels brighter with you\n\nIf this world gets loud or pulls us apart\nYou’ll always live inside my heart\n\nFinal-chorus\nI can be myself - unafraid\nEvery shadow, every shade\nWhen i lose my way somehow\nYou're the reason I stand proud\nYou’re more than a friend, you’re home to me\nMy forever family\nAnd I don’t wanna do life without you\nNever wanna do life without you\n\n\nHere’s to the moments yet to come\nThe healing, the laughter, the love\nI’m so grateful I get to say\nI found my family this way",
    "15": "Verse 1\nSun’s going down but we’re still laughing\nShopping bags and the day’s still flashing\nBubble tea cups on the table, empty\nTalking like we’ve got all night, maybe\n\nPhotos saved in my camera roll\nEvery blurry one is gold\nSidewalk glitter, city glow\nDon’t really wanna let this go\n\nPre-Chorus\nBut goodbye doesn’t mean the end\nIt just means “see you again”\nAlready counting down the days\nTill we’re back in the same place\n\nChorus\n\nUntil next time, don’t say goodbye\nJust “text me when you’re home tonight”\nFrom bubble tea to neon signs\nWe’ll do it all again in time\n\nUntil next time, don’t feel blue\nHalf my laughter lives with you\nToday was ours, and that’s enough\nWe’ll make more memories soon enough\n\nVerse 2\nTrain doors closing, waving slow\nBoth pretending we don’t know\nThat we’ll miss this day tomorrow\nBut it’s a sweet kind of sorrow\n\nScrolling through the photos now\nLaughing at the “what was that?”\nMaking plans before we sleep\nNext adventure’s already booked and deep\n\nPre-Chorus 2\nIt’s never really “the end”\nWhen your best friend’s one text away\nDifferent places, same old vibe\nWe’ll pick up right where we left tonight\n\nChorus\n\nUntil next time, don’t say goodbye\nJust “text me when you’re home tonight”\nFrom bubble tea to neon signs\nWe’ll do it all again in time\n\nUntil next time, don’t feel blue\nHalf my laughter lives with you\nToday was ours, and that’s enough\nWe’ll make more memories soon enough\n\nBridge (lighter, hopeful build)\nCounting down until the next hello\nLaughing ‘til our cheeks won’t glow\nEvery street we walk will know our name\nEvery silly joke will stay the same\nSo I’ll wave, but I won’t feel blue\n‘Cause the next café is waiting for you\n\nWe’re not ending, we’re on pause\nJust turning pages, that’s because\nThe best days don’t just disappear\nThey wait for us next time we’re here\n\nFinal Chorus (bittersweet, lingering)\n\nUntil next time, don’t say goodbye\nWe’ve got forever on our side\nFrom bubble tea to city lights\nWe’ll do it bigger next time, right?\n\nUntil next time, smile wide\nBest day ever, certified\nIt’s not the end, it’s just the climb\nSee you soon — until next time",
    "16": "Verse 1\n\nI was counting voices in the dark\nLike they’d keep the silence out\nEvery laugh just echoed back\nFading into doubt\n\nThen you stood there, steady as a line\nDrawn where I could land\nDidn’t try to pull me in\nJust let me understand\n\n\nPre-Chorus\n\nAll the noise I held onto\nStarted losing shape\nTurns out I was gathering\nWhat I didn’t need to take\n\n\nChorus\n\nI don’t need a thousand names\nSpinning in my head\nThere’s a quiet kind of rare\nIn every word you said\n\nSomething in the way you stay\nWhen the rest all leave\nOne heart worth a million\nIs enough for me\n\nVerse 2\n\nWe don’t fill the space with sound\nLet it breathe between\nLike a light you barely see\nStill shows what it means\n\nYou don’t sparkle for the room\nDon’t bend to be seen\nBut you cut through everything\nSharp and soft and clean\n\nPre-Chorus\n\nI was searching for a crowd\nTo tell me I was known\nBut you spoke in smaller ways\nThat felt like coming home\n\nChorus\n\nI don’t need a thousand names\nSpinning in my head\nThere’s a quiet kind of rare\nIn every word you said\n\nSomething in the way you stay\nWhen the rest all leave\nOne heart worth a million\nIs enough for me\n\nBridge\n\nIf the lights all disappear\nAnd the walls fall through\nThere’s a steady in your voice\nI can follow to\n\nNot the loudest, not the most\nBut the truest thing I’ve known\nHow one presence can outweigh\nEvery crowd I’ve ever known\n\nFinal Chorus\n\nI don’t need a thousand names\nOr a place to be seen\nThere’s a quiet kind of rare\nIn what you give to me\n\nWhen the world goes undefined\nYou’re the only thing I read\nOne heart worth a million\nIs enough for me",
    "17": "Spoken:\n\n“Some moments just feel brighter when you’re in them.”\n\n“Like the world makes a little more sense when we’re together.”\n\n“We’ve changed so much, but somehow we still laugh the same.”\n\n“And honestly? That’s one of my favorite things about us.”\n\n“No matter what’s happening around us,\nyou always bring me back to myself.”\n\n“And I hope I do that for you too.”\n\n“Thanks for being the kind of friend\nwho makes everything feel a little lighter.”\n\n“Thank you for every memory,\nevery laugh,\nevery moment we didn’t even realize\nwould mean this much one day.”\n\n“I’m so proud of you.\nOf who you are.\nAnd who you’re becoming.”\n\n\n“I love you.”\n\n“Happy birthday.”",
    "18": "Verse 1\n\nYou laugh at my broken jokes\nSteal the fries off your plate\nYou know all my quiet fears\nStill call me brave anyway\n\nYou show up in busted shoes\nBubble tea in your shaking hands\nSay,\n“Today might knock us down\nBut we’ll rise again.”\n\nChorus\n\nYou light up my world\nLike a firefly in my hands\nTiny little glow\nThat somehow understands\n\nWhen the dark gets too loud\nAnd the night won’t end\nYou light up my world\nMy firefly\nMy best friend\n\nVerse 2\n\nWe get lost on back roads\nWindows down, off-key songs\nYou say,\n“This is all we need\nJust to know we belong.”\n\nYou’ve seen me on my worst days\nOn that cold porch step\nDidn’t ask a single thing\nJust said,\n“Breathe…\nI’m not leaving yet.”\n\nChorus\n\nYou light up my world\nLike a firefly in my hands\nTiny little glow\nThat somehow understands\n\nWhen the dark gets too loud\nAnd the night won’t end\nYou light up my world\nMy firefly\nMy best friend\n\nBridge\n\nIf I ever lose my way\nCan I follow your small flame?\nIf the sky falls down on me\nYou’re the first name that I say\n\nFinal Chorus\n\nYou light up my world\nLike a firefly in my hands\nEvery flicker whispers\n“I’m here… here I am.”\n\nWhen the dark gets too loud\nYou’re my start and my end\nYou light up my world\nMy firefly\nMy best friend",
    "01": "Verse 1\nLate night scrolling, phone in my hand\nDidn’t know my world was about to expand\nOne random video, one comment line\nDidn’t feel like luck — felt like perfect time\n\nSame jokes, same songs on repeat\nLaughing like we’d already met on some old street\nDifferent screens but the feeling was real\nFrom the first “hey” I felt something click\n\nPre-Chorus\nFunny how a stranger can feel like home\nLike you’ve known them longer than you’ve known your own\nDidn’t chase it, didn’t make it fit\nTwo lives colliding in a single hit\n\nChorus\nWe met by chance, but it felt like fate\nTwo hearts vibing to the same mixtape\nFrom a TikTok screen to the front row lights\nFirst concert, screaming every line\nNow you’re the place my chaos escapes\nYeah, we met by chance — but we stayed\n\nVerse 2\nFirst time meeting, the crowd went wild\nSame band playing, we just smiled\nLooked at you through flashing lights\nAnd I knew this wasn’t “just one night”\n\nSame dreams, same way we see\nThe world makes sense when you’re with me\nNo pretending, no disguise\nJust honest laughs and late-night drives\n\nPre-Chorus 2\nFunny how the best things don’t need a plan\nJust one moment and you understand\nIt’s more than timing, more than a trend\nIt’s how a stranger becomes your best friend\n\nChorus\nWe met by chance, but it felt like fate\nTwo hearts vibing to the same mixtape\nFrom a TikTok screen to the front row lights\nFirst concert, screaming every line\nNow you’re the place my chaos escapes\nYeah, we met by chance — but we stayed\n\nBridge (lift the emotion here)\nIf I could rewind, I’d press replay\nEvery 2AM call we didn’t hang up that day\nSome people pass like trains in the rain\nBut you chose a seat and you remained\n\nNow it’s deeper than a comment thread\nIt’s every “I’m here” you ever said\nIn a world that scrolls and fades away\nYou’re the one who stayed\n\nFinal Chorus (slight variation for impact)\nWe met by chance, now you’re family\nMore than a moment, more than a memory\nSame music, same heartbeat inside\nStanding together on life’s wild ride\nIf the world gets loud, I’ll be okay\n’Cause we met by chance…\nAnd we stayed\n\nOutro\nOne random scroll, one perfect day\nYeah, we met by chance\nand the universe whispered \"stay\".",
    "02": "3 a.m., screen glowing low\nEveryone’s asleep, but we don’t go\nTalking ’bout nothing, talking ’bout life\nLosing track of time in the middle of the night\n\nSame old jokes, same tired eyes\nLaugh so hard we almost cry\nMiles between us, different skies\nBut you’re right here, every time I try\n\n\nFunny how the quiet feels okay\nWhen you’re a call away\n\n\nWe’re still awake when the world shuts down\nFour-hour calls, no rush, no sound\nDifferent places, same routine\nSame comfort on a small screen\nEven far away, you’re near\nLate-night talks, year after year\n\n\nMovie nights through a video call\nHalloween laughs, Christmas snowfalls\nCounting down, pressing play\nSame time, same way\n\nBlankets on, lights turned low\nQuoting lines we both know\nWish you were here, but this feels right\nSharing the same night\n\n\nThe miles don’t matter much tonight\nWhen we’re laughing till the morning light\n\n\nWe’re still awake when the world shuts down\nFour-hour calls, no rush, no sound\nDifferent places, same routine\nSame comfort on a small screen\nEven far away, you’re near\nLate-night talks, year after year\n\n\nNot everyone gets a friend like this\nThe kind you never outgrow or miss\nDistance tried, but it didn’t win\nIt just made better stories to tell in the end\n\nWe’re still awake, just me and you\nTurning distance into something true\nThrough holidays, screens, and late nights gone\nThis connection just kept holding on\nNo matter how far, I know it’s clear\nYou’re my best friend, always here\n\n“Oh my god… look at the time!\nWe’ve been talking for hours, but it didn’t feel like it.\nI think we should probably go to sleep…\nSo, I’ll see you next time.\nBye… love you, girl.\nGoodnight.”",
    "03": "Verse 1\nPhone lighting up, what’s the news?\nI need the full story, no excuse\nSchool day chaos, bubble tea spills\nLaughing so hard we give each other chills\n\nYou tell me your wins, I tell you mine\nLittle victories, big fails, all the time\nFrom messy hair to the random scene\nWe turn the ordinary into a dream\n\nPre-Chorus\nNo need to censor, no need to hide\nI wanna hear it all, every side\nSecrets, jokes, drama, or glee\nCome on bestie, just spill the tea\n\nChorus\n\nSpill the tea, let it all out\nEvery little story, every shout\nFrom the sweet to the messy scenes\nYou know I live for everything\n\nSpill the tea, don’t hold a thing\nLaugh, cry, scream — let’s feel the zing\nRandom chaos, wholesome energy\nThat’s just how it’s meant to be\n\nVerse 2\nBubble tea spills on the way home\nLaughing too loud in the quiet zone\nPhotos blurry, streets shining bright\nEvery silly moment feels just right\n\nText me the memes, the gossip, the news\nEven your “oops” moments, your weird shoes\nWe don’t need perfection, just the real\nEvery little laugh is part of the deal\n\nPre-Chorus 2\nNo filter needed, no judgment here\nI want every detail, loud and clear\nLate-night updates, mid-afternoon spree\nWe’re unstoppable — just spill the tea\n\nChorus (Repeat + More Energy)\n\nSpill the tea, let it all out\nEvery little story, every shout\nFrom the sweet to the messy scenes\nYou know I live for everything\n\nSpill the tea, don’t hold a thing\nLaugh, cry, scream — let’s feel the zing\nRandom chaos, wholesome energy\nThat’s just how it’s meant to be\n\nBridge (question & responds/ spoken)\nWait — WHAT?!\nNo way! \nOkay, spill it — everything!\nYEAH! \n\nFinal Chorus / Drop\n\nSpill the tea, let it all out\nEvery little story, every shout\nFrom the sweet to the messy scenes\nYou know I live for everything\n\nSpill the tea, don’t hold a thing\nLaugh, cry, scream — let’s feel the zing\nRandom chaos, wholesome energy\nForever us — that’s how it’s meant to be",
    "04": "Verse 1\nRemember that time we swore we were calm?\nFive minutes later causing alarms\nLaughing so hard we couldn’t breathe\nFalling apart in aisle three\n\nMatching outfits? Totally planned\nSame exact thought at the same time, again\nRandom phrases no one gets\nThat’s our thing — no regrets\n\nPre-Chorus\nWe don’t need a crowd\nWe’re loud enough\nWhole world fades\nWhen it’s just us\n\nChorus\n\nIt’s an inside joke — you had to be there\nOne look and we’re gone, gasping for air\nNobody else gets why we’re crying\nBut we’re laughing, not even trying\n\nIt’s an inside joke, our own little code\nTurning boring days into episodes\nCall it chaos, call it luck\nBest friend energy — level up\n\nVerse 2\nPhoto booth pictures, blurry and bright\nMaking memories out of a random night\nRunning late but we don’t care\nWhole city feels lighter when you’re there\n\nFrom bubble tea spills to wrong bus stops\nEvery small fail just makes it top\nNormal days turn legendary\nWith you, life’s never ordinary\n\nPre-Chorus\nWe don’t need a reason\nOr a perfect plan\nGive us five minutes\nWe’ll start a trend\n\nChorus (Bigger)\n\nIt’s an inside joke — you had to be there\nOne look and we’re gone, gasping for air\nNobody else gets why we’re crying\nBut we’re laughing, not even trying\n\nIt’s an inside joke, our own little code\nTurning boring days into episodes\nCall it chaos, call it luck\nBest friend energy — level up\n\nBridge (half spoken, playful)\nDon’t explain it.\nThey won’t understand.\nIt’s a “you had to be there” kind of thing.\n\nFinal Chorus (Big + Fast)\nIt’s an inside joke — we don’t need proof\nMain character vibes every time we move\nEven when the moment’s small\nWe make it bigger than it all\n\nIt’s an inside joke, just me and you\nMaking magic out of nothing new\nCall it crazy, call it us\nBest friend era — dangerous",
    "05": "Verse 1 (melodic, fun energy)\nWe dance in the sunlight, hair in the breeze\nLaughing too loud, doing what we please\nGolden hour glow when we step outside\nMain character walk with our heads held high\n\nWhispers in the hallway, let ‘em talk\nWe don’t shrink when we walk\nEvery step got glitter and grace\nConfidence written all over our face\n\nPre-Chorus (build it up)\nThey can stare, they can doubt\nBut we don’t let it phase us now\nSide by side, we own this world\nWatch us shine —\n\nRap Chorus\n\nPretty, pretty girls — that’s us\nShine so bright, no dust\nWalk in glowing, whole room hush\nCrown on tight, yeah we don’t rush\n\nPretty, pretty girls — say it loud\nStand real tall in every crowd\nSide by side, we never fall\nTwo best friends — we got it all\n\nPretty, pretty girls (hey!)\nPretty, pretty girls (hey!)\nWatch us glow, watch us twirl\nYeah, we’re pretty, pretty girls\n\nVerse 2 (melodic but sassier)\nLip gloss pop and the playlist loud\nLaughing like queens in the middle of a crowd\nInside jokes nobody knows\nDancing like nobody’s holding phones\n\nStyle and grace but bold inside\nSoft hearts, strong minds\nNo competition, no compare\nReal ones shining everywhere\n\nPre-Chorus 2\nThey can stare, they can doubt\nWe just let the sparkle drown it out\nStep too close, better move\nWhole room vibing to our groove\n\nRap Chorus (Bigger)\n\nPretty, pretty girls — that’s facts\nWhole vibe heavy, we don’t lack\nGlow up quick, no looking back\nConfidence got our back-to-back\n\nPretty, pretty girls — so fly\nHands up high, touch the sky\nSide by side, taking over\nWorld gets smaller when we show up\n\nPretty, pretty girls (hey!)\nPretty, pretty girls (hey!)\nSay it twice, let it swirl\nYeah, we’re pretty, pretty girls\n\nBridge (beat drop, half-rap / half-sing)\nNot just faces, not just curls\nAmbition wrapped in diamonds and pearls\nSoft but fierce, sweet but strong\nWe’ve known it all along\n\nIf you’re with us, sing it loud\nNo more shrinking in a crowd\nConfidence is what we build\nPretty girls with power filled\n\nFinal Chorus (Big + Crowd Chant)\n\nPretty, pretty girls — that’s us\nShine so bright, no dust\nWalk in glowing, own the night\nLiving loud in our own spotlight\n\nPretty, pretty girls — stand tall\nBest friends, we got it all\nHands up high, let it swirl\nLong live pretty, pretty girls\n\n(Pretty, pretty girls!)\n(Pretty, pretty girls!)\nYeah, we’re pretty, pretty girls",
    "06": "Verse 1\n\nStep in the room, whole vibe shift\nLip gloss shining, confidence lift\nHair flipped back like we own the place\nEvery move got effortless grace\n\nHeels hit hard like a drumline beat\nHeartbeat syncing with the street\nNo invitation, we just arrive\nTurning regular nights alive\n\nPre-Chorus\n\nFlashbulb moment, freeze that frame\nSay our names — remember the name\nNo hesitation, we don’t cower\nGlow different when we move with power\n\nChorus\n\nGloss and power, that’s the code\nHigh-class shine in overload\nWalk like queens, talk like bosses\nBreaking limits, taking losses\n\nStacked up dreams, no we don’t fold\nWorth more than glitter and gold\nSide by side, we devour\nAll that shine? That’s gloss and power\n\nVerse 2\n\nMirrored walls and fearless grins\nWe don’t compete — we always win\nLaugh too loud, don’t apologize\nWatch ambition in our eyes\n\nConfidence isn’t borrowed style\nWe built this vibe mile by mile\nEvery stare just fuels the fire\nSetting trends, we don’t require\n\nPre-Chorus\n\nFlashbulb moment, freeze that frame\nSay our names — remember the name\nWe don’t dim for any doubter\nGlow brighter, rise louder\n\nRAP SECTION\n\nYeah —\nFresh set energy, level up glow\nTwo icons walking in slow-mo\nNo filter needed, natural shine\nWhole room pause when we align\n\nTalk slick, move quick, mindset rare\nCrown steady sitting in our hair\nNo throne needed, we create\nBig girl dreams at a heavyweight rate\n\nClick-clack rhythm when we stride\nConfidence heavy, can’t hide\nWe don’t wait for the spotlight beam\nWe ARE the headline, main event team\n\nFinal Chorus (Bigger, chant style)\n\nGloss and power, that’s the wave\nBold and bright and never afraid\nOwn the floor, own the hour\nLiving loud in gloss and power\n\nHands up high, let it shower\nAll that shine? That’s gloss and power",
    "07": "Spoken:\n\n“You know what’s funny?\nWe waited so long for today…\nand now it’s already almost over.\n\nBut I think that’s why it feels so special.\nIt’s not just a day.\nIt’s proof that we always find our way back.”\n\ninstrumental swells into River at Sunset“I think my favorite part isn’t even the big things.\nNot the shopping…\nNot the gifts…\nNot even the photos.”\n\n(small pause)\n\n“It’s the in-between moments.\nThe walking.\nThe quiet.\nThe way nothing feels forced.”\n\n(soft breath, faint city noise fading)\n\n“And at the end of the day…\nwe grab bubble tea,\nand head to the river like we always planned to.”\n\n(gentle pause)\n\n“Sun starting to set…\ncups sweating in our hands…\nlaughing about things that probably aren’t even that funny.”\n\n(longer pause)\n\n“We waited so long for this.\nAnd somehow it just feels… normal.\nLike we never stopped being this close.”",
    "08": "“River at Sunset”\n\nVerse 1\nThe city’s finally slowing down\nFootsteps softer on the ground\nPaper bags and tired feet\nAfter walking every street\n\nSunlight resting on the waves\nGolden light the evening gave\nBubble tea still in your hand\nMelting ice we never planned\n\nAll the noise is fading low\nNowhere left we need to go\n\nPre-Chorus\nWe talked all day, but not enough\nSomehow it’s never too much\n\nChorus\nBy the river at sunset glow\nWatching all the colors slow\nSky turns pink and soft and blue\nAnd I’m right here next to you\nAll the time we spent apart\nFeels so small against this part\nIf the day had to end so soon\nI’m glad it ended here with you\n\nVerse 2\nCamera roll is filling up\nEvery laugh we couldn’t stop\nHair caught dancing in the breeze\nSummer air and quiet peace\n\nTelling stories one by one\nThings we’ve learned and who we’ve become\nDifferent paths but side by side\nSomehow always in the same stride\n\nEven silence feels okay\nNothing more we need to say\n\nPre-Chorus\nThe sun sinks low behind the trees\nBut I wish this moment wouldn’t leave\n\nChorus\nBy the river at sunset glow\nWatching all the colors slow\nSky turns pink and soft and blue\nAnd I’m right here next to you\nAll the time we spent apart\nFeels so small against this part\nIf the day had to end so soon\nI’m glad it ended here with you\n\nBridge (soft, emotional lift)\nMaybe tomorrow we’ll go our ways\nBack to normal, separate days\nBut this right here is what stays true\nNo distance changes me and you\n\nYears from now when life moves fast\nWe’ll look back at days like that\nSitting by the water’s edge\nMaking quiet promises\n\nFinal Chorus (slightly bigger, layered vocals)\nBy the river at sunset glow\nLetting all the worries go\nSky turns pink and soft and gold\nMoments like this don’t grow old\nAll the time we spent apart\nLed us right here to this start\nIf the night comes way too soon\nI’ll still carry this with you\n\nOutro (gentle, fading)\nThe light fades out, the air grows cool\nStreetlights flicker, city hues\n“One more photo?” — you laugh low\nRiver running soft and slow\n\nGolden sky now turning blue\nBest days always end too soon\nBut if I had to choose one view\nI’d choose this sunset here with you",
    "09": "[Verse 1]\n\nHey you\nI’ve been meaning to say this\nSo I’m writing it down\nLike a letter I never send\nAll the late night talks\nLaughing over nothing at all\nYou saw every crack in me\nAnd never walked away\n\n\n[Pre-Chorus]\n’Cause genuine don’t come easy\nIt’s rare like shooting stars\nAnd somehow mine’s not next to me\nBut never really far\n\n \n\n[Chorus]\n\nThank you for your friendship\nYou mean the world to me\nIn a life that keeps on changing\nYou’re the part that stays and breathes\nI don’t always say it out loud\nSo I’m singing it honestly\nThank you for your friendship\nYou mean the world to me\n\n\n\nVerse 2\nWe don’t talk every single day\nBut we never let it fade\nWe make the time, we find the space\nNo matter how life rearranged\nPeople leave, even down the street\nFunny how that works out, isn’t it?\nThe ones who stay are sometimes\nHundreds of miles from where you sit\n\n\n\nPre-Chorus\nBuilt on words and patience\nOn respect and open lines\nOn “call me if you need me”\nAt any place, any time\n\n\nChorus\n\nThank you for your friendship\nYou mean the world to me\nIn a life that keeps on changing\nYou’re the part that stays and breathes\nI don’t always say it out loud\nSo I’m singing it honestly\nThank you for your friendship\nYou mean the world to me\n\n\n\nBridge\n\nIf I don’t say it enough\nPlease hear it now\nHear it clear\nYou are a gift I never earned\nBut I’m so glad you’re here\n\n\n\nSoft Breakdown\n\nPeople come and people go\nThat’s just how the story flows\nBut somehow you’re the constant light\nEven from the other side\n\n\n\n\nChorus\n\nThank you for your friendship\nYou mean the world to me\nJust a “hey, I love you” out of the blue\nA little reminder I’m thankful for you\nI don’t always say it out loud\nSo I’m singing it honestly\nThank you for your friendship\nYou mean the world to me\n\n\nOutro\n\nI don’t say this often\nI stumble on the words\nBut you’ve seen every version\nAll the best and all the worst\nThank you for your friendship\nIt means the world to me"
};

// Optional notes displayed above a song's full lyrics on lyrics.html.
// Add another line here later if a different song gets an inspiration note.
const lyricInspiration = {
    "14": "Inspired by my birthday letter written by Iqra."
};

// Album player — put matching MP3 files in assets/audio. The names are easy to change here.
const playlist = [
    ['01. Met By Chance', '01-met-by-chance.mp3'], 
    ['02. Still Awake', '02-still-awake.mp3'],
    ['03. Spill The T', '03-spill-the-t.mp3'], 
    ['04. Inside Joke', '04-inside-joke.mp3'],
    ['05. Pretty GirlyZ', '05-pretty-girlyz.mp3'], 
    ['06. Gloss & Power', '06-gloss-and-power.mp3'],
    ['07. Interlude: In Between', '07-interlude-in-between.mp3'], 
    ['08. River at Sunset', '08-river-at-sunset.mp3'],
    ['09. You Mean The World To Me', '09-you-mean-the-world-to-me.mp3'], 
    ['10. Far but Near', '10-far-but-near.mp3'],
    ['11. Found Family', '11-found-family.mp3'], 
    ['12. Same Sky', '12-same-sky.mp3'],
    ['13. I’ll Stand By You', '13-ill-stand-by-you.mp3'], 
    ['14. I Don’t Wanna Do Life Without You', '14-i-dont-wanna-do-life-without-you.mp3'],
    ['15. Until Next Time', '15-until-next-time.mp3'], 
    ['16. One Heart Worth A Million', '16-one-heart-worth-a-million.mp3'],
    ['17. Outro: Happy Birthday', '17-outro-happy-birthday.mp3'], 
    ['18. My Best Friend', '18-my-best-friend.mp3']
];
const audio = $('#audio-player');
if (audio) {
    let songIndex = 0;
    const playButton = $('#play-song');
    const seekBar = $('#seek-bar');
    const time = seconds => Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}` : '0:00';
    const loadSong = index => {
        songIndex = (index + playlist.length) % playlist.length;
        audio.src = `assets/audio/${playlist[songIndex][1]}`;
        $('#now-playing').textContent = playlist[songIndex][0];
        $('#player-status').textContent = 'Ready to play.';
        seekBar.value = 0;
        $('#current-time').textContent = '0:00';
        $('#duration').textContent = '0:00';
        $$('.track').forEach(track => track.classList.toggle('selected', Number(track.dataset.track) === songIndex + 1));
    };
    const togglePlay = async () => {
        try { if (audio.paused) await audio.play(); else audio.pause(); }
        catch { $('#player-status').textContent = `Could not find “${playlist[songIndex][1]}”. Check its filename in assets/audio.`; }
    };
    playButton.addEventListener('click', togglePlay);
    $('#previous-song').addEventListener('click', () => { loadSong(songIndex - 1); togglePlay(); });
    $('#next-song').addEventListener('click', () => { loadSong(songIndex + 1); togglePlay(); });
    audio.addEventListener('play', () => { playButton.textContent = '❚❚'; playButton.setAttribute('aria-label', 'Pause song'); });
    audio.addEventListener('pause', () => { playButton.textContent = '▶'; playButton.setAttribute('aria-label', 'Play song'); });
    audio.addEventListener('loadedmetadata', () => $('#duration').textContent = time(audio.duration));
    audio.addEventListener('timeupdate', () => { seekBar.value = audio.duration ? audio.currentTime / audio.duration * 100 : 0; $('#current-time').textContent = time(audio.currentTime); });
    seekBar.addEventListener('input', () => { if (audio.duration) audio.currentTime = audio.duration * seekBar.value / 100; });
    audio.addEventListener('ended', () => { loadSong(songIndex + 1); togglePlay(); });
    $$('.track').forEach(track => track.addEventListener('click', () => { loadSong(Number(track.dataset.track) - 1); togglePlay(); }));
    loadSong(0);
}

// Digital photobook — images are numbered in assets/Photobook from 01 to 40.
const photobookImage = $('#photobook-image');
if (photobookImage) {
    const photobookPages = Array.from({ length: 40 }, (_, index) => {
        const number = String(index + 1).padStart(2, '0');
        if (index === 0) return '01-cover.png';
        if (index === 3) return '04-pge.png';
        return `${number}-page.png`;
    });
    let currentPhotoPage = 0;
    const showPhotoPage = index => {
        currentPhotoPage = (index + photobookPages.length) % photobookPages.length;
        photobookImage.src = `assets/Photobook/${photobookPages[currentPhotoPage]}`;
        photobookImage.alt = `Far but Near photobook page ${currentPhotoPage + 1}`;
        $('#photobook-count').textContent = `Page ${currentPhotoPage + 1} of ${photobookPages.length}`;
        photobookImage.animate([{ opacity: .15, transform: 'rotateY(10deg)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
    };
    $('#photo-prev').addEventListener('click', () => showPhotoPage(currentPhotoPage - 1));
    $('#photo-next').addEventListener('click', () => showPhotoPage(currentPhotoPage + 1));
    $('#photo-first').addEventListener('click', () => showPhotoPage(0));
    $('#photo-last').addEventListener('click', () => showPhotoPage(photobookPages.length - 1));
    document.addEventListener('keydown', event => 
        { if (event.key === 'ArrowLeft') showPhotoPage(currentPhotoPage - 1); if (event.key === 'ArrowRight') showPhotoPage(currentPhotoPage + 1); });
    let touchStartX = 0;
    photobookImage.addEventListener('touchstart', event => 
        { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
    photobookImage.addEventListener('touchend', event => 
        { const distance = event.changedTouches[0].screenX - touchStartX; if (Math.abs(distance) > 40) showPhotoPage(currentPhotoPage + (distance < 0 ? 1 : -1)); }, { passive: true });
}


$$('.track').forEach(t =>
    t.addEventListener('click', () => {
        $$('.track').forEach(x => x.classList.remove('selected'));
        t.classList.add('selected');
        const lyricTitle = $('#lyric-title');
        const lyricText = $('#lyrics');
        if (lyricTitle && lyricText) {
            lyricTitle.textContent = t.dataset.title;
            lyricText.textContent = lyrics[t.dataset.track] || 'Lyrics coming soon.';
        }
    })
);

// Gallery modal
$$('.polaroid').forEach(p =>
    p.addEventListener('click', () => {
        const image = p.querySelector('.photo img');
        $('#modal-art').replaceChildren(image ? image.cloneNode() : document.createTextNode(p.querySelector('.photo').textContent));
        $('#modal-caption').textContent = p.dataset.caption;
        $('.modal').classList.add('show');
    })
);

$('.modal-close')?.addEventListener('click', () =>
    $('.modal').classList.remove('show')
);

$('.modal')?.addEventListener('click', e => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
    }
});

// Guestbook
const form = $('#guestbook-form');

const escapeHtml = s =>
    s.replace(/[&<>'"]/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    }[c]));

const drawEntries = () => {
    const box = $('#entries');
    if (!box) return;

    const list = JSON.parse(localStorage.getItem('pgz-guestbook') || '[]');

    box.innerHTML = list.length
        ? list.map(x =>
            `<article class="entry">
                <strong>${escapeHtml(x.name)}</strong><br>
                ${escapeHtml(x.message)}
            </article>`
        ).join('')
        : '<p class="entry">Be the first to leave a little sparkle. ✦</p>';
};

form?.addEventListener('submit', async e => {
    e.preventDefault();

    const name = $('#guest-name').value.trim() || 'Anonymous Bestie';
    const message = $('#guest-message').value.trim();
    if (!message) return;

    const submit = $('#guestbook-form button[type="submit"]');
    submit.disabled = true;
    submit.textContent = 'Sending…';

    // Save locally first so the message is never lost
    const list = JSON.parse(localStorage.getItem('pgz-guestbook') || '[]');
    list.unshift({ name, message });
    localStorage.setItem('pgz-guestbook', JSON.stringify(list.slice(0, 30)));
    form.reset();
    drawEntries();

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        });

        if (!response.ok) throw new Error('Form service rejected the message');
        toast('Thank you — your message has been sent!');
    } catch (error) {
        toast('Message saved to local guestbook!');
    } finally {
        submit.disabled = false;
        submit.textContent = 'Sign the guestbook';
    }
});

drawEntries();

// Automatically populate lyrics.html if present
$$('.lyric-sheet').forEach(sheet => {
    const trackNum = sheet.querySelector('summary span')?.textContent?.trim();
    const body = sheet.querySelector('.lyric-body');
    if (trackNum && body && lyrics[trackNum]) {
        body.replaceChildren();
        if (lyricInspiration[trackNum]) {
            const note = document.createElement('p');
            note.className = 'lyric-inspiration';
            note.textContent = lyricInspiration[trackNum];
            body.append(note);
        }
        body.append(document.createTextNode(lyrics[trackNum]));
    }
});
