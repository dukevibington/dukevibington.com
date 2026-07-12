const CONFIG = {
  profile: {
    name: "dukevibington",
    avatarUrl: "assets/logos/transparent.png",
    title: "dukevibington",
    subtitle: "A curated archive of vibe-coded, local-first utilities built to eliminate daily digital friction.",
    location: null,
    socials: [
      { name: "GitHub", url: "https://github.com/dukevibington" }
    ]
  },
  repositories: [
    {
      name: "context-switch",
      description: "A lightweight workspace manager that instantly saves and restores your current app layouts, helping you switch contexts and resume your flow without the friction.",
      url: "https://github.com/dukevibington/context-switch",
      language: "Rust / HTML",
      platform: "Windows",
      stars: 1
    },
    {
      name: "dukevibington.com",
      description: "Design heavily inspired by evilrabbit.com. Built with precision by dukevibington.",
      url: "https://github.com/dukevibington/dukevibington.com",
      language: "HTML",
      platform: "Web",
      stars: 1
    }
  ]
};

// Export for ES6 module usage, or attach to window for global script usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
} else {
  window.CONFIG = CONFIG;
}
