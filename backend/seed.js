require("dotenv").config();
const db = require("./app/models");

const productos = [
  { codigo: "T01000", descripcion: "TARA SECA" },
  { codigo: "T01001", descripcion: "TARA B" }
];

async function seed() {
  try {
    await db.sequelize.sync();

    for (const item of productos) {
      await db.productos.findOrCreate({
        where: { codigo: item.codigo },
        defaults: item
      });
    }

    console.log("Seed completed.");
  } catch (err) {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  } finally {
    await db.sequelize.close();
  }
}

seed();
