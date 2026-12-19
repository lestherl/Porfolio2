
async function printSecretMessage(url) {
    // 1. Fetch the Google Doc
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch Google Doc");
    }

    const html = await response.text();


    const rows = html.match(/<tr[\s\S]*?<\/tr>/gi);

    if (!rows) {
        throw new Error("No table found");
    }

    // 3. Extract text from HTML cells
    function getCells(row) {
        return [...row.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)]
            .map(cell =>
                cell[1]
                    .replace(/<[^>]*>/g, "")
                    .replace(/&nbsp;/g, " ")
                    .trim()
            );
    }

    // 4. Find the header row
    const headers = getCells(rows[0]).map(h => h.toLowerCase());

    const xIndex = headers.indexOf("x-coordinate");
    const charIndex = headers.indexOf("character");
    const yIndex = headers.indexOf("y-coordinate");

    if ([xIndex, charIndex, yIndex].includes(-1)) {
        throw new Error("Invalid table format");
    }

    // 5. Store characters and find maximum coordinates
    const grid = {};

    let maxX = 0;
    let maxY = 0;

    for (let i = 1; i < rows.length; i++) {
        const cells = getCells(rows[i]);

        if (cells.length <= Math.max(xIndex, charIndex, yIndex)) {
            continue;
        }

        const x = Number(cells[xIndex]);
        const character = cells[charIndex];
        const y = Number(cells[yIndex]);

        if (!Number.isInteger(x) || !Number.isInteger(y) ||
            x < 0 || y < 0 || !character) {
            continue;
        }

        grid[`${x},${y}`] = character;

        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
    }

    // 6. Print the grid (top to bottom)
    for (let y = maxY; y >= 0; y--) {
        let line = "";

        for (let x = 0; x <= maxX; x++) {
            line += grid[`${x},${y}`] ?? " ";
        }

        console.log(line);
    }
}

// 7. Call the function
printSecretMessage(
    "https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub"
);
