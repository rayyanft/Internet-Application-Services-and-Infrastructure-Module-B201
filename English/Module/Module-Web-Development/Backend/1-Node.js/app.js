// Indices 0 and 1 hold the Node binary and script path, so user arguments start at index 2
const serviceName = process.argv[2];

if (!serviceName) {
  console.log("Usage: node app.js <service-name>");
} else {
  console.log(`Information for service "${serviceName}" is available on the laboratory portal.`);
}
