# Show Control Chars

An Obsidian plugin that visualizes invisible control characters in your notes with Unicode symbols.

## Features

- **Real-time Visualization**: Automatically displays control characters as you type
- **Unicode Symbols**: Uses standard Unicode control picture characters
- **Lightweight**: Minimal performance impact with optimized CodeMirror integration
- **No Configuration Required**: Works out of the box

## Supported Control Characters

| Character | Unicode | Symbol | Name |
|-----------|---------|--------|------|
| `\u0000` | U+0000 | ␀ | Null (NUL) |
| `\u0008` | U+0008 | ␈ | Backspace (BS) |
| `\u000B` | U+000B | ␋ | Vertical Tab (VT) |
| `\u000C` | U+000C | ␌ | Form Feed (FF) |
| `\u000D` | U+000D | ␍ | Carriage Return (CR) |

## Installation

### From GitHub Releases

1. Download the latest release from [Releases](https://github.com/uwriym/obsidian-show-control-chars/releases)
2. Extract `main.js`, `manifest.json`, and `styles.css` to your vault's plugins folder:
   ```
   VaultFolder/.obsidian/plugins/show-control-chars/
   ```
3. Reload Obsidian
4. Enable the plugin in Settings → Community plugins

### Manual Installation

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run build` to compile the plugin
4. Copy `main.js`, `manifest.json`, and `styles.css` to your vault's plugin folder

## Usage

Once enabled, the plugin automatically visualizes control characters in all your notes. No additional configuration is needed.

Control characters will appear with:
- Red text color (#ff5555)
- Dark background (#222)
- Rounded corners for better visibility

## Development

### Building from Source

```bash
# Install dependencies
npm install

# Development mode (watch for changes)
npm run dev

# Production build
npm run build
```

### Project Structure

- `main.ts` - Plugin source code
- `styles.css` - Control character styling
- `manifest.json` - Plugin metadata
- `esbuild.config.mjs` - Build configuration

### Extending Character Support

You can add more control characters by editing `CONTROL_CHAR_MAP` in `main.ts`:

```typescript
const CONTROL_CHAR_MAP: Record<string, string> = {
  "\u0000": "␀", // Null (NUL)
  "\u0009": "␉", // Tab (uncomment to enable)
  // Add more characters here
};
```

## License

MIT License - see [LICENSE](LICENSE) file for details

## Support

If you encounter any issues or have suggestions, please [open an issue](https://github.com/uwriym/obsidian-show-control-chars/issues) on GitHub.

## Credits

Created by [uwriym](https://github.com/uwriym)
