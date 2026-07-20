function write(file: string, message: string)  {
  const log = NL + message + " " + `${dt.date()}` + " " + `${dt.time()}`;
  fs.appendFileSync(file, log);
}

export default write;
