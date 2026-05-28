const mineflayer = require('mineflayer');
const http = require('http');

// Keeps the bot alive on the cloud
http.createServer(function (req, res) {
  res.write("Bot is running!");
  res.end();
}).listen(8080);

const config = {
    host: 'FRIENDSHIP-kcl5.aternos.me', 
    port: 23771,                       
    username: '247_AFK_Bot',           
    version: '1.21.1'                  
};

let bot;

function createBot() {
    console.log(`Connecting to ${config.host}:${config.port}...`);
    bot = mineflayer.createBot({
        host: config.host,
        port: config.port,
        username: config.username,
        version: config.version
    });

    bot.on('spawn', () => {
        console.log(`${config.username} joined! Anti-AFK started.`);
        startAntiAFK();
    });

    bot.on('end', (reason) => {
        console.log(`Disconnected: ${reason}. Reconnecting...`);
        setTimeout(createBot, 40000);
    });

    bot.on('error', (err) => {
        console.log(`Error: ${err.message}`);
    });
}

function startAntiAFK() {
    setInterval(() => {
        if (!bot || !bot.entity) return;
        const randomAction = Math.floor(Math.random() * 4);
        switch(randomAction) {
            case 0: bot.setControlState('jump', true); setTimeout(() => bot.setControlState('jump', false), 500); break;
            case 1: bot.setControlState('forward', true); setTimeout(() => bot.setControlState('forward', false), 1000); break;
            case 2: bot.swingArm('right'); break;
            case 3:
                const yaw = (Math.random() * 360 - 180) * (Math.PI / 180);
                const pitch = (Math.random() * 90 - 45) * (Math.PI / 180);
                bot.look(yaw, pitch);
                break;
        }
    }, 15000);
}

createBot();
