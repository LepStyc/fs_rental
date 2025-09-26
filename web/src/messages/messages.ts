export const Config = [
    {
        action: 'setMenu',
        data: {
            settings: {
                header: true,
                subTitle: true,
                background: true,
                pageCounter: true,
                banner: true,
                pagination: 10,
                colors: {
                    backgroundColor: 'rgba(132, 102, 226, 1)',
                    primaryColor: 'rgba(10, 15, 20, 0.9)',
                    secondaryColor: 'rgba(20, 20, 29, 0.7)',
                    primaryText: '#e1e1e1',
                },
            },
            menus: {
                main: {
                    title: 'LTD 24/7',
                    subTitle: 'Menu principal',
                    banner: 'https://cdn.discordapp.com/attachments/1335651309021564972/1386032904097894520/drapeaux-nicois.jpg?ex=685a357b&is=6858e3fb&hm=f016aa05c96570e5fcdcd039307a0a5ed98b301afffe322c4b819f89d772dd5a&',
                    options: [
                        {type: 'button', label: 'Animations', description: 'This is description for animations for your mother is a big bitch nigger d=paoz ijdzauç dazçu daz uçndzaçju dnazqd j,qzdopqzbudn qzàçdnqziàd nqzbduqzdo qzdubjqzdubqzdju', leftLabel: 'rgba(17,48,9, 200)', rightLabel: 'fa-solid fa-chevron-right', enabled: true, submenu: 'animation'},
                        {type: 'button', label: 'Props', leftLabel: '🏠', rightLabel: 'fa-solid fa-chevron-right', enabled: true, submenu: 'props'},
                        {type: 'button', label: 'Rockstar editor', leftLabel: '🎬', enabled: true, rightLabel: 'fa-solid fa-chevron-right', submenu: 'rockstar'},
                        {type: 'button', label: 'Mes personnages', leftLabel: '🐻', enabled: true, rightLabel: 'fa-solid fa-chevron-right', submenu: 'character'},
                        {type: 'button', label: 'Paramètres', leftLabel: '⚙️', enabled: true, rightLabel: 'fa-solid fa-chevron-right', submenu: 'parameter'},
                        {type: 'separator', label: 'Separator'},
                        {type: 'button', label: 'Color Panel', leftLabel: '🎨', enabled: true},
                        {type: 'button', label: 'Opacity Panel', leftLabel: '🧔', enabled: true},
                        {type: 'button', label: 'List', leftLabel: '⏩', enabled: true},
                        {type: 'button', label: 'Checkbox', leftLabel: '📌', enabled: true},
                        {type: 'button', label: 'Test', leftLabel: '📌', enabled: true}
                    ],
                    panels: [
                        {type: 'panelColor', Index: 1, label: 'Couleur cheveux', Panel: [
                            'rgba(255, 255, 255, 1)',
                            'rgba(240, 240, 240, 1)',
                            'rgba(0, 0, 0, 1)',
                            'rgba(155, 155, 155, 1)',
                            'rgba(205, 205, 205, 1)',
                            'rgba(77, 77, 77, 1)',
                            'rgba(224, 50, 50, 1)',
                            'rgba(240, 153, 153, 1)',
                            'rgba(112, 25, 25, 1)',
                            'rgba(93, 182, 229, 1)',
                            'rgba(174, 219, 242, 1)',
                            'rgba(47, 92, 115, 1)',
                            'rgba(240, 200, 80, 1)',
                            'rgba(254, 235, 169, 1)',
                            'rgba(126, 107, 41, 1)',
                            'rgba(255, 133, 85, 1)',
                            'rgba(255, 194, 170, 1)',
                            'rgba(127, 66, 42, 1)',
                            'rgba(114, 204, 114, 1)',
                            'rgba(185, 230, 185, 1)',
                            'rgba(57, 102, 57, 1)',
                            'rgba(132, 102, 226, 1)',
                            'rgba(192, 179, 239, 1)',
                            'rgba(67, 57, 111, 1)',
                            'rgba(203, 54, 148, 1)',
                            'rgba(255, 215, 0, 1)',
                            'rgba(255, 228, 181, 1)',
                            'rgba(240, 230, 140, 1)',
                            'rgba(162, 80, 47,1)',
                            'rgba(112, 108, 102, 1)',
                            'rgba(157, 122, 80, 1)',
                            'rgba(128, 128, 128, 1)'
                        ]},
                        {type: 'panel', Index: 2, label: 'Informations', Image: 'test', left: ["Sultan", "SMG", "Pistolet", "Max Speed", "Dammage", "Range"], right: ["500$", "100$", "50$", 60, 20, 90]},
                        {type: 'percentage', Index: 3, label: 'Opacité des cheveux', MinText: '0%', MaxText: '100%', Percent: 0.1}
                    ]
                },
                parameter: {
                    title: '',
                    subTitle: 'Paramètres',
                    options: [
                        {type: 'list', label: 'Couleur des /me', enabled: true, Items: ['Bleu', 'Rouge', 'Violet', 'Jaune'], Index: 1},
                        {type: 'list', label: 'Police des /me', enabled: true, Items: ['Poppins', 'Montserrat', 'Archivo', 'Arial'], Index: 1},
                        {type: 'checkbox', label: 'HUD Compass', checked: true, enabled: true},
                        {type: 'checkbox', label: 'HUD Streetnames', checked: true, enabled: true},
                        {type: 'checkbox', label: 'Afficher la map', checked: false, enabled: true},
                        {type: 'checkbox', label: 'Bandes noires', checked: true, enabled: true},
                        {type: 'checkbox', label: 'Effet de drogue illimité', checked: true, enabled: true},
                    ]
                },
                rockstar: {
                    title: '',
                    subTitle: 'Rockstar Editor',
                    options: [
                        {type: 'separator', label: 'Enregistrement'},
                        {type: 'button', label: 'Enregistrement', rightLabel: 'fa-solid fa-chevron-right', leftLabel: '🎥', enabled: true},
                        {type: 'button', label: 'Arrêter et sauvegarder', rightLabel: 'fa-solid fa-chevron-right', leftLabel: '💾', enabled: false},
                        {type: 'button', label: '~r~Arrêter et sans sauvegarder', rightLabel: 'fa-solid fa-chevron-right', leftLabel: '🗑️', enabled: false},
                    ]
                }
            }
        }
    },
]
