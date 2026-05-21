const fs = require("fs");
const path = require("path");

const logsFilePath = path.join(__dirname, "../data/logs.json");

function readLogs() {
  if (!fs.existsSync(logsFilePath)) {
    fs.writeFileSync(logsFilePath, "[]");
  }

  const data = fs.readFileSync(logsFilePath, "utf-8");
  return JSON.parse(data || "[]");
}

function writeLogs(logs) {
  fs.writeFileSync(logsFilePath, JSON.stringify(logs, null, 2));
}

function addLog(action, status, requestData, responseData) {
  const logs = readLogs();

  const newLog = {
    id: Date.now().toString(),
    action,
    status,
    requestData,
    responseData,
    createdAt: new Date().toISOString()
  };

  logs.push(newLog);
  writeLogs(logs);

  return newLog;
}

function getAllLogs(req, res) {
  const logs = readLogs();

  res.json({
    success: true,
    count: logs.length,
    data: logs
  });
}

module.exports = {
  readLogs,
  writeLogs,
  addLog,
  getAllLogs
};