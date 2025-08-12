const mineflayer = require('mineflayer');

let bot;
const botOptions = {
  host: 'flash.ateex.cloud',
    port: 6135,
      username: 'Auntyyafgay'
      };

      function createBot() {
        bot = mineflayer.createBot(botOptions);

          bot.once('spawn', () => {
              console.log('Bot connected to server.');
                  let goingForward = true;

                      function walkChunk() {
                            if (goingForward) {
                                    bot.setControlState('forward', true);
                                            bot.setControlState('jump', true);
                                                    setTimeout(() => {
                                                              bot.setControlState('forward', false);
                                                                        bot.setControlState('jump', false);
                                                                                  goingForward = false;
                                                                                            walkChunk();
                                                                                                    }, 1600);
                                                                                                          } else {
                                                                                                                  const newYaw = bot.entity.yaw + Math.PI;
                                                                                                                          bot.look(newYaw, 0, true, () => {
                                                                                                                                    bot.setControlState('forward', true);
                                                                                                                                              bot.setControlState('jump', true);
                                                                                                                                                        setTimeout(() => {
                                                                                                                                                                    bot.setControlState('forward', false);
                                                                                                                                                                                bot.setControlState('jump', false);
                                                                                                                                                                                            goingForward = true;
                                                                                                                                                                                                        walkChunk();
                                                                                                                                                                                                                  }, 1600);
                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                        walkChunk();

                                                                                                                                                                                                                                            setInterval(() => {
                                                                                                                                                                                                                                                  bot.chat('I am still here!');
                                                                                                                                                                                                                                                        try {
                                                                                                                                                                                                                                                                bot._client.write('keep_alive', { keepAliveId: BigInt(Date.now()) });
                                                                                                                                                                                                                                                                      } catch {}
                                                                                                                                                                                                                                                                          }, 10 * 60 * 1000);
                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                              bot.on('end', () => {
                                                                                                                                                                                                                                                                                  console.log('Bot disconnected from server. Attempting to reconnect...');
                                                                                                                                                                                                                                                                                      setTimeout(() => {
                                                                                                                                                                                                                                                                                            createBot();
                                                                                                                                                                                                                                                                                                }, 2000);
                                                                                                                                                                                                                                                                                                  });

                                                                                                                                                                                                                                                                                                    bot.on('error', (err) => {
                                                                                                                                                                                                                                                                                                        console.log('Bot encountered an error:', err.message);
                                                                                                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                                          createBot();
                                                                                                                                                                                                                                                                                                          
