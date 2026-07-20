import Tag from './lib/tags.ts';
import write from './lib/write.ts';
type Module = `{${string}}`;
type LogFile = `${string}.log`;
type LogName = string;
type LogConfig = { name?: LogName, module?: Module, consoleMode?: boolean }

class FileLogger {
  logfile: LogFile
  module: Module;
  name: LogName;
  settings = { consoleMode: false } 
  constructor(file?: LogFile, config: LogConfig) { 
    this.name = config.name || "file-logger"
    this.logfile = file || "default.log";
    this.module = config.module || "{main}";
    this.settings.consoleMode = config.consoleMode || false;
  }
  
  debug(message: string) { 
    if (this.settings.consoleMode) console.info(`${Tag.DEBUG} ${this.module} | ${message}`);
    write(this.logfile, `${Tag.DEBUG} ${this.module} | ${message}`);
  }
  info(message: string) { 
    if (this.settings.consoleMode) console.info(`${Tag.INFO} ${this.module} | ${message}`);
    write(this.logfile, `${Tag.INFO} ${this.module} |  ${message}`); 
  }
  notice(message: string) {
    if (this.settings.consoleMode) console.info(`${Tag.NOTICE} ${this.module} | ${message}`);
    write(this.logfile, `${Tag.NOTICE} ${this.module} |  ${message}`);
  }
  warn(message: string) {
    if (this.settings.consoleMode) console.error(`${Tag.WARN} ${this.module} | ${message}`);
    write(this.logfile, `${Tag.WARN} ${this.module} | ${message}`);
  }
  error(message: string) {
    if (this.settings.consoleMode) console.error(`${Tag.ERROR} ${this.module} | ${message}`);
    write(this.logfile, `${Tag.ERROR} ${this.module} |  ${message}`);
  }
  fatal(message: string) {
    if (this.settings.consoleMode) console.error(`${Tag.FATAL} ${this.module} | ${message}`);
    write(this.logfile, `${Tag.FATAL} ${this.module} |  ${message}`);
  }
}

export default FileLogger;
