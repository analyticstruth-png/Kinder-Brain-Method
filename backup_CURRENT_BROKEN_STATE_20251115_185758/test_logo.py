import openai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize OpenAI with your API key
openai.api_key = os.getenv('OPENAI_API_KEY')

def generate_logo():
    try:
        print("🔄 Testing OpenAI API key with logo generation...")
        
        response = openai.images.generate(
            model="dall-e-3",
            prompt="Create a modern, friendly logo for 'Kinder Brain Development' featuring: "
                   "- A child's brain with neural connections forming a lightbulb shape "
                   "- Soft, educational colors (blues, greens, oranges) "
                   "- Playful but professional design "
                   "- No text, just the icon/logo mark "
                   "- Style: clean vector illustration suitable for education app",
            size="1024x1024",
            quality="standard",
            n=1,
        )

        # Get the image URL
        image_url = response.data[0].url
        print(f"✅ SUCCESS! API key is valid.")
        print(f"📸 Logo generated: {image_url}")
        print("🌐 Open the URL above in your browser to see the logo")
        
        return image_url
        
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return None

if __name__ == "__main__":
    generate_logo()