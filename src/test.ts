import Logger from './main.ts';


const config = {name: "test-logger", module: "{test}", consoleMode: true };

const logger = new Logger('test.log', config);

logger.info("Hello, World!")
