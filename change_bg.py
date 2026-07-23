import sys
from PIL import Image, ImageDraw
import queue

def flood_fill_soft(image_path, out_path, target_color):
    img = Image.open(image_path).convert("RGBA")
    width, height = img.size
    pixels = img.load()
    
    # 1. Create a boolean mask of the background using BFS flood-fill
    # We will assume (0,0) is part of the background.
    visited = [[False for _ in range(height)] for _ in range(width)]
    mask = [[0 for _ in range(height)] for _ in range(width)] # 0 = fg, 1 = bg
    
    start_nodes = [(0,0), (width-1, 0), (0, height-1), (width-1, height-1)]
    
    q = queue.Queue()
    for sx, sy in start_nodes:
        q.put((sx, sy))
        visited[sx][sy] = True
    
    # Simple color distance helper
    def color_dist(c1, c2):
        return abs(c1[0]-c2[0]) + abs(c1[1]-c2[1]) + abs(c1[2]-c2[2])

    ref_color = pixels[0,0]
    tolerance = 80
    
    while not q.empty():
        x, y = q.get()
        mask[x][y] = 1 # mark as background
        
        # neighbors
        for dx, dy in [(-1,0), (1,0), (0,-1), (0,1)]:
            nx, ny = x+dx, y+dy
            if 0 <= nx < width and 0 <= ny < height:
                if not visited[nx][ny]:
                    c = pixels[nx, ny]
                    dist = color_dist(c, ref_color)
                    # To avoid bleeding into face, we use strict tolerance and stop at edges
                    if dist < tolerance:
                        visited[nx][ny] = True
                        q.put((nx, ny))

    # 2. To soften edges, we can apply a simple box blur on the mask
    # Skip for now, let's just use it to feather slightly.
    # Actually, we can just replace colored pixels that are marked as background with the target color.
    # To avoid jagged edges, we can do a blending around the boundary.
    for x in range(width):
        for y in range(height):
            if mask[x][y] == 1:
                # Calculate how close it is to the original bg color to maybe alpha blend
                r, g, b, a = pixels[x, y]
                dist = color_dist((r,g,b), ref_color)
                
                # if dist is near 0, we want 100% target color.
                # if dist is near tolerance, we want partial target color.
                ratio = min(1.0, max(0.0, 1.0 - (dist / tolerance)))
                
                tr, tg, tb = target_color
                
                # Blend with target
                nr = int(tr * ratio + r * (1 - ratio))
                ng = int(tg * ratio + g * (1 - ratio))
                nb = int(tb * ratio + b * (1 - ratio))
                
                pixels[x, y] = (nr, ng, nb, a)

    img.save(out_path, "WEBP")
    print(f"Saved {out_path}")

if __name__ == "__main__":
    # Website target color: #0c0d12 -> (12, 13, 18)
    flood_fill_soft("public/ai-icon.webp", "public/ai-icon.webp", (12, 13, 18))
