import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("?? Seeding database...");

  // --- Create default roles ---
  const adminRole = await prisma.role.upsert({
    where: { name: "Admin" },
    update: {},
    create: {
      name: "Admin",
      description: "System administrator",
      systemRole: true
    }
  });

  const agentRole = await prisma.role.upsert({
    where: { name: "Agent" },
    update: {},
    create: {
      name: "Agent",
      description: "Real estate agent"
    }
  });

  // --- Create base permissions ---
  const p_viewDocs = await prisma.permission.upsert({
    where: { key: "docs.view" },
    update: {},
    create: { key: "docs.view", name: "View documents" }
  });

  const p_editDocs = await prisma.permission.upsert({
    where: { key: "docs.edit" },
    update: {},
    create: { key: "docs.edit", name: "Edit documents" }
  });

  // --- Link Admin Role to all permissions ---
  await prisma.rolePermission.upsert({
    where: { roleId_permissionId: { roleId: adminRole.id, permissionId: p_viewDocs.id } },
    update: {},
    create: { roleId: adminRole.id, permissionId: p_viewDocs.id }
  });

  await prisma.rolePermission.upsert({
    where: { roleId_permissionId: { roleId: adminRole.id, permissionId: p_editDocs.id } },
    update: {},
    create: { roleId: adminRole.id, permissionId: p_editDocs.id }
  });

  // --- Create a default Branch ---
 let mainBranch = await prisma.branch.findFirst({
  where: { name: "Main Branch" }
});

if (!mainBranch) {
  mainBranch = await prisma.branch.create({
    data: {
      name: "Main Branch",
      region: "National"
    }
  });
}

  console.log("?? Seed Complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
