# Krupez Modules

[![CI](https://github.com/cfuser0x11/krupez-modules/actions/workflows/ci.yml/badge.svg)](https://github.com/cfuser0x11/krupez-modules/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Modules](https://img.shields.io/badge/Modules-22-2ea44f)](.)
[![Core](https://img.shields.io/badge/Core-krupez--bot-black?logo=github)](https://github.com/cfuser0x11/krupez-bot)

Modular media extractors for [Krupez Bot](https://github.com/cfuser0x11/krupez-bot). Loaded dynamically at runtime from `src/apps/`.

## Supported Platforms

`bilibili` · `bluesky` · `dailymotion` · `facebook` · `instagram` · `loom` · `newgrounds` · `okru` · `pinterest` · `reddit` · `rutube` · `snapchat` · `soundcloud` · `spotify` · `streamable` · `tiktok` · `tumblr` · `twitch` · `twitter` · `vimeo` · `vk` · `yandex`

## Usage

Included as a Git submodule in `krupez-bot`:

```bash
git clone --recursive https://github.com/cfuser0x11/krupez-bot.git
```

Or clone standalone into `src/apps/`:

```bash
git clone https://github.com/cfuser0x11/krupez-modules.git src/apps
```

To add a new platform extractor, see the agent skill in [`.agents/skills/create-krupez-module/SKILL.md`](.agents/skills/create-krupez-module/SKILL.md).
