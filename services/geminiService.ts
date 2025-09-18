import { GoogleGenAI, GenerateContentResponse, GenerateContentParameters, Type } from "@google/genai";
import { LessonFormData, LessonProgressionPlanRow, ResourceFile } from '../types';
import { TIME_ALLOCATION } from '../constants';
import { generalCompetences, nationalConcerns } from "../data/cbcPrinciples";


const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const buildPrompt = (data: LessonFormData, file: ResourceFile | null): string => {
  let fileContext = '';
  if (file) {
    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf';
    // MIME for .doc and .docx
    const isDoc = file.type === 'application/msword' || file.type.includes('wordprocessingml');

    if (isImage) {
        fileContext = `\n- Uploaded Resource File (Image): "${file.name}". Please refer to the provided image content when generating the plan.`;
    } else if (isPdf) {
        fileContext = `\n- Uploaded Resource File (PDF): "${file.name}". NOTE: You cannot read the content of this file. Assume it's a relevant resource (e.g., worksheet, article) and list it appropriately in the 'Teaching & Learning Resources' section. You can suggest activities based on its title.`;
    } else if (isDoc) {
        fileContext = `\n- Uploaded Resource File (Word Document): "${file.name}". NOTE: You cannot read the content of this file. Assume it's a relevant resource (e.g., handout, quiz) and list it appropriately in the 'Teaching & Learning Resources' section. You can suggest activities based on its title.`;
    } else {
        // Generic fallback for other file types
        fileContext = `\n- Uploaded Resource File: "${file.name}" of type "${file.type}".`;
    }
  }

  const resourcesText = data.resources + fileContext;

  return `
    Generate a Competency-Based Curriculum (CBC) lesson progression plan using the 5E model.

    **Lesson Details:**
    - **Topic:** ${data.topic}
    - **Grade:** ${data.grade}
    - **Subject:** ${data.subject}
    - **Total Duration:** ${data.duration} minutes
    - **Specific Competencies:** ${data.competencies}
    - **Expected Standards:** ${data.standards}
    - **Core Learner Activities:** ${data.activities}
    - **Teaching Methods/Strategies:** ${data.teachingStrategies}
    - **Teaching & Learning Resources:** ${resourcesText}
    - **Tone:** ${data.tone}

    **Curriculum Framework Context (Zambia CBC):**
    - **General Competences:** ${generalCompetences.items.map(c => c.title).join(', ')}.
    - **National Concerns (Crosscutting Issues):** ${nationalConcerns.items.map(c => c.title).join(', ')}.

    **Instructions:**
    1.  Create a detailed lesson progression plan structured into the 5 stages of the 5E model: Engagement, Exploration, Explanation, Synthesis (or Elaboration), and Evaluation.
    2.  **Integrate CBC Principles:** For the given lesson topic ("${data.topic}"), identify 1-2 relevant General Competences and 1 National Concern from the lists provided. Explicitly weave these into the "Teacher's Role" and "Learners' Activity" sections. For example, if "Collaboration" is chosen, a learner activity might be "Work in groups to..." and a teacher role might be "Facilitate group discussions...". If "Environmental Sustainability" is relevant, activities might involve analyzing environmental impact.
    3.  Distribute the total duration proportionally across the stages as follows:
        - Engagement: ${TIME_ALLOCATION.Engagement}%
        - Exploration: ${TIME_ALLOCATION.Exploration}%
        - Explanation: ${TIME_ALLOCATION.Explanation}%
        - Synthesis/Elaboration: ${TIME_ALLOCATION.Synthesis}%
        - Evaluation: ${TIME_ALLOCATION.Evaluation}%
        Calculate the minutes for each stage based on a ${data.duration}-minute total. Round to the nearest whole number.
    4.  For each stage, define the "Teacher's Role", "Learners' Activity", and "Assessment Criteria". The content must be directly related to the lesson topic: "${data.topic}".
    5.  The "Teacher's Role" should incorporate the specified teaching methods (${data.teachingStrategies}).
    6.  The "Learner's Activity" should incorporate the suggested core activities provided.
    7.  The "Assessment Criteria" must be observable and directly related to the competencies and standards. They should describe what the teacher looks for to gauge understanding.
    8.  Ensure the content is appropriate for the specified tone.

    **Output Format:**
    Respond with a valid JSON array of objects that conforms to the requested JSON schema. Each object in the array represents a stage in the 5E lesson plan. Do not include any text, explanations, or apologies before or after the JSON array.
  `;
};

export const generateLessonProgressionPlan = async (data: LessonFormData, file: ResourceFile | null): Promise<LessonProgressionPlanRow[]> => {
  const prompt = buildPrompt(data, file);

  const isImage = file && file.type.startsWith('image/');
  let contents: GenerateContentParameters['contents'];

  if (isImage && file) {
    const imagePart = {
      inlineData: {
        mimeType: file.type,
        data: file.data,
      },
    };
    const textPart = { text: prompt };
    contents = [{ parts: [textPart, imagePart] }];
  } else {
    contents = [{ parts: [{ text: prompt }] }];
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
            temperature: 0.7,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        stage: { type: Type.STRING },
                        duration: { type: Type.STRING },
                        teacherRole: { type: Type.STRING },
                        learnerActivity: { type: Type.STRING },
                        assessmentCriteria: { type: Type.STRING },
                    },
                },
            },
        },
    });
    
    let jsonStr = response.text.trim();
    // Models can sometimes wrap the JSON in ```json ... ```, so we strip that.
    const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s;
    const match = jsonStr.match(fenceRegex);
    if (match && match[2]) {
      jsonStr = match[2].trim();
    }

    const parsedData = JSON.parse(jsonStr);
    
    if (!Array.isArray(parsedData) || parsedData.some(item => !item.stage)) {
        throw new Error("AI returned data in an unexpected format.");
    }

    return parsedData as LessonProgressionPlanRow[];

  } catch (error) {
    console.error("Error generating lesson progression plan:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
        throw new Error("The provided API key is not valid. Please check your API_KEY environment variable.");
    }
    if (error instanceof Error && error.message.includes('json')) {
        throw new Error("The AI response was not valid JSON. Please try again.");
    }
    throw new Error("Failed to communicate with the AI service. Check your connection and API key.");
  }
};