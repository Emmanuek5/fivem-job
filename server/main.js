const PlayerJobs = {};
const PlayerDuty = {};
const SocietyAccounts = {};

function initSocietyAccounts() {
    for (let jobName in Config.Jobs) {
        if (jobName !== "unemployed") {
            SocietyAccounts[jobName] = 50000;
        }
    }
}

initSocietyAccounts();

function getPlayerJob(source) {
    if (!PlayerJobs[source]) {
        PlayerJobs[source] = {
            name: "unemployed",
            grade: 0,
            label: "Unemployed",
            grade_label: "Unemployed"
        };
    }
    return PlayerJobs[source];
}

function setPlayerJob(source, jobName, grade) {
    if (!Framework.isValidJob(jobName)) {
        console.log(`Invalid job: ${jobName}`);
        return false;
    }
    
    const job = Framework.getJob(jobName);
    const gradeData = Framework.getJobGrade(jobName, grade);
    
    if (!gradeData) {
        console.log(`Invalid grade: ${grade} for job: ${jobName}`);
        return false;
    }
    
    PlayerJobs[source] = {
        name: jobName,
        grade: grade,
        label: job.label,
        grade_label: gradeData.name,
        salary: gradeData.salary,
        isboss: gradeData.isboss
    };
    
    emitNet("job:client:setJob", source, PlayerJobs[source]);
    
    if (Config.Debug) {
        console.log(`Player ${source} job set to ${jobName} grade ${grade}`);
    }
    
    return true;
}

onNet("job:server:requestPlayerData", () => {
    const src = source;
    const job = getPlayerJob(src);
    emitNet("job:client:setJob", src, job);
    emitNet("job:client:updateDuty", src, PlayerDuty[src] || false);
});

onNet("job:server:setJob", (targetId, jobName, grade) => {
    const src = source;
    
    if (!targetId || !jobName) {
        console.log("Invalid parameters for setJob");
        return;
    }
    
    const success = setPlayerJob(targetId, jobName, grade || 0);
    if (success) {
        emitNet("chat:addMessage", src, {
            args: ["SYSTEM", `Job set successfully for player ${targetId}`]
        });
    } else {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Failed to set job"]
        });
    }
});

onNet("job:server:toggleDuty", () => {
    const src = source;
    const currentDuty = PlayerDuty[src] || false;
    PlayerDuty[src] = !currentDuty;
    
    emitNet("job:client:updateDuty", src, PlayerDuty[src]);
    
    const msg = PlayerDuty[src] ? "~g~You are now on duty!" : "~r~You are now off duty!";
    emitNet("chat:addMessage", src, {
        args: ["JOB", msg]
    });
    
    if (Config.Debug) {
        console.log(`Player ${src} duty: ${PlayerDuty[src]}`);
    }
});

onNet("job:server:getEmployees", () => {
    const src = source;
    const playerJob = getPlayerJob(src);
    const employees = [];
    
    for (let playerId in PlayerJobs) {
        if (PlayerJobs[playerId].name === playerJob.name) {
            employees.push({
                id: playerId,
                name: GetPlayerName(playerId),
                grade: PlayerJobs[playerId].grade,
                grade_label: PlayerJobs[playerId].grade_label
            });
        }
    }
    
    emitNet("chat:addMessage", src, {
        args: ["EMPLOYEES", `Total: ${employees.length}`]
    });
});

onNet("job:server:hirePlayer", (targetId) => {
    const src = source;
    const playerJob = getPlayerJob(src);
    
    if (!Framework.isBoss(playerJob.name, playerJob.grade)) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "You are not authorized!"]
        });
        return;
    }
    
    const success = setPlayerJob(targetId, playerJob.name, 0);
    if (success) {
        emitNet("chat:addMessage", src, {
            args: ["SUCCESS", `Player ${targetId} hired!`]
        });
        emitNet("chat:addMessage", targetId, {
            args: ["JOB", `You have been hired as ${playerJob.label}!`]
        });
    }
});

onNet("job:server:firePlayer", (targetId) => {
    const src = source;
    const playerJob = getPlayerJob(src);
    const targetJob = getPlayerJob(targetId);
    
    if (!Framework.isBoss(playerJob.name, playerJob.grade)) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "You are not authorized!"]
        });
        return;
    }
    
    if (targetJob.name !== playerJob.name) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Player is not in your organization!"]
        });
        return;
    }
    
    setPlayerJob(targetId, "unemployed", 0);
    emitNet("chat:addMessage", src, {
        args: ["SUCCESS", `Player ${targetId} fired!`]
    });
    emitNet("chat:addMessage", targetId, {
        args: ["JOB", "You have been fired!"]
    });
});

onNet("job:server:promotePlayer", (targetId) => {
    const src = source;
    const playerJob = getPlayerJob(src);
    const targetJob = getPlayerJob(targetId);
    
    if (!Framework.isBoss(playerJob.name, playerJob.grade)) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "You are not authorized!"]
        });
        return;
    }
    
    if (targetJob.name !== playerJob.name) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Player is not in your organization!"]
        });
        return;
    }
    
    const newGrade = targetJob.grade + 1;
    const gradeData = Framework.getJobGrade(targetJob.name, newGrade);
    
    if (!gradeData) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Cannot promote further!"]
        });
        return;
    }
    
    setPlayerJob(targetId, targetJob.name, newGrade);
    emitNet("chat:addMessage", src, {
        args: ["SUCCESS", `Player ${targetId} promoted!`]
    });
    emitNet("chat:addMessage", targetId, {
        args: ["JOB", `You have been promoted to ${gradeData.name}!`]
    });
});

onNet("job:server:demotePlayer", (targetId) => {
    const src = source;
    const playerJob = getPlayerJob(src);
    const targetJob = getPlayerJob(targetId);
    
    if (!Framework.isBoss(playerJob.name, playerJob.grade)) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "You are not authorized!"]
        });
        return;
    }
    
    if (targetJob.name !== playerJob.name) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Player is not in your organization!"]
        });
        return;
    }
    
    if (targetJob.grade === 0) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Cannot demote further!"]
        });
        return;
    }
    
    const newGrade = targetJob.grade - 1;
    setPlayerJob(targetId, targetJob.name, newGrade);
    emitNet("chat:addMessage", src, {
        args: ["SUCCESS", `Player ${targetId} demoted!`]
    });
    emitNet("chat:addMessage", targetId, {
        args: ["JOB", "You have been demoted!"]
    });
});

onNet("job:server:getSocietyMoney", () => {
    const src = source;
    const playerJob = getPlayerJob(src);
    
    if (!Framework.isBoss(playerJob.name, playerJob.grade)) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "You are not authorized!"]
        });
        return;
    }
    
    const money = SocietyAccounts[playerJob.name] || 0;
    emitNet("chat:addMessage", src, {
        args: ["SOCIETY", `Balance: $${money}`]
    });
});

on("playerDropped", (reason) => {
    const src = source;
    if (PlayerJobs[src]) {
        delete PlayerJobs[src];
    }
    if (PlayerDuty[src]) {
        delete PlayerDuty[src];
    }
});

setInterval(() => {
    for (let playerId in PlayerJobs) {
        const job = PlayerJobs[playerId];
        const isDuty = PlayerDuty[playerId];
        
        if (isDuty && job.salary) {
            emitNet("chat:addMessage", playerId, {
                args: ["PAYCHECK", `You received $${job.salary}!`]
            });
            
            if (Config.Debug) {
                console.log(`Paycheck: Player ${playerId} received $${job.salary}`);
            }
        }
    }
}, Config.PaycheckInterval);

RegisterCommand("jobadmin", (source, args) => {
    if (source === 0) {
        console.log("=== Job System Admin ===");
        console.log("Active Players:", Object.keys(PlayerJobs).length);
        console.log("Jobs:", JSON.stringify(PlayerJobs, null, 2));
        console.log("Duty Status:", JSON.stringify(PlayerDuty, null, 2));
        console.log("Society Accounts:", JSON.stringify(SocietyAccounts, null, 2));
    }
}, true);
