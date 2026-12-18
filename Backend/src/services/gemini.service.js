// wraps all calls to Google's Gemini API - one function builds the interview
// report (questions, score, prep plan), the other turns a report into a styled PDF resume
const { GoogleGenAI, Type } = require("@google/genai");
const { z } = require("zod");
const puppeteer = require("puppeteer")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

// -------------------- Zod Schema --------------------

const interviewReportZodSchema = z.object({
    title: z.string(),
    matchScore: z.number().min(0).max(100),

    technicalQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string()
        })
    ),

    behavioralQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string()
        })
    ),

    skillGap: z.array(
        z.object({
            skill: z.string(),
            severity: z.enum(["low", "medium", "high"])
        })
    ),

    preperationPlan: z.array(
        z.object({
            day: z.number(),
            focus: z.string(),
            tasks: z.array(z.string())
        })
    )
});

// -------------------- Gemini Schema --------------------

const interviewReportResponseSchema = {
    type: Type.OBJECT,

    properties: {
        title: {
            type: Type.STRING
        },

        matchScore: {
            type: Type.NUMBER
        },

        technicalQuestions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING
                    },
                    intention: {
                        type: Type.STRING
                    },
                    answer: {
                        type: Type.STRING
                    }
                },
                required: ["question", "intention", "answer"]
            }
        },

        behavioralQuestions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING
                    },
                    intention: {
                        type: Type.STRING
                    },
                    answer: {
                        type: Type.STRING
                    }
                },
                required: ["question", "intention", "answer"]
            }
        },

        skillGap: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    skill: {
                        type: Type.STRING
                    },
                    severity: {
                        type: Type.STRING,
                        enum: ["low", "medium", "high"]
                    }
                },
                required: ["skill", "severity"]
            }
        },

        preperationPlan: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    day: {
                        type: Type.NUMBER
                    },
                    focus: {
                        type: Type.STRING
                    },
                    tasks: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    }
                },
                required: ["day", "focus", "tasks"]
            }
        }
    },

    required: [
        "title",
        "matchScore",
        "technicalQuestions",
        "behavioralQuestions",
        "skillGap",
        "preperationPlan"
    ]
};

// -------------------- Service --------------------

// Gemini sometimes answers 503 (overloaded) / 429 (rate limit) - these are temporary,
// so retry a few times with a growing delay before giving up
async function generateWithRetry(request, attempts = 4) {
    for (let i = 1; ; i++) {
        try {
            return await ai.models.generateContent(request);
        } catch (error) {
            const temporary = [429, 500, 503].includes(error?.status) || /UNAVAILABLE|overloaded|high demand/i.test(error?.message || "");
            if (!temporary || i >= attempts) throw error;
            await new Promise((resolve) => setTimeout(resolve, i * 3000));
        }
    }
}

async function generatePrepReport({resume,selfDescription,jobDescription}) {

    const prompt = `
You are an experienced software engineering interviewer.

Analyze the candidate using the following information.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Instructions:

- Return ONLY valid JSON.
- Follow the provided response schema exactly.
- Do not return markdown.
- Do not add extra fields.
- Generate:
    • Match Score
    • 7 Technical Questions
    • 5 Behavioral Questions
    • 5 Skill Gaps
    • 7 Day Preparation Plan
`;

    const response = await generateWithRetry({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: interviewReportResponseSchema
        }
    });

    const parsed = JSON.parse(response.text);

    // Validate using Zod
    return interviewReportZodSchema.parse(parsed);
}


async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch({
        headless: true,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
        ],
    });

    try {
        const page = await browser.newPage();

        await page.setViewport({
            width: 1240,
            height: 1754,
            deviceScaleFactor: 1,
        });

        await page.setContent(htmlContent, {
            waitUntil: "networkidle0",
        });

        await page.evaluateHandle("document.fonts.ready");

        return await page.pdf({
            format: "A4",
            printBackground: true,
            margin: {
                top: "20mm",
                right: "15mm",
                bottom: "20mm",
                left: "15mm",
            },
            preferCSSPageSize: true,
        });

    } catch (error) {
        console.error("Error generating PDF:", error);
        throw new Error("Failed to generate PDF");
    } finally {
        await browser.close();
    }
}

async function generateTailoredResumePdf({ resume, selfDescription, jobDescription }) {

    const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the resume which can be converted to PDF using any library like puppeteer")
    })

    const prompt =  `
                    You are an expert resume writer.

                    Generate a professional ATS-friendly resume using the following information.

                    Resume:
                    """
                    ${resume}
                    """

                    Self Description:
                    """
                    ${selfDescription}
                    """

                    Job Description:
                    """
                    ${jobDescription}
                    """

                    Requirements:

                    - Return ONLY valid JSON.
                    - Follow the provided schema exactly.
                    - The "html" field must contain a COMPLETE HTML document.
                    - Begin with <!DOCTYPE html>.
                    - Include <html>, <head>, and <body>.
                    - Put ALL CSS inside a <style> tag.
                    - Do NOT use JavaScript.
                    - Do NOT use external CSS files.
                    - Do NOT use external fonts.
                    - Do NOT use images or icons.
                    - Use semantic HTML.
                    - Use a clean, modern, professional design.
                    - Ensure the layout fits within 1-2 A4 pages.
                    - The resume must be ATS-friendly.
                    - Tailor the content specifically for the given job description.
                    - The writing should sound natural and human-written.
                    The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                    The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                    you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                    The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                    The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `;

    const response = await generateWithRetry({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: z.toJSONSchema(resumePdfSchema),
        }
    })


    const parsed = resumePdfSchema.parse(
    JSON.parse(response.text)
    );

    const pdfBuffer = await generatePdfFromHtml(parsed.html);

    return pdfBuffer

}



module.exports = {
    generatePrepReport,
    generateTailoredResumePdf
};