# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Hugo static site for "Bürgerenergie Bösingen-Herrenzimmern eG" (registered 15.10.2026, Registergericht Stuttgart GnR 720329) - a German energy cooperative focused on sustainable energy solutions for the Bösingen community. The site includes news, events, documents, and member areas with search functionality.

## Architecture

- **Site Root**: `/beg/` directory contains the Hugo site
- **Design (seit 29.12.2026)**: eigene Vorlagen ohne Theme, Aufbau wie bei dfvb.de. Vorlagen in `/layouts/`, ein Stylesheet `assets/css/beg.css` (Farben und Abstände in `:root`), ein Skript `assets/js/beg.js`. Kein Bootstrap, kein Font Awesome, kein jQuery. Der Ordner `themes/hugo-theme-cleanwhite` liegt noch im Repo, wird aber nicht mehr geladen (`theme` ist aus `hugo.toml` entfernt).
- **Startseite**: Kopftext (`hero`) und Zahlenleiste (`fakten`) stehen im Seitenkopf von `content/_index.md`. Die Mitgliederzahl dort von Hand aktuell halten. Das Kopfbild aller Seiten ist `params.hero_bild` in `hugo.toml` (Datei unter `assets/`).
- **Menü**: `[menus]` in `hugo.toml`; `knopf = true` hebt einen Eintrag als Schaltfläche hervor.
- **Karten der Neuigkeiten**: Bild aus `featured_image` im Seitenkopf, sonst das erste `optimized-image` im Text, sonst das Logo.
- **Überschriften**: Der Seitentitel steht im Kopfbild. Eine gleichlautende `# Überschrift` am Textanfang wird nicht doppelt ausgegeben, weitere `#` werden zu `##`.
- **Content Structure**:
  - `/content/neuigkeiten/`: News articles about energy topics and partnerships
  - `/content/termine/`: Events and meetings
  - `/content/dokumente/`: Documents (statutes, membership forms)
  - `/content/intern/`: Protected member area with CSV data lists
  - `/assets/`: Processed images and data files
  - `/static/`: Static assets including custom CSS
- **Build System**: Custom build script with PageFind search integration
- **Configuration**: `hugo.toml` with German locale and environment-based config

## Key Commands

All commands should be run from the `/beg/` directory:

```bash
# Development server
hugo server

# Development server with future posts
npm run serve

# Production build with search
./build.sh

# Alternative production build
npm run build

# Network accessible development
hugo server --bind 0.0.0.0 --port 1314 --buildDrafts

# Create new content
hugo new content neuigkeiten/YYYYMMDD_title.md
hugo new content termine/YYYYMMDD_event.md
```

## Build Process

The `build.sh` script handles the complete build process:
1. Sources environment configuration from `config.env`
2. Creates symlinks for CSV data files
3. Configures Apache authentication (.htaccess)
4. Builds Hugo site
5. Runs PageFind for search indexing
6. Updates Git submodules

## Content Management

- **News Articles**: Use format `YYYYMMDD_title.md` in `/content/neuigkeiten/`
- **Events**: Use format `YYYYMMDD_event.md` in `/content/termine/`
- **Images**: Store in `/assets/img/artikel/` for automatic WebP conversion
- **Protected Data**: CSV files in `/content/intern/` require authentication
- **Search**: Automatically indexes all public content (excludes `/intern/`)

## Special Features

- **Image Optimization**: Use `{{< optimized-image >}}` shortcode for automatic WebP conversion
- **Forms**: Tally forms integrated via shortcode
- **Search**: PageFind provides fast client-side search in German
- **Authentication**: Apache .htaccess protects `/intern/` directory
- **Deployment**: Automated via `deploy-server.sh` (runs every 15 minutes via cron)

## Site Configuration

- **Base URL**: https://www.buergerenergie-bhz.de (Alias: www.buergerenergie-boesingen.de — gleicher Hugo-public/-Output via Symlink)
- **Language**: German (de)
- **Design**: eigene Vorlagen, `assets/css/beg.css` (das frühere `static/css/buergerenergie.css` wird nicht mehr geladen)
- **Search**: PageFind with German language support
- **Navigation**: Neuigkeiten, Termine, Dokumente, Impressum

## Development Notes

- Hugo v0.131.0+extended is required
- Node.js needed for PageFind search functionality
- CSV data files are symlinked from locations specified in `config.env`
- The site focuses on community energy initiatives and sustainable development
- All content should be in German following the cooperative's communication style

## Language Guidelines

- Use the formal address form "Sie" (not informal "Du") in all content

## Git Repository

- **Repository**: `git@github.com:rainerth/buergerenergie.git` (SSH)
- **Authentifizierung**: SSH-Key

### SSH-Einrichtung für neue Rechner

1. SSH-Key erstellen (falls nicht vorhanden):
   ```bash
   ssh-keygen -t ed25519 -C "email@beispiel.de"
   ```

2. Öffentlichen Key anzeigen und in GitHub hinterlegen (Settings → SSH and GPG keys):
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

3. Remote-URL auf SSH setzen:
   ```bash
   git remote set-url origin git@github.com:rainerth/buergerenergie.git
   ```

## Dokumentation in Obsidian

Projektdokumentation und Notizen werden im Obsidian Wiki gepflegt:

- **thlx06**: `~/Dokumente/Obsidian.rth/rthwiki/`
- **athos**: `~/Dokumente/Obsidian.rth/rthwiki/`