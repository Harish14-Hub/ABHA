const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Enhanced Mock Database
const db = {
    patient: {
        id: "ABHA-1234",
        name: "Rahul Kumar",
        age: 32,
        gender: "Male"
    },
    medicalHistory: [
        { id: "m1", title: "General Consultation", date: "2024-10-05", doctor: "Dr. A. Sharma", status: "Completed", details: "Patient reported mild fever and fatigue. Prescribed rest and basic medication." },
        { id: "m2", title: "Follow-up Visit", date: "2024-09-10", doctor: "Dr. S. Gupta", status: "Completed", details: "Gastritis follow up. Symptoms improved." }
    ],
    vitals: [
        { id: "v1", title: "Routine Vitals", date: "2024-10-12", doctor: "Nurse Station", status: "Recorded", bp: "120/80", heartRate: 72, weight: "75kg" },
        { id: "v2", title: "Routine Vitals", date: "2024-09-05", doctor: "Nurse Station", status: "Recorded", bp: "125/82", heartRate: 75, weight: "76kg" }
    ],
    prescriptions: [
        { id: "p1", title: "Viral Fever Prescription", date: "2024-10-05", doctor: "Dr. A. Sharma", status: "Active", medication: "Paracetamol 500mg, Cetirizine 10mg" },
        { id: "p2", title: "Gastritis Medication", date: "2024-09-10", doctor: "Dr. S. Gupta", status: "Completed", medication: "Pantoprazole 40mg" }
    ],
    labReports: [
        { id: "l1", title: "Complete Blood Count", date: "2024-10-12", doctor: "Pathology Lab", status: "Final", result: "Hemoglobin slightly low (13.5 g/dL), others normal." },
        { id: "l2", title: "Lipid Profile", date: "2024-08-15", doctor: "Pathology Lab", status: "Final", result: "Total Cholesterol 190 mg/dL, LDL 110 mg/dL, HDL 45 mg/dL." }
    ]
};

// Helper: Intent Detection Layer
function detectIntent(message) {
    const msg = message.toLowerCase();

    if (msg.includes("analyze") || msg.includes("analysis")) {
        return "ANALYZE_HEALTH";
    }

    if (msg.includes("history") || msg.includes("records") || msg.includes("prescriptions") || msg.includes("reports") || msg.includes("vitals") || msg.includes("test")) {
        return "VIEW_RECORDS";
    }

    return "GENERAL_CHAT";
}

// Helper: Fetch relevant real-time data
function fetchRelevantData(message) {
    const msg = message.toLowerCase();
    let results = [];

    if (msg.includes("prescription") || msg.includes("medicine")) {
        results = [...db.prescriptions];
    } else if (msg.includes("report") || msg.includes("lab") || msg.includes("blood test")) {
        results = [...db.labReports];
    } else if (msg.includes("vital")) {
        results = [...db.vitals];
    } else {
        // Default to returning a mix of recent history if generic "history" or "records" asked
        results = [...db.medicalHistory, ...db.labReports, ...db.prescriptions];
    }

    // Sort by date descending
    return results.sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Main Intelligent Chat Endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message, dataContext } = req.body;
        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }

        const intent = detectIntent(message);
        console.log(`Detected Intent: ${intent} for message: "${message}"`);

        // STEP 3: VIEW RECORDS
        if (intent === "VIEW_RECORDS") {
            const records = fetchRelevantData(message);
            return res.json({
                type: "records_list",
                text: "Here are the medical records I found:",
                data: records
            });
        }

        // STEP 4 & 5: ANALYZE HEALTH
        if (intent === "ANALYZE_HEALTH") {
            // Determine what data to send. If a specific dataContext was passed from frontend (e.g. clicking Analyze on a specific card), use it.
            // Otherwise, analyze the full recent history.
            let dataToAnalyze = dataContext || {
                medicalHistory: db.medicalHistory,
                labReports: db.labReports,
                prescriptions: db.prescriptions,
                vitals: db.vitals
            };

            const structuredData = JSON.stringify(dataToAnalyze, null, 2);

            const systemPrompt = `You are a clinical AI assistant.
Analyze the provided real patient medical data below.
Provide structured insights only.
Do not hallucinate.
Do not give diagnosis.
Give trends, risk indicators, and lifestyle suggestions.
Respond ONLY in valid JSON format matching this structure perfectly, with no markdown wrappers:

{
  "health_summary": "Overall 2 sentence summary",
  "patterns_identified": ["pattern 1"],
  "risk_indicators": ["risk 1"],
  "lifestyle_analysis": "brief analysis",
  "preventive_suggestions": [
     { "title": "Suggestion", "description": "details" }
  ]
}

DATA TO ANALYZE:
${structuredData}`;

            console.log("Calling Ollama API (llama3) for Analysis...");
            const response = await axios.post('http://localhost:11434/api/generate', {
                model: "llama3",
                prompt: systemPrompt,
                stream: false,
                options: { temperature: 0.1 }
            }, { timeout: 15000 }); // Longer timeout for analysis

            let rawResponse = response.data.response.trim();
            if (rawResponse.startsWith('```json')) {
                rawResponse = rawResponse.replace(/^```json/, '').replace(/```$/, '').trim();
            } else if (rawResponse.startsWith('```')) {
                rawResponse = rawResponse.replace(/^```/, '').replace(/```$/, '').trim();
            }

            try {
                const parsedJSON = JSON.parse(rawResponse);
                return res.json({
                    type: "analysis_result",
                    text: "Here is my analysis of your health data:",
                    data: parsedJSON
                });
            } catch (e) {
                console.error("Failed to parse Ollama analysis JSON:", rawResponse);
                throw new Error("AI returned invalid JSON.");
            }
        }

        // DEFAULT: GENERAL CHAT
        const generalPrompt = `You are a helpful and empathetic AI Health Assistant. 
Respond directly to the user's query playfully and concisely without markdown. Do not provide medical diagnoses.
User Query: ${message}`;

        console.log("Calling Ollama API (llama3) for General Chat...");
        const response = await axios.post('http://localhost:11434/api/generate', {
            model: "llama3",
            prompt: generalPrompt,
            stream: false,
            options: { temperature: 0.5 }
        }, { timeout: 8000 });

        return res.json({
            type: "text",
            text: response.data.response.trim()
        });

    } catch (error) {
        console.error("Error generating chat response:", error.message);

        // Fallback Mechanism
        const reqStr = (req.body.message || "").toLowerCase();

        if (reqStr.includes("analyze")) {
            return res.json({
                type: "analysis_result",
                text: "I am having trouble connecting to my AI brain (llama3), but here is a simulated analysis based on your records:",
                data: {
                    health_summary: "Your health shows stable vitals with a recent minor infection that has resolved.",
                    patterns_identified: ["Stable blood pressure", "Normal heart rate baseline"],
                    risk_indicators: ["Slightly low Hemoglobin", "Borderline Cholesterol"],
                    lifestyle_analysis: "Activity levels seem adequate but dietary adjustments are needed.",
                    preventive_suggestions: [
                        { title: "Dietary Changes", description: "Increase iron and reduce saturated fats." },
                        { title: "Follow-up", description: "Repeat lipid profile in 3 months." }
                    ]
                }
            });
        }

        return res.json({
            type: "text",
            text: "I am having trouble connecting to my AI brain right now, but I'm here to help you navigate the app. Try asking me to 'show medical history'."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
