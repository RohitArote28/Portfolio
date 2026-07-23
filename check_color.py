import sys
from PIL import Image

def get_bg_color(image_path):
    try:
        with Image.open(image_path) as img:
            img = img.convert("RGB")
            # Get corners to guess bg color
            w, h = img.size
            corners = [
                img.getpixel((0, 0)),
                img.getpixel((w-1, 0)),
                img.getpixel((0, h-1)),
                img.getpixel((w-1, h-1))
            ]
            print(f"Corner colors: {corners}")
    except Exception as e:
        print(e)

if __name__ == "__main__":
    get_bg_color(sys.argv[1])
