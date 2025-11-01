const Config = {};
Config.Framework = "standalone";
Config.Debug = true;
Config.Jobs = {
    police: {
        label: "Police Department",
        grades: {
            0: { name: "Cadet", salary: 1500, isboss: false },
            1: { name: "Officer", salary: 2000, isboss: false },
            2: { name: "Sergeant", salary: 2500, isboss: false },
            3: { name: "Lieutenant", salary: 3000, isboss: true },
            4: { name: "Chief", salary: 4000, isboss: true }
        },
        blip: { sprite: 60, color: 29, scale: 0.8 },
        locations: {
            duty: { x: 441.7, y: -982.0, z: 30.6 },
            storage: { x: 452.6, y: -980.0, z: 30.6 },
            vehicles: { x: 438.4, y: -1018.3, z: 28.7 }
        }
    },
    ambulance: {
        label: "Emergency Medical Services",
        grades: {
            0: { name: "Trainee", salary: 1200, isboss: false },
            1: { name: "Paramedic", salary: 1800, isboss: false },
            2: { name: "Doctor", salary: 2500, isboss: false },
            3: { name: "Surgeon", salary: 3200, isboss: true },
            4: { name: "Chief Medical", salary: 4500, isboss: true }
        },
        blip: { sprite: 61, color: 1, scale: 0.8 },
        locations: {
            duty: { x: 307.7, y: -594.8, z: 43.2 },
            storage: { x: 310.0, y: -602.0, z: 43.2 },
            vehicles: { x: 294.5, y: -574.3, z: 43.1 }
        }
    },
    mechanic: {
        label: "Mechanic Shop",
        grades: {
            0: { name: "Apprentice", salary: 1000, isboss: false },
            1: { name: "Mechanic", salary: 1500, isboss: false },
            2: { name: "Advanced Mechanic", salary: 2000, isboss: false },
            3: { name: "Shop Manager", salary: 2800, isboss: true }
        },
        blip: { sprite: 402, color: 5, scale: 0.8 },
        locations: {
            duty: { x: -347.3, y: -133.0, z: 39.0 },
            storage: { x: -337.0, y: -136.0, z: 39.0 },
            vehicles: { x: -371.0, y: -108.0, z: 38.6 }
        }
    },
    taxi: {
        label: "Taxi Service",
        grades: {
            0: { name: "Driver", salary: 800, isboss: false },
            1: { name: "Experienced Driver", salary: 1200, isboss: false },
            2: { name: "Dispatcher", salary: 1800, isboss: true }
        },
        blip: { sprite: 198, color: 5, scale: 0.8 },
        locations: {
            duty: { x: 895.0, y: -179.0, z: 74.7 },
            storage: { x: 900.0, y: -170.0, z: 74.1 },
            vehicles: { x: 903.3, y: -191.7, z: 73.8 }
        }
    },
    unemployed: {
        label: "Unemployed",
        grades: {
            0: { name: "Unemployed", salary: 200, isboss: false }
        }
    }
};

Config.Vehicles = {
    police: ["police", "police2", "police3", "police4"],
    ambulance: ["ambulance"],
    mechanic: ["flatbed", "towtruck"],
    taxi: ["taxi"]
};

Config.PaycheckInterval = 30 * 60000;
Config.SocietyAccount = true;
