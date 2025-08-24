const http = require("http");
const express = require("express");
const RED = require("node-red");

const app = express();
const server = http.createServer(app);

const settings = {
  // Admin UI di root URL ("/")
  httpAdminRoot: "/",
  // Endpoint HTTP nodes di "/api"
  httpNodeRoot: "/api",
  // Simpan file flow di root repo agar bisa dipersist lewat git
  userDir: ".",
  flowFile: "flows.json",
  // (opsional) amankan editor pakai env var (lihat langkah 4)
  // adminAuth: {
  //   type: "credentials",
  //   users: [{
  //     username: process.env.NR_USER,
  //     password: process.env.NR_PASS_HASH, // hasil hash
  //     permissions: "*"
  //   }]
  // },
  functionGlobalContext: {}
};

RED.init(server, settings);

// pasang Admin UI & HTTP nodes
app.use(settings.httpAdminRoot, RED.httpAdmin);
app.use(settings.httpNodeRoot, RED.httpNode);

// Render inject PORT via env
server.listen(process.env.PORT || 3000);
RED.start();
