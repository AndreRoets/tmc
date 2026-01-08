import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// -------------------------
// DEFAULT PERMISSIONS
// -------------------------
const permissionKeys = [
  // USER MANAGEMENT
  "user.create",
  "user.view",
  "user.view.all",
  "user.update",
  "user.delete",
  "user.assign.role",
  "user.assign.supervisor",
  "user.assign.branch",

  // ROLE + PERMISSION MGMT
  "role.create",
  "role.update",
  "role.delete",
  "role.assign.permission",
  "permission.view",

  // DOCUMENTS
  "document.create",
  "document.view.own",
  "document.view.branch",
  "document.view.all",
  "document.update",
  "document.delete",
  "document.approve",
  "document.sign",

  // FICA
  "fica.submit",
  "fica.view.own",
  "fica.view.branch",
  "fica.view.all",
  "fica.verify",

  // TRAINING
  "training.view",
  "training.take",
  "training.create",
  "training.update",
  "training.delete",
  "training.view.progress",
  "training.certify",

  // BRANCH MGMT
  "branch.create",
  "branch.update",
  "branch.delete",
  "branch.view",

  // AUDIT
  "audit.view",
  "audit.export",
];

async function main() {
  console.log("?? Seeding default permissions...");

  for (const key of permissionKeys) {
    await prisma.permission.upsert({
      where: { key },
      update: {},
      create: {
        key,
        name: key.replace(/\./g, " ").toUpperCase(), // e.g. "document.create" ? "DOCUMENT CREATE"
      },
    });
  }

  console.log("?? Creating default roles...");

  const roles = [
    { name: "Super Admin", systemRole: true },
    { name: "Principal", systemRole: false },
    { name: "Branch Manager", systemRole: false },
    { name: "Team Leader", systemRole: false },
    { name: "Agent", systemRole: false },
  ];

  for (const r of roles) {
    await prisma.role.upsert({
      where: { name: r.name },
      update: {},
      create: r,
    });
  }

  console.log("?? Assigning all permissions ? Super Admin");

  const allPermissions = await prisma.permission.findMany();
  const superAdmin = await prisma.role.findUnique({ where: { name: "Super Admin" } });

  if (superAdmin) {
    for (const perm of allPermissions) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: superAdmin.id, permissionId: perm.id }},
        update: {},
        create: {
          roleId: superAdmin.id,
          permissionId: perm.id,
        },
      });
    }
  }

  console.log("?? Creating default branch: Head Office");

  const branch = await prisma.branch.upsert({
    where: { name: "Head Office" },
    update: {},
    create: {
      name: "Head Office",
      region: "National",
    },
  });

  console.log("?? Creating Super Admin user...");

  const hashed = await bcrypt.hash("ChangeMe123!", 10);

  await prisma.user.upsert({
    where: { email: "superadmin@system.local" },
    update: {},
    create: {
      email: "superadmin@system.local",
      password: hashed,
      fullName: "System Administrator",
      branchId: branch.id,
      role: {
        connect: { name: "Super Admin" },
      },
    },
  });

  console.log("?? Seed completed!");
}

main()
  .then(async () => {
    console.log("Seeding done ?");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Seed error ?", e);
    await prisma.$disconnect();
    process.exit(1);
  });
