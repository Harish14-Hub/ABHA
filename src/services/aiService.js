// ============================================================
// aiService.js — Claude API + Smart Rule-Based Fallback
// ============================================================

// ✅ STEP 1: Paste your API key here
// Get free key → https://console.anthropic.com
const CLAUDE_API_KEY = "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"; // sk-ant-api03-...

const CLAUDE_MODEL = "claude-haiku-4-5-20251001";

// ─────────────────────────────────────────────
// PATIENT DATA — update with real patient info
// ─────────────────────────────────────────────
const PATIENT_DATA = {
    name: "Rahul",
    age: 34,
    conditions: ["diabetes", "hypertension"],
    medical_history: `
    Patient has Type 2 Diabetes diagnosed in 2021.
    Blood pressure recorded at 140/90 in last visit.
    Prescribed Metformin 500mg and Amlodipine 5mg.
    Last HbA1c: 7.8%. BMI: 27.4.
    Non-smoker. Occasional alcohol.
    Family history of cardiac disease.
  `,
    recent_records: [
        { id: 1, title: "Blood Sugar Report", date: "2024-05-10", doctor: "Dr. Priya", status: "Reviewed" },
        { id: 2, title: "BP Checkup", date: "2024-04-22", doctor: "Dr. Rajan", status: "Reviewed" },
        { id: 3, title: "HbA1c Test", date: "2024-03-15", doctor: "City Lab", status: "Normal" },
    ]
};

// ─────────────────────────────────────────────
// RULE-BASED ENGINE — varied smart responses
// ─────────────────────────────────────────────
const RESPONSES = {

    greeting: (name) =>
        `👋 Hello ${name}! I'm your personal health assistant.\n\nYou can ask me about:\n• **Diet & food tips**\n• **Exercise advice**\n• **Your health records**\n• **Medication reminders**\n• **Sleep & lifestyle tips**\n\nWhat would you like to know?`,

    diet_diabetes:
        `🥗 **Diet Tips for Diabetes:**\n\n• Avoid sugar, white rice, maida — choose brown rice or millets\n• Eat small meals every 3-4 hours — never skip meals\n• Include bitter gourd, fenugreek seeds in your diet\n• Limit fruits like mango, banana — prefer guava, papaya\n• Drink water before meals to reduce portion size`,

    diet_hypertension:
        `🧂 **Diet Tips for Blood Pressure:**\n\n• Reduce salt — use less than 1 tsp per day\n• Eat potassium-rich foods: banana, spinach, sweet potato\n• Avoid pickles, papad, processed snacks\n• Include garlic and flaxseeds in daily diet\n• Drink coconut water — natural BP regulator`,

    diet_both:
        `🥗 **Diet Tips for Diabetes + BP:**\n\n• Eat oats or ragi for breakfast — controls both sugar and BP\n• Avoid all processed and packaged foods\n• Use olive oil or cold-pressed groundnut oil\n• Eat more greens: spinach, drumstick, bitter gourd\n• Limit salt AND sugar in every meal`,

    exercise:
        `🏃 **Exercise Advice:**\n\n• Walk 30-45 minutes every morning — best for diabetes and BP\n• Do light stretching before and after walk\n• Avoid intense gym workouts without doctor approval\n• Yoga and pranayama — 15 minutes daily helps BP\n• Swimming is excellent if joints are weak\n\n_Start slow, increase gradually every week._`,

    sleep:
        `😴 **Sleep Tips:**\n\n• Sleep and wake at the same time every day\n• Avoid phone/TV 1 hour before bed\n• Keep room cool and dark\n• Avoid heavy meals after 8 PM\n• Poor sleep raises blood sugar and BP — aim for 7-8 hours`,

    medication:
        `💊 **Medication Reminder:**\n\n• Take Metformin with food — reduces stomach upset\n• Take Amlodipine at the same time every day\n• Never skip doses even if you feel fine\n• Carry an emergency glucose tablet always\n\n⚠️ _Never change dosage without consulting your doctor._`,

    stress:
        `🧘 **Stress Management:**\n\n• Stress directly raises blood sugar and BP\n• Practice deep breathing — 4-7-8 technique daily\n• Spend 10 minutes in sunlight every morning\n• Talk to family or friends when feeling overwhelmed\n• Avoid overthinking — focus on one task at a time`,

    water:
        `💧 **Hydration Tips:**\n\n• Drink 8-10 glasses of water daily\n• Start every morning with 2 glasses of warm water\n• Avoid sugary drinks, soda, packaged juices\n• Coconut water once a day is excellent\n• Don't wait until thirsty — drink regularly`,

    records: (patientData) => ({
        text: `📁 Here are your recent health records:`,
        type: "records_list",
        data: patientData.recent_records
    }),

    history: (patientData) =>
        `📋 **Your Medical History:**\n\n${patientData.medical_history.trim()}\n\n_For detailed records, say "show my records"._`,

    unknown: (name) =>
        `🤔 I didn't quite understand that, ${name}.\n\nTry asking:\n• **"diet tips"** — food advice for your conditions\n• **"exercise"** — workout guidance\n• **"show records"** — your health documents\n• **"medication"** — medicine reminders\n• **"sleep tips"** — better rest\n• **"stress"** — managing mental health`,
};

function getRuleBasedResponse(userMessage, patientData) {
    const msg = userMessage.toLowerCase().trim();
    const conditions = patientData.conditions || [];
    const name = patientData.name || "Patient";
    const hasDiabetes = conditions.includes("diabetes");
    const hasBP = conditions.includes("hypertension");

    // Greeting
    if (/\b(hi|hello|hey|vanakkam|good morning|good evening|start|begin)\b/.test(msg)) {
        return { text: RESPONSES.greeting(name), type: "text" };
    }

    // Records / reports
    if (/\b(record|report|lab|prescription|document|file|show)\b/.test(msg)) {
        return RESPONSES.records(patientData);
    }

    // History
    if (/\b(history|medical history|past|previous)\b/.test(msg)) {
        return { text: RESPONSES.history(patientData), type: "text" };
    }

    // Diet / food
    if (/\b(diet|food|eat|meal|breakfast|lunch|dinner|snack|nutrition|rice|sugar)\b/.test(msg)) {
        if (hasDiabetes && hasBP) return { text: RESPONSES.diet_both, type: "text" };
        if (hasDiabetes) return { text: RESPONSES.diet_diabetes, type: "text" };
        if (hasBP) return { text: RESPONSES.diet_hypertension, type: "text" };
        return { text: RESPONSES.diet_both, type: "text" };
    }

    // Exercise
    if (/\b(exercise|workout|walk|run|gym|fitness|yoga|sport|active)\b/.test(msg)) {
        return { text: RESPONSES.exercise, type: "text" };
    }

    // Sleep
    if (/\b(sleep|rest|insomnia|tired|fatigue|night)\b/.test(msg)) {
        return { text: RESPONSES.sleep, type: "text" };
    }

    // Medication
    if (/\b(medicine|medication|tablet|pill|dose|metformin|amlodipine|drug)\b/.test(msg)) {
        return { text: RESPONSES.medication, type: "text" };
    }

    // Stress
    if (/\b(stress|anxiety|tension|worry|mental|pressure)\b/.test(msg)) {
        return { text: RESPONSES.stress, type: "text" };
    }

    // Water
    if (/\b(water|hydrat|thirst)\b/.test(msg)) {
        return { text: RESPONSES.water, type: "text" };
    }

    // Default — help menu (not health tips!)
    return { text: RESPONSES.unknown(name), type: "text" };
}

// ─────────────────────────────────────────────
// CLAUDE API CALL
// ─────────────────────────────────────────────
async function callClaudeAPI(userMessage, history = [], dataContext = null) {
    // Skip if key not configured
    if (!CLAUDE_API_KEY || CLAUDE_API_KEY === "YOUR_CLAUDE_API_KEY_HERE") {
        console.warn("⚠️ Claude API key not set — using rule-based fallback");
        return null;
    }

    const patient = PATIENT_DATA;

    const systemPrompt = `You are a personal AI health assistant inside a government hospital patient management app.

Patient Details:
- Name: ${patient.name}
- Age: ${patient.age}
- Medical Conditions: ${patient.conditions.join(", ")}
- Medical History: ${patient.medical_history.trim()}
${dataContext ? `\nRecord being analyzed:\n${JSON.stringify(dataContext, null, 2)}` : ""}

Instructions:
- Give short, practical, friendly health advice based on their specific conditions
- Keep responses under 200 words
- Use simple English with emojis for readability
- If asked about medication changes, always say to consult their doctor
- For analysis requests, return ONLY a raw JSON object (no markdown, no backticks) with keys:
  health_summary, patterns_identified (array of strings), risk_indicators (array of strings),
  lifestyle_analysis (string), preventive_suggestions (array of {title, description})
- For regular chat, respond in plain conversational text with **bold** for headings`;

    try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": CLAUDE_API_KEY,
                "anthropic-version": "2023-06-01",
                "anthropic-dangerous-direct-browser-access": "true"
            },
            body: JSON.stringify({
                model: CLAUDE_MODEL,
                max_tokens: 800,
                system: systemPrompt,
                messages: [
                    ...history.slice(-6),
                    { role: "user", content: userMessage }
                ]
            })
        });

        if (!response.ok) {
            console.error(`Claude API error: ${response.status}`);
            return null;
        }

        const data = await response.json();
        return data.content[0].text;

    } catch (error) {
        console.error("Claude API failed:", error.message);
        return null;
    }
}

// ─────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────
export async function getAIResponse(userMessage, history = [], dataContext = null) {
    const aiText = await callClaudeAPI(userMessage, history, dataContext);

    if (aiText) {
        if (dataContext !== null) {
            try {
                const cleaned = aiText.replace(/```json|```/g, "").trim();
                const parsed = JSON.parse(cleaned);
                return { text: "Here's the AI analysis of your record:", type: "analysis_result", data: parsed };
            } catch {
                return { text: aiText, type: "text", data: null };
            }
        }
        return { text: aiText, type: "text", data: null };
    }

    // Smart rule-based fallback
    return getRuleBasedResponse(userMessage, PATIENT_DATA);
}

export async function analyzeRecord(record) {
    return await getAIResponse(
        `Analyze this patient health record and return structured health insights as JSON.`,
        [],
        [record]
    );
}

export { PATIENT_DATA };