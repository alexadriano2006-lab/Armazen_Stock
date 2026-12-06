import { prisma } from "../../src/config/database.js";
import { permissionsSeed } from "./permissions.seed.js";

async function main() {
  await permissionsSeed();

  console.log("Seeds executados com sucesso!");
}

main()
  .catch((error) => {
    console.error("Erro ao executar seeds:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
