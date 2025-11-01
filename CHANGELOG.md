# Changelog

## Version 1.0.0 - Initial Release

### Core Framework
- **shared/framework.js**: Created JobFramework class with job management methods (getJob, getJobGrade, getAllJobs, isValidJob, isBoss, getJobLabel, getGradeLabel, getSalary)
- **shared/utils.js**: Added utility functions (GetDistance, TableLength, DeepCopy, RandomString, FormatMoney)

### Configuration
- **config.js**: Configured 5 job types (police, ambulance, mechanic, taxi, unemployed) with multiple grades, salary structures, blip settings, and location coordinates
- **config.js**: Added vehicle configurations per job type
- **config.js**: Set paycheck interval to 30 minutes

### Client-Side
- **client/main.js**: Implemented player data management, job blip creation, marker system for duty/storage/vehicles locations
- **client/main.js**: Added duty toggle functionality, vehicle spawning system, 3D text rendering
- **client/main.js**: Created commands: /setjob, /jobinfo
- **client/main.js**: Implemented marker interaction handlers for duty points, storage access, and vehicle spawning
- **client/menu.js**: Built boss menu system with NUI callbacks
- **client/menu.js**: Added employee management functions (hire, fire, promote, demote)
- **client/menu.js**: Created /bossmenu command

### Server-Side
- **server/main.js**: Implemented player job storage and management system
- **server/main.js**: Created job assignment logic with validation
- **server/main.js**: Built duty toggle system
- **server/main.js**: Added employee management (hire, fire, promote, demote) with authorization checks
- **server/main.js**: Implemented automatic paycheck system with configurable intervals
- **server/main.js**: Created jobadmin command for server console
- **server/society.js**: Built society account system with balance tracking
- **server/society.js**: Added deposit/withdraw functionality with transaction logging
- **server/society.js**: Created /deposit and /withdraw commands
- **server/society.js**: Initialized default society balances at $50,000
- **server/database.js**: Implemented JSON-based data persistence
- **server/database.js**: Added auto-save functionality (every 5 minutes)
- **server/database.js**: Created save/load functions for player jobs and society data

### Manifest
- **fxmanifest.lua**: Configured resource manifest with proper script loading order (shared, client, server)

### Features Implemented
- Multi-job system with 4 active jobs + unemployed status
- Grade-based hierarchy (3-5 grades per job)
- Boss authorization system
- Interactive map markers at job locations
- Vehicle spawning with job-specific vehicles
- Society account management
- Automatic paycheck distribution
- Data persistence with JSON storage
- Debug logging system
