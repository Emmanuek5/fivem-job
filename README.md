# FiveM Job System

A framework-style job system for FiveM servers with full job management, duty system, society accounts, and boss menus.

## Features

- Multiple job types (Police, EMS, Mechanic, Taxi, Unemployed)
- Grade-based hierarchy system
- Duty toggle system
- Boss menu for management
- Society accounts with deposit/withdraw
- Automatic paycheck system
- Vehicle spawning per job
- Blip markers for job locations
- Interactive markers for duty, storage, and vehicles

## Installation

1. Place the `job-system` folder in your server's resources directory
2. Add `ensure job-system` to your server.cfg
3. Restart your server

## Commands

### Player Commands
- `/setjob [playerid] [job] [grade]` - Set a player's job
- `/jobinfo` - Display current job information
- `/bossmenu` - Open boss menu (requires boss rank)
- `/deposit [amount]` - Deposit money to society account
- `/withdraw [amount]` - Withdraw money from society account (boss only)

### Admin Commands
- `jobadmin` - Display job system status (console only)

## Configuration

Edit `config.js` to customize:
- Job definitions and grades
- Salary amounts
- Job locations (duty, storage, vehicles)
- Blip settings
- Paycheck intervals
- Available vehicles per job

## Jobs

### Police
- Grades: Cadet, Officer, Sergeant, Lieutenant, Chief
- Location: Mission Row Police Station
- Vehicles: Police cars

### Ambulance
- Grades: Trainee, Paramedic, Doctor, Surgeon, Chief Medical
- Location: Pillbox Medical Center
- Vehicles: Ambulance

### Mechanic
- Grades: Apprentice, Mechanic, Advanced Mechanic, Shop Manager
- Location: LS Customs
- Vehicles: Flatbed, Towtruck

### Taxi
- Grades: Driver, Experienced Driver, Dispatcher
- Location: Downtown Cab Co
- Vehicles: Taxi

## Boss Menu Features

- Manage employees
- Hire players
- Fire employees
- Promote/demote employees
- View society account balance

## API

### Client-side Events

```javascript
emit("job:client:setJob", jobData)
emit("job:client:updateDuty", dutyStatus)
emit("job:client:openBossMenu", jobName)
emit("job:client:spawnVehicle", vehicleModel, jobName)
```

### Server-side Events

```javascript
emitNet("job:server:setJob", targetId, jobName, grade)
emitNet("job:server:toggleDuty")
emitNet("job:server:hirePlayer", targetId)
emitNet("job:server:firePlayer", targetId)
emitNet("job:server:promotePlayer", targetId)
emitNet("job:server:demotePlayer", targetId)
```

## Framework Structure

The system uses a modular framework approach:
- `shared/framework.js` - Core job framework class
- `shared/utils.js` - Utility functions
- `client/main.js` - Client-side job handling
- `client/menu.js` - Boss menu system
- `server/main.js` - Server-side job logic
- `server/society.js` - Society account management
- `server/database.js` - Data persistence

## License

Open source - modify as needed
