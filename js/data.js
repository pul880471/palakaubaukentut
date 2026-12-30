/**
 * Site data for Pul's portfolio.
 * Edit this file to update projects, hardware, skills, timeline, garage, or links.
 */

window.PORTFOLIO_DATA = {
  profile: {
    handle: 'pul',
    name: 'Pul',
    host: 'thinkpad-t14',
    school: 'SMK Kartika XX-1 Makassar (Soon SMK PGRI 20 Jakarta or SMK TI Global Bali Denpasar',
    major: 'Grade 10 TKJ (Teknik Komputer & Jaringan)',
    location: 'Makassar, Indonesia',
    timezone: 'Asia/Makassar',
    tzLabel: 'WITA',
    idleQuote:
      "It’s always DNS—until it’s actually routing."
  },

  overviewTiles: [
    {
      kicker: 'Audio Engine',
      value: 'Auralis v1.3.0',
      sub: 'Public FLAC-only Android player · Rust + C++17 + Compose'
    },
    {
      kicker: 'Private Tool',
      value: 'Peripheral Hub',
      sub: 'USB HID driver for Ryunix Zero MX0 & FiiO JA11'
    },
    {
      kicker: 'Linux Heritage',
      value: '2.5 yrs Arch',
      sub: 'Continuous daily driver · plus native Devuan 5 on begonia'
    },
    {
      kicker: 'Grade 12 Goal',
      value: 'MTCNA + Vario',
      sub: 'MikroTik cert · Honda Vario 125 (2015 KZR / 2018)'
    }
  ],

  focusAreas: [
    {
      title: 'Low-level audio & USB',
      body: 'Direct UAC1/UAC2 USB-C DAC streaming, hardware amplifier volume registers, 5-band PEQ DSP, and raw HID packets via /dev/hidraw and Android UsbManager.'
    },
    {
      title: 'Linux & ARM64 systems',
      body: 'Comfortable on the command line from 2.5 years on Arch Linux, static-PIE musl Rust builds, systemd, bash scripting, and native bare-metal Linux on phones.'
    },
    {
      title: 'Hardware & builds',
      body: 'Bare-metal PC assembly from scratch, currently building an LGA 1155 ECS H61H2-MV + i5-3330 rig, BIOS/UEFI tuning, and dual-boot disk layouts.'
    },
    {
      title: 'Networking (in progress)',
      body: 'Building solid TKJ fundamentals — IPv4 subnetting, MikroTik RouterOS (38%), and Cisco Packet Tracer (36%) — aiming for MTCNA certification in Grade 12.'
    }
  ],

  featured: [
    {
      id: 'auralis',
      visibility: 'public',
      status: 'Public · GitHub',
      tag: 'Android · Hi-Res Audio',
      year: '2026',
      title: 'Auralis',
      subtitle: 'Hi-Res FLAC-only music player for Android 13–15',
      summary:
        'Open-source native audio player built with Rust, C++17, and Jetpack Compose. Bypasses Android AudioFlinger resampling to stream bit-perfect audio straight to USB-C DAC dongles, styled with a pure #000000 OLED interface inspired by Samsung Music.',
      metrics: [
        { k: 'Release', v: 'v1.3.0' },
        { k: 'APK Size', v: '10.74 MB' },
        { k: 'Output', v: '44.1–384 kHz' },
        { k: 'Bit Depth', v: '16 / 24 / 32-bit' }
      ],
      tabs: [
        {
          label: 'Audio Engine',
          items: [
            'Universal direct USB DAC bypass (UAC1 / UAC2) supporting FiiO JA11/JM12, KT02H20, CX31993, ALC5686/4050, CS43131, ES9281, Apple USB-C, and generic dongles.',
            'Auto-releases the USB DAC back to Android when paused so other apps are never blocked.',
            'Strict .flac (fLaC header) verification and atomic JSON config backup.'
          ]
        },
        {
          label: 'DAC Control',
          items: [
            'Direct hardware amplifier volume (1/256 dB UAC Feature Unit + FiiO JA11 HID 0–60) with software volume locked at 100%.',
            'Physical Volume +/− keys steer the DAC hardware directly with an on-screen pill OSD.',
            'Built-in 5-band PEQ with Auto Preamp plus native FiiO JA11 hardware DSP / Flash Save.'
          ]
        },
        {
          label: 'UI & Targets',
          items: [
            'Pure #000000 OLED dark interface with One UI–inspired settings and dynamic album-art mini-player pill.',
            'Media3 Live Media Pill integration and 4-stage live signal chain inspector.',
            'Universal APK covering arm64-v8a, armeabi-v7a, and x86_64 on Android 13, 14, and 15.'
          ]
        }
      ],
      stack: ['Rust', 'C++17', 'Jetpack Compose', 'UAC1 / UAC2', 'Media3', 'FLAC'],
      linkLabel: 'GitHub public release (v1.3.0)',
      linkUrl: '' // Paste your GitHub repository URL here
    },
    {
      id: 'peripheral-hub',
      visibility: 'private',
      status: 'Private Project',
      tag: 'Rust · USB HID',
      year: '2026',
      title: 'Peripheral Hub',
      subtitle: 'Offline config suite for Sades Ryunix Zero MX0 & FiiO JadeAudio JA11',
      summary:
        'A private cross-platform utility for configuring both my mouse and USB-C DAC completely offline — no vendor accounts, no ads, no cloud sync, and zero location/internet permissions on Android. Full JSON preset compatibility across Windows, Linux, and Android.',
      metrics: [
        { k: 'Linux App', v: '~1.2 MB' },
        { k: 'Linux CLI', v: '~522 KB' },
        { k: 'Android APK', v: '~165 KB' },
        { k: 'Perms', v: '0 GPS / Net' }
      ],
      tabs: [
        {
          label: 'Linux (musl)',
          items: [
            '100% static-PIE binaries (x86_64-unknown-linux-musl) with zero .so dependencies — runs on Arch, Debian, Ubuntu, Fedora, Mint, NixOS, SteamOS, and Alpine.',
            'Pure-Rust /dev/hidraw driver with non-root udev rules (99-ryunix-fiio-ja11.rules) and optional 1-command install script.',
            'PipeWire / PulseAudio / ALSA volume & auto-switch, MPRIS media & AFK auto-pause, on-demand FFT visualizer, per-app auto-profiles, and sysfs telemetry.'
          ]
        },
        {
          label: 'Android',
          items: [
            'Universal ~165 KB APK (arm64-v8a, armeabi-v7a, x86_64) for Android 8–15 with edge-to-edge inset handling, built via PowerShell without Android Studio or Gradle.',
            'Native android.hardware.usb.UsbManager HID driver with only ACCESS_NETWORK_STATE requested.',
            'Auto-Volume Safe Guard lowers Android media volume when FiiO JA11 plugs in to protect ears/IEMs, plus offline FLAC/MP3/WAV player & dynamic Material You / Hex theme editor.'
          ]
        },
        {
          label: 'Supported Gear',
          items: [
            'FiiO JA11: 5-band PEQ (PK, LSC, HSC), preamp −12 to +12 dB with CRC-8/MAXIM checksum, hardware volume (0–60), Flash Save, AutoEQ/EqualizerAPO .txt import/export, and unlimited offline JSON EQ vault.',
            'Sades Ryunix Zero MX0: 6 DPI stages (200–8000), polling rate (125 / 250 / 500 / 1000 Hz), sleep timer, wake mode, angle snapping, reverse scroll, and 5-button remap (58 keycodes).'
          ]
        }
      ],
      stack: ['Rust', '/dev/hidraw', 'musl static-PIE', 'UsbManager', 'CRC-8/MAXIM', 'PEQ'],
      linkLabel: 'Private source repository',
      linkUrl: ''
    }
  ],

  projects: [
    {
      category: 'linux',
      visibility: 'active',
      tag: 'ARM64 · Linux',
      year: '2026',
      status: 'Active',
      title: 'Native Devuan 5 on Redmi Note 8 Pro',
      summary:
        'Booted Devuan Linux 5 (Daedalus) directly on bare metal on a MediaTek Helio G90T (begonia) — no VM, no PRoot, no VNC, and no RDP. Direct framebuffer TTY display and native rootfs.',
      highlights: [
        'Runs native Linux init directly on MT6785 without Android containers or PRoot.',
        'Direct framebuffer TTY console instead of VNC/RDP streaming.',
        'Hands-on work with boot images, DTBs, ext4 rootfs archives, and flashing scripts.'
      ],
      stack: ['Devuan 5', 'MT6785', 'Framebuffer TTY', 'ARM64']
    },
    {
      category: 'hardware',
      visibility: 'active',
      tag: 'Hardware · LGA 1155',
      year: '2026',
      status: 'Active Build',
      title: 'H61 Desktop PC Build & UEFI Dual-Boot',
      summary:
        'Building and tuning a budget LGA 1155 desktop around an ECS H61H2-MV board, Intel Core i5-3330, 2×4 GB DDR3-1600 RAM, and a 400W PSU — plus clean BIOS/UEFI and multi-boot setup.',
      highlights: [
        'Motherboard: ECS H61H2-MV · CPU: Intel Core i5-3330 (4C/4T) · RAM: 2×4 GB DDR3 1600 MHz · PSU: 400W.',
        'Thermal paste application, front-panel headers, cable routing, and POST beep-code diagnostics.',
        'GPT/MBR partitioning, Secure Boot handling, and GRUB / systemd-boot dual-boot chains.'
      ],
      stack: ['ECS H61H2-MV', 'i5-3330', 'DDR3-1600', 'BIOS / Dual-Boot']
    },
    {
      category: 'linux',
      visibility: 'archived',
      tag: 'Linux · Daily Driver',
      year: '2023–2026',
      status: 'Archived rig',
      title: '2.5 Years on Pure Arch Linux',
      summary:
        'Daily drove pure Arch Linux continuously on an ASUS P1411CJP with zero distro-hopping until the laptop retired. Built bash maintenance scripts and got comfortable recovering from a bare shell.',
      highlights: [
        'Uninterrupted 2.5-year rolling release setup managed via pacman and AUR.',
        'Custom bash scripting for maintenance, tweaks, and diagnostics.',
        'Bootloader, kernel, and package recovery without GUI installers.'
      ],
      stack: ['Arch Linux', 'Bash', 'systemd', 'pacman / AUR']
    },
    {
      category: 'networking',
      visibility: 'active',
      tag: 'Networking · TKJ',
      year: '2026',
      status: 'In Progress',
      title: 'MikroTik RouterOS & Packet Tracer Labs',
      summary:
        'Learning practical networking foundations in Grade 10 TKJ — DHCP pools, NAT masquerading, hotspot basics, and Cisco Packet Tracer topologies — while building toward MTCNA in Grade 12.',
      highlights: [
        'MikroTik RouterOS (38%): Winbox & CLI basics, DHCP servers, NAT masquerading, and intro hotspot setups.',
        'Cisco Packet Tracer (36%): simple multi-node topologies, static routing, and LAN bridging.',
        'IPv4 subnetting & CIDR (75%): prefixes, subnet masks, and host allocation.'
      ],
      stack: ['RouterOS', 'DHCP / NAT', 'Packet Tracer', 'IPv4 / CIDR']
    }
  ],

  rigs: [
    {
      group: 'active',
      badge: 'Active',
      name: 'Lenovo ThinkPad T14 Gen 1',
      subtitle: 'Intel · Daily laptop since April 2026',
      specs: [
        ['CPU', 'Intel Core i5-10310U'],
        ['RAM', '20 GB DDR4'],
        ['Storage', '256 GB NVMe SSD'],
        ['OS', 'Windows 10 Pro']
      ]
    },
    {
      group: 'active',
      badge: 'Active',
      name: 'Samsung Galaxy A54 5G',
      subtitle: 'Daily phone & mobile workflow',
      specs: [
        ['Role', 'Primary daily driver'],
        ['Sync', 'DeX / cross-device with PC']
      ]
    },
    {
      group: 'active',
      badge: 'Active',
      name: 'FiiO JadeAudio JA11 & Sades Ryunix Zero MX0',
      subtitle: 'USB audio DAC & mouse — daily peripherals',
      specs: [
        ['DAC', 'FiiO JA11 (USB-C, 5-band PEQ)'],
        ['Mouse', 'Sades Ryunix Zero MX0 (200–8000 DPI)']
      ]
    },
    {
      group: 'lab',
      badge: 'Lab',
      name: 'Redmi Note 8 Pro (begonia)',
      subtitle: 'MediaTek Helio G90T · Bare-metal ARM64',
      specs: [
        ['OS', 'Devuan Linux 5 (Daedalus)'],
        ['Mode', 'Native rootfs · direct TTY'],
        ['Stack', 'No VM · No PRoot · No VNC/RDP']
      ]
    },
   {
    group: 'lab',
    badge: 'Lab',
    name: 'H61 Desktop Build',
    subtitle: 'LGA 1155 · Hands-on budget desktop',
    specs: [
      ['Board', 'ECS H61H2-MV'],
      ['CPU', 'Intel Core i5-3330'],
      ['RAM', '2×4 GB DDR3 1600 MHz'],
      ['PSU', '400W']
    ]
  },
    {
      group: 'planned',
      badge: 'Planned',
      name: 'Lenovo ThinkPad T14 Gen 2 (AMD)',
      subtitle: 'Next laptop target',
      specs: [
        ['CPU', 'AMD Ryzen 7 PRO 5850U (8C/16T)'],
        ['RAM', '16 GB DDR4'],
        ['Storage', '512 GB NVMe SSD'],
        ['OS', 'Windows 10 Pro']
      ]
    },
    {
      group: 'planned',
      badge: 'Planned',
      name: 'Custom Desktop Build',
      subtitle: 'AMD Zen 3 + RDNA 2 · self-assembled',
      specs: [
        ['CPU', 'AMD Ryzen 5 5600X'],
        ['GPU', 'AMD Radeon RX 6600'],
        ['RAM', '16 GB DDR4-3200'],
        ['Storage', '1 TB NVMe SSD'],
        ['OS', 'Windows 11 Pro']
      ]
    },
    {
      group: 'planned',
      badge: 'Planned',
      name: 'Samsung Galaxy S25 Plus',
      subtitle: 'Future phone upgrade',
      specs: [
        ['SoC', 'Snapdragon 8 Elite (3nm)'],
        ['RAM', '12 GB LPDDR5X'],
        ['Storage', '256 / 512 GB UFS 4.0'],
        ['Display', '6.7" Dynamic AMOLED 2X 120Hz']
      ]
    },
    {
      group: 'retired',
      badge: 'Retired',
      name: 'ASUS P1411CJP',
      subtitle: 'Former Arch Linux daily driver (2.5 yrs)',
      specs: [
        ['CPU', 'Intel Core i3-1005G1'],
        ['RAM', '8 GB DDR4'],
        ['Storage', '256 GB NVMe SSD'],
        ['GPU', 'GeForce MX330 (dead)'],
        ['OS', 'Arch Linux']
      ]
    }
  ],

  skills: [
    { name: 'PC assembly & hardware diagnostics', category: 'hardware', level: 100, note: 'Scratch & H61 builds, thermals, POST codes' },
    { name: 'Linux & Bash scripting', category: 'systems', level: 100, note: '2.5 yrs Arch Linux, systemd, shell tools' },
    { name: 'BIOS / UEFI & dual-boot', category: 'systems', level: 100, note: 'GPT/MBR, Secure Boot, GRUB, systemd-boot' },
    { name: 'IPv4 subnetting & CIDR', category: 'networking', level: 75, note: 'Prefixes, subnet masks, host allocation' },
    { name: 'MikroTik RouterOS', category: 'networking', level: 38, note: 'DHCP, NAT, hotspot basics — aiming for MTCNA in Grade 12' },
    { name: 'Cisco Packet Tracer', category: 'networking', level: 36, note: 'Basic topologies, static routing, LAN bridging' },
    { name: 'Wireshark & packet analysis', category: 'networking', level: 30, note: 'ARP/ICMP filtering, still learning' }
  ],

  timeline: [
    {
      period: 'Grade 10 · Sem 1',
      status: 'done',
      title: 'Hardware & OS fundamentals',
      detail: 'PC components, PSU troubleshooting, BIOS setup, disk partitioning, clean OS installs, and K3LH lab safety.'
    },
    {
      period: 'Grade 10 · Sem 2',
      status: 'current',
      title: 'Basic networking & labs',
      detail: 'IPv4 subnetting (CIDR/VLSM), Cisco Packet Tracer practice, and MikroTik routing fundamentals.'
    },
    {
      period: 'Grade 11',
      status: 'next',
      title: 'Routing, servers & fiber',
      detail: 'OSPF/BGP dynamic routing, Linux web/mail servers, and intro fiber splicing.'
    },
    {
      period: 'Grade 12',
      status: 'next',
      title: 'Internship (PKL), MTCNA & UKK exam',
      detail: 'Working on getting MTCNA certification alongside ISP/NOC internship, monitoring tools (Zabbix/Cacti), wireless PtP links, and final competency exam.'
    }
  ],

  garage: [
    {
      kind: 'current',
      label: 'Current tinker bike',
      name: 'Suzuki Shogun 110 (FD110) · 1997',
      note: 'Classic carburetor 4-stroke underbone ("Kebo") — carburetor jetting & tuning, suspension swaps, and 12V wiring.'
    },
    {
      kind: 'dream',
      label: 'Dream bike · Option A',
      name: 'Honda Vario 125 KZR (2015)',
      note: 'Clean old-school Vario 125 KZR — reliable everyday commuter goal.'
    },
    {
      kind: 'dream',
      label: 'Dream bike · Option B',
      name: 'Honda Vario 125 (2018)',
      note: 'Updated body & LED lighting, practical daily ride around Makassar.'
    }
  ],

  contacts: [
    {
      label: 'Telegram',
      handle: '@FastbootIsMissingYouNeedEDL',
      url: 'https://t.me/FastbootIsMissingYouNeedEDL',
      note: 'Fastest way to reach me'
    },
    {
      label: 'Instagram',
      handle: '@pulwastaken',
      url: 'https://instagram.com/pulwastaken58',
      note: 'Daily updates & DMs'
    },
    {
      label: 'TikTok',
      handle: '/home/Galaxy A54 5G',
      url: 'https://tiktok.com/@smasnuga545g',
      note: 'Short clips & builds'
    }
  ]
};
