class MidpointCircleRasterizer {
    rasterize(p1, p2) {
        // Compute center and radius from diameter endpoints
        const midX = (p1.x + p2.x) / 2.0;
        const midY = (p1.y + p2.y) / 2.0;

        const rad = Math.sqrt(
            Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)
        ) / 2.0;

        const cx = Math.round(midX);
        const cy = Math.round(midY);
        const radius = Math.round(rad);

        const uniquePoints = new Set();
        let dx = radius;
        let dy = 0;
        let decision = 1 - radius;

        while (dx >= dy) {
            this.plotSymmetricPoints(uniquePoints, cx, cy, dx, dy);
            dy++;

            if (decision <= 0) {
                decision += 2 * dy + 1;
            } else {
                dx--;
                decision += 2 * (dy - dx) + 1;
            }
        }

        const pixels = [];
        for (const key of uniquePoints) {
            const [x, y] = key.split(',').map(Number);
            pixels.push(new Point(x, y));
        }

        return pixels;
    }

    plotSymmetricPoints(store, cx, cy, dx, dy) {
        store.add(`${cx + dx},${cy + dy}`);
        store.add(`${cx + dy},${cy + dx}`);
        store.add(`${cx - dy},${cy + dx}`);
        store.add(`${cx - dx},${cy + dy}`);
        store.add(`${cx - dx},${cy - dy}`);
        store.add(`${cx - dy},${cy - dx}`);
        store.add(`${cx + dy},${cy - dx}`);
        store.add(`${cx + dx},${cy - dy}`);
    }
}
