// ===================================
// MonkeyDog Interactive JavaScript
// ===================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // ===================================
    // Navbar Scroll Effect
    // ===================================
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===================================
    // Smooth Scrolling for Navigation Links
    // ===================================
    const navLinks = document.querySelectorAll('.nav-links a, .btn');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Only apply smooth scroll to anchor links
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for navbar height
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ===================================
    // Scroll Reveal Animation
    // ===================================
    const revealElements = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }

    // Initial check
    revealOnScroll();

    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);

    // ===================================
    // Animal Facts Database
    // ===================================
    const animalFacts = {
        'Monkey': {
            emoji: '🐵',
            scientificName: 'Primates',
            habitat: 'Tropical rainforests, savannas, and mountains',
            diet: 'Omnivore - fruits, leaves, insects, and small animals',
            lifespan: '10-50 years depending on species',
            funFacts: [
                'Monkeys can recognize themselves in mirrors!',
                'They use over 30 different sounds to communicate',
                'Some monkeys can use tools like sticks to get food',
                'Baby monkeys cling to their mothers for the first few months'
            ],
            conservation: 'Many monkey species are endangered due to habitat loss'
        },
        'Dog': {
            emoji: '🐶',
            scientificName: 'Canis familiaris',
            habitat: 'Domesticated - lives with humans worldwide',
            diet: 'Omnivore - meat, vegetables, and grains',
            lifespan: '10-13 years on average',
            funFacts: [
                'Dogs have an incredible sense of smell - 40x better than humans!',
                'They can understand up to 250 words and gestures',
                'Dogs dream just like humans do',
                'A dog\'s nose print is unique, like a human fingerprint'
            ],
            conservation: 'Domesticated companion animal, over 340 breeds exist'
        },
        'Lion': {
            emoji: '🦁',
            scientificName: 'Panthera leo',
            habitat: 'African savannas and grasslands',
            diet: 'Carnivore - zebras, wildebeest, and other large animals',
            lifespan: '10-14 years in the wild',
            funFacts: [
                'Lions are the only cats that live in groups called prides',
                'A lion\'s roar can be heard from 5 miles away!',
                'Male lions sleep up to 20 hours a day',
                'Female lions do most of the hunting for the pride'
            ],
            conservation: 'Vulnerable - population declining due to habitat loss'
        },
        'Elephant': {
            emoji: '🐘',
            scientificName: 'Loxodonta & Elephas',
            habitat: 'African savannas and Asian forests',
            diet: 'Herbivore - grasses, leaves, bark, and fruits',
            lifespan: '60-70 years',
            funFacts: [
                'Elephants are the largest land animals on Earth!',
                'They have incredible memories and can remember friends for decades',
                'Baby elephants suck their trunks like human babies suck thumbs',
                'Elephants can communicate using sounds too low for humans to hear'
            ],
            conservation: 'Endangered - threatened by poaching and habitat loss'
        },
        'Parrot': {
            emoji: '🦜',
            scientificName: 'Psittaciformes',
            habitat: 'Tropical and subtropical forests',
            diet: 'Herbivore - seeds, nuts, fruits, and flowers',
            lifespan: '20-80 years depending on species',
            funFacts: [
                'Parrots can learn to mimic human speech and sounds!',
                'They mate for life and show affection to their partners',
                'Some parrots can live for over 100 years',
                'Parrots use their feet like hands to hold food'
            ],
            conservation: 'Many species threatened by pet trade and deforestation'
        },
        'Owl': {
            emoji: '🦉',
            scientificName: 'Strigiformes',
            habitat: 'Forests, deserts, and grasslands worldwide',
            diet: 'Carnivore - rodents, insects, and small birds',
            lifespan: '10-20 years in the wild',
            funFacts: [
                'Owls can rotate their heads up to 270 degrees!',
                'They have incredible night vision and hearing',
                'Owl feathers are specially designed for silent flight',
                'Some owls can catch prey in complete darkness using only sound'
            ],
            conservation: 'Most species stable, some threatened by habitat loss'
        },
        'Butterfly': {
            emoji: '🦋',
            scientificName: 'Lepidoptera',
            habitat: 'Gardens, meadows, and forests worldwide',
            diet: 'Herbivore - nectar from flowers (adults), leaves (caterpillars)',
            lifespan: '2 weeks to 1 year depending on species',
            funFacts: [
                'Butterflies taste with their feet!',
                'They can see colors humans can\'t, including ultraviolet',
                'Monarch butterflies migrate up to 3,000 miles',
                'A butterfly\'s wings are actually transparent - the colors come from tiny scales'
            ],
            conservation: 'Many species declining due to pesticides and habitat loss'
        },
        'Rabbit': {
            emoji: '🐰',
            scientificName: 'Oryctolagus cuniculus',
            habitat: 'Meadows, forests, grasslands, and deserts',
            diet: 'Herbivore - grass, vegetables, and hay',
            lifespan: '8-12 years',
            funFacts: [
                'Rabbits can jump up to 3 feet high and 10 feet long!',
                'Their teeth never stop growing throughout their lives',
                'Rabbits can see nearly 360 degrees around them',
                'They do a happy jump called a "binky" when excited'
            ],
            conservation: 'Common in the wild, popular as pets'
        },
        'Bear': {
            emoji: '🐻',
            scientificName: 'Ursidae',
            habitat: 'Forests, mountains, and arctic regions',
            diet: 'Omnivore - fish, berries, honey, and small animals',
            lifespan: '20-30 years in the wild',
            funFacts: [
                'Bears have an excellent sense of smell - better than dogs!',
                'They can run up to 30 miles per hour',
                'Bears are excellent swimmers and climbers',
                'Polar bears have black skin under their white fur'
            ],
            conservation: 'Varies by species - polar bears are vulnerable'
        },
        'Fox': {
            emoji: '🦊',
            scientificName: 'Vulpes vulpes',
            habitat: 'Forests, grasslands, mountains, and deserts',
            diet: 'Omnivore - small animals, birds, fruits, and insects',
            lifespan: '2-5 years in the wild',
            funFacts: [
                'Foxes use Earth\'s magnetic field to hunt prey under snow!',
                'They make over 40 different sounds to communicate',
                'Fox pups are called kits and are born blind',
                'Arctic foxes can survive temperatures as low as -70°C'
            ],
            conservation: 'Most species stable and adaptable'
        },
        'Panda': {
            emoji: '🐼',
            scientificName: 'Ailuropoda melanoleuca',
            habitat: 'Bamboo forests in central China',
            diet: 'Herbivore - 99% bamboo, occasionally fish or small animals',
            lifespan: '20 years in the wild, 30 in captivity',
            funFacts: [
                'Pandas eat for 12-14 hours a day to get enough nutrition!',
                'They have a special "thumb" to help grip bamboo',
                'Baby pandas are tiny - only about the size of a stick of butter',
                'Pandas are excellent climbers and swimmers'
            ],
            conservation: 'Vulnerable - conservation efforts have helped increase population'
        },
        'Giraffe': {
            emoji: '🦒',
            scientificName: 'Giraffa camelopardalis',
            habitat: 'African savannas and woodlands',
            diet: 'Herbivore - leaves, especially from acacia trees',
            lifespan: '25 years in the wild',
            funFacts: [
                'Giraffes are the tallest mammals on Earth - up to 18 feet!',
                'Their tongues are 20 inches long and purple-black in color',
                'Each giraffe has a unique spot pattern, like fingerprints',
                'Despite their long necks, giraffes have the same number of neck bones as humans (7)'
            ],
            conservation: 'Vulnerable - population declining due to habitat loss'
        }
    };

    // ===================================
    // Feature Card Data & Interactions
    // ===================================
    const featureData = {
        'Colorful Adventures': {
            emoji: '🎨',
            description: 'Dive into a world where every color tells a story! Our website is designed to stimulate creativity and imagination through vibrant visuals and playful landscapes.',
            details: [
                '🌈 High-contrast colors perfect for visual development',
                '🎨 Interactive elements that react to your mouse',
                '🖌️ "Color Your Own" downloadable activity sheets',
                '✨ Hidden surprises waiting to be discovered'
            ]
        },
        'Friendship & Fun': {
            emoji: '🤝',
            description: 'At the heart of MonkeyDog is the special bond between our two main characters. We teach the importance of being kind, sharing, and supporting one another.',
            details: [
                '❤️ Stories about kindness and empathy',
                '🤝 Examples of teamwork in nature',
                '💭 "Friendship Tips" for the playground',
                '🧩 Collaborative puzzles and games'
            ]
        },
        'Explore Nature': {
            emoji: '🌍',
            description: 'Nature is the best classroom! We take children on virtual tours of different habitats, from lush rainforests to the icy arctic, meeting friends along the way.',
            details: [
                '🌿 Virtual tours of different habitats',
                '🌡️ Learn about weather and seasons',
                '🔍 Scavenger hunts for plants and bugs',
                '🌱 Tips on how to protect our planet'
            ]
        },
        'Music & Games': {
            emoji: '🎵',
            description: 'Learning sticks when it\'s fun! Our section features catchy songs about animals and interactive games that build memory and logic skills.',
            details: [
                '🎹 Sing-along songs about animals',
                '🎮 Memory match and puzzle games',
                '🥁 Rhythm games to get moving',
                '🏆 Earn badges for completing activities'
            ]
        },
        'Educational Stories': {
            emoji: '📚',
            description: 'Our library is stocked with engaging short stories that are perfect for bedtime or classroom reading. Each story has a gentle moral lesson.',
            details: [
                '📖 Illustrated short stories',
                '🎧 Audiobooks for listening practice',
                '📝 Reading comprehension questions',
                '🗣️ Vocabulary words of the day'
            ]
        },
        'Safe & Friendly': {
            emoji: '⭐',
            description: 'Parents can rest easy knowing MonkeyDog is a safe educational sandbox. No ads, no external links, just pure wholesome fun.',
            details: [
                '🛡️ 100% Ad-free environment',
                '🔒 COPPA compliant and child-safe',
                '😊 Positive reinforcement only',
                '👨‍👩‍👧 Parent dashboard to track progress'
            ]
        }
    };

    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        card.addEventListener('click', function () {
            const title = this.querySelector('.feature-title').textContent.trim();
            const data = featureData[title];

            if (data) {
                showGenericModal(title, data.emoji, data.description, data.details);
            }

            // Interaction feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });

        // Hover effects kept from before
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) rotate(1deg)';
            this.style.cursor = 'pointer'; // Make sure cursor indicates clickable
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });

    // ===================================
    // Animal Card Click Interactions
    // ===================================
    const animalCards = document.querySelectorAll('.animal-card');

    animalCards.forEach(card => {
        card.addEventListener('click', function () {
            const animalName = this.querySelector('.animal-name').textContent;
            const animalData = animalFacts[animalName];

            if (animalData) {
                showAnimalModal(animalName, animalData);
            }

            // Add a bounce animation
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 10);
        });
    });

    // Unified Modal Function for Features
    function showGenericModal(title, emoji, description, details) {
        const modal = document.createElement('div');
        modal.className = 'animal-modal'; // Reusing the same modal class for styling consistency
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close" aria-label="Close modal">&times;</button>
                <div class="modal-header" style="background: var(--gradient-sky);">
                    <span class="modal-emoji">${emoji}</span>
                    <h2 class="modal-title">${title}</h2>
                </div>
                <div class="modal-body">
                    <p class="feature-intro" style="font-size: 1.2rem; color: var(--dark-gray); margin-bottom: 20px;">
                        ${description}
                    </p>
                    <div class="fact-section">
                        <h3>✨ What You'll Find</h3>
                        <ul>
                            ${details.map(detail => `<li>${detail}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        setupModalClose(modal);
    }

    function showAnimalModal(name, data) {
        // Create modal overlay
        const modal = document.createElement('div');
        modal.className = 'animal-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close" aria-label="Close modal">&times;</button>
                <div class="modal-header">
                    <span class="modal-emoji">${data.emoji}</span>
                    <h2 class="modal-title">${name}</h2>
                    <p class="modal-scientific">${data.scientificName}</p>
                </div>
                <div class="modal-body">
                    <div class="fact-section">
                        <h3>🏠 Habitat</h3>
                        <p>${data.habitat}</p>
                    </div>
                    <div class="fact-section">
                        <h3>🍽️ Diet</h3>
                        <p>${data.diet}</p>
                    </div>
                    <div class="fact-section">
                        <h3>⏰ Lifespan</h3>
                        <p>${data.lifespan}</p>
                    </div>
                    <div class="fact-section">
                        <h3>✨ Fun Facts</h3>
                        <ul>
                            ${data.funFacts.map(fact => `<li>${fact}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="fact-section conservation">
                        <h3>🌍 Conservation Status</h3>
                        <p>${data.conservation}</p>
                    </div>
                </div>
            </div>
        `;

        // Add modal to page
        document.body.appendChild(modal);
        setupModalClose(modal);
    }

    // Helper to handle closing logic
    function setupModalClose(modal) {
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');

        function closeModal() {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                if (modal.parentElement) {
                    modal.remove();
                }
            }, 300);
        }

        // Ensure click happens
        closeBtn.onclick = function (e) {
            e.stopPropagation(); // Prevent bubbling
            closeModal();
        };

        overlay.onclick = function () {
            closeModal();
        };

        // Animate modal in
        setTimeout(() => {
            modal.style.animation = 'fadeIn 0.3s ease';
        }, 10);
    }

    // ===================================
    // Character Interaction
    // ===================================
    const characters = document.querySelectorAll('.character');

    characters.forEach((character, index) => {
        character.addEventListener('click', function () {
            const characterName = index === 0 ? 'Monkey' : 'Dog';
            const characterEmoji = index === 0 ? '🐵' : '🐶';

            // Create speech bubble
            createSpeechBubble(this, characterName, characterEmoji);
        });
    });

    function createSpeechBubble(element, name, emoji) {
        // Remove existing speech bubbles
        const existingBubbles = document.querySelectorAll('.speech-bubble');
        existingBubbles.forEach(bubble => bubble.remove());

        const messages = {
            'Monkey': [
                "Hi there! I'm Monkey! 🍌",
                "Let's swing into action! 🌴",
                "Bananas are my favorite! 🍌",
                "Want to play? 🎮"
            ],
            'Dog': [
                "Woof woof! I'm Dog! 🦴",
                "Let's be best friends! ❤️",
                "I love adventures! 🎾",
                "Fetch is so much fun! 🎾"
            ]
        };

        const randomMessage = messages[name][Math.floor(Math.random() * messages[name].length)];

        const bubble = document.createElement('div');
        bubble.className = 'speech-bubble';
        bubble.textContent = randomMessage;

        bubble.style.cssText = `
            position: absolute;
            top: -80px;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            color: hsl(0, 0%, 20%);
            padding: 15px 20px;
            border-radius: 20px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
            font-family: 'Fredoka', sans-serif;
            font-size: 1.1rem;
            white-space: nowrap;
            animation: fadeInUp 0.3s ease, fadeOutUp 0.3s ease 2.7s;
            z-index: 100;
        `;

        // Add speech bubble tail
        const tail = document.createElement('div');
        tail.style.cssText = `
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 0;
            border-left: 10px solid transparent;
            border-right: 10px solid transparent;
            border-top: 10px solid white;
        `;
        bubble.appendChild(tail);

        element.style.position = 'relative';
        element.appendChild(bubble);

        // Remove after 3 seconds
        setTimeout(() => {
            bubble.remove();
        }, 3000);
    }

    // Add speech bubble animations
    const bubbleStyle = document.createElement('style');
    bubbleStyle.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
        
        @keyframes fadeOutUp {
            from {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            to {
                opacity: 0;
                transform: translateX(-50%) translateY(-10px);
            }
        }
    `;
    document.head.appendChild(bubbleStyle);

    // ===================================
    // Add Floating Particles
    // ===================================
    function createFloatingParticles() {
        const hero = document.querySelector('.hero');
        const particles = ['⭐', '🌟', '✨', '💫', '🎈', '🎨', '🌈'];

        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            particle.textContent = particles[Math.floor(Math.random() * particles.length)];

            const randomX = Math.random() * 100;
            const randomDelay = Math.random() * 5;
            const randomDuration = 10 + Math.random() * 10;

            particle.style.cssText = `
                position: absolute;
                left: ${randomX}%;
                font-size: ${20 + Math.random() * 30}px;
                opacity: 0.3;
                animation: floatUp ${randomDuration}s ease-in-out ${randomDelay}s infinite;
                pointer-events: none;
                z-index: 0;
            `;

            hero.appendChild(particle);
        }
    }

    // Add float animation
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.3;
            }
            90% {
                opacity: 0.3;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);

    createFloatingParticles();

    // ===================================
    // Console Easter Egg
    // ===================================
    console.log('%c🐵 MonkeyDog 🐶', 'font-size: 40px; font-weight: bold; color: #FF8C42;');
    console.log('%cWelcome to our website! Thanks for visiting! 🎉', 'font-size: 16px; color: #4A90E2;');
    console.log('%cMade with ❤️ for animal lovers everywhere!', 'font-size: 14px; color: #FF6B9D;');
});
