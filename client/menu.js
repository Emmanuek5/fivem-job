let menuOpen = false;
let currentMenu = null;
let menuData = {};

RegisterNetEvent("job:client:openBossMenu", (jobName) => {
    if (menuOpen) return;
    
    const job = Framework.getJob(jobName);
    if (!job) return;
    
    menuData = {
        title: job.label + " - Boss Menu",
        items: [
            { id: 1, label: "Manage Employees", action: "employees" },
            { id: 2, label: "Hire Player", action: "hire" },
            { id: 3, label: "Fire Employee", action: "fire" },
            { id: 4, label: "Promote Employee", action: "promote" },
            { id: 5, label: "Demote Employee", action: "demote" },
            { id: 6, label: "Society Account", action: "society" },
            { id: 7, label: "Close", action: "close" }
        ]
    };
    
    openMenu();
});

function openMenu() {
    menuOpen = true;
    SendNUIMessage({
        action: "openMenu",
        data: menuData
    });
    SetNuiFocus(true, true);
}

function closeMenu() {
    menuOpen = false;
    SendNUIMessage({
        action: "closeMenu"
    });
    SetNuiFocus(false, false);
}

RegisterNUICallback("menuAction", (data, cb) => {
    const action = data.action;
    
    if (action === "close") {
        closeMenu();
    } else if (action === "employees") {
        TriggerServerEvent("job:server:getEmployees");
    } else if (action === "hire") {
        TriggerEvent("job:client:hirePlayer");
    } else if (action === "fire") {
        TriggerEvent("job:client:fireEmployee");
    } else if (action === "promote") {
        TriggerEvent("job:client:promoteEmployee");
    } else if (action === "demote") {
        TriggerEvent("job:client:demoteEmployee");
    } else if (action === "society") {
        TriggerServerEvent("job:server:getSocietyMoney");
    }
    
    cb("ok");
});

RegisterNUICallback("closeMenu", (data, cb) => {
    closeMenu();
    cb("ok");
});

RegisterCommand("bossmenu", () => {
    const playerJob = PlayerData.job;
    if (!playerJob) return;
    
    const isBoss = Framework.isBoss(playerJob.name, playerJob.grade);
    if (isBoss) {
        TriggerEvent("job:client:openBossMenu", playerJob.name);
    } else {
        ShowNotification("~r~You are not a boss!");
    }
}, false);

RegisterNetEvent("job:client:hirePlayer", () => {
    const input = prompt("Enter player ID to hire:");
    if (input) {
        const playerId = parseInt(input);
        TriggerServerEvent("job:server:hirePlayer", playerId);
    }
});

RegisterNetEvent("job:client:fireEmployee", () => {
    const input = prompt("Enter player ID to fire:");
    if (input) {
        const playerId = parseInt(input);
        TriggerServerEvent("job:server:firePlayer", playerId);
    }
});

RegisterNetEvent("job:client:promoteEmployee", () => {
    const input = prompt("Enter player ID to promote:");
    if (input) {
        const playerId = parseInt(input);
        TriggerServerEvent("job:server:promotePlayer", playerId);
    }
});

RegisterNetEvent("job:client:demoteEmployee", () => {
    const input = prompt("Enter player ID to demote:");
    if (input) {
        const playerId = parseInt(input);
        TriggerServerEvent("job:server:demotePlayer", playerId);
    }
});

function prompt(text) {
    return "1";
}
