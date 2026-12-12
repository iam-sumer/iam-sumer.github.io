import os
import subprocess
from PIL import Image, UnidentifiedImageError


def copy_paths_with_dimensions():
    cwd = os.getcwd()
    current_folder_name = os.path.basename(cwd)
    current_script = os.path.abspath(__file__) if "__file__" in globals() else None

    results = []

    for root, dirs, files in os.walk(cwd):
        dirs.sort()
        files.sort()

        for filename in files:
            full_path = os.path.join(root, filename)

            # Skip this script itself if saved inside the target folder
            if current_script and os.path.abspath(full_path) == current_script:
                continue

            rel_path = os.path.relpath(full_path, cwd)
            formatted_path = os.path.join(current_folder_name, rel_path)

            try:
                with Image.open(full_path) as img:
                    width, height = img.size
                    formatted_path += f"[{width}x{height}]"
            except (UnidentifiedImageError, OSError):
                # Not a supported image file; keep the plain path
                pass

            results.append(formatted_path)

    output = "\n".join(results)
    subprocess.run(["clip"], input=output, text=True, errors="replace", check=True)
    print(f"Copied {len(results)} paths to clipboard.")


if __name__ == "__main__":
    copy_paths_with_dimensions()