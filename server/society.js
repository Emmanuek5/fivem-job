const Societies = {};

function initSociety(jobName, balance) {
    if (!Societies[jobName]) {
        Societies[jobName] = {
            name: jobName,
            balance: balance || 0,
            transactions: []
        };
    }
}

function getSocietyBalance(jobName) {
    if (!Societies[jobName]) {
        initSociety(jobName, 50000);
    }
    return Societies[jobName].balance;
}

function addSocietyMoney(jobName, amount, reason) {
    if (!Societies[jobName]) {
        initSociety(jobName, 0);
    }
    
    Societies[jobName].balance += amount;
    Societies[jobName].transactions.push({
        type: "deposit",
        amount: amount,
        reason: reason || "Unknown",
        timestamp: Date.now()
    });
    
    return Societies[jobName].balance;
}

function removeSocietyMoney(jobName, amount, reason) {
    if (!Societies[jobName]) {
        initSociety(jobName, 0);
    }
    
    if (Societies[jobName].balance < amount) {
        return false;
    }
    
    Societies[jobName].balance -= amount;
    Societies[jobName].transactions.push({
        type: "withdraw",
        amount: amount,
        reason: reason || "Unknown",
        timestamp: Date.now()
    });
    
    return Societies[jobName].balance;
}

function getSocietyTransactions(jobName, limit) {
    if (!Societies[jobName]) {
        return [];
    }
    
    const transactions = Societies[jobName].transactions;
    if (limit) {
        return transactions.slice(-limit);
    }
    return transactions;
}

onNet("job:server:depositSociety", (amount) => {
    const src = source;
    const playerJob = getPlayerJob(src);
    
    if (!playerJob || playerJob.name === "unemployed") {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "You don't have a job!"]
        });
        return;
    }
    
    if (amount <= 0) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Invalid amount!"]
        });
        return;
    }
    
    const newBalance = addSocietyMoney(playerJob.name, amount, `Deposit by ${GetPlayerName(src)}`);
    emitNet("chat:addMessage", src, {
        args: ["SOCIETY", `Deposited $${amount}. New balance: $${newBalance}`]
    });
});

onNet("job:server:withdrawSociety", (amount) => {
    const src = source;
    const playerJob = getPlayerJob(src);
    
    if (!Framework.isBoss(playerJob.name, playerJob.grade)) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "You are not authorized!"]
        });
        return;
    }
    
    if (amount <= 0) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Invalid amount!"]
        });
        return;
    }
    
    const newBalance = removeSocietyMoney(playerJob.name, amount, `Withdrawal by ${GetPlayerName(src)}`);
    if (newBalance === false) {
        emitNet("chat:addMessage", src, {
            args: ["ERROR", "Insufficient funds!"]
        });
        return;
    }
    
    emitNet("chat:addMessage", src, {
        args: ["SOCIETY", `Withdrew $${amount}. New balance: $${newBalance}`]
    });
});

RegisterCommand("deposit", (source, args) => {
    if (!args[0]) {
        emitNet("chat:addMessage", source, {
            args: ["ERROR", "Usage: /deposit [amount]"]
        });
        return;
    }
    
    const amount = parseInt(args[0]);
    emitNet("job:server:depositSociety", source, amount);
}, false);

RegisterCommand("withdraw", (source, args) => {
    if (!args[0]) {
        emitNet("chat:addMessage", source, {
            args: ["ERROR", "Usage: /withdraw [amount]"]
        });
        return;
    }
    
    const amount = parseInt(args[0]);
    emitNet("job:server:withdrawSociety", source, amount);
}, false);

for (let jobName in Config.Jobs) {
    if (jobName !== "unemployed") {
        initSociety(jobName, 50000);
    }
}
