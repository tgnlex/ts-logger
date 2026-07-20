import { Tag } from '../var/log-tag.ts';
import write from '../utils/write';


class FileLogger {
  logfile: string;
  module: string;
  name: string;
  constructor(file?: string, name?: string, module?: string) { 
    this.name = name || "file-logger"
    this.logfile = file || "default.log";
    this.module = module || "";
  }

  debug(message: string) { 
    write(this.logfile, `${Tag.DEBUG} ${this.module} | ${message}`);
  }
  info(message: string) { 
    write(this.logfile, `${Tag.INFO} ${this.module} |  ${message}`); 
  }
  notice(message: string) { 
    write(this.logfile, `${Tag.NOTICE} ${this.module} |  ${message}`);
  }
  warn(message: string) {
    write(this.logfile, `${Tag.WARN} ${this.module} | ${message}`);
  }
  error(message: string) {
    write(this.logfile, `${Tag.ERROR} ${this.module} |  ${message}`);
  }
  fatal(message: string) {
    write(this.logfile, `${Tag.FATAL} ${this.module} |  ${message}`);
  }
}

export default FileLogger;
