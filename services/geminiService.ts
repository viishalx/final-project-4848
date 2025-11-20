import { GoogleGenAI, Type } from "@google/genai";
import { Opportunity, OpportunityType } from '../types';

// Helper to generate random ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// Helper to get current date
const getCurrentDate = () => new Date().toISOString();

// Mock coordinates around a central point (Bangalore as default for demo)
const BASE_LAT = 12.9716;
const BASE_LNG = 77.5946;

// Safe access to API Key for browser environments
const getApiKey = () => {
  try {
    return process.env.API_KEY;
  } catch (e) {
    return undefined;
  }
};

export const parseWhatsAppChat = async (rawText: string): Promise<Opportunity[]> => {
  const apiKey = getApiKey();

  if (!apiKey) {
    console.warn("No API Key found. Returning mock data.");
    return generateMockData(rawText);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      You are an advanced data parser for 'Aspass Connect'. 
      Analyze the following unstructured text (simulating a WhatsApp group export). 
      Extract distinct opportunities.
      
      Rules for Trust Score (1-5):
      - +1 Base
      - +1 if phone number is present
      - +1 if salary or exact price is mentioned
      - +1 if company/shop name is clear
      - +1 if descriptions are detailed (>10 words)
      
      Geographic simulation:
      - Since the text might not have coordinates, estimate a lat/lng close to Bangalore (12.97, 77.59) but with slight random variation for visualization.
      
      Input Text:
      "${rawText.substring(0, 10000)}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ["JOB", "SERVICE"] },
              trustScore: { type: Type.NUMBER },
              contactPhone: { type: Type.STRING },
              latOffset: { type: Type.NUMBER, description: "Offset from base lat, between -0.05 and 0.05" },
              lngOffset: { type: Type.NUMBER, description: "Offset from base lng, between -0.05 and 0.05" },
              sourceGroup: { type: Type.STRING }
            },
            required: ["title", "type", "trustScore", "contactPhone", "latOffset", "lngOffset"]
          }
        }
      }
    });

    const extractedData = JSON.parse(response.text || "[]");

    // Map the AI response to our internal type with generated IDs and timestamps
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return extractedData.map((item: any) => ({
      id: generateId(),
      title: item.title,
      description: item.description || "No description provided.",
      type: item.type === "JOB" ? OpportunityType.JOB : OpportunityType.SERVICE,
      trustScore: item.trustScore,
      contactPhone: item.contactPhone || "Hidden",
      postedAt: getCurrentDate(),
      location: {
        lat: BASE_LAT + (item.latOffset || (Math.random() * 0.04 - 0.02)),
        lng: BASE_LNG + (item.lngOffset || (Math.random() * 0.04 - 0.02)),
        address: "Local Area"
      },
      sourceGroup: item.sourceGroup || "Imported Chat"
    }));

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to parse chat data via AI.");
  }
};

// Fallback/Demo generator if API fails or is missing (for safety/testing)
const generateMockData = (text: string): Opportunity[] => {
  return [
    {
      id: generateId(),
      title: "Delivery Driver Needed",
      description: "Urgent requirement for delivery partner. Bike mandatory.",
      type: OpportunityType.JOB,
      trustScore: 4,
      contactPhone: "+91 98765 43210",
      postedAt: getCurrentDate(),
      location: { lat: BASE_LAT + 0.01, lng: BASE_LNG - 0.01, address: "Market Road" },
      sourceGroup: "City Jobs"
    },
    {
      id: generateId(),
      title: "AC Repair Service",
      description: "Professional AC servicing at your doorstep. Affordable rates.",
      type: OpportunityType.SERVICE,
      trustScore: 5,
      contactPhone: "+91 88888 22222",
      postedAt: getCurrentDate(),
      location: { lat: BASE_LAT - 0.015, lng: BASE_LNG + 0.02, address: "Tech Park Area" },
      sourceGroup: "Local Services"
    }
  ];
};