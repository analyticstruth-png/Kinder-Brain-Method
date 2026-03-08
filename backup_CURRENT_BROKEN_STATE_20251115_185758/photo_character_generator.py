import os
from PIL import Image, ImageDraw
import torch
from diffusers import StableDiffusionPipeline
import requests
import json

class PhotoCharacterGenerator:
    def __init__(self):
        # Initialize the AI model
        self.pipe = StableDiffusionPipeline.from_pretrained(
            "runwayml/stable-diffusion-v1-5",
            torch_dtype=torch.float16
        )
        self.pipe = self.pipe.to("cuda" if torch.cuda.is_available() else "cpu")
    
    def analyze_photo(self, photo_path, child_name):
        """Analyze photos to extract features for character creation"""
        try:
            with Image.open(photo_path) as img:
                # Get basic image info
                width, height = img.size
                
                # Simple analysis (in real scenario, we'd use face detection)
                print(f"📸 Analyzing {child_name}'s photo: {photo_path}")
                print(f"   Size: {width}x{height}")
                
                # Return basic features (you can manually describe these)
                return {
                    "name": child_name,
                    "photo_path": photo_path,
                    "image_size": f"{width}x{height}",
                    "analyzed": True
                }
        except Exception as e:
            print(f"❌ Error analyzing {photo_path}: {e}")
            return {"analyzed": False, "error": str(e)}
    
    def generate_character_sheet(self, child_name, description, features):
        """Generate Gabby's Dollhouse style character sheets"""
        
        base_prompt = f"""
        Gabby's Dollhouse style 3D character of {child_name}, {description},
        {features}, cute cartoon style, big expressive eyes, soft pastel colors,
        friendly and approachable, 3D render, Pixar style, children's educational character,
        vibrant colors, full body, character design sheet, clean background
        """
        
        print(f"🎨 Generating character sheet for {child_name}...")
        
        # Generate different views for character sheet
        views = [
            "front view, full body, smiling",
            "side view, character turnaround",
            "3/4 view, playful pose", 
            "close-up face, big expressive eyes",
            "back view, showing hair details"
        ]
        
        generated_images = []
        
        for i, view in enumerate(views):
            prompt = f"{base_prompt}, {view}, high quality, detailed"
            
            print(f"   Creating {view}...")
            image = self.pipe(prompt, num_inference_steps=25).images[0]
            
            # Save the image
            filename = f"generated_characters/{child_name}_{i+1}_{view.replace(' ', '_')}.png"
            image.save(filename)
            generated_images.append(filename)
            
            print(f"   ✅ Saved: {filename}")
        
        return generated_images
    
    def create_character_description(self, photos_info):
        """Create detailed character description from photos"""
        # This would normally use AI to analyze photos, but we'll create manual descriptions
        # based on what you tell me about Sofia and Lucia
        
        descriptions = {
            "sofia": {
                "base": "4 year old girl with curly brown hair and bright blue eyes",
                "outfit": "wearing a pink dress with cat ears and a playful bow",
                "personality": "curious, energetic, loves animals and dancing",
                "colors": "pink, purple, and soft blue color scheme"
            },
            "lucia": {
                "base": "3 year old girl with straight blonde hair and green eyes", 
                "outfit": "wearing a purple tutu with bunny ears and sparkly shoes",
                "personality": "sweet, imaginative, loves music and building things",
                "colors": "purple, lavender, and mint green color scheme"
            }
        }
        
        return descriptions

def main():
    generator = PhotoCharacterGenerator()
    
    print("🎯 Starting Gabby's Dollhouse Character Creation Pipeline...")
    print("=" * 60)
    
    # Create character descriptions
    descriptions = generator.create_character_description([])
    
    # Generate Sofia character
    print("\n👧 Creating SOFIA Character...")
    sofia_desc = f"{descriptions['sofia']['base']}, {descriptions['sofia']['outfit']}, {descriptions['sofia']['personality']}, {descriptions['sofia']['colors']}"
    sofia_images = generator.generate_character_sheet("Sofia", sofia_desc, "curly hair, blue eyes, pink theme")
    
    # Generate Lucia character  
    print("\n👧 Creating LUCIA Character...")
    lucia_desc = f"{descriptions['lucia']['base']}, {descriptions['lucia']['outfit']}, {descriptions['lucia']['personality']}, {descriptions['lucia']['colors']}"
    lucia_images = generator.generate_character_sheet("Lucia", lucia_desc, "blonde hair, green eyes, purple theme")
    
    print("\n" + "=" * 60)
    print("✅ CHARACTER GENERATION COMPLETE!")
    print(f"📁 Sofia's images: {len(sofia_images)} files")
    print(f"📁 Lucia's images: {len(lucia_images)} files")
    print("\n🎮 Next: Creating 3D React components from these character designs...")

if __name__ == "__main__":
    main()
