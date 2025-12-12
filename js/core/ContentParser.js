// ==========================================
// PARSER
// ==========================================
class ContentParser {
    static parse(markdownBlocks) {
        // Since we are now getting an array of markdown strings (one per file),
        // we essentially just formatting them into our Section object structure.

        const sections = [];

        markdownBlocks.forEach((block, index) => {
            // Clean up leading newlines if any
            block = block.trim();

            let title = "";
            let content = "";
            let id = index;

            // Extract Title (Assuming first line is ## Title or # Title)
            const firstLineEnd = block.indexOf('\n');
            if (firstLineEnd === -1) {
                title = block.replace(/^#+\s*/, '').trim();
                content = block;
            } else {
                let firstLine = block.substring(0, firstLineEnd).trim();
                title = firstLine.replace(/^#+\s*/, '').trim();
                content = block; // Keep full content
            }

            // Assign icons based on keywords in title
            let icon = "fa-file-lines";
            const t = title.toLowerCase();
            if (t.includes("goal") || t.includes("bound") || t.includes("summary") || t.includes("exec")) icon = "fa-bullseye";
            else if (t.includes("tech") || t.includes("stack")) icon = "fa-layer-group";
            else if (t.includes("data") || t.includes("model")) icon = "fa-database";
            else if (t.includes("layout") || t.includes("nav")) icon = "fa-compass";
            else if (t.includes("visual") || t.includes("ui")) icon = "fa-droplet";
            else if (t.includes("window")) icon = "fa-window-maximize";
            else if (t.includes("search")) icon = "fa-magnifying-glass";
            else if (t.includes("dev") || t.includes("code")) icon = "fa-code";

            // Smart Summary Extraction logic
            const plainText = content.replace(/#{1,6}\s/g, '') // remove headers
                .replace(/(\*\*|__)(.*?)\1/g, '$2') // remove bold
                .replace(/(\*|_)(.*?)\1/g, '$2') // remove italic
                .replace(/`([^`]+)`/g, '$1') // remove code ticks
                .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // remove links
                .replace(/>\s*/g, '') // remove blockquotes
                .trim();

            let summary = plainText.substring(0, 150);
            const paragraphs = plainText.split(/\n\s*\n/);
            const goodParagraph = paragraphs.find(p => p.length > 50 && !p.startsWith('*') && !p.startsWith('|'));
            if (goodParagraph) {
                summary = goodParagraph;
            }

            if (summary.length > 180) summary = summary.substring(0, 177) + '...';

            sections.push({
                id: `sec-${id}`,
                title: title,
                content: content,
                summary: summary,
                icon: icon
            });
        });

        return sections;
    }
}
window.ContentParser = ContentParser;
