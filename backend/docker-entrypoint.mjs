import { execSync } from "node:child_process";

const run = (command) => {
  execSync(command, { stdio: "inherit" });
};

run("npx prisma migrate deploy");
run("npm run prisma:seed");
run("npm run start");
