const app = require("./src/app");
const connectDB = require("./src/config/db");

// the host (Render) sets PORT. On my computer it is 3000
const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log("server is running");
  });
}
startServer();
