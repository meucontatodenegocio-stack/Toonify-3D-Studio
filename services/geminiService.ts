import { GoogleGenAI } from "@google/genai";
import { TransformationStyle } from "../types";

const MODEL_NAME = 'gemini-2.5-flash-image';

/**
 * Transforms an image based on the selected 3D style using Gemini.
 * @param base64Image The raw base64 string of the input image (without data:image/... prefix usually, but API handles extraction often if formatted right, we will clean it)
 * @param style The selected transformation style
 */
export const generate3DTransformation = async (
  base64Image: string,
  style: TransformationStyle,
  mimeType: string = 'image/jpeg'
): Promise<string> => {
  try {
    // Initialize the API client inside the function to ensure process.env is ready and prevent module-level load errors.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Construct a rich prompt based on the selection
    let promptText = "Transform this image into a high-quality 3D render. ";
    
    switch (style) {
      case TransformationStyle.DisneyPixar:
        promptText += "Use a cute, animated movie style similar to Pixar or Disney. Big expressive eyes, smooth textures, soft lighting, vibrant colors, charming character design. Keep the composition and subject recognizable but stylized.";
        break;
      case TransformationStyle.Claymation:
        promptText += "Use a claymation or stop-motion style like Aardman animations. Textured clay look, slightly imperfect surfaces, warm lighting, physical feel.";
        break;
      case TransformationStyle.Cyberpunk:
        promptText += "Use a futuristic 3D style. Neon lights, metallic textures, high contrast, glowing elements, sci-fi atmosphere, detailed mechanical parts if applicable.";
        break;
      case TransformationStyle.ToyFigure:
        promptText += "Make it look like a collectible vinyl toy or Funko Pop style. Glossy plastic textures, simplified geometry, cute proportions, studio lighting.";
        break;
      case TransformationStyle.LowPoly:
        promptText += "Use a low-poly 3D game art style. sharp geometric facets, flat shading, retro aesthetic, vibrant palette.";
        break;
      case TransformationStyle.Cartoon:
        promptText += "Use a classic cartoon style. Bold thick outlines, vibrant flat colors, cel-shaded rendering, comic book aesthetic, expressive features.";
        break;
      case TransformationStyle.Anime:
        promptText += "Use a high-quality 3D Anime style. Clean lines, cel-shaded look, large expressive eyes, detailed hair strands, dramatic lighting, vibrant aesthetic similar to modern anime feature films.";
        break;
      case TransformationStyle.ComicBook:
        promptText += "Use a 3D comic book style. Halftone patterns, bold ink lines, dramatic shading, pop-art aesthetics, dynamic angles, vibrant colors mixed with noir elements.";
        break;
      default:
        promptText += "Use a general high-quality 3D cartoon style.";
    }

    promptText += " Output only the transformed image.";

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: promptText,
          },
        ],
      },
      config: {
        // While responseMimeType isn't strictly supported for all image outputs in all models,
        // we rely on the model returning an image part.
      }
    });

    // Extract the image from the response
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const parts = candidates[0].content.parts;
    let generatedImageUrl = '';

    for (const part of parts) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        generatedImageUrl = `data:image/png;base64,${base64Data}`;
        break;
      }
    }

    if (!generatedImageUrl) {
      // Fallback: sometimes models might refuse and return text.
      // Check for text refusal or error description
      const textPart = parts.find(p => p.text);
      if (textPart) {
        throw new Error(`The model returned text instead of an image: ${textPart.text}`);
      }
      throw new Error("The model did not return an image.");
    }

    return generatedImageUrl;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

/**
 * Utility to clean base64 string (remove data URL prefix if present)
 */
export const cleanBase64 = (dataUrl: string): string => {
  const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  if (matches && matches.length === 3) {
    return matches[2];
  }
  return dataUrl;
};

export const getMimeType = (dataUrl: string): string => {
  const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  if (matches && matches.length === 3) {
    return matches[1];
  }
  return 'image/jpeg'; // Default
};