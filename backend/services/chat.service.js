//ECHO is on.

//Mock LLM
export async function getChatReply(userQuery) {
    //detects keyword and return helpful canned replies.
    const q = userQuery.toLowerCase();

    if(q.includes("aqi") || q.includes("air")) {
        return "Current AQI data can be fetched via air_quality in backend. Try asking for ward and date range.";
    }

    if(q.includes("dataset") || q.includes("data set")) {
        return "You can view available datasets from the Dashboard or via GET/datasets.";
    }

    if(q.includes("water") || q.includes("wqi")) {
        return "Water quality insights are supported - integrate your WQI calculator and data source next."
    }

    //fallback echo with guidance
    return `You asked: "${userQuery}". I'm ready to help with environmental dataset, ontologies, and analytics. Try: "List datasets" or "AQI for Ward 12 last week".`;
}