const Database = {
    players: {},
    jobs: {},
    societies: {}
};

function savePlayerJob(identifier, jobData) {
    Database.players[identifier] = {
        job: jobData.name,
        grade: jobData.grade,
        lastUpdated: Date.now()
    };
    
    if (Config.Debug) {
        console.log(`Saved job data for ${identifier}:`, jobData);
    }
}

function loadPlayerJob(identifier) {
    if (Database.players[identifier]) {
        return Database.players[identifier];
    }
    return null;
}

function saveAllData() {
    const data = JSON.stringify(Database, null, 2);
    SaveResourceFile(GetCurrentResourceName(), "database.json", data, -1);
    console.log("Database saved successfully");
}

function loadAllData() {
    const data = LoadResourceFile(GetCurrentResourceName(), "database.json");
    if (data) {
        try {
            const parsed = JSON.parse(data);
            Database.players = parsed.players || {};
            Database.jobs = parsed.jobs || {};
            Database.societies = parsed.societies || {};
            console.log("Database loaded successfully");
        } catch (e) {
            console.log("Failed to parse database:", e);
        }
    }
}

setInterval(() => {
    saveAllData();
}, 300000);

on("onResourceStart", (resourceName) => {
    if (GetCurrentResourceName() !== resourceName) return;
    loadAllData();
});

on("onResourceStop", (resourceName) => {
    if (GetCurrentResourceName() !== resourceName) return;
    saveAllData();
});

onNet("job:server:saveJob", (identifier, jobData) => {
    savePlayerJob(identifier, jobData);
});

onNet("job:server:loadJob", (identifier) => {
    const src = source;
    const jobData = loadPlayerJob(identifier);
    if (jobData) {
        emitNet("job:client:setJob", src, jobData);
    }
});
