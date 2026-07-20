import { date, time } from './utils.ts'
import fs from 'fs';

function write(file: string, message: string)  {
  const log = '\n' + `${date()}` + " | " + `${time()}` + " | " + message;
  fs.appendFileSync(file, log);
}

export default write;
