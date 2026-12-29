import { Project } from '../services/project.service';

export const projects: Record<string, Project> = {
  'Circus_maniac': {
    _id: 'Circus_maniac',
    title: 'Circus maniac',
    plot:
      "You woke up alone, locked inside the circus full of deadly traps! Can you open the exit gates and escape before the attempts run out?",
    description: "A PS1-style 1st person horror game, made with a team during the **Official 2026 Unity GameJam.**",

    heroInfo: {
      role: "Gameplay Programmer, Game Designer",
      genre: "Horror",
      focus: "Asset implementation, Character controls, Trap behaviour, Interaction with keys/locks",
      year: '2026',
      status: 'Game Jam Release',
      platform: 'WebGL',
      timeframe: '1 Week',
      engine: 'Unity'
    },
    media: {
      previewUrls: {
        small: './assets/png/Circus_maniac/Preview_small.png',
        medium: './assets/png/Circus_maniac/Preview_medium.png',
        large: './assets/png/Circus_maniac/Preview_large.png'
      },
      screenshotUrls: {
        small: [
          './assets/png/Circus_maniac/Screenshot_gates_small.png',
          './assets/png/Circus_maniac/Screenshot_props_01_small.png',
          './assets/png/Circus_maniac/Screenshot_room_small.png',
          './assets/png/Circus_maniac/Screenshot_trap_small.png',
        ],
        medium: [
          './assets/png/Circus_maniac/Screenshot_gates_medium.png',
          './assets/png/Circus_maniac/Screenshot_props_01_medium.png',
          './assets/png/Circus_maniac/Screenshot_room_medium.png',
          './assets/png/Circus_maniac/Screenshot_trap_medium.png',
        ],
        large: [
          './assets/png/Circus_maniac/Screenshot_gates.png',
          './assets/png/Circus_maniac/Screenshot_props_01.png',
          './assets/png/Circus_maniac/Screenshot_room.png',
          './assets/png/Circus_maniac/Screenshot_trap.png',
        ],
      },
    },
    overview:
      'You woke up alone, locked inside the circus full of deadly traps! Can you open the exit gates and escape before the attempts run out? A PS1-style 1st person horror game, made with a team during the **Official 2026 Unity Game Jam.**',
    tools: ["Unity 3D"],
    links: [
      {
        label: "Github",
        url: 'https://github.com/Bullettime23/UGJ-2026'
      },
      {
        label: "Itch",
        url: 'https://arediuspsx.itch.io/circus-maniac'
      }
    ]
  },

  'Simple_arcade': {
    _id: 'Simple_arcade',
    title: 'Simple arcade',
    plot: 'In this game you need to find the keys and avoid traps to reach the final castle and open its gates.',
    description:
      'A simple arcade as a learning project made with Unity.',
    heroInfo: {
      role: "Gameplay Programmer",
      genre: "Firts-person action",
      focus: "Interactive objects behaviour",
      year: '2025',
      status: 'Leraning project',
      platform: 'PC',
      timeframe: '2 Week',
      engine: 'Unity'
    },
    media: {
      previewUrls: {
        small: 'assets/png/Simple_arcade/Preview_small.png',
        medium: 'assets/png/Simple_arcade/Preview_medium.png',
        large: 'assets/png/Simple_arcade/Preview_large.png'
      },
      screenshotUrls: {
        small: [
          'assets/png/Simple_arcade/Screenshot_02_small.png',
          'assets/png/Simple_arcade/Screenshot_01_small.png',
          'assets/png/Simple_arcade/Screenshot_03_small.png',

        ],
        medium: [
          'assets/png/Simple_arcade/Screenshot_01_medium.png',
          'assets/png/Simple_arcade/Screenshot_02_medium.png',
          'assets/png/Simple_arcade/Screenshot_03_medium.png',

        ],
        large: [
          'assets/png/Simple_arcade/Screenshot_01_large.png',
          'assets/png/Simple_arcade/Screenshot_02_large.png',
          'assets/png/Simple_arcade/Screenshot_03_large.png',

        ],
      },
    },
    overview:
      'A simple arcade as a learn project made with Unity. In this 3D game you need to find the keys and avoid traps to reach the final castle and open its gates. In this project, I learned how to create an interface and a pause menu, use scripts with game objects, and use colliders as triggers. I add simple animation for things like moving platforms, accelerators, jump springs, and doors.',
    tools: ['Unity 3D'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Bullettime23/Simple-Arcade/tree/main'
      }
    ],
  },
  'Ball_blast': {
    _id: 'Ball_blast',
    title: 'Ball blast clone',
    plot: 'Dodge and shoot falling stones from your platform! Collect gold to buy upgrades in the shop.',
    description: 'Small clone of the Ball blast game.',

    heroInfo: {
      role: "Gameplay Programmer",
      genre: "Firts-person action",
      focus: "Implementation of the assets and gameplay logic",
      year: '2024',
      status: 'Leraning project',
      platform: 'PC',
      timeframe: '1 Week',
      engine: 'Unity'
    },

    media: {
      previewUrls: {
        small: 'assets/png/Ball_blast/Preview_small.png',
        medium: 'assets/png/Ball_blast/Preview_medium.png',
        large: 'assets/png/Ball_blast/Preview_large.png'
      },
      screenshotUrls: {
        small: [
          'assets/png/Ball_blast/Screenshot_02_small.png',
          'assets/png/Ball_blast/Screenshot_01_small.png',
          'assets/png/Ball_blast/Screenshot_03_small.png',
          'assets/png/Ball_blast/Screenshot_04_small.png',

        ],
        medium: [
          'assets/png/Ball_blast/Screenshot_01_medium.png',
          'assets/png/Ball_blast/Screenshot_02_medium.png',
          'assets/png/Ball_blast/Screenshot_03_medium.png',
          'assets/png/Ball_blast/Screenshot_04_medium.png',

        ],
        large: [
          'assets/png/Ball_blast/Screenshot_01_large.png',
          'assets/png/Ball_blast/Screenshot_02_large.png',
          'assets/png/Ball_blast/Screenshot_03_large.png',
          'assets/png/Ball_blast/Screenshot_04_large.png',

        ],
      },
      videoUrls: {
        small: [
          'assets/video/Ball_blast_clone_demo_small.mp4',
        ],
        medium: [
          'assets/video/Ball_blast_clone_demo_medium.mp4',
        ],
        large: [
          'assets/video/Ball_blast_clone_demo_large.mp4',
        ]
      }
    },
    overview:
      'A Ball blast clone made with Unity as a learning project. It has levels system, gold and upgrades shop.',
    tools: ['Unity'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Bullettime23/Ball_blast_clone'
      }
    ],
  }
};
