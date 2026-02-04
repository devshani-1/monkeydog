from PIL import Image
import sys

def remove_white_background(input_path, output_path):
    """Remove white background from an image and make it transparent"""
    # Open the image
    img = Image.open(input_path).convert("RGBA")
    
    # Get image data
    datas = img.getdata()
    
    # Create new image data with transparency
    new_data = []
    for item in datas:
        # Change all white (also shades of white) pixels to transparent
        # Adjust the threshold (240) to be more or less aggressive
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            # Make it transparent
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
    
    # Update image data
    img.putdata(new_data)
    
    # Save the image
    img.save(output_path, "PNG")
    print(f"✓ Saved transparent image to: {output_path}")

if __name__ == "__main__":
    # Process monkey image
    remove_white_background(
        r"C:\Users\sachi\.gemini\antigravity\brain\79bd0240-7e6d-4705-88d7-7be8f1e00af2\monkey_clean_1770198474873.png",
        r"C:\Users\sachi\.gemini\antigravity\scratch\monkeydog\assets\monkey.png"
    )
    
    # Process dog image
    remove_white_background(
        r"C:\Users\sachi\.gemini\antigravity\brain\79bd0240-7e6d-4705-88d7-7be8f1e00af2\dog_clean_1770198492477.png",
        r"C:\Users\sachi\.gemini\antigravity\scratch\monkeydog\assets\dog.png"
    )
    
    print("\n✓ All backgrounds removed successfully!")
