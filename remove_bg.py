from rembg import remove
from PIL import Image
import io

for name in ['Radha.png', 'Krishna.png']:
    input_path = name
    output_path = name.replace('.png', '_transparent.png')
    print(f"Processing {input_path}...")
    try:
        with open(input_path, 'rb') as i:
            with open(output_path, 'wb') as o:
                input_data = i.read()
                output_data = remove(input_data)
                o.write(output_data)
        print(f"Saved {output_path}")
    except Exception as e:
        print(f"Error processing {input_path}: {e}")
