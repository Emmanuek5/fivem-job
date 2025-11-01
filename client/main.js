let PlayerData = { job: { name: "unemployed", grade: 0, label: "Unemployed", grade_label: "Unemployed" } };
let isOnDuty = false;
let currentBlips = [];
let activeMarkers = [];
let inMarkerZone = false;
let currentMarker = null;

setImmediate(() => {
    TriggerServerEvent("job:server:requestPlayerData");
});

RegisterNetEvent("job:client:setJob", (jobData) => {
    PlayerData.job = jobData;
    emit("job:client:jobUpdated", jobData);
    if (Config.Debug) {
        console.log("Job updated:", jobData);
    }
});

RegisterNetEvent("job:client:updateDuty", (duty) => {
    isOnDuty = duty;
    if (Config.Debug) {
        console.log("Duty status:", duty);
    }
});

function createJobBlips() {
    for (let blip of currentBlips) {
        RemoveBlip(blip);
    }
    currentBlips = [];
    
    for (let jobName in Config.Jobs) {
        const job = Config.Jobs[jobName];
        if (job.blip && job.locations && job.locations.duty) {
            const blip = AddBlipForCoord(job.locations.duty.x, job.locations.duty.y, job.locations.duty.z);
            SetBlipSprite(blip, job.blip.sprite);
            SetBlipDisplay(blip, 4);
            SetBlipScale(blip, job.blip.scale);
            SetBlipColour(blip, job.blip.color);
            SetBlipAsShortRange(blip, true);
            BeginTextCommandSetBlipName("STRING");
            AddTextComponentString(job.label);
            EndTextCommandSetBlipName(blip);
            currentBlips.push(blip);
        }
    }
}

createJobBlips();

setTick(() => {
    const playerPed = PlayerPedId();
    const playerCoords = GetEntityCoords(playerPed, false);
    let nearMarker = false;
    
    for (let jobName in Config.Jobs) {
        const job = Config.Jobs[jobName];
        if (!job.locations) continue;
        
        for (let locType in job.locations) {
            const loc = job.locations[locType];
            const dist = GetDistance(playerCoords, loc);
            
            if (dist < 50.0) {
                DrawMarker(1, loc.x, loc.y, loc.z - 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.5, 1.5, 1.0, 255, 255, 0, 100, false, true, 2, false, null, null, false);
                
                if (dist < 2.0) {
                    nearMarker = true;
                    currentMarker = { job: jobName, type: locType, location: loc };
                    DrawText3D(loc.x, loc.y, loc.z, `[E] ${locType.toUpperCase()}`);
                    
                    if (IsControlJustReleased(0, 38)) {
                        handleMarkerInteraction(jobName, locType);
                    }
                }
            }
        }
    }
    
    if (!nearMarker) {
        currentMarker = null;
    }
});

function handleMarkerInteraction(jobName, locType) {
    if (locType === "duty") {
        if (PlayerData.job.name === jobName) {
            TriggerServerEvent("job:server:toggleDuty");
        } else {
            ShowNotification("~r~You don't work here!");
        }
    } else if (locType === "storage") {
        if (PlayerData.job.name === jobName && isOnDuty) {
            TriggerEvent("job:client:openStorage", jobName);
        } else {
            ShowNotification("~r~You must be on duty!");
        }
    } else if (locType === "vehicles") {
        if (PlayerData.job.name === jobName && isOnDuty) {
            openVehicleMenu(jobName);
        } else {
            ShowNotification("~r~You must be on duty!");
        }
    }
}

function openVehicleMenu(jobName) {
    const vehicles = Config.Vehicles[jobName];
    if (!vehicles || vehicles.length === 0) {
        ShowNotification("~r~No vehicles available!");
        return;
    }
    
    TriggerEvent("job:client:spawnVehicle", vehicles[0], jobName);
}

RegisterNetEvent("job:client:spawnVehicle", (vehicleModel, jobName) => {
    const job = Config.Jobs[jobName];
    if (!job || !job.locations || !job.locations.vehicles) return;
    
    const loc = job.locations.vehicles;
    RequestModel(GetHashKey(vehicleModel));
    
    let timeout = 0;
    const interval = setInterval(() => {
        if (HasModelLoaded(GetHashKey(vehicleModel))) {
            clearInterval(interval);
            const vehicle = CreateVehicle(GetHashKey(vehicleModel), loc.x, loc.y, loc.z, 0.0, true, false);
            SetEntityAsMissionEntity(vehicle, true, true);
            SetVehicleNumberPlateText(vehicle, jobName.toUpperCase().substring(0, 8));
            TaskWarpPedIntoVehicle(PlayerPedId(), vehicle, -1);
            ShowNotification("~g~Vehicle spawned!");
        }
        timeout += 100;
        if (timeout > 10000) {
            clearInterval(interval);
            ShowNotification("~r~Failed to load vehicle!");
        }
    }, 100);
});

function DrawText3D(x, y, z, text) {
    const onScreen = World3dToScreen2d(x, y, z);
    const px = onScreen[1];
    const py = onScreen[2];
    
    SetTextScale(0.35, 0.35);
    SetTextFont(4);
    SetTextProportional(true);
    SetTextColour(255, 255, 255, 215);
    SetTextEntry("STRING");
    SetTextCentre(true);
    AddTextComponentString(text);
    DrawText(px, py);
}

function ShowNotification(msg) {
    SetNotificationTextEntry("STRING");
    AddTextComponentString(msg);
    DrawNotification(false, false);
}

RegisterCommand("setjob", (source, args) => {
    if (args.length < 2) {
        ShowNotification("~r~Usage: /setjob [player] [job] [grade]");
        return;
    }
    const targetId = parseInt(args[0]);
    const jobName = args[1];
    const grade = args[2] ? parseInt(args[2]) : 0;
    
    TriggerServerEvent("job:server:setJob", targetId, jobName, grade);
}, false);

RegisterCommand("jobinfo", () => {
    console.log("Current Job:", PlayerData.job);
    console.log("On Duty:", isOnDuty);
    ShowNotification(`~b~Job: ${PlayerData.job.label}\n~w~Grade: ${PlayerData.job.grade_label}\n~g~Duty: ${isOnDuty ? "Yes" : "No"}`);
}, false);

RegisterNetEvent("job:client:openStorage", (jobName) => {
    ShowNotification("~y~Storage system not implemented yet!");
});

on("onResourceStop", (resourceName) => {
    if (GetCurrentResourceName() !== resourceName) return;
    
    for (let blip of currentBlips) {
        RemoveBlip(blip);
    }
});
