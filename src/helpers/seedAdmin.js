const {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  SALT_BCRYPT,
  ADMIN_DOCUMENT,
} = require("../utils/constants");
const { db } = require("../utils/db");
const bcryptjs = require("bcryptjs");

const seedAdmin = async () => {
  try {
    // Verifica se já existe alguém com o mesmo email OU document
    const exists = await db.person.findFirst({
      where: {
        OR: [
          { email: ADMIN_EMAIL },
          { document: ADMIN_DOCUMENT || "00000000000" },
        ],
      },
      select: { id: true, email: true, document: true, role: true },
    });

    if (exists) {
      console.warn(
        "⚠️ Admin já existe (ou document já está em uso), nada criado."
      );
      return;
    }

    await db.person.create({
      data: {
        name: "Administrator",
        email: ADMIN_EMAIL,
        password: await bcryptjs.hash(ADMIN_PASSWORD, Number(SALT_BCRYPT)),
        role: "ADMIN",
        status: "ACTIVE",
        document: ADMIN_DOCUMENT || "00000000000",
        phone: "00000000000",
      },
    });

    console.info("✅ Admin user criado com sucesso!");
  } catch (err) {
    console.error("❌ Erro ao criar admin:\n", err);
  }
};

module.exports = seedAdmin;
