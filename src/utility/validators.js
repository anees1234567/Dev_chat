
function activityValidator(body) {
    const requiredFields = ["requester", "recipient", "status", "createdAt"];
    
    for (const field of requiredFields) {
        if (!body[field]) {
            throw new Error(`Invalid request: missing ${field}`);
        }
    }
}

module.exports={activityValidator}