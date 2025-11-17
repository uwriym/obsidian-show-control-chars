import { Plugin } from "obsidian";
import { EditorView, Decoration, ViewPlugin, ViewUpdate, WidgetType } from "@codemirror/view";
import { RangeSetBuilder } from "@codemirror/state";

/**
 * A map of Unicode control characters to their visible symbol representations.
 * Users can extend this map in the source code to add support for more characters.
 */
const CONTROL_CHAR_MAP: Record<string, string> = {
  "\u0008": "␈", // Backspace (BS)
  // "\u0009": "␉", // Horizontal Tab (HT)
  "\u0000": "␀", // Null (NUL)
  "\u000D": "␍", // Carriage Return (CR)
  "\u000B": "␋", // Vertical Tab (VT)
  "\u000C": "␌", // Form Feed (FF)
  // Add more control characters here
};

/**
 * Dynamically generated RegExp to find all control characters 
 * defined in CONTROL_CHAR_MAP.
 */
const CONTROL_CHAR_REGEX = new RegExp(
  Object.keys(CONTROL_CHAR_MAP).join("|"), 
  "g"
);

/**
 * A CodeMirror WidgetType that renders a single control character symbol
 * with specific styling.
 */
class ControlCharWidget extends WidgetType {
  constructor(private symbol: string) {
    super();
  }

  toDOM() {
    const span = document.createElement("span");
    span.textContent = this.symbol;
    span.className = "cm-control-char";
    return span;
  }
}

/**
 * A CodeMirror ViewPlugin that finds and replaces control characters 
 * with a visible ControlCharWidget.
 */
const showControlChars = ViewPlugin.fromClass(
  class {
    decorations;

    constructor(view: EditorView) {
      this.decorations = this.buildDecorations(view);
    }

    update(update: ViewUpdate) {
      if (update.docChanged || update.viewportChanged) {
        this.decorations = this.buildDecorations(update.view);
      }
    }

    buildDecorations(view: EditorView) {
      const builder = new RangeSetBuilder<Decoration>();

      for (const { from, to } of view.visibleRanges) {
        const text = view.state.doc.sliceString(from, to);
        let match;
        // Reset lastIndex to 0 for each new text segment
        CONTROL_CHAR_REGEX.lastIndex = 0;

        while ((match = CONTROL_CHAR_REGEX.exec(text)) !== null) {
          const matchedChar = match[0];
          const symbol = CONTROL_CHAR_MAP[matchedChar];

          if (symbol) {
            const deco = Decoration.replace({
              widget: new ControlCharWidget(symbol),
              inclusive: false,
            });
            // Add decoration at the position of the control character
            builder.add(from + match.index, from + match.index + 1, deco);
          }
        }
      }
      return builder.finish();
    }
  },
  { decorations: (v) => v.decorations }
);

export default class ShowControlCharsPlugin extends Plugin {
  onload() {
    console.log("✅ ShowControlCharsPlugin loaded");
    // Register the ViewPlugin as an editor extension
    this.registerEditorExtension(showControlChars);
  }

  onunload() {
    console.log("❎ ShowControlCharsPlugin unloaded");
  }
}